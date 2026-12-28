---
title: Cluster overview
description: The multi-node server line and how it relates to Fleet.
sidebar:
  order: 1
type: explanation
audience: user
appliesTo: ojuny-cluster
source: ~/repos/fleet/ojuny-cluster/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Cluster is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

Ojuny Cluster is the multi-node server product. It declares a small workplace cluster in one flake: a controller node, builder nodes, and service nodes, with shared networking, storage, and a single rollout path.

It sits next to Ojuny Fleet. Fleet manages a set of endpoint machines from a controller; Cluster keeps a set of server nodes in step under one declaration. Both use Nix files as the source of truth and both keep the deployment queue local.

## Node roles

- **Controller**: holds the cluster declaration, the rollout queue, internal DNS, and the control services.
- **Builder**: joins the cluster cache and runs Nix builds or CI jobs for the other nodes.
- **Service**: runs the declared workloads, shares, and web services.

## What one flake contains

- The list of nodes and their roles.
- Shared network names, addresses, and the proxy configuration.
- Shared storage exports and backup targets.
- The cluster cache and builder wiring.
- The rollout order and health check endpoints.

## Relationship to the rest of Ojuny

- Every node is a normal Ojuny NixOS system with generated hardware data.
- `ojuny-cluster` follows the Ojuny template shape, so the standard installer and setup paths work.
- The controller can reuse the Fleet controller's shared services where both are present, but Cluster does not require Fleet and Fleet does not require Cluster.

## Limits

- No high-availability control plane and no automatic quorum.
- No Kubernetes compatibility layer.
- One cluster per repository in the first scope.

## Next

Read [installation](/cluster/docs/installation/), then
[configuration](/cluster/docs/configuration/) and [operations](/cluster/docs/operations/).
