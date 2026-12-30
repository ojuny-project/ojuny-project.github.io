---
title: Fleet tools
description: Current tools state for the unimplemented Fleet repositories.
sidebar:
  order: 10
type: reference
audience: user
appliesTo: ojuny-fleet-controller, ojuny-fleet-manager
source: ~/repos/fleet/ojuny-fleet-manager/DRAFT.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Fleet is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

There are no Fleet tools, apps, packages, or flake outputs. The controller and
manager repositories contain only README and DRAFT files.

## Shared Ojuny tools

The shared tools listed on [Tools](/tools/) exist in their own repositories.
They are not wired into a Fleet controller or endpoint because Fleet has no
flakes or modules yet.

The [Cluster template](/cluster/) provides its own web GUI, deployment helper,
template apps, and checks.
