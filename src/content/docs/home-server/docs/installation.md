---
title: Home Server installation
description: The setup app, provisioning paths, and the draft installer state.
sidebar:
  order: 2
type: how-to
audience: user
appliesTo: ojuny-home-server-template, ojuny-modular-server, ojuny-home-server-installer
source: ~/repos/homeserver/ojuny-home-server-template/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Home Server is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## Before you begin

The server needs `x86_64-linux`, NixOS with `nix-command` and `flakes`, `git`
on `PATH`, and a fork or clone of the server repository. The modular server also
needs at least one server-modules flake input; the default is
`github:ojuny-project/ojuny-server-modules`.

No minimum hardware sizing is documented in the repositories. Choose the
storage, CPU, and RAM for the services you intend to enable.

## Install with setup

1. Fork or clone `ojuny-home-server-template` or `ojuny-modular-server`.
2. On the target, run `nix run .#setup`.
3. Enter the fork URL. The setup app lists the branches in the fork and asks
   for the branch; press Enter for the default, or pass `--branch` or
   `OJUNY_BRANCH`.
4. Pick the clone location, generate the hardware, host, and user modules, and
   accept the rebuild prompt.

The setup app writes the generated modules and the flake path configuration. It
does not partition disks or create storage pools.

## Provision a blank machine

The Ojuny ISO and nix-connect are the supported provisioning routes. They use
the template preparation apps:

- `prepare-repo` writes the host, network, user, and system settings.
- `regenerate-hardware` writes the hardware and bootloader modules.
- `setup` clones a fork, generates the modules, and offers a rebuild.
- `check` validates the template contract.

## Modular server

Clone `ojuny-modular-server`, run `nix run .#setup`, and confirm the
`ojuny-server-modules` input is locked in the flake. After the rebuild, open
`nix-web-gui` and use the Server modules page to enable repositories and install
service pages.

## Installer image

`ojuny-home-server-installer` contains a design draft only and has no code yet. It describes attended,
offline, discovery, unattended, and raw image media, a first-run wizard, pool
creation, and a panel handoff. None of those files exist in the repository yet.

## First boot

Open `http://<host>:8787` on the trusted LAN and sign in with a `wheel`
account. The base services are already running; optional services stay off until
enabled from their pages or installed as modules.
