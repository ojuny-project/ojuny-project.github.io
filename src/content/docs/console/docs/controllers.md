---
title: Console controllers
description: Controller support through Steam Input, xpadneo, udev rules, and the browser pages.
sidebar:
  order: 4
type: reference
audience: user
appliesTo: ojuny-console-template, ojuny-console-desktop
source: ~/repos/console/ojuny-console-template/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Console is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

Console has no local controller settings frontend. Controllers are configured from
the Controllers page in `nix-web-gui`, and mappings are handled by Steam Input
and the controller firmware.

## Controllers page

- Steam controller support is enabled by default.
- `xpadneo` is optional, with rumble attenuation.
- Steam Input on Wayland (extest) is optional.
- Extra udev rules can be added for a specific controller.
- The Blueman Bluetooth manager is enabled by default for pairing.

## Pairing and mappings

Pair a controller through Steam Big Picture, the desktop's Bluetooth stack, or
Blueman. Steam Input owns button mappings, layout, and per-game action sets; the
template does not define per-controller dead-zone or profile tables.

## Gamepad desktop translation

The template includes `ojuny-console-gamepad-desktop` for desktop-mode input.
It maps the gamepad to mouse and keyboard events; A sends Escape and B sends
Enter. It is a helper outside the removed settings frontend.

## Phone input

KDE Connect is enabled on the Phone connect page and runs on gamescope's
Xwayland display so phone Remote input can control Big Picture and games. It
opens the KDE Connect ports and is limited to that display path.

## Limits

- Controller behavior still depends on the kernel, Bluetooth, Steam Input, and
  the specific controller.
- The template does not ship controller calibration profiles or dead-zone
  presets.
