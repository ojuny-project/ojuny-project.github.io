---
title: Home Server configuration
description: How the web panel edits the flake and what the pages control.
sidebar:
  order: 6
type: reference
audience: operator
appliesTo: ojuny-home-server-template, ojuny-modular-server
source: ~/repos/homeserver/ojuny-home-server-template/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Home Server is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## The panel edits the flake

`nix-web-gui` reads the `@menu` and `@option` annotations in the server modules
and writes changed assignments back into the Nix files. The flake remains the
source of truth. Closing the page does not change the running system; the
rebuild applies saved edits.

## Template pages

- Users, shared user settings, and service accounts.
- Core system, updates, panel, dashboard, and theme.
- Services: Docker, monitoring, Nextcloud, Collabora Office, Pi-hole, CVE, and
  media services.
- Storage: mounts, shares, and databases.
- Network: interface, firewall, DNS, reverse proxy, and wg-portal VPN.
- Media: downloads, stack, movies, shows, music, Jellyfin, and rescan.
- Build: Hydra and cache discovery.
- Backup: target, schedule, retention, and exclusions.
- Extra daemons.

## Modular server pages

- Users and shared user settings.
- Core system, panel, dashboard, theme, manual, and nix-connect.
- Mounts, shares, and NFS.
- Network, firewall, DNS, reverse proxy, and VPN.
- Cache discovery.
- Server modules.

The modular server has no database, backup, services, media, or Hydra pages in
the base; those arrive as module pages installed under `modules/00-modules/`.

## LDAP and authentication

Both servers run OpenLDAP on loopback for service authentication. Nextcloud,
Grafana, Jellyfin, and wg-portal use it. The web panel and SSH authenticate
against system accounts through PAM. There is no web SSO or Kerberos.

## Dashboard

Glance lists the services registered in `ojuny.services` with links and health
checks. It does not render storage, network, or backup summaries from the panel.

## Apply a change

Save in the panel or edit the flake, then rebuild:

```sh
sudo nixos-rebuild boot --flake ~/repos/nix-flake#ojuny
```

## Server module configuration

A module repository is a flake input with a `serverModules.repository.<name>`
output. Enable the repository and set priorities on the Server modules page,
then install or remove module pages with the widget or the `server-modules`
CLI. Configuration changes never rewrite installed pages; use `reinstall` after
confirming the overwrite.
