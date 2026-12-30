---
title: Home Server tools
description: The Ojuny-specific tools included with Ojuny Home Server.
sidebar:
  order: 9
type: reference
audience: user
appliesTo: ojuny-home-server-template, ojuny-modular-server, ojuny-server-modules
source: ~/repos/homeserver/ojuny-modular-server/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Home Server is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## Server tools

### nix-web-gui

The web panel for both server shapes. Template pages cover the full service
stack; the modular server adds the Server modules page.

- [Configuration](/home-server/docs/configuration/)
- [Repository](https://github.com/ojuny-project/nix-web-gui)

### nix-connect

LAN discovery, pairing, install, and update service. It is enabled by default on
both servers.

- [Installation](/home-server/docs/installation/)

### server-modules

The CLI and settings widget for server modules. It lists, shows, previews,
installs, ensures, reinstalls, and removes module pages from locked inputs, and
checks for version drift.

- [Services](/home-server/docs/services/)
- [Repository](https://github.com/ojuny-project/ojuny-server-modules)

### ojuny and ojuny-patches

`ojuny-cli` is installed on both servers. The template also installs
`ojuny-patches-cli`; the modular server ships `server-modules` instead.

- [ojuny CLI](/cli/ojuny/)
- [ojuny-patches CLI](/cli/ojuny-patches/)

### ojuny-server and ojuny-cli helpers

The template installs `ojuny-server` helpers for Pi-hole, media, Grafana,
qBittorrent, LDAP, and Nextcloud passwords. The modular server installs
`ojuny-server` for account and service helpers.

## Template apps

Both server repositories expose `setup`, `check`, `generate-hw`, `generate-user`,
`create-new-system`, `prepare-repo`, and `regenerate-hardware`.

- [Installation](/home-server/docs/installation/)
- [Template repository](https://github.com/ojuny-project/ojuny-home-server-template)
- [Modular repository](https://github.com/ojuny-project/ojuny-modular-server)

## Not included

There is no appliance installer, first-run wizard, pool creation, factory
reset, Samba share management, or backup module in the modular server. The
`ojuny-home-server-installer` contains a design draft only and has no code yet.
