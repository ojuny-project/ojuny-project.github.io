---
title: Pro requirements
description: Requirements for the Pro desktop layer and current template state.
sidebar:
  order: 6
type: reference
audience: user
appliesTo: ojuny-pro-desktop, ojuny-pro-template, ojuny-pro-installer
source: ~/repos/pro/ojuny-pro-desktop/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Pro is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## Desktop module

- Nix with flakes enabled.
- NixOS with GNOME or Home Manager on an existing GNOME system.
- A Wayland-capable GNOME Shell.
- Stylix is imported by the modules and enabled by default with the Google Dark
  scheme.
- The nested preset runners use `gnome-shell --nested --wayland` on supported
  versions and `gnome-shell --devkit` on GNOME 49 and newer.

## Home Manager limit

The Home Manager module installs its session entry under the user profile at
`$profile/share/wayland-sessions/ojuny-pro-<preset>.desktop`. GDM and LightDM do
not scan the user profile. Link the entry into `/usr/share/wayland-sessions` or
use the NixOS module for the normal GDM path.

## Template and installer

`ojuny-pro-template` and `ojuny-pro-installer` contain only README and DRAFT
files. There are no flake outputs, ISO images, unattended files, or installer
requirements to run yet. The Pro desktop module does not create accounts, disk
layouts, or boot configurations.
