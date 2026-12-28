---
title: Console tools
description: The Ojuny-specific tools included with Ojuny Console.
sidebar:
  order: 9
type: reference
audience: user
appliesTo: ojuny-console-template, ojuny-console-desktop
source: ~/repos/console/ojuny-console-template/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Console is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## Settings and management

### nix-web-gui

The browser settings panel for the console. It is enabled by default on
`0.0.0.0:8787` with PAM authentication restricted to `wheel`.

- [Configuration](/console/docs/configuration/)
- [Requirements](/console/docs/requirements/)

### nix-connect

LAN discovery, pairing, install, and update service. It is enabled by default
with its info and control ports opened on the LAN.

- [Nix settings options](/console/docs/configuration/)

### ojuny

The main command-line tool installed system-wide, with `ojuny-patches-cli` and
`ojuny-manual`.

- [ojuny CLI](/cli/ojuny/)
- [ojuny-patches CLI](/cli/ojuny-patches/)

## Session tools

### ojuny-console-session

The gamescope wrapper that launches Steam Big Picture. It is installed by the
desktop layer and used by the `ojuny-console` session entry.

- [Sessions](/console/docs/sessions/)
- [Repository](https://github.com/ojuny-project/ojuny-console-desktop)

### ojuny-console-shortcut

Reconciles Big Picture shortcuts for web apps, non-Steam apps, Flatpaks, and the
cast player in `shortcuts.vdf`.

- [Steam](/console/docs/steam/)

### Capture and cast helpers

`ojuny-console-save-replay` and `ojuny-console-screenshot` save captures.
`ojuny-console-cast-manager`, `ojuny-console-uxplay`, `ojuny-console-yt-cast`,
and `ojuny-console-miracast-check` drive the casting receivers.

- [Steam](/console/docs/steam/)

### Template apps

`setup`, `check`, `ci`, `generate-hw`, `generate-user`, `create-new-system`,
`prepare-repo`, `regenerate-hardware`, and `ojuny-bootorder` are the template
apps for provisioning and validation.

- [Installation](/console/docs/installation/)
- [Repository](https://github.com/ojuny-project/ojuny-console-template)

## Not included

There is no local GTK controller settings frontend, no `nix-settings-gui`,
`nix-shell-gui`, or `simple-nix-update-gui` in the template, and no installer
media yet.
