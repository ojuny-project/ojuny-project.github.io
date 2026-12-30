---
title: Pro overview
description: The GNOME desktop layer for the Ojuny Pro template.
sidebar:
  order: 1
type: explanation
audience: user
appliesTo: ojuny-pro-template, ojuny-pro-desktop, ojuny-pro-installer
source: ~/repos/pro/ojuny-pro-desktop/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Pro is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

Ojuny Pro is the workplace template. Its desktop layer is the implemented
`ojuny-pro-desktop` flake: a GNOME session module that provides Ojuny Pro
branding, three layout presets, reviewed GNOME extensions, and the Google Dark
Stylix theme. The `ojuny-pro-template` and `ojuny-pro-installer` repositories are
in progress and do not publish flake outputs or install media yet.

## Repositories

- `ojuny-pro-desktop` is implemented. It exports a NixOS module, a Home Manager
  module, preset metadata, the extension allowlist, wallpaper presets, and
  runnable preset sessions.
- `ojuny-pro-template` contains a design draft and has no flake yet.
- `ojuny-pro-installer` contains a design draft and has no flake or ISO yet.

## Desktop

- GNOME under GDM with Wayland enabled by default.
- Three layout presets: `default`, `windows-like`, and `macos-like`, selected
  with `desktop.ojuny.pro.preset`.
- A reviewed extension allowlist for the preset extensions and their settings.
- Stylix theming with the Google Dark base16 palette and recolored wallpaper
  presets.
- Screen locking, blanking, privacy defaults, and disabled remote-access
  services.

## Getting started

Add `ojuny-pro-desktop` to a NixOS or Home Manager configuration, or run a
preset session directly:

```sh
nix run github:ojuny-project/ojuny-pro-desktop#default
nix run github:ojuny-project/ojuny-pro-desktop#windows-like
nix run github:ojuny-project/ojuny-pro-desktop#macos-like
```

Read [installation](/pro/docs/installation/),
[configuration](/pro/docs/configuration/), and
[GNOME presets](/pro/docs/gnome-presets/).
