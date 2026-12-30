---
title: Cluster operations
description: Web GUI workflows, deployment, replication, recovery, and logs.
sidebar:
  order: 4
type: how-to
audience: operator
appliesTo: ojuny-cluster
source: ~/repos/fleet/ojuny-cluster/docs/01-gui.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Cluster is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## Web GUI login

Run mode uses a one-time token URL printed in the terminal. Service mode uses
PAM login against system accounts and applies login throttling after repeated
failures. Mutating requests require the session CSRF token and reject
cross-origin `Origin` headers.

## Edit, review, and save

The GUI has views for cluster, nodes, users, shares, services, secrets, and
networking. Edits are staged in memory. Save opens the staged diff and requires
confirmation before writing the working tree atomically. Discard clears staged
changes.

The raw Nix editor validates syntax and bracket balance before save. A failed
parse leaves files unchanged.

## Jobs and node actions

The GUI exposes jobs for pushing updates, building ISOs, rebooting nodes, and
opening SSH terminals. Job state is listed through the API and streamed through
server-sent events. Job records persist in `<state-dir>/jobs.json` and audit
entries append to `<state-dir>/audit.log`.

## Deploy and rollback

- `cluster-deploy build <host>` builds the node toplevel.
- `cluster-deploy push <host>` runs deploy-rs with the configured rollback
  settings.
- `cluster-deploy confirm <host>` checks SSH reachability on the node overlay
  address.

Magic rollback is enabled by default, with a 60 second confirmation timeout.
Automatic rollback is also enabled by default. A failed deployment leaves the
previous generation available on the node.

## Replication and cluster services

The leader master owns flake writes. Follower masters sync the flake branch from
the leader on the configured interval. Docker Swarm managers initialize or join
the first master; workers join with the worker token. The leader master deploys
the Swarm stack for Docker services assigned to more than one node.

## WireGuard overlay

Masters can act as overlay entry and exit nodes and can run DNS and the reverse
proxy. The overlay interface is trusted by the firewall and opens the configured
UDP port. Nodes use the overlay addresses for cluster traffic.

## Recovery

- A node can be rebuilt from its declaration in the flake and its hardware
  module.
- A follower master can re-replicate the flake from the leader.
- Use deploy-rs rollback or the NixOS generation menu on the node after a failed
  update.
- Check the GUI job log, `ojuny-cluster-flake-sync`, Swarm token files, and the
  WireGuard interface when a node does not join.
