---
title: Fleet endpoints
description: Current state and intended scope of managed Fleet endpoints.
sidebar:
  order: 4
type: explanation
audience: user
appliesTo: ojuny-fleet-controller
source: ~/repos/fleet/ojuny-fleet-controller/DRAFT.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Fleet is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

There is no endpoint template, enrollment path, or endpoint image in the Fleet
repositories. Both repositories contain only README and DRAFT files.

## Intended scope

The draft places an integrated endpoint template inside the controller
repository. Enrolled machines would use Nix-declared users and groups, device
bound policies, VPN connectivity, remote deployment, and rollback. Fleet does
not plan to manage Ojuny Pro, Console, or Home Server installations.

There is no configuration to apply and no enrollment command to run yet.
