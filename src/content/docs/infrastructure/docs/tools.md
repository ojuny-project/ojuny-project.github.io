---
title: Infrastructure tools
description: The Ojuny-specific tools included with the CI server and CI workflows.
sidebar:
  order: 9
type: reference
audience: user
appliesTo: ojuny-ci-server, ojuny-ci-workflows, ojuny-pentest-server
source: ~/repos/infra/ojuny-ci-server/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Infrastructure is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## CI server tools

### Hydra

Hydra runs the server on port 3000, the queue runner on gRPC port 50051, and a
local builder on the same host. Declarative jobsets are generated from the
flake settings.

- [CI server](/infrastructure/docs/ci-server/)
- [Configuration](/infrastructure/docs/configuration/)

### nix-web-gui

The browser settings panel on port 8787 with widgets for repositories, Hydra,
builder, cache, storage, network, and nix-connect.

- [Configuration](/infrastructure/docs/configuration/)

### nix-connect

LAN discovery, pairing, install, and update service on ports 5060 and 5061.

- [Installation](/infrastructure/docs/installation/)

### nix-cache-discovery

The LAN binary cache on port 5055 with peer discovery and public fallback.

- [CI server](/infrastructure/docs/ci-server/)

### nix-settings-gui and ojuny

The settings GUI can edit the flake from a workstation. The `ojuny` CLI is
installed on the server for `ojuny rebuild` and system checks.

- [ojuny CLI](/cli/ojuny/)

### Template apps

`setup`, `check`, `generate-hw`, `generate-user`, `create-new-system`,
`prepare-repo`, `regenerate-hardware`, and `proxmox-image` are the template
apps. The older `provision`, `install`, and remote scripts are removed.

- [Installation](/infrastructure/docs/installation/)

## CI workflow tools

### CI runner

`nix run .#ci -- list|explain|run|check` runs the manifest checks by tier with
JSON, JUnit, and GitHub annotation output.

- [CI workflows](/infrastructure/docs/ci-workflows/)
- [Repository](https://github.com/ojuny-project/ojuny-ci-workflows)

## Pentest tools, draft only

The draft plans a controller and verifier, a mediated tool runner, an AI VM, a
report view, a Nix fetch proxy, and a web search service. None is implemented
yet.
