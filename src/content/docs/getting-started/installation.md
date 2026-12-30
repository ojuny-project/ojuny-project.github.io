---
title: Installation overview
description: Choose an install path, run a desktop module, or build install media.
sidebar:
  order: 3
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

Ojuny templates install from source flakes. Choose the path that matches the
machine you have and the template you want.

## Choose a path

| Path | Use it when |
| --- | --- |
| [Media Creator](/tools/media-creator/) | You want a desktop app to build and write install media |
| [Template setup](/install/manual-template/) | The machine already runs NixOS |
| [Installer ISO](/install/iso/) | You want a guided Calamares install on a blank machine |
| [Unattended ISO](/install/unattended-iso/) | You want a pre-configured automatic install |
| [Minimal installer](/minimal/docs/installer/) | You want a terminal installer for Minimal or a custom template |
| [NixOS or Home Manager module](/install/modules/) | You only want to add a desktop layer to an existing system |
| [Live USB image](/tools/media-creator/#live-image) | You want a persistent Ojuny USB system |

Each template page states its own availability. The Pro and Obunny templates do
not have template or installer flakes yet; their desktop layers can be added as
modules. Console, Fleet, Home Server installer, and pentest server install media
are not implemented yet. The CI server can be installed from its own template
flake.

## Media Creator

The Media Creator builds attended and unattended installer ISOs, nix-connect
deploytarget ISOs, and live USB images. It writes finished media to removable
USB devices with confirmation. Run it with host Nix:

```sh
nix run github:ojuny-project/ojuny-media-creator
```

An AppImage build is available for Linux systems without Nix. See
[Media Creator](/tools/media-creator/) for requirements, supported variants,
and write safety.

## Template setup

On an existing NixOS system, fork the template repository and run its setup app:

```sh
nix run github:ojuny-project/ojuny-template#setup
```

The setup app clones the fork, generates the machine modules, writes the
settings GUI configuration, and offers a rebuild. See
[Template install](/install/manual-template/).

## Desktop modules

The base desktop, Pro desktop, and Obunny desktop can be used as NixOS or Home
Manager modules without adopting a full template.

```sh
nix run github:ojuny-project/ojuny-desktop
```

See [NixOS and Home Manager modules](/install/modules/) and each desktop page.
