---
title: Cluster requirements
description: Hardware, network, accounts, and tooling needs for Ojuny Cluster.
sidebar:
  order: 5
type: reference
audience: user
appliesTo: ojuny-cluster
source: ~/repos/fleet/ojuny-cluster/docs/00-flake-contract.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Cluster is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## Nodes

- One or more NixOS machines on `x86_64-linux` or `aarch64-linux`.
- Nix with `nix-command` and `flakes` enabled and `git` on `PATH`.
- At least one master for Docker Swarm manager duties, cluster GUI service,
  replication, and optional overlay entry.
- Node overlay addresses and hostnames declared in the flake.
- Enough memory and disk for Docker images, the flake checkout, and chosen
  services.
- KVM on a development host for the cluster VM test.

## Network

- LAN or VPN connectivity between masters and nodes.
- WireGuard UDP port reachable between overlay peers when the overlay is
  enabled.
- Docker Swarm ports between managers and workers: `2377` for manager traffic,
  `7946` for node communication, and `4789` UDP for overlay networks.
- SSH access for deploy-rs. The default deploy user is `root` and the default
  port is `22`.
- No public inbound port is required by default.

## Web GUI

- Run mode works on a writable checkout without PAM or root.
- Service mode on a master requires a system account in the configured PAM
  service and a writable flake path.
- The default service listens on `0.0.0.0:8787`. Restrict it to the trusted
  network or change `ojuny.cluster.ui.listenAddress`.

## Secrets and replication

- SOPS conversions need an age key file on each node when
  `ojuny.cluster.secrets.enable` is true.
- Follower masters need SSH access to the leader for the default flake
  replication remote.
- Docker is enabled when `ojuny.cluster.swarm.enable` is true, which is the
  default.
