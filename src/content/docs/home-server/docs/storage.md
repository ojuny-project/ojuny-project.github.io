---
title: Home Server storage
description: Mounts, NFS and SFTP shares, databases, and backup.
sidebar:
  order: 4
type: reference
audience: operator
appliesTo: ojuny-home-server-template, ojuny-modular-server, ojuny-home-server-installer
source: ~/repos/homeserver/ojuny-home-server-template/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Home Server is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## Mounts and media

The template and modular server provide an extra filesystems mount page. The
mount options reject network filesystems on `/nix`, the PostgreSQL store, and
the Hydra store. Storage is mounted from the host's own disks; there is no pool
creation, RAID, ZFS, or Gluster management in either repository.

## Shares

- **NFS**: exports are declared with paths and client rules. NFS is off by
  default.
- **SFTP**: a chroot share under `/srv/share` is available and off by default.
- There is no Samba or SMB share implementation in the current source.

Mounts and shares are enabled from their pages. No client mount patch is
generated automatically in the current repositories.

## Databases

The template provides PostgreSQL and MariaDB pages and runs both services by
default. The modular server has a `databases` module in the server-modules
catalogue that provides shared PostgreSQL and MariaDB instances for other
modules.

## Backup

The template has restic backup pages:

- The server backup target defaults to `/var/lib/ojuny/restic` with a generated
  password file under `/var/lib/ojuny/`.
- The default schedule is daily with a random delay; retention defaults are
  seven daily, four weekly, and six monthly copies.
- The default paths are `/etc` and `/var/lib/ojuny`, with exclusions for the
  restic repository and `.cache` directories.
- A client restic REST endpoint is available on port 8000.

The modular server has no backup modules and no `ojuny.backup` option by design.
There are no per-share snapshots or snapshot policies in the current template.

## Disk health and recovery

SMART monitoring through smartd and weekly fstrim are enabled by default in the
template. A failed disk is not automatically recovered, and there is no disk
replacement flow or factory reset yet.

## Monitoring

Glances, Prometheus, Grafana, node exporter, and blackbox exporter can be enabled
from the Monitoring page. Grafana authenticates through LDAP. Default ports are
Glances 61208, Prometheus 9090, Grafana 3002, node exporter 9101, and blackbox
exporter 9116.
