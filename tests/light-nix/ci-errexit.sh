#!/usr/bin/env bash
set -euo pipefail

program=$1
bash_bin=$2
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
cd "$work"

quote="'"
awk -v quote="$quote" '
  !capturing && index($0, "exec nix develop -c bash -c " quote) { capturing = 1; next }
  capturing && $0 == quote { exit }
  capturing { print }
' "$program" > body.sh

if [ ! -s body.sh ]; then
  echo "build.2.4: no inner bash body found in $program" >&2
  exit 1
fi

if grep -Eq 'errexit|(^|[[:space:]])set[[:space:]]+-[a-zA-Z]*e' body.sh; then
  echo "build.2.4: the inner bash enables errexit" >&2
  exit 1
fi

mkdir stubs
{
  printf '#!%s\n' "$bash_bin"
  cat <<'STUB'
printf 'npm %s\n' "$*" >> "$ORDER"
case "$*" in
  ci) exit "${NPM_CI_STATUS:-0}" ;;
  "run check") exit "${CHECK_STATUS:-0}" ;;
  "run build") exit "${BUILD_STATUS:-0}" ;;
  *) exit 0 ;;
esac
STUB
} > stubs/npm
{
  printf '#!%s\n' "$bash_bin"
  cat <<'STUB'
printf 'node %s\n' "$*" >> "$ORDER"
case "$*" in
  scripts/check-docs.mjs) exit "${DOCS_STATUS:-0}" ;;
  *) exit 0 ;;
esac
STUB
} > stubs/node
chmod +x stubs/npm stubs/node

run_body() {
  local directory=$1
  mkdir -p "$directory"
  (
    cd "$directory"
    PATH="$work/stubs:$PATH" bash "$work/body.sh"
  )
}

status=0
DOCS_STATUS=1 BUILD_STATUS=0 ORDER="$work/order-continue" run_body case-a || status=$?
if [ "$status" -ne 0 ]; then
  echo "build.2.4: a failing check-docs stopped the run with status $status" >&2
  exit 1
fi
if ! grep -qx 'npm ci' "$work/order-continue"; then
  echo "build.2.4: npm ci did not run without node_modules" >&2
  exit 1
fi
if ! grep -qx 'npm run build' "$work/order-continue"; then
  echo "build.2.4: the build step did not run after check-docs failed" >&2
  exit 1
fi

status=0
DOCS_STATUS=1 BUILD_STATUS=7 ORDER="$work/order-fail" run_body case-b || status=$?
if [ "$status" -ne 7 ]; then
  echo "build.2.4: the exit status was $status, not the last step's status 7" >&2
  exit 1
fi
