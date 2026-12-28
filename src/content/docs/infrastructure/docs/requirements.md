---
title: Infrastructure requirements
description: Sizing, network, storage, and the draft pentest assumptions.
sidebar:
  order: 7
type: reference
audience: user
appliesTo: ojuny-ci-server, ojuny-ci-workflows, ojuny-pentest-server
source: ~/repos/infra/ojuny-ci-server/docs/sizing.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Infrastructure is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## CI server

- `x86_64-linux` for the default host; an optional aarch64 builder VM is
  available.
- Nix with flakes enabled.
- A trusted LAN for Hydra, the cache, nix-web-gui, and nix-connect.
- PSI support at `/proc/pressure` for the dynamic builder scheduler.
- KVM on the host for VM tests.
- Disk for the store, artifacts, release staging, and install media. The
  documented minimum is four CPU cores, 16 GiB RAM, and a 256 GiB SSD; eight or
  more cores, 32 GiB RAM, and a 1 TiB NVMe are recommended.
- A Git remote for the CI jobsets.

## CI workstation

- Nix with flakes enabled.
- nix-settings-gui is optional because nix-web-gui runs on the server.
- SSH access to the target only when using a manual installation path.

## CI workflows

- A runner with Python 3 and Nix.
- The manifest and `repos.json` for the repository set.
- KVM for acceptance and VM heavy checks; without KVM, heavy flows are skipped.
- Self-hosted runner label `ojuny-ci-server` for heavy workflows.

## Remote builders

A remote builder runs `services.hydra-builder` and connects to the queue
runner's gRPC endpoint. It does not use SSH from the server.

## Pentest server, draft only

The draft needs a dedicated host with KVM, enough RAM for the VMs, and an
optional GPU for a larger local model. No requirements are implemented because
the repository has no code yet.
