---
title: Pro troubleshooting
description: Checks for the Pro GNOME module, presets, and nested runners.
sidebar:
  order: 7
type: how-to
audience: user
appliesTo: ojuny-pro-template, ojuny-pro-desktop, ojuny-pro-installer
source: ~/repos/pro/ojuny-pro-desktop/docs/design.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Pro is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## The GNOME session does not start

- Confirm `desktop.ojuny.pro.enable = true` and rebuild.
- Check that `services.desktopManager.gnome` and GDM are enabled by the module.
- The NixOS session launcher stops `graphical-session.target` and resets failed
  user units before starting `gnome-session`, which handles a previous Mango,
  KDE, or other session that left the target active.

## A nested preset runner fails to start

- Check that the GNOME Shell version supports `--nested --wayland` or
  `--devkit`. GNOME 49 and newer use `--devkit`.
- Run under `dbus-run-session` if no system D-Bus socket exists; the runner
  points `DBUS_SYSTEM_BUS_ADDRESS` at the session bus when needed.
- Confirm Mesa or host OpenGL drivers are available. The runner applies a
  software GL fallback when `/run/opengl-driver` is absent.

## A Home Manager session entry is missing

The Home Manager module writes the entry to
`$profile/share/wayland-sessions/ojuny-pro-<preset>.desktop`. GDM and LightDM do
not scan the user profile. Symlink the entry into `/usr/share/wayland-sessions`
or use the NixOS module.

## An extension is rejected or unavailable

Only allowlisted extensions can be enabled: `dash-to-panel`, `dash-to-dock`,
`arcmenu`, and `just-perfection`. They resolve from the pinned nixpkgs
`gnomeExtensions` set. Enable or disable them through
`desktop.ojuny.pro.extensions.*`, then rebuild.

## Stylix theme changes are missing

With `desktop.ojuny.pro.stylix.enable = true`, the module forces Stylix to the
Google Dark scheme, dark polarity, and the selected wallpaper. Set
`desktop.ojuny.pro.stylix.enable = false` to leave host Stylix settings in
control.

## Template and installer failures

The Pro template and installer have no code or flake yet. There are no template
checks, ISO builds, or unattended flows to run.
