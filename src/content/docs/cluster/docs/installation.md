---
title: Cluster installation
description: Provisioning the controller and adding the first worker nodes.
sidebar:
  order: 2
type: how-to
audience: user
appliesTo: ojuny-cluster
source: ~/repos/fleet/ojuny-cluster/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Cluster is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

A cluster starts with one controller node and then adds worker nodes one at a time.

## Before you begin

- One machine for the controller, on the same trusted LAN as the workers.
- One or more worker machines, or Proxmox virtual machines for the first test.
- A Git remote for the cluster flake.
- A stable address or DNS name for the controller.
- A user account and SSH key for the initial rollout.

## Install the controller

1. Fork the `ojuny-cluster` repository.
2. Run `nix run .#setup` on the controller, enter the fork URL, and choose the branch.
3. Create the first administrator and generate the hardware module.
4. Set the controller address and the initial cluster name in the flake.
5. Rebuild and reboot.

The controller exposes the cluster health page and the internal DNS service after it boots. It has no public listener by default.

## Add a worker node

1. Add a node declaration under the cluster nodes in the flake, with its role and address.
2. Install the node from the prepared media or boot the existing NixOS machine.
3. Run the node's setup path so its hardware data is written back to the cluster.
4. Rebuild the controller to register the node, then roll out the node configuration.

## Proxmox path

The template can build a Proxmox image for a controller or a worker. Use one virtual machine per node and give each node a stable bridge address before the first rollout.

## First boot checks

- The controller health page lists every declared node.
- Each worker reports its generation and role.
- The internal DNS name of the controller resolves from a worker.
- The shared cache answers on the cluster network.

## Limits

- The unattended path does not configure Wi-Fi.
- New nodes need their hardware data in the flake before a rollout can build them.
- Adding a node while another node is mid-rollout is not recommended.
