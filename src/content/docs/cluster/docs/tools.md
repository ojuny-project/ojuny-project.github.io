---
title: Cluster tools
description: The Ojuny-specific tools included with Ojuny Cluster.
sidebar:
  order: 7
type: reference
audience: user
appliesTo: ojuny-cluster
source: ~/repos/fleet/ojuny-cluster/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Cluster is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

Cluster keeps the Ojuny template tools and adds the cluster view on the controller node. There is no panel on the worker nodes beyond the normal Ojuny settings surface.

## Cluster tools

### Cluster health view

The controller page listing nodes, generations, rollout history, shared cache, and storage state.

- [Operations](/cluster/docs/operations/)
- [Repository](https://github.com/ojuny-project/ojuny-cluster)

### Cluster check

`nix run .#check` validates node declarations, role imports, addresses, and hardware data before a rollout.

- [Configuration](/cluster/docs/configuration/)
- [Troubleshooting](/cluster/docs/troubleshooting/)

## Template tools

### Setup app

`nix run .#setup` clones the cluster fork, generates the node hardware and host modules, and offers a rebuild.

- [Installation](/cluster/docs/installation/)
- [Requirements](/cluster/docs/requirements/)

### Cluster check app

`nix run .#check` validates the cluster flake and the current node's role.

- [Requirements](/cluster/docs/requirements/)

## Not included

Cluster does not include a Kubernetes client, a container orchestrator, a cloud account, or a public control plane. The controller reuses the standard Ojuny settings CLI and flake tooling.
