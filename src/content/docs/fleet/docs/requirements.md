---
title: Fleet requirements
description: The hardware, network, storage, and account assumptions in the draft.
sidebar:
  order: 7
type: reference
audience: user
appliesTo: ojuny-fleet-controller, ojuny-fleet-manager
source: ~/repos/fleet/ojuny-fleet-controller/DRAFT.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Fleet is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

The Fleet repositories are draft scope only. These are the assumptions stated in
the drafts, not tested requirements.

## Host assumptions

- A headless server host for the controller.
- A trusted LAN for the controller and endpoints.
- A VPN path for endpoint connectivity, with a documented forwarded port only
  when the chosen VPN requires one.
- Disk for the fleet cache, home backups, and install media.
- Internal DNS or stable addresses for controller services.

## Network assumptions

- Endpoints reach the controller over the VPN; the controller deploys over that
  VPN address.
- The reverse proxy terminates TLS with a controller-generated CA.
- Firewall defaults deny inbound traffic except the documented service ports.
- The draft prefers a closed-port setup.

## Storage assumptions

- NFS shares with device-level and user-level access.
- Centralized incremental backup of endpoint home directories, excluding hidden
  state directories, with retention and scope policies.
- Shared cache through Hydra and nix-serve-ng.

## Account assumptions

- Accounts, groups, and roles declared in Nix.
- Roles for administrator, operator, auditor, and read-only.
- Secrets stored outside the Nix store.

## Open assumptions

Architecture (`x86_64-linux`) is not stated in the Fleet drafts. The VPN
technology, secrets backend, repository shape, and whether a Git host is
mandatory are open questions. No minimum hardware sizing is documented.
