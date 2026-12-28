---
title: Minimal overview
description: The smallest valid Ojuny template and the terminal installer that installs it.
sidebar:
  order: 1
type: explanation
audience: user
appliesTo: ojuny-minimal-template, ojuny-minimal-installer
source: ~/repos/minimal/ojuny-minimal-template/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Minimal is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

Ojuny Minimal is the smallest template that meets the Ojuny install and boot
contract. It is a dendritic NixOS flake with base system configuration,
generated hardware, host, and user modules, setup and generator apps, and a
static check. It carries nothing that the install and boot path does not need.

The variant has two repositories:

- `ojuny-minimal-template` is the forkable starter. It builds `ojuny` on
  `x86_64-linux` and `ojuny-aarch64` on `aarch64-linux`.
- `ojuny-minimal-installer` is the reference terminal installer for any
  conforming Ojuny template. It is `x86_64-linux` only and allocates no state.

## What the template includes

- A dendritic flake built from `nixpkgs`, `flake-parts`, and `import-tree`.
- Base configuration for hostname, state version, locale, keymap,
  NetworkManager, and flakes.
- Seven apps: `setup`, `generate-hw`, `generate-user`, `create-new-system`,
  `prepare-repo`, `regenerate-hardware`, and `check`.
- Generated hardware, host, and user modules and a generated `facter.json`.

## What it leaves to the fork

No desktop, compositor, settings GUI, application catalog, patch switch,
secrets store, binary cache, installer implementation, Home Manager input, or
multi-machine deployment shape. The starter does not promise a comfortable
daily-driver desktop.

## Install and boot

The starter can be installed with the setup app on another NixOS system, with
the terminal online or discovery ISO, or with the installer app on a running
NixOS machine. The installed system boots to a console login.

## Next

Read [installation](/minimal/docs/installation/), then
[template shape](/minimal/docs/template-shape/) and
[installer](/minimal/docs/installer/).
