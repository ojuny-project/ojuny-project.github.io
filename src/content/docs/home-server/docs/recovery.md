---
title: Home Server recovery
description: Generation rollback, module recovery, and what is not implemented.
sidebar:
  order: 5
type: how-to
audience: operator
appliesTo: ojuny-home-server-template, ojuny-modular-server
source: ~/repos/homeserver/ojuny-home-server-template/docs/recovery.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Home Server is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## Panel and SSH

The web panel and SSH are separate system services. If the panel fails to start,
SSH on the trusted LAN can still inspect the host and switch to the previous
generation. There is no separate "panel recovery mode" switch that starts only
the panel and SSH.

## Generation rollback

Every rebuild creates a NixOS generation. If a change breaks a service:

1. Sign in over SSH or the local console.
2. List generations with `nixos-rebuild list-generations` or the boot menu.
3. Switch back to the previous working generation.

The flake still holds the broken change, so fix the flake before the next
rebuild.

## Module recovery

On the modular server, a module page that drifts from its locked repository is
reported by `server-modules check`. If a page is broken:

1. Disable the service on its page and rebuild.
2. Remove or reinstall the page with `server-modules remove` or
   `server-modules reinstall`.
3. Rebuild again.

Removing a module repository input while pages from it remain fails evaluation.
Remove the pages first, then delete the input and lock the flake.

## Backup restore

In the template, restore from restic with:

```sh
restic -r /var/lib/ojuny/restic restore latest --target /
```

The backup covers the configured server paths and database dumps, not
per-share snapshots. The modular server has no backup implementation.

## Not implemented

- No factory reset that reinstalls the system.
- No disk replacement flow that preserves data disks.
- No first-run wizard that rebuilds a pool or share.
- No automatic recovery from a failed disk.

## Next

Read [storage](/home-server/docs/storage/) and
[troubleshooting](/home-server/docs/troubleshooting/).
