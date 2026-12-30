---
title: Obunny desktop
description: The MangoWM session, bottom bar, app drawer, notifications, and helpers.
sidebar:
  order: 3
type: explanation
audience: user
appliesTo: obunny-template, obunny-desktop
source: ~/repos/obunny/obunny-desktop/DESIGN.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Obunny is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

The Obunny desktop is one MangoWM session. Its generated configuration uses the
active Stylix palette for the window manager, bar, drawer, notifications, lock
screen, power menu, screenshot tool, and clipboard picker.

## Session

- Mango uses one tag, monocle layout, no borders or gaps, and reserves the bar
  area.
- Default binds: `Super+Tab` toggles overview, `Super+Q` closes the focused
  window, and `Super+Shift+Escape` quits. No terminal bind is installed.
- `obunny-config --links-only` links the generated files into `~/.config`
  before Mango starts.

## Bottom bar

Waybar runs at the bottom of the screen. The left side shows the clock, the
center contains overview, app drawer, keyboard, power, screenshot, and
close-application buttons, and the right side has the notification button.

## App drawer and icons

`obunny-drawer` runs nwg-drawer against a generated data directory containing
only the allowlisted application entries, the Dux Icons theme, Adwaita, and
hicolor. The drawer hides file search. Tile colors come from the application
category and palette.

## Notifications and session helpers

- SwayNotificationCenter runs as notification daemon and center. The bar button
  toggles the center; right click toggles do not disturb.
- The power menu uses wlogout.
- The lock screen uses gtklock through `obunny-lock`.
- Clipboard history uses cliphist, wl-clipboard, wl-clip-persist, and a wofi
  picker.
- Screenshots use `obunny-screenshot` with slurp, grim, and satty.
- The on-screen keyboard runs `obunny-osk` with wvkbd and palette colors.
- Auto rotation runs `obunny-rotation` with iio-sensor-proxy and wlr-randr.

## Limits

- The session has no terminal, package manager, or system settings application.
- Only allowlisted applications appear in the drawer.
- `nix run` starts the compositor, bar, and helpers only. It does not start GDM,
  portals, per-user system services, or the polkit daemon.
- Auto rotation requires an accelerometer. The on-screen keyboard depends on
  compositor input-method support.
- GDM theming uses the generated dconf profile, GTK theme, and icon theme. It
  does not replace GNOME Shell.
