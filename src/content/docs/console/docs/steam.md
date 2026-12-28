---
title: Console Steam
description: Big Picture, compatibility tools, shortcuts, cover art, and the Millennium theme.
sidebar:
  order: 5
type: explanation
audience: user
appliesTo: ojuny-console-template, ojuny-console-desktop
source: ~/repos/console/ojuny-console-desktop/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Console is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## Big Picture

The console session runs Steam Big Picture directly under gamescope. The
Compatibility page controls Proton GE, Proton-CachyOS, DXVK-Sarek, GameMode,
Remote Play firewall access, LAN transfer firewall access, and dedicated server
firewall access. Proton GE and GameMode are on by default.

## Shortcuts and apps

The template uses `ojuny-console-shortcut` to reconcile Big Picture shortcuts
for web apps, non-Steam apps, Flatpaks, and the cast player. It writes
`~/.local/share/Steam/userdata/<id>/config/shortcuts.vdf` atomically under a
lock and does not write while Steam is running.

The Non-Steam apps page enables Vesktop and Blueman by default. RetroArch,
Moonlight, osu!lazer, PrismLauncher, and Flatpak support are opt-in. Steam grid
cover art is generated from application icons with a monogram fallback.

## Millennium theme

The desktop layer can generate a Millennium Big Picture theme when
`desktop.ojuny.console.millennium.enable` is enabled. It is off by default in
the desktop options; the template has no switch that turns it on. The theme
service writes a symlink under `~/.steam/steam/millennium/themes/ojuny-console`
and updates `~/.config/millennium/config.json` when the active theme is absent,
empty, `"default"`, or when this project's theme name changed. A user-selected
theme is preserved.

## Capture and casting

The Capture page enables a gpu-screen-recorder replay buffer by default with a
60 second buffer, saved under `~/Videos/ojuny-console`. The Casting receiver
page starts always-on receivers for AirPlay, YouTube casting, Spotify, and
Miracast when enabled, and can add a cast player shortcut to Big Picture.

## Limits

- Steam and gamescope remain upstream dependencies.
- Millennium themes depend on Steam internals and can break after a Steam
  update.
- HDR, VRR, capture, and cast receivers depend on the GPU, display, and network.
