---
title: Home Server requirements
description: Architecture, software, network, and storage needs.
sidebar:
  order: 7
type: reference
audience: user
appliesTo: ojuny-home-server-template, ojuny-modular-server, ojuny-home-server-installer
source: ~/repos/homeserver/ojuny-modular-server/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Home Server is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## Server

- `x86_64-linux`.
- NixOS with `nix-command` and `flakes` enabled.
- `git` on `PATH`.
- A fork or clone of the template or modular server for the target machine.
- At least one server-modules flake input for the modular server, defaulting to
  `github:ojuny-project/ojuny-server-modules`.

The repositories do not state a minimum CPU, RAM, or disk size. Size the machine
for the services you enable and the storage you want to keep.

## Network

- A wired connection for the first boot is recommended.
- A trusted LAN for `nix-web-gui` on port 8787, DNS on port 53, and the reverse
  proxy on ports 80 and 443.
- An internal DNS record or stable address for the server.
- Port forwarding only when the VPN is expected to accept connections from
  outside the LAN.

## Storage

- A system disk for NixOS and the server configuration.
- Enough data storage for media, shares, and backups.
- No pool or RAID management is included; the disk layout is chosen outside the
  server templates.

## Panel access

A browser on the trusted LAN for `nix-web-gui`. Authentication uses a system
account in the `wheel` group through PAM.

## Installer

The home server installer repository contains a design draft only. It describes an
appliance with attended, unattended, and raw image media; none of those images
exists yet.
