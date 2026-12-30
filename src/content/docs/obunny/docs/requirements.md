---
title: Obunny requirements
description: Requirements for the Obunny desktop module and runner.
sidebar:
  order: 5
type: reference
audience: user
appliesTo: obunny-template, obunny-installer, obunny-desktop
source: ~/repos/obunny/obunny-desktop/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Obunny is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## Desktop module

- Nix with flakes enabled.
- NixOS for the module, or a Wayland session for `nix run`.
- MangoWM, waybar, SwayNotificationCenter, nwg-drawer, Dux Icons, Stylix,
  wvkbd, iio-sensor-proxy, gtklock, wlogout, wofi, cliphist, wl-clipboard,
  wl-clip-persist, grim, slurp, satty, and polkit-gnome from nixpkgs. The module
  supplies the session packages.
- A Wayland-capable GPU and display.
- An accelerometer for auto rotation and a compositor with input-method support
  for the on-screen keyboard.

## Runner

`nix run` uses temporary XDG directories and starts the compositor, bar, and
session helpers. It does not start GDM, portal daemons, or per-user system
services. Use the NixOS module for the full session integration.

## Template and installer

`obunny-template` and `obunny-installer` have no flake outputs or installer
media yet. There are no template, account, or install requirements to meet until
those repositories are implemented.
