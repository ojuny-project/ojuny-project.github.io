---
title: Cluster troubleshooting
description: What to check when a node misses a rollout or a shared service fails.
sidebar:
  order: 6
type: how-to
audience: user
appliesTo: ojuny-cluster
source: ~/repos/fleet/ojuny-cluster/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Cluster is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## A node is missing from the health page

1. Check that the node is declared in the flake and its address matches.
2. Confirm the node boots and has the cluster network.
3. Rebuild the controller after adding or renaming a node.
4. Check that the node's firewall allows the cluster service ports.

## A rollout stops after the first node

1. Read the health probe result for the node that stopped.
2. Check the node journal for the failed service or mount.
3. Fix the declaration or the node state.
4. Roll out again. Nodes that already succeeded stay on the new generation.

## A shared service is unreachable

- Check internal DNS from a node and from the controller.
- Confirm the proxy entry exists for the enabled service.
- Check that the shared cache and storage mounts are mounted on the node.
- Enable only one primary cache if both the cluster cache and an external cache are configured.

## Drift check reports a node behind

- The node has a local change or its rollout did not finish.
- Re-run the rollout for that node.
- If the node is unreachable, recover it from its declaration and hardware data.

## Rollback does not change other nodes

Each node keeps its own generation history. Roll back the node that failed, then roll out the corrected declaration for the rest.

## A node cannot boot after a hardware change

Regenerate its hardware module from the live media, rebuild from the controller, and roll out the node again. The cluster's shared data stays on the data disks.
