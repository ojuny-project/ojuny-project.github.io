---
title: Cluster requirements
description: Hardware, network, storage, and account needs for a cluster.
sidebar:
  order: 5
type: reference
audience: user
appliesTo: ojuny-cluster
source: ~/repos/fleet/ojuny-cluster/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Cluster is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## Nodes

- At least one controller node and one worker node.
- `x86_64-linux` on every node.
- UEFI recommended, BIOS supported through GRUB.
- Enough RAM for the controller services and the role workloads.
- KVM on nodes that run VM tests or virtual workloads.

## Network

- A trusted LAN with stable addresses or internal DNS.
- SSH access from the administrator to each node during provisioning.
- A route for the optional access VPN.
- No public inbound port required by default.

## Storage

- A system disk per node.
- Shared storage for artifacts, images, and backups when more than one node serves data.
- Space for the cluster cache on the builder nodes.

## Accounts and repository

- A Git remote for the cluster flake.
- One administrator account and SSH key.
- A per-node service account only when a workload needs one.

## Limits

- No Windows node support.
- No high-availability quorum or automatic control-plane failover.
- No multi-cluster control plane in the first scope.
- No public multi-tenant hosting.
