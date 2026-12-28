---
title: CI server
description: Hydra, the cache, nix-web-gui, nix-connect, storage, and operations.
sidebar:
  order: 2
type: explanation
audience: user
appliesTo: ojuny-ci-server
source: ~/repos/infra/ojuny-ci-server/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Infrastructure is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

`ojuny-ci-server` is a self-hosted, headless CI server on one NixOS host. It
runs Hydra, nix-cache-discovery, nix-web-gui, and nix-connect, with PostgreSQL
and a local Hydra builder.

## What it provides

- Hydra server on port 3000, queue runner on gRPC port 50051, and a local
  builder with dynamic PSI scheduling.
- A declarative jobset service that generates Hydra jobsets from the flake.
- nix-cache-discovery on port 5055 as the LAN binary cache.
- nix-web-gui on port 8787 with browser settings pages for repositories, Hydra,
  builder, cache, storage, network, and nix-connect.
- nix-connect on ports 5060 and 5061 for LAN discovery, pairing, install, and
  updates.
- PostgreSQL, queue reaper, store heal and verify timers, and optional extra
  filesystems for artifacts.
- An optional aarch64 builder VM, off by default.
- Local setup, installer ISO, installer applets, Proxmox image, and deploy node
  definitions.

## Deployment

- `nix run .#setup` on the target prepares the host modules and offers a
  rebuild.
- nix-connect discovers and installs the flake over the LAN.
- `prepare-repo` and `regenerate-hardware` are the installer-facing applets.
- An ojuny-installer ISO can install the template.
- `nix run .#proxmox-image -- --output result` builds a Proxmox image.
- `nix run .#check` validates the template and flake checks.

The older custom `provision`, `install`, `remote-setup`, `remote-install`, and
`prepare-remote-repository` scripts are removed.

## Jobsets

The standard list has 26 repositories. Each target produces a jobset named
`<target>-<repository>`, or `aarch64-<target>-<repository>` for aarch64.
Targets are build, checks, VM tests, ISOs, persistent image, reproducibility,
acceptance, and install report. Build, checks, VM tests, and install report are
on by default. Extra repository rows can test other repositories and revisions.
`ojuny-pentest-server` is disabled by default because it has no flake yet.

## Cache

nix-cache-discovery serves the local store, discovers peers on the LAN, and
falls back to public substituters. It listens on port 5055 and opens its firewall
port through the cache options.

## Operations

Use nix-connect, a local rebuild, or `sudo ojuny rebuild` to apply changes. The
queue reaper runs hourly, jobsets are refreshed daily, the store is healed every
ten minutes and verified daily. There is no auto-update and no SSH proxy.

## Limits

Public Hydra is out of scope, the cache is LAN-only, and heavy checks are
advisory. The minimum sizing in the repository docs is four CPU cores, 16 GiB
RAM, and 256 GiB SSD.
