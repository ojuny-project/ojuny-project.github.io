---
title: Infrastructure installation
description: The setup app, nix-connect, installer ISOs, and Proxmox.
sidebar:
  order: 5
type: how-to
audience: user
appliesTo: ojuny-ci-server
source: ~/repos/infra/ojuny-ci-server/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Infrastructure is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## Requirements first

The CI server needs `x86_64-linux` for the default host, Nix with flakes
enabled, a trusted LAN, PSI support at `/proc/pressure` for the dynamic builder
scheduler, KVM for VM tests, and enough disk for artifacts, ISOs, and the store.
The repository docs suggest at least four CPU cores, 16 GiB RAM, and a 256 GiB
SSD.

## Install with setup

1. Fork `ojuny-ci-server`.
2. On the target, run `nix run .#setup`.
3. Enter the fork URL, choose a branch, and pick a clone location.
4. The setup app generates the user and system modules, sets the flake repo
   path, writes the nix-connect registration, and offers a rebuild and reboot.

After reboot, open `http://<host>:8787` for nix-web-gui and sign in with a
`wheel` account. Set `ci.git.username` and the Hydra admin password hash, then
rebuild.

## Install with nix-connect

Pair the target with nix-connect from another Ojuny machine and install or
update the fork over the LAN. No SSH provisioning script is required.

## Installer ISO

The template follows the Ojuny module contract, so an ojuny-installer ISO or
the CLI installer can install it. The installer-facing applets are
`prepare-repo` and `regenerate-hardware`.

## Proxmox

```sh
nix run .#proxmox-image -- --output result
```

Import the resulting image on the Proxmox host and boot the VM.

## Check before deploy

```sh
nix run .#check
nix run .#ci
```

`nix run .#ci` runs the flake checks. `deploy.nodes` defines `ci` and
`ci-aarch64`; the aarch64 builder guest is excluded.

## First boot checks

- `hydra-server`, `hydra-builder`, `nix-cache-discovery`, `nix-web-gui`, and
  `nix-connect` are running.
- The Hydra project and declarative jobsets were created by the jobsets timer or
  service.
- The cache answers on port 5055.
- The web panel answers on port 8787 on the trusted LAN.

## Removed scripts

`provision`, `install`, `remote-setup`, `remote-install`, and
`prepare-remote-repository` are not part of the repository. Remote setup is
handled by nix-connect.
