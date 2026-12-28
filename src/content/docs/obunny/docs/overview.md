---
title: Obunny overview
description: The family edition of Ojuny for kids, managed by parents.
sidebar:
  order: 1
type: explanation
audience: user
appliesTo: obunny-template, obunny-desktop, obunny-installer
source: ~/repos/obunny/obunny-template/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Obunny is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

Ojuny Obunny is the family edition of Ojuny. It gives a child a calm desktop with a single app shelf, and gives the parent a normal Ojuny flake that holds the allowed applications, the session rules, and the update path.

The product is split into three repositories, like the other Ojuny variants:

- `obunny-template` is the forkable NixOS flake, with the generated hardware, host, and user modules.
- `obunny-desktop` is the desktop layer: the kid session, the app shelf, the wallpaper and theme, and the parent settings pages.
- `obunny-installer` is the install media that creates the parent and child accounts.

The repositories currently contain placeholder README files only. The desktop, installer, options, and account flow described in these pages are extrapolated placeholder scope for the unreleased family product.

## Who it is for

Obunny is for a household computer used by children, where a parent remains the administrator. The child sees a simple launcher, the parent keeps the terminal, updates, and package changes behind their own account.

It is not a parental-control service and it has no cloud account. The rules live in the flake on the machine, and the machine keeps working without a network.

## What it keeps from Ojuny

- The same template contract and generated module paths as the core.
- Hardened setup and check apps, so an install works without handing the machine to a vendor.
- The same patch interface and settings GUI shape for the parent account.
- The same base16 theming system, with a warm default palette shared by this page and the desktop.

## What it changes

- A kid profile opens into a dedicated session instead of a general desktop.
- The app shelf is built from a reviewed allowlist, not every installed package.
- Session and schedule rules are written in Nix and edited from the parent page.
- The child session exposes no terminal, no system settings, and no remote listener.

## Next

Read [installation](/obunny/docs/installation/) first, then the
[desktop](/obunny/docs/desktop/) and [configuration](/obunny/docs/configuration/).
