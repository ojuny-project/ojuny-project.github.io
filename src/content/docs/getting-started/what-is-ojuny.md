---
title: What is Ojuny?
description: "A NixOS template family, its templates, and the repositories that build it."
sidebar:
  order: 1
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

Ojuny is a set of templates for NixOS. Each template is a flake that describes a
complete machine configuration, its settings pages, and its install path. The
base Ojuny desktop is the main template. The other templates are variants for
specific uses, similar to Ubuntu flavours or Fedora spins.

All templates share one contract: generated hardware, user, and host modules;
settings pages built from `@menu` and `@option` comments; a patch switch; and
installer-facing preparation apps. A fork that meets the contract is a full
member of the family.

## Templates

| Template | What it provides |
| --- | --- |
| [Ojuny](/desktop/overview/) | Base desktop with MangoWM and Dux Modular Shell |
| [Pro](/pro/) | GNOME desktop layer with three layout presets and a reviewed extension allowlist |
| [Console](/console/) | Living-room gamescope session with Steam Big Picture |
| [Fleet](/fleet/) | Planned controller and manager for centrally managed endpoints |
| [Minimal](/minimal/) | Bare template and terminal installer |
| [Home Server](/home-server/) | Headless home server template plus the modular server |
| [Infrastructure](/infrastructure/) | CI server and CI workflow toolkit; pentest server planned |
| [Obunny](/obunny/) | MangoWM session with an allowlisted app drawer and session helpers |
| [Cluster](/cluster/) | Multi-node server flake with Docker Swarm, WireGuard overlay, and a web GUI |

Each template directory lists its repositories, install routes, current status,
and limits. Use the template page as the entry point for that template.

## Main repositories

| Repository | Role |
| --- | --- |
| [ojuny-desktop](https://github.com/ojuny-project/ojuny-desktop) | MangoWM and Dux Modular Shell configuration, NixOS and Home Manager modules, nested runner |
| [ojuny-template](https://github.com/ojuny-project/ojuny-template) | Forkable NixOS template, settings pages, setup and lifecycle apps |
| [ojuny-installer](https://github.com/ojuny-project/ojuny-installer) | Attended and unattended installer ISOs and installer applets |
| [ojuny-minimal-template](https://github.com/ojuny-project/ojuny-minimal-template) and [ojuny-minimal-installer](https://github.com/ojuny-project/ojuny-minimal-installer) | Bare template and terminal installer |
| [ojuny-liveimg](https://github.com/ojuny-project/ojuny-liveimg) | Persistent live USB image builder and install applet |
| [ojuny-media-creator](https://github.com/ojuny-project/ojuny-media-creator) | Desktop application for building install media and writing it to USB |
| [ojuny-cli](https://github.com/ojuny-project/ojuny-cli) | `ojuny` runtime and flake commands plus the `ojuny-patches` patch manager |
| [ojuny-patches](https://github.com/ojuny-project/ojuny-patches) | Patch registry and patch template |
| [nix-settings-gui](https://github.com/ojuny-project/nix-settings-gui) and [nix-web-gui](https://github.com/ojuny-project/nix-web-gui) | Desktop and browser settings editors for annotated Nix files |

The full repository list continues on [Downloads](/downloads/).

## Install paths

- [Media Creator](/tools/media-creator/) builds installer media, deploytarget
  media, and live USB images, then writes them to USB. Run it with `nix run` or
  an AppImage.
- [Installer ISO](/install/iso/), [unattended ISO](/install/unattended-iso/),
  and the [Minimal terminal installer](/minimal/docs/installer/) build media
  directly from the installer repositories.
- [Template setup](/install/manual-template/) installs a template on an existing
  NixOS system.
- [NixOS and Home Manager modules](/install/modules/) add a desktop layer to an
  existing system.

## Current status

Ojuny is pre-release. There is no tagged release and no published ISO. Some
repositories are implemented and tested to varying degrees, while Pro template
and installer, Obunny template and installer, Console installer, Home Server
installer, Fleet, and the pentest server remain unimplemented. See
[Project status](/status/) for the current state of each template and component.
