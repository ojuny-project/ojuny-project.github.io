---
title: Minimal installation
description: The setup app, the two install media, and the installer app on an existing system.
sidebar:
  order: 4
type: how-to
audience: user
appliesTo: ojuny-minimal-template, ojuny-minimal-installer
source: ~/repos/minimal/ojuny-minimal-installer/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Minimal is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## Setup app on an existing system

1. Fork `ojuny-minimal-template`.
2. Run `nix run .#setup`.
3. Enter the fork URL and pick a branch from the list or type another name.
   Pass `--branch` or set `OJUNY_BRANCH` to skip the prompt.
4. Choose a clone location. The script writes the hardware, host, and user
   modules and updates the base configuration for the chosen host.
5. Answer the rebuild prompt to run `nixos-rebuild boot` and optionally reboot.

## Install from the terminal ISO

Build `.#ojuny-minimal-iso` or `.#ojuny-minimal-iso-discovery`, write it to a
USB key, and boot it. The TUI starts on the console; add `console=ttyS0` on a
headless machine. Leave the repository URL empty to install the embedded
Minimal template, or enter a fork URL and branch.

The online ISO builds with public caches and caps Nix parallelism from available
memory. The discovery ISO runs `nix-cache-discovery` and uses LAN cache peers
before falling back to public substituters.

## Installer app on an existing NixOS system

```sh
nix run .#install
```

The installer app runs the same TUI installer against a disk on the running
machine. It installs the embedded template or a URL template; it does not
deploy a local prepared flake in place.

## Installed result

The installed configuration is written to
`/home/<user>/repos/nix-flake`, committed to git, and optionally given an
origin. `~/ojuny-install.log` and `~/install-report.json` are copied into the
installed system. The machine boots to a console login.

## Second home drive

The Disk screen has an optional Home drive row: `none`, `reformat`, or
`existing`. Reformat can wrap the home partition in LUKS2. Existing mounts a
supported unencrypted or LUKS2 partition without formatting it.

## Requirements

3.5 GB RAM, a 30 GB target disk, an 8 GB USB key, and a wired network. The
installer is `x86_64-linux`; the template also builds an `aarch64-linux` host.
