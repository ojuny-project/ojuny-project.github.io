---
title: Home Server troubleshooting
description: What to check when the panel, a service, or a module fails.
sidebar:
  order: 8
type: how-to
audience: operator
appliesTo: ojuny-home-server-template, ojuny-modular-server, ojuny-server-modules
source: ~/repos/homeserver/ojuny-home-server-template/docs/troubleshooting.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Home Server is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## The panel is unreachable

- Confirm the server is on the LAN and `nix-web-gui` is running on port 8787.
- Sign in with a system account in the `wheel` group. The panel uses PAM, not a
  separate appliance token or password.
- There is no first-run setup token and no separate panel recovery mode.

## A service is not running

1. Check that the service page has the service enabled and that the last
   rebuild succeeded.
2. On the modular server, confirm the source repository is enabled and locked
   and the module page exists under `modules/00-modules/`.
3. Check the service unit and its journal on the host.
4. Check DNS and the Caddy virtual host if the service is reached by name.

## A server module install fails

- The repository must be a flake input and locked. Enable it on the Server
  modules page unless it is the canonical registry.
- Required repositories must be present and enabled; dependencies are installed
  automatically when available.
- The CLI never clones a repository and needs no network access; it reads the
  generated manifest.
- Run `server-modules check` to find stale pages, missing repositories, and
  pages whose backend version changed.

## Removing a module is refused

Disable the service on its page and rebuild first. The CLI refuses to remove a
page while its enable assignment is true or while another installed page
depends on it. Meta modules are removed by removing their member pages.

## DNS or the proxy misbehaves

dnsmasq on port 53 and Caddy on ports 80 and 443 are core services in both
servers. Check the Network pages and the generated virtual hosts. Internal
names use the `lan` domain by default.

## Backup fails

Backup exists in the home server template only. Check the backup target path,
the generated password file, the schedule, and the restic service journal. The
modular server has no backup modules.

## Recovery

Switch to the previous NixOS generation from the boot menu or SSH:

```sh
sudo nixos-rebuild switch --rollback
```

Fix the flake before the next rebuild. See [recovery](/home-server/docs/recovery/).
