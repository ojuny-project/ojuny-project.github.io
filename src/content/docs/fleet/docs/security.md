---
title: Fleet security
description: Planned accounts, roles, audit, network boundaries, and trust model.
sidebar:
  order: 6
type: reference
audience: operator
appliesTo: ojuny-fleet-controller, ojuny-fleet-manager
source: ~/repos/fleet/ojuny-fleet-controller/DRAFT.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Fleet is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

All security behavior described here is draft scope. No controller, manager, or
endpoint code exists.

## Planned accounts and roles

Accounts, groups, and roles are declared in Nix and deployed with the controller
configuration. The draft names administrator, operator, auditor, and read-only
roles. There is no SSO, LDAP, or Kerberos dependency. Secrets for VPN, cache
signing, and deployment are stored outside the Nix store.

## Planned network boundary

- Endpoints connect out to the controller over the VPN.
- The controller deploys over the VPN address.
- The design prefers a closed-port setup; any required forwarded port must be
  documented per deployment.
- Internal DNS resolves controller services for endpoints.
- The reverse proxy terminates TLS with a controller-generated CA.
- The firewall defaults to deny inbound traffic except documented service ports.

## Planned audit

Every write, build, deployment, and login is audited. The manager hides secrets
from the browser, logs, and diffs, and offers a read-only review mode. Endpoint
actions require an explicit role.

## Planned manager controls

OFM reuses the `nix-settings-gui` backend and its option-shape limitations. Saves
are all-or-nothing and rejected saves leave the working tree unchanged. A page
never edits outside the managed configuration root, and conflicts are never
merged automatically.

## Trust boundary

Fleet does not manage Ojuny Pro, Console, or Home Server installations. It
deploys its own integrated endpoint template. There is no Windows endpoint
management and no public multi-tenant service.

## Open questions

The secrets backend, account declaration and rotation, VPN technology, and
whether policies evaluate on the controller or endpoint remain unresolved.
