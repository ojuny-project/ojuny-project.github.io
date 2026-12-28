---
title: Console troubleshooting
description: What to check when the session, panel, controller, or capture does not behave.
sidebar:
  order: 8
type: how-to
audience: user
appliesTo: ojuny-console-template, ojuny-console-desktop
source: ~/repos/console/ojuny-console-template/docs/troubleshooting.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Console is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## The session does not start

1. Sign in from the greeter or switch to another TTY.
2. Check the session journal and the desktop file under `/run/current-system/sw/share/wayland-sessions/ojuny-console.desktop`.
3. Confirm gamescope and Steam are installed and unfree packages are allowed.
4. Check that `programs.steam.gamescopeSession` is not enabled; the module refuses that combination.

## Auto-login loops back into a failing session

Set a recovery command on the Console page or turn auto-login off. An empty
recovery command returns to the greeter. A failing command can loop while
auto-login is on.

## The browser panel is unreachable

- Confirm you are on the LAN and that `nix-web-gui` is enabled on the Nix
  settings page.
- Check port 8787 on the console host and the firewall entry.
- Sign in with an account in the `wheel` group.

## A controller is not responding

- Pair it through Bluetooth, Blueman, or Steam Big Picture.
- Check the Controllers page for Steam controller support, `xpadneo`, and extra
  udev rules.
- For phone input, confirm KDE Connect is enabled on the Phone connect page and
  that the phone is on the same LAN.

## Capture or casting fails

- Check the Capture page replay settings and the `~/Videos/ojuny-console`
  directory.
- Check that a cast receiver is enabled and the firewall ports are reachable.
- Miracast and DRM-protected streams depend on the receiver and GPU.

## Shortcuts do not appear in Big Picture

The shortcut reconciler skips writes while Steam is running. Close Steam, then
trigger the shortcut service or reload Big Picture. Confirm the shortcuts file
under `~/.local/share/Steam/userdata/<id>/config/shortcuts.vdf` is writable.

## Theme does not appear

The Millennium theme is off by default. Enable it in the desktop options,
rebuild, and restart Steam. A user-selected Millennium theme is preserved.
