---
title: Cluster operations
description: Rollouts, health, drift checks, rollback, and node recovery.
sidebar:
  order: 4
type: how-to
audience: operator
appliesTo: ojuny-cluster
source: ~/repos/fleet/ojuny-cluster/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Cluster is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## Rollout

1. Build the changed nodes from the cluster flake.
2. Review the generation diff for each node.
3. Apply the rollout in the declared order.
4. Watch the health probe after each node reports its new generation.

If the health probe fails, the rollout stops and the remaining nodes keep their previous generation.

## Rollback

Every node keeps its previous generation. Roll a single node back by switching to its previous generation, then fix the declaration and roll out again. Rolling back the controller does not roll back the workers automatically.

## Health and drift

The controller health page shows:

- Nodes that are reachable and their current generation.
- Nodes whose running generation is behind the declaration.
- Shared cache reachability.
- Storage mounts and backup state.

Run the cluster drift check after an out-of-band change or a failed rollout to list nodes that need attention.

## Recovery

- A worker that cannot boot can be reinstalled from its declaration and hardware data.
- A controller failure restores the configuration from the Git remote and rebuilds the controller node.
- A lost worker keeps its data on shared storage; reinstall the node and reattach the mounts.
- Keep a copy of the last good cluster commit before a large rollout.

## Logs and alerts

The cluster keeps rollout and health history on the controller. Service logs stay on the node that runs the service. There is no cloud telemetry and no remote alert service.
