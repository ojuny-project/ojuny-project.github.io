---
title: Fleet overview
description: Current repository state and intended pieces of Ojuny Fleet.
sidebar:
  order: 1
type: explanation
audience: user
appliesTo: ojuny-fleet-controller, ojuny-fleet-manager
source: ~/repos/fleet/ojuny-fleet-controller/DRAFT.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Fleet is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

Ojuny Fleet is not implemented. The `ojuny-fleet-controller` and
`ojuny-fleet-manager` repositories each contain a README, a design draft,
a license, and a gitignore. There is no flake, module, server, client, or test to
run.

## Intended pieces

- **Ojuny Fleet Controller (OFC)**: the headless controller host planned to hold
  the managed configuration, deployment queue, VPN, cache, storage, DNS, and
  proxy, plus an integrated endpoint template.
- **Ojuny Fleet Manager (OFM)**: the browser interface planned for users, groups,
  endpoints, servers, applications, policies, templates, deployments, and logs.
- **Endpoint template**: planned inside the controller repository for managed
  machines.

## Relationship to Cluster

[Ojuny Cluster](/cluster/) is a separate template with an implemented flake and
web GUI. Fleet does not depend on Cluster and does not manage Pro, Console, or
Home Server installations.

## Current status

Nothing in Fleet is installable yet. There are no configuration options, install
images, or tools. The draft documents are the only source for intended scope.
