---
title: Minimal tools
description: The Ojuny-specific tools included with Ojuny Minimal.
sidebar:
  order: 9
type: reference
audience: user
appliesTo: ojuny-minimal-template, ojuny-minimal-installer
source: ~/repos/minimal/ojuny-minimal-installer/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Minimal is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## Installer tools

### ojuny-install

The reference terminal installer. It checks the machine, acquires the template,
partitions and formats, prepares the home filesystem, generates hardware, runs
`nixos-install`, finishes the configuration, and unmounts.

- [Installer reference](/minimal/docs/installer/)
- [Repository](https://github.com/ojuny-project/ojuny-minimal-installer)

### Online and discovery media

`ojuny-minimal-iso` and `ojuny-minimal-iso-discovery` are the two installer
images.
The discovery image uses `nix-cache-discovery` on the LAN.

- [Installation](/minimal/docs/installation/)

## Template tools

### Setup app

`nix run .#setup` clones a fork, lists branches, generates the hardware, host,
and user modules, and offers a rebuild and reboot.

- [Template shape](/minimal/docs/template-shape/)
- [Repository](https://github.com/ojuny-project/ojuny-minimal-template)

### Generator and inspection apps

`generate-hw`, `generate-user`, `create-new-system`, `prepare-repo`, and
`regenerate-hardware` expose the template contract the installers use.

- [Configuration](/minimal/docs/configuration/)

### Check app

`nix run .#check` validates the required files, module declarations, and hosts.
The `--system` and `--static` modes cover evaluation and layout.

- [Template shape](/minimal/docs/template-shape/)
- [Limits](/minimal/docs/limits/)

## Not included

The template does not include `nix-settings-gui`, `nix-regedit`, `nix-shell-gui`,
`simple-nix-update-gui`, `nix-cleaner`, Nix Web GUI, the Ojuny CLI, or
`ojuny-patches`. The discovery ISO does include `nix-cache-discovery`; the
template itself does not.
