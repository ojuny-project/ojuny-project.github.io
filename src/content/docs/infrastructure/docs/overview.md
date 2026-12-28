---
title: Infrastructure overview
description: The CI server, the CI workflows runner, and the draft pentest server.
sidebar:
  order: 1
type: explanation
audience: user
appliesTo: ojuny-ci-server, ojuny-ci-workflows, ojuny-pentest-server
source: ~/repos/infra/ojuny-ci-server/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Infrastructure is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

Infrastructure covers two server roles kept apart from the desktop and
home-server variants: a self-hosted CI server and an automated pentest lab.

The CI server and workflow runner are implemented. The pentest server repository
contains only a README and a draft scope document; nothing is built there.

## CI server

`ojuny-ci-server` is a headless NixOS host running Hydra, nix-cache-discovery,
nix-web-gui, nix-connect, PostgreSQL, a local PSI-aware Hydra builder, and
optional storage mounts. Hydra jobsets are declarative and generated from the
flake settings.

The server is configured in the browser with nix-web-gui on port 8787, managed
over the LAN with nix-connect, or edited from a workstation with
nix-settings-gui. It supports a setup app, the standard installer applets, an
installer ISO, and a Proxmox image. It also defines an optional aarch64 builder
VM.

## CI workflows

`ojuny-ci-workflows` holds the shared runner and GitHub workflows. The manifest
lists the standard repositories and their checks per tier: fast formatting,
evaluation, and static checks; Nix builds and unit tests; heavy system, VM, ISO,
and reproducibility work on Hydra and tags. Fast and Nix are the required
statuses; heavy is advisory.

## Pentest server

`ojuny-pentest-server` is draft scope only. The draft describes an isolated lab
with a controller, a local AI VM, a mediated tool runner, a disposable target,
a Nix fetch proxy, a web search service, and verified findings for human triage.
There is no flake, host profile, or test in the repository yet.

## Limits

The pentest server is not built. The CI server has no SSH proxy, no public Hydra
by default, and no auto-update. The cache is LAN-only and unsigned. Heavy checks
are advisory and not all heavy-testing work has been executed.

## Next

Read [CI server](/infrastructure/docs/ci-server/),
[CI workflows](/infrastructure/docs/ci-workflows/), or the
[draft pentest server](/infrastructure/docs/pentest-server/).
