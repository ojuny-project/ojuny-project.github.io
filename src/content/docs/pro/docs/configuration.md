---
title: Pro configuration
description: The desktop.ojuny.pro options shared by the NixOS and Home Manager modules.
sidebar:
  order: 3
type: reference
audience: operator
appliesTo: ojuny-pro-template, ojuny-pro-desktop
source: ~/repos/pro/ojuny-pro-desktop/docs/options.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Pro is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

The Pro desktop module exposes one shared option tree under `desktop.ojuny.pro.*`
for both the NixOS and Home Manager modules. The complete option list and
defaults are in `ojuny-pro-desktop/docs/options.md`.

## Top level

- `desktop.ojuny.pro.enable` (bool, default `false`) enables the session.
- `desktop.ojuny.pro.preset` selects `default`, `windows-like`, or `macos-like`.

## Layout and keybindings

- `layout.dock.*` controls the dock: enable, position, and auto-hide.
- `layout.panel.*` controls the dash-to-panel panel: enable, position,
  application menu, and taskbar window list.
- `layout.overview.hotCorner` controls the top-left hot corner.
- `layout.workspaces.dynamic` switches between dynamic and fixed workspaces.
- `keybindings.preset` overrides the keybinding preset independently of the
  layout preset.

`null` values follow the selected layout preset. Explicit values override it.

## Display, theme, and wallpaper

- `gdm.enable` and `gdm.wayland` control GDM and its Wayland backend.
- `theme.accentColor`, `theme.colorScheme`, fonts, cursor theme, and cursor size
  control the GNOME appearance.
- `wallpaper.preset` chooses one of `default`, `floyd`, `stripes`, `waves`,
  `abstract`, `retro`, `logo`, or `city`.
- `wallpaper.image` overrides the bundled wallpaper with a path.
- `stylix.enable` enables the Stylix Google Dark defaults and recolors the
  wallpaper with the active palette.

## Extensions and applications

- `extensions.enable` and `extensions.disable` add or remove reviewed extension
  IDs from the preset.
- `extensions.settings` sets per-extension dconf values keyed by allowlisted ID.
- `defaultApps` installs desktop application packages for the session.
- `defaultBrowser` installs a browser package for the session.

## Screen and accessibility

- `screenLock.enable` and `screenLock.delay` control automatic locking.
- `screenBlank.delay` sets idle screen blanking in seconds.
- `animations.enable` toggles GNOME animations.
- `accessibility.largeText` enables large text.
- `accessibility.alwaysShowScrollbars` always shows scrollbars.

## Template settings pages

`ojuny-pro-template` does not contain any settings pages or flake modules yet.
Use the flake options above directly with `ojuny-pro-desktop`.
