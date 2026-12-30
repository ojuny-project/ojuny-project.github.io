---
title: Obunny overview
description: The desktop session layer for the Ojuny Obunny template.
sidebar:
  order: 1
type: explanation
audience: user
appliesTo: obunny-template, obunny-desktop, obunny-installer
source: ~/repos/obunny/obunny-desktop/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Obunny is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

Ojuny Obunny is the family template. Its desktop layer is the implemented,
untested `obunny-desktop` flake: a MangoWM session with a bottom bar, an
allowlisted app drawer, notifications, and session helpers. The
`obunny-template` and `obunny-installer` repositories contain README files only
and do not publish flake outputs or install media yet.

## Repositories

- `obunny-desktop` provides the session module, generated configuration, theme,
  runner, and helper packages.
- `obunny-template` is a placeholder repository with no flake yet.
- `obunny-installer` is a placeholder repository with no installer or media yet.

## Desktop

- A single MangoWM session with a bottom waybar.
- An allowlisted app drawer built from the configured application entries.
- A notification center through SwayNotificationCenter.
- Power menu, lock screen, screenshots, clipboard history, on-screen keyboard,
  and accelerometer rotation helpers.
- Stylix theming with the `cupcake` base16 scheme and a generated Dux Icons
  theme.
- GDM login theming when the greeter option is enabled.

## Scope

`obunny-desktop` does not manage accounts, installation, parental controls, or
schedules. Those features have no implementation in the Obunny repositories
yet. The session has no terminal, package manager, or system settings app, and
it exposes only applications on its allowlist.

## Getting started

Read [installation](/obunny/docs/installation/) for the module and `nix run`
paths, and [desktop](/obunny/docs/desktop/) for session components.
