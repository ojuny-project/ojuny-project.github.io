---
title: Obunny configuration
description: The desktop.obunny options and generated session behavior.
sidebar:
  order: 4
type: reference
audience: operator
appliesTo: obunny-template, obunny-desktop
source: ~/repos/obunny/obunny-desktop/options.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Obunny is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

All options live under `desktop.obunny.*`. The full list and defaults are in
`obunny-desktop/options.md`.

## Session and apps

- `desktop.obunny.enable` (bool, default `false`) enables the module.
- `desktop.obunny.apps` is the allowlisted application list. Each entry has
  `package`, `desktop`, `icon`, and `category`.
- `desktop.obunny.greeter.enable` (bool, default `true`) enables GDM and its
  themed login screen.
- `desktop.obunny.gnomeApps.enable` (bool, default `true`) adds the basic GNOME
  application set to the allowlist and sets MIME defaults for directories and
  plain text.
- `desktop.obunny.stylix.enable` (bool, default `true`) applies the Obunny
  Stylix defaults and generated Dux Icons theme.

Application categories are `stop`, `session`, `learn`, `view`, `tools`, `edit`,
`play`, `other`.

## Bar, notifications, and drawer

- `waybar.enable` starts the bottom bar.
- `notifications.enable` starts SwayNotificationCenter.
- `drawer.enable` enables the app drawer.
- `drawer.columns` sets the drawer icon column count, default `6`.
- `drawer.iconSize` sets the icon size in pixels, default `64`.

## Session helpers

- `powerMenu.enable` enables the power menu.
- `lock.enable` enables the lock screen.
- `screenshot.enable` enables screenshot capture.
- `clipboard.enable` enables clipboard history.
- `osk.enable` enables the on-screen keyboard.
- `rotation.enable` enables auto rotation and the iio sensor service.
- `rotation.outputs` lists outputs for rotation; an empty list detects outputs
  with wlr-randr.

## Theme

With `stylix.enable = true`, the module sets the `cupcake` base16 scheme, light
polarity, Nunito fonts, and the generated Dux Icons theme. Disabling it leaves
the host Stylix theme in control.

## Template settings

`obunny-template` has no settings pages or option declarations yet. Edit the
flake options above directly.
