---
title: Obunny tools
description: The Ojuny-specific tools included with Ojuny Obunny.
sidebar:
  order: 7
type: reference
audience: user
appliesTo: obunny-template, obunny-desktop
source: ~/repos/obunny/obunny-desktop/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Obunny is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

Obunny keeps the template tools for the parent account and the family desktop for the child account. The child session does not include a terminal or a package manager.

## Family desktop

### Obunny session

The child session with the app shelf, quiet bar, schedule handling, and friendly lock screen.

- [Desktop](/obunny/docs/desktop/)
- [Configuration](/obunny/docs/configuration/)
- [Repository](https://github.com/ojuny-project/obunny-desktop)

### Parent settings

The parent settings pages for the shelf, schedule, session, and recovery. They follow the same `@menu` and `@option` comment rules as the rest of Ojuny.

- [Configuration](/obunny/docs/configuration/)
- [Repository](https://github.com/ojuny-project/obunny-desktop)

## Template tools

### Setup app

`nix run .#setup` clones a fork, generates the machine modules, and offers a rebuild.

- [Installation](/obunny/docs/installation/)
- [Repository](https://github.com/ojuny-project/obunny-template)

### Check app

`nix run .#check` validates the template files, the required accounts, and the shelf declarations before an install.

- [Requirements](/obunny/docs/requirements/)
- [Troubleshooting](/obunny/docs/troubleshooting/)

## Not included

Obunny does not include `nix-web-gui`, `nix-connect`, `ojuny-patches`, a terminal in the child session, or a remote monitoring service.
