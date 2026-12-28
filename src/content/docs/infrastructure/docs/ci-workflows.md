---
title: CI workflows
description: The fast, Nix, and heavy tiers, the manifest, and the runner.
sidebar:
  order: 3
type: reference
audience: contributor
appliesTo: ojuny-ci-workflows
source: ~/repos/infra/ojuny-ci-workflows/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Infrastructure is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

`ojuny-ci-workflows` holds the shared runner and workflows for the Ojuny
repositories.

## Tiers

- **Fast**: formatting, pure evaluation, static checks, and generated-file
  drift. Runs on every pull request and push.
- **Nix**: package builds and unit tests. Runs on pull requests and push for
  affected repositories.
- **Heavy**: system builds, VM tests, ISO builds, and reproducibility. Runs on
  Hydra, nightly, and tags, and stays advisory rather than required.

## Manifest

`repos.json` lists the standard repositories, their systems, and their checks
per tier. `schemas/repos.schema.json` describes the format. A check is a flake
attribute, a `script:` command, a `meta:` check, or a build target. Most
repositories are x86_64-linux; the manifest also gives `ojuny-ci-workflows` and
`nix-web-gui` aarch64-linux entries.

## Runner

```sh
nix run .#ci -- list
nix run .#ci -- run --tier fast --repo ojuny-template
nix run .#ci -- run --tier nix --changed
nix run .#ci -- run --tier all --json-file result.json --junit junit.xml
```

Exit codes are 0 for pass, 1 for failure or error, 2 for usage or manifest
errors, and 4 when every selected check was skipped.

## Workflows

`ci.yml` runs the runner for this repository through `reusable-ci.yml`. Heavy,
desktop, VM, and server-heavy workflows target the self-hosted
`ojuny-ci-server` runner. Branch protection requires the fast and Nix jobs;
Hydra remains advisory.

## Acceptance and heavy work

The acceptance playbook covers unattended install, setup install, session,
rollback, chained install, and manual Calamares flows. They require KVM and are
skipped when it is unavailable. Heavy testing and ISO/reproducibility work are
largely pending and not all flows have been executed.

## Docs

- `docs/heavy-testing.md` lists the heavy work.
- `docs/acceptance-playbook.md` covers acceptance flows and OCR checks.
- `docs/install-time-playbook.md` covers install reports.
- `docs/coverage-matrix.md` records implemented, partial, and pending checks.
- `docs/build-matrix.md` records the x86_64 and aarch64 matrix.

## Limits

The runner needs `nix` and a manifest; missing repositories or missing `nix`
mark checks as skipped. Heavy checks do not block a pull request.
