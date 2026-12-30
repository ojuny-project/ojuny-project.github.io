---
title: Fleet controller
description: Current state and intended scope of the Fleet controller repository.
sidebar:
  order: 2
type: explanation
audience: user
appliesTo: ojuny-fleet-controller
source: ~/repos/fleet/ojuny-fleet-controller/DRAFT.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Fleet is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

`ojuny-fleet-controller` is not implemented. The repository contains a README,
`DRAFT.md`, a license, and a gitignore. It has no flake outputs, modules, apps,
or tests.

## Intended scope

The draft describes one controller host that holds the managed configuration and
deployment queue, serves the manager, provides VPN access to endpoints, runs a
shared cache, storage, DNS, and proxy, and builds install media for endpoint
provisioning. It also offers optional Git hosting and audit logs.

No controller commands, options, services, or install paths exist yet. Use the
[Fleet overview](/fleet/docs/overview/) for the intended pieces and the
[Cluster template](/cluster/) for an implemented multi-node flake.
