---
title: Fleet security
description: Current security state and intended access boundaries for Fleet.
sidebar:
  order: 6
type: reference
audience: operator
appliesTo: ojuny-fleet-controller, ojuny-fleet-manager
source: ~/repos/fleet/ojuny-fleet-controller/DRAFT.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Fleet is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

No Fleet security features are implemented. The repositories contain only README
and DRAFT files, with no controller, manager, accounts, roles, VPN, cache, or
audit log.

## Intended scope

The draft describes Nix-declared accounts and roles, role-based access, audit
logging for writes, builds, deployments, and logins, a VPN path for endpoints,
default-deny firewall rules, a controller-generated CA, and secrets kept outside
the Nix store. It also describes a pre-addressed install ISO flow.

None of those controls exist in code, so there are no security settings to
configure or verify. Use the [Project status](/status/) page for current
component states.
