---
title: Fleet installation
description: Current installation state of the Fleet repositories.
sidebar:
  order: 8
type: how-to
audience: user
appliesTo: ojuny-fleet-controller, ojuny-fleet-manager
source: ~/repos/fleet/ojuny-fleet-controller/DRAFT.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Fleet is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

Fleet cannot be installed. The controller and manager repositories contain only
README and DRAFT files. There is no flake, setup app, installer ISO, image, or
deployment command.

## Intended scope

The draft describes a controller host installed from its own flake, a manager
served behind the controller reverse proxy, and endpoints enrolled through a
controller-generated install image and VPN connection. It also describes deploy
and rollback flows for managed endpoints.

None of those flows exist in code. For an implemented multi-node server
workflow, use the [Cluster template](/cluster/).
