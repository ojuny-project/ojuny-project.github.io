---
title: Pro GNOME presets
description: The default, Windows-like, and macOS-like Pro layout presets.
sidebar:
  order: 4
type: explanation
audience: user
appliesTo: ojuny-pro-template, ojuny-pro-desktop
source: ~/repos/pro/ojuny-pro-desktop/docs/presets.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Pro is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

All three presets use nine workspaces with `<Super>1` through `<Super>9`
switching workspaces. Select a preset with `desktop.ojuny.pro.preset`, then
rebuild.

## default

Stock GNOME layout with Ojuny Pro branding and Google Dark defaults.

- No preset extensions.
- Hot corner enabled; dynamic workspaces off.
- Keybindings use `<Super>Tab` for application switching, `<Alt>Tab` for
  windows, `<Alt>F4` to close, `<Super>Up` and `<Super>Down` to maximize and
  unmaximize, and `<Super>` for overview.

## windows-like

Bottom panel with a Windows-style Start menu and taskbar window list.

- Extensions: `dash-to-panel` and `arcmenu`.
- Hot corner off; fixed workspaces.
- ArcMenu opens a Windows-style launcher with pinned and frequent apps, an
  update notifier, and the Start button on the left.
- Keybindings cover window switching, `<Super>d` for show desktop, tiling with
  `<Super>Left` and `<Super>Right`, and `<Super>Tab` for overview.

## macos-like

Top status bar with Activities hidden, a fixed bottom dock, and a Spotlight-style
runner.

- Extensions: `dash-to-dock`, `arcmenu`, and `just-perfection`.
- Hot corner off; fixed workspaces.
- ArcMenu opens as a standalone runner on `<Super>space` with list results.
- Just Perfection hides Activities and moves the clock to the right.
- Keybindings include `<Super>Tab` for applications, `<Alt>Tab` for windows,
  `<Super>grave` for window groups, `<Super>w` to close, `<Super>m` to minimize,
  `<Ctrl><Super>Left` and `<Ctrl><Super>Right` for workspaces, and `<Super>` for
  overview.

## Changing a preset

Run the preset without installing it:

```sh
nix run github:ojuny-project/ojuny-pro-desktop#windows-like
nix run github:ojuny-project/ojuny-pro-desktop#macos-like
```

With the NixOS or Home Manager module, set `desktop.ojuny.pro.preset` and
rebuild. Presets change layout, keybindings, and the reviewed extension set.
They do not change accounts, the application list, or the installed security
services.
