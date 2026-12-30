---
title: Home Server overview
description: The home server template, the modular server base, and the server-modules registry.
sidebar:
  order: 1
type: explanation
audience: user
appliesTo: ojuny-home-server-template, ojuny-modular-server, ojuny-server-modules, ojuny-home-server-installer
source: ~/repos/homeserver/ojuny-modular-server/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Home Server is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

Ojuny Home Server is the headless server line. It has two implemented shapes and one draft repository:

- `ojuny-home-server-template` is a forkable NixOS server flake with the full optional stack: backup, databases, media, Hydra, and service pages.
- `ojuny-modular-server` is the newer base server. It keeps the panel, dashboard, manual, theme, DNS, Caddy, LDAP, nix-connect, and mounts, turns Docker on as the engine, and installs optional services as thin pages from server-modules repositories.
- `ojuny-server-modules` is the canonical module registry and engine: metadata, page templates, backend factories, catalogue, and the `server-modules` CLI.
- `ojuny-home-server-installer` contains README and draft files only. No installer code exists yet.

## Base services

Both server shapes start `nix-web-gui` as the web panel, Glance as the
dashboard, a web manual, dnsmasq on port 53, Caddy as the reverse proxy,
loopback OpenLDAP for service authentication, and nix-connect. The template also
starts PostgreSQL and MariaDB; the modular server starts Docker instead.

## Web panel

`nix-web-gui` edits `@menu` pages and `@option` assignments in the flake. The
panel binds on port 8787 with PAM authentication restricted to `wheel`. Saving
updates the flake; a rebuild applies the change.

## What is not built

There is no appliance ISO or raw disk image, no first-run browser wizard, no
panel token, no pool creation, no factory reset, and no disk replacement flow.
The draft installer describes those as intended future work.

## Limits

One server, no high-availability cluster, no RAID/ZFS/Gluster pool management,
no Samba shares, no public multi-tenant hosting, and no automatic VPN port
forwarding.

## Next

Read [installation](/home-server/docs/installation/), then
[services](/home-server/docs/services/) and [configuration](/home-server/docs/configuration/).
