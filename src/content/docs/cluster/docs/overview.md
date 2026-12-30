---
title: Cluster overview
description: The Ojuny Cluster flake, roles, components, and web GUI.
sidebar:
  order: 1
type: explanation
audience: user
appliesTo: ojuny-cluster
source: ~/repos/fleet/ojuny-cluster/docs/00-flake-contract.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Cluster is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

Ojuny Cluster is a multi-node server template. One flake declares the nodes,
their roles, and their services, shares, and users. A master node can serve the
cluster web GUI, run Docker Swarm, replicate the flake repository, and deploy
the other nodes with deploy-rs.

## Repositories and layout

The `ojuny-cluster` flake uses flake-parts and import-tree over `modules/`,
`nodes/`, `users/`, `services/`, and `shares/`. A node lives under
`nodes/<hostname>/` with `host.nix`, `hardware.nix`, `base-imports.nix`, and
`imports.nix`.

Flake outputs are `nixosConfigurations.<node>`, `nixosModules.default`,
`nixosModules.master`, `nixosModules.node`, `deploy.nodes`, `apps`, and
`checks`.

## Roles

- **Master**: Docker Swarm manager, replicated flake repository, optional
  cluster web GUI, optional WireGuard entry, DNS, and reverse proxy.
- **Node**: Docker Swarm worker and cluster services, with the same base server
  modules as a master.

The default node is a `node`. Set `ojuny.cluster.role = "master"` or import
`nixosModules.master`.

## Components

A node lists component module names in `nodes/<host>/imports.nix`. Components
are NixOS modules, Docker services, user modules, or share modules:

- `services/<name>.nix` declares a service and its NixOS module or Docker
  image, ports, environment, and volumes.
- `users/<name>.nix` declares a user module.
- `shares/<name>.nix` declares a share and its NixOS module.

Docker services assigned to one node run as local containers. Docker services
assigned to multiple nodes become one Swarm service deployed from the leader
master with replicas and placement labels.

## Cluster features

- Docker Swarm master initialization and worker join.
- WireGuard overlay interface `ojuny-cluster`.
- SOPS secret wiring for cluster secrets.
- Flake repository replication from the leader master to follower masters.
- deploy-rs node definitions with magic rollback and automatic rollback.
- A bespoke browser GUI for editing the cluster flake on a writable working
  tree or as a service on a master.

The flake also follows the Ojuny template contract, so the standard setup and
preparation apps work on it. Read [installation](/cluster/docs/installation/)
and [configuration](/cluster/docs/configuration/).
