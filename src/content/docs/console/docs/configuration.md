---
title: Console configuration
description: The console settings pages in nix-web-gui and the options behind them.
sidebar:
  order: 6
type: reference
audience: operator
appliesTo: ojuny-console-template, ojuny-console-desktop
source: ~/repos/console/ojuny-console-template/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Console is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

The console template exposes its settings through `@menu` pages. `nix-web-gui`
reads them and edits the annotated assignments in the flake. Save and let the
rebuild apply the change.

## Pages

- **Console**: auto-login and the recovery command. The session itself is always
  enabled.
- **Display**: gamescope resolution, refresh rate, HDR, VRR, framerate limit,
  orientation, fullscreen behavior, scaling, and quality options.
- **Upscaling**: scaler, filter, FSR, NIS, SGSR, and sharpness.
- **Input**: gamescope touch mode, XKB keyboard layout, mouse sensitivity, and
  cursor behavior.
- **Audio**: PipeWire, sample rate, quantum, JACK, and the selected sink and
  channel layout.
- **Controllers**: Steam controller support, xpadneo, Steam Input on Wayland,
  and extra udev rules.
- **Theme**: Stylix palette, polarity, and wallpaper preset.
- **Compatibility**: Proton GE, Proton-CachyOS, DXVK-Sarek, GameMode, and
  firewall entries for Remote Play, LAN transfers, and servers.
- **Capture**: replay buffer, buffer length, save directory, and screenshot or
  replay commands.
- **Anti-cheat**: runtime preparation, user namespaces, 32-bit graphics, map
  count, EACv2 specialisation, and Proton logging.
- **Applications**: Installed applications, Web apps, Non-Steam apps, Phone
  connect, and Casting receiver.
- **Nix settings**: nix-connect, nix-web-gui, LAN cache, and Nix daemon
  settings. The panel and nix-connect are on by default.
- **System**: System, Networking, Bluetooth, Graphics, Hardware profile, Power,
  Mounts, and Secure Boot.

## Desktop options

The session layer declares its options under `desktop.ojuny.console.*`:

- `enable`, `session.name`, `steamArgs`, `extraGamescopeArgs`,
  `recoveryCommand`, `autoLogin.enable`, and `autoLogin.user`.
- `steam.*` for the Steam package, extra arguments, compatibility packages, and
  Remote Play.
- `display.*` for HDR, VRR, resolution, refresh, scaler, filter, sharpness,
  framerate limit, fullscreen, orientation, and HDR ITM settings.
- `audio.sink` and `audio.channelLayout`.
- `input.*` for `steamHardware`, udev rules, touch mode, XKB settings, mouse
  sensitivity, cursor grab, and extest.
- `power.*` for idle action, idle delay, and the lid switch.
- `millennium.*` for the optional theme.

## What is not a setting

There is no `settings.*` frontend namespace and no `shortcut.*` background
service option. The removed GTK frontend and its options are not part of the
current module. There is no desktop-target option either.

## Apply a change

Save from the panel, or edit the flake and rebuild:

```sh
nix flake check
sudo nixos-rebuild boot --flake ~/repos/nix-flake#ojuny
```
