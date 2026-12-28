---
title: Minimal configuration
description: The flake, apps, scripts, base options, and what the installer edits.
sidebar:
  order: 5
type: reference
audience: operator
appliesTo: ojuny-minimal-template, ojuny-minimal-installer
source: ~/repos/minimal/ojuny-minimal-template/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Minimal is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## Base options

- `ojuny.repoPath` defaults to `repos/nix-flake` under the primary home.
- `ojuny.primaryUser` defaults to `user`.
- The host defaults to hostname `ojuny`, state version `26.11`, timezone UTC,
  locale `en_US.UTF-8`, keymap `us`, NetworkManager, and flakes.
- The default hardware module uses an ext4 root and GRUB.
- The default user is `user` in `networkmanager` and `wheel`, with bash and a
  locked password until setup or the installer replaces it.

## Apps and scripts

The template exposes seven apps per system: `setup`, `generate-hw`,
`generate-user`, `create-new-system`, `prepare-repo`, `regenerate-hardware`, and
`check`. The scripts directory has eight scripts: the four shell lifecycle
scripts, `prepare-repo.py`, `regenerate-hardware.sh`, `check-template.py`, and
`flake_structure.py`.

## Generated and edited files

- `modules/00-hardware.nix`, `modules/00-host.nix`, and `modules/00-user.nix`
  are generated or rewritten by setup and the installer.
- `modules/facter.json` is generated and gitignored.
- `modules/minimal-system.nix` is updated by `create-new-system.sh` and by the
  installer's `flake_structure` helper for hostname, state version, and repo
  path. Other hand-written pages are left alone.

## Installer editing

When installing the embedded template or a URL template, the installer runs the
template's `prepare-repo` app when present, or injects the System-screen values
generically. System-screen account values apply to every install.

## Setup behavior

`nix run .#setup` clones the fork, generates the three modules, and asks
`Rebuild and reboot now?`. Answering yes runs `nixos-rebuild boot` and offers a
reboot. The script does not start a rebuild without the prompt.

## Validation

`nix run .#check` validates required files, module declarations, and hosts.
`nix flake check` runs the static `checks.template`. CI runs the additional
light, inventory, and installer checks.
