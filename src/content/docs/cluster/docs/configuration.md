---
title: Cluster configuration
description: The cluster flake, roles, networking, storage, and shared services.
sidebar:
  order: 3
type: reference
audience: operator
appliesTo: ojuny-cluster
source: ~/repos/fleet/ojuny-cluster/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Cluster is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

The cluster configuration lives in one flake and is edited like any Ojuny configuration. Each node imports its role module and the shared cluster module.

## Cluster options

- `ojuny.cluster.name` sets the cluster name used in generated service names.
- `ojuny.cluster.domain` sets the internal DNS domain.
- `ojuny.cluster.controller` chooses the controller node by name.
- `ojuny.cluster.nodes` declares each node with its address, role, and optional labels.

## Node roles

- `controller` enables the rollout queue, internal DNS, proxy, and health view.
- `builder` joins the shared cache and registers as a build machine.
- `service` enables the workload profile and shared storage mounts.

## Networking

- Internal DNS publishes each node and service under `<name>.<domain>`.
- The reverse proxy exposes service HTTP endpoints on the controller.
- The optional access VPN keeps a remote node reachable without public ports.
- Firewall defaults open only the cluster service ports on the trusted LAN.

## Storage and backups

- Shared storage is declared once and mounted by the roles that need it.
- Backup targets are declared at the cluster level and applied per node.
- Cluster artifacts and node images live on the shared volume, not on the controller's root disk.

## Rollout options

- `ojuny.cluster.rollout.order` lists node names or roles in apply order.
- `ojuny.cluster.rollout.parallel` sets how many nodes may apply at once.
- `ojuny.cluster.rollout.healthCheck` enables the post-apply health probe.

## Editing and validation

Save from the settings page or edit the flake directly, then run the cluster check before a rollout. The check validates node references, role imports, duplicate addresses, and missing hardware data.
