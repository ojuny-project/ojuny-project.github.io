---
title: Fleet tools
description: The planned controller, manager, and shared Ojuny tooling.
sidebar:
  order: 10
type: reference
audience: user
appliesTo: ojuny-fleet-controller, ojuny-fleet-manager
source: ~/repos/fleet/ojuny-fleet-manager/DRAFT.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Fleet is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

No Fleet-specific tool exists yet.

## Planned components

### OFC controller

The headless NixOS controller template with deployment queue, VPN, cache,
storage, DNS, proxy, audit, and install media builder.

- [Controller](/fleet/docs/controller/)
- [Repository](https://github.com/ojuny-project/ojuny-fleet-controller)

### OFM manager

The browser interface for users, groups, endpoints, servers, applications,
policies, templates, deployments, and logs. It is planned as the enterprise
version of nix-web-gui over the shared nix-settings-gui backend.

- [Manager](/fleet/docs/manager/)
- [Repository](https://github.com/ojuny-project/ojuny-fleet-manager)

### Endpoint template

The planned integrated endpoint template shipped inside the controller
repository.

- [Endpoints](/fleet/docs/endpoints/)

### Deployment engine

The planned deploy-rs and nixos-anywhere orchestration with pre-addressed live
ISO generation and USB retargeting.

- [Configuration](/fleet/docs/configuration/)

## Shared Ojuny tooling

The shared desktop and command-line tools exist in their own repositories. The
Fleet draft does not claim that Fleet bundles workstation tools such as
nix-settings-gui, nix-regedit, nix-shell-gui, or simple-nix-update-gui, and no
Fleet code wires them.

## Not included

There is no separate endpoint repository, no standalone endpoint tool, no
Windows management tool, no SSO integration, and no public control plane.
