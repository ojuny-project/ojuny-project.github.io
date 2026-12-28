---
title: Home Server services
description: Core services, optional template services, and the server-modules catalogue.
sidebar:
  order: 3
type: reference
audience: operator
appliesTo: ojuny-home-server-template, ojuny-modular-server, ojuny-server-modules
source: ~/repos/homeserver/ojuny-server-modules/CATALOGUE.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Home Server is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## Core services

- **Panel and manual**: nix-web-gui on port 8787 and the web manual on port 8083.
- **Dashboard**: Glance on port 8082, with service health and links from the
  service registry.
- **DNS**: dnsmasq on port 53, always enabled.
- **Reverse proxy**: Caddy on ports 80 and 443 with generated virtual hosts.
- **Authentication**: loopback OpenLDAP on port 3893, used by Nextcloud, Grafana,
  Jellyfin, and wg-portal.
- **Device management**: nix-connect on ports 5060 and 5061.
- **Storage services**: mounts, NFS, and SFTP shares.
- **Databases and build**: PostgreSQL and MariaDB are always on in the template.
  The modular server runs Docker as an always-on engine.

## Optional template services

Docker, monitoring with Glances, Prometheus and Grafana, Pi-hole, Nextcloud,
Collabora Office, CVE scanning, Hydra and cache discovery, the media stack with
qBittorrent, Prowlarr, Bazarr, Radarr, Sonarr, Lidarr, Jellyfin, and Seerr, NFS
and SFTP shares, wg-portal, and restic backup. Most are off until enabled from
their pages. Media rescan is on by default in the template.

## Server modules

The modular server installs optional services from module repositories. The
canonical `ojuny-server-modules` catalogue contains:

- Services: `cve`, `databases`, `hydra`, `media-stack`, `media-downloads`,
  `media-movies`, `media-shows`, `media-music`, `media-jellyfin`,
  `media-rescan`, `monitoring`, `nextcloud`, `office`, `pihole`.
- Reusable: `nginx`.
- Meta: `media`, which installs its member pages.

Dependencies are resolved automatically: Nextcloud needs Databases, Office needs
Nextcloud, the media pages need `media-stack`, and media rescan needs the media
pages. Install a module from the Server modules page or the CLI; the page lands
under `modules/server/` and is staged with `git add`.

## Not provided

No AdGuard Home, OnlyOffice, or Samba shares. The modular server has no backup
pages by design. There is no arbitrary repository URL field; a server-modules
repository is added as a flake input.
