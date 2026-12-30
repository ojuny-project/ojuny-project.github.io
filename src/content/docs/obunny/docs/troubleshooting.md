---
title: Obunny troubleshooting
description: Checks for the Obunny session, drawer, bar, and helpers.
sidebar:
  order: 6
type: how-to
audience: user
appliesTo: obunny-template, obunny-desktop
source: ~/repos/obunny/obunny-desktop/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Obunny is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## The session does not start

1. Confirm `desktop.obunny.enable = true` and rebuild.
2. Check that the `obunny` session package is installed and selected in GDM.
3. Check the Mango and session journal for a missing configured package.
4. If GDM is not wanted, set `desktop.obunny.greeter.enable = false` and use
   another display manager that discovers `obunny`.
5. For `nix run`, confirm the host has a Wayland-capable GPU and display.

## An application is missing from the drawer

1. Add the application entry to `desktop.obunny.apps` with `package`,
   `desktop`, `icon`, and `category`.
2. Rebuild and restart the session. The drawer reads only generated allowlisted
   desktop entries.
3. Confirm the desktop entry file name under `share/applications` is correct.

## The bar or notifications do not appear

- Confirm `desktop.obunny.waybar.enable` and
  `desktop.obunny.notifications.enable` are enabled.
- Rebuild and restart the session. The bar and SwayNotificationCenter start
  through Mango `exec_once`.
- Check that the generated links exist under `~/.config` and that
  `obunny-config` ran.

## Screenshots, clipboard, lock, or keyboard do nothing

Enable the matching `desktop.obunny.*` option listed in
[configuration](/obunny/docs/configuration/), rebuild, and start a new session.
The on-screen keyboard also needs compositor input-method support.

## Auto rotation does nothing

Auto rotation requires an accelerometer, iio-sensor-proxy, and wlr-randr. Check
that `desktop.obunny.rotation.enable` is on and that outputs are detected with
`wlr-randr` when `rotation.outputs` is empty.

## Theme changes do not appear

- `desktop.obunny.stylix.enable = true` applies the cupcake scheme and generated
  Dux Icons theme. Set it to `false` to leave host Stylix settings in control.
- Rebuild, then run `obunny-config` or restart the session.

## Parental controls or schedules are missing

The Obunny desktop does not implement accounts, parental controls, schedules,
or an installer. Those features have no configuration yet.
