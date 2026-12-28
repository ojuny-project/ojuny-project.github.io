---
title: Console overview
description: The living-room console template, its desktop session layer, and the draft installer.
sidebar:
  order: 1
type: explanation
audience: user
appliesTo: ojuny-console-template, ojuny-console-desktop, ojuny-console-installer
source: ~/repos/console/ojuny-console-template/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Console is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

Ojuny Console is the living-room edition of Ojuny. It boots one account straight into a gamescope wrapper around `steam -steamos -pipewire-dmabuf -gamepadui`. There is no desktop session and no desktop target.

## Repositories

- `ojuny-console-template` is the implemented template: the account, console pages, Nix settings page, apps, casting, controllers, and theme.
- `ojuny-console-desktop` is the implemented session layer: the `ojuny-console` session, dux greeter, optional Millennium theme, and shortcut reconciler.
- `ojuny-console-installer` is draft scope only. It contains a README, a draft, and no installer code or media.

## What it provides

- A single `ojuny-console` session with Steam Big Picture under gamescope.
- Auto-login to the console session, with the dux greeter when auto-login is off.
- `nix-web-gui` enabled by default on port 8787 with PAM authentication restricted to `wheel`, and `nix-connect` enabled by default for LAN discovery and management.
- Console pages for display, upscaling, input, audio, controllers, compatibility, capture, anti-cheat, web apps, non-Steam apps, phone connect, casting, Nix settings, system, mounts, and secure boot.
- Optional Millennium theme, generated Steam cover art, replay capture, cast receivers, and non-Steam app shortcuts.

## What it does not provide

- No desktop session or desktop target.
- No local GTK settings frontend. `nix-web-gui` is the settings surface.
- No installer ISO, unattended media, raw image, or first-boot pairing flow yet.
- No multi-user console mode and no DRM circumvention.

## Next

Read [installation](/console/docs/installation/), then
[sessions](/console/docs/sessions/) and [configuration](/console/docs/configuration/).
