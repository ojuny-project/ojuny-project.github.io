---
title: Pro tools
description: Flake outputs and shared Ojuny tools for Ojuny Pro.
sidebar:
  order: 8
type: reference
audience: user
appliesTo: ojuny-pro-template, ojuny-pro-desktop, ojuny-pro-installer
source: ~/repos/pro/ojuny-pro-desktop/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Pro is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## Desktop flake outputs

`ojuny-pro-desktop` exports:

- `packages.<system>.default`, `windows-like`, and `macos-like` for the nested
  preset sessions.
- `nixosModules.default`, the single NixOS module with
  `desktop.ojuny.pro.preset`.
- `homeManagerModules.default` and `homeModules.default`, the shared Home
  Manager module.
- `layoutPresets`, `extensionAllowlist`, and `wallpaperPresets` data used by the
  template.
- `apps.ci` and `checks.<system>` for preset, module, security, and headless
  session checks.

## Shared tools

The shared Ojuny tools such as `nix-settings-gui`, `ojuny`, and `ojuny-patches`
are not wired into the Pro template because `ojuny-pro-template` has no flake
yet. No Pro patch registry exists.

## Template and installer

`ojuny-pro-template` provides no setup, check, or preparation apps yet.
`ojuny-pro-installer` provides no ISO outputs or install commands yet. Both
repositories currently contain only README and DRAFT files.
