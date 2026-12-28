---
title: Fleet controller
description: The planned OFC host, shared services, and deployment engine.
sidebar:
  order: 2
type: explanation
audience: user
appliesTo: ojuny-fleet-controller
source: ~/repos/fleet/ojuny-fleet-controller/DRAFT.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Fleet is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## Status

Draft scope only. `ojuny-fleet-controller` has no flake, modules, server,
tests, or docs directory beyond the draft.

## Planned repository layout

```text
flake.nix
flake.lock
modules/
  fleet/
  ofm/
  vpn/
  cache/
  storage/
  dns/
  deploy/
  endpoint/
  auth/
  audit/
  images/
docs/
tests/
```

## Planned services

- The fleet controller service owns the managed configuration tree, policy
  evaluation, and deployment queue.
- OFM is served behind the internal reverse proxy.
- A VPN keeps endpoints reachable without inbound ports where possible.
- Hydra and nix-serve-ng form the fleet binary cache.
- NFS shares, centralized incremental backup, internal DNS, and an HTTP proxy
  provide shared services.
- An optional Git host stores the managed flake and endpoint repositories.
- The deployment engine builds and pushes with deploy-rs and provisions fresh
  machines with nixos-anywhere.
- An install media builder produces pre-addressed live ISOs for concurrent
  deployments, with USB retargeting instead of reflashing.

## Planned accounts and audit

Accounts, groups, and roles are declared in Nix: administrator, operator,
auditor, and read-only. Every write, build, deployment, and login is audited.
Secrets stay outside the Nix store. There is no SSO, LDAP, or Kerberos
dependency.

## Planned tests

The draft lists VM and service checks for evaluation, service startup, endpoint
enrollment, failed deployment rollback, cache serving, backup restore, queue and
audit survival across restart, and generated ISO targeting. None exist.

## Open questions

VPN technology, account declaration and rotation, secrets backend, repository
shape, backup transport, Git host necessity, and controller upgrades while
endpoints stay enrolled remain open.
