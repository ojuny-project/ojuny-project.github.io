---
title: Obunny tools
description: Desktop helpers and flake outputs included with the Obunny desktop.
sidebar:
  order: 7
type: reference
audience: user
appliesTo: obunny-template, obunny-desktop
source: ~/repos/obunny/obunny-desktop/DESIGN.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Obunny is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## Desktop helpers

- `obunny-config` links the generated session configuration into the user
  config directory. The NixOS module runs it as a user oneshot service.
- `obunny-drawer` runs nwg-drawer with the allowlisted application data
  directory.
- `obunny-lock` starts the gtklock lock screen with the generated style.
- `obunny-screenshot` starts slurp, grim, and satty for capture and annotation.
- `obunny-clipboard` opens the clipboard history picker.
- `obunny-osk` starts wvkbd with the generated palette colors.
- `obunny-rotation` rotates outputs with iio-sensor-proxy and wlr-randr.

## Flake outputs

- `nixosModules.default` and `nixosModules.obunny-desktop`: the NixOS module.
- `nixosModules.obunny-desktop-options`: the shared option module.
- `nixosModules.obunny-desktop-base`: the module without Stylix for hosts that
  import Stylix separately.
- `packages.default` and `packages.obunny-desktop`: the `nix run` session runner.

## Not included

The desktop layer does not include `nix-web-gui`, `nix-connect`,
`ojuny-patches`, a terminal in the session, template setup apps, or an
installer. `obunny-template` and `obunny-installer` contain README files only.
