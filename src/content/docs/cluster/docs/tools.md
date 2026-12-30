---
title: Cluster tools
description: Cluster web GUI, template apps, checks, and helper commands.
sidebar:
  order: 7
type: reference
audience: user
appliesTo: ojuny-cluster
source: ~/repos/fleet/ojuny-cluster/docs/01-gui.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Cluster is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## Cluster web GUI

- `nix run .# -- --flake .` starts run mode against a writable working tree.
- `nix run .#ojuny-cluster-gui-run -- --flake ./fixture --node ojuny` starts run
  mode for a specific node context.
- `packages.ojuny-cluster-gui` is the installed daemon package, run as
  `ojuny-cluster-gui service` by the master systemd unit.
- `packages.ojuny-cluster-gui-run` is the run-mode launcher.

The GUI provides cluster, nodes, users, shares, services, secrets, and networking
views plus a raw Nix editor, staged diff, and save bar. API groups cover the
session, cluster scan, staged edits, nodes, users, shares, services, links,
networking, secrets, terminal, jobs, and events.

## Template and cluster apps

- `setup`: clone a fork, generate the host, and print the rebuild command.
- `prepare-repo` and `regenerate-hardware`: installer-facing preparation apps.
- `generate-hw`, `generate-user`, `create-new-system`, and `seed-home`:
  template generation apps.
- `cluster-deploy build|push|confirm <host>`: build, deploy, and confirm a node.
- `scaffold-node <hostname> <overlay-address> <master|node> <system>`: create a
  node directory from the template.
- `check`: validate the template contract.

## Checks

- `checks.cluster-eval` evaluates the master host, Swarm, overlay, topology,
  deploy host data, and GUI service contract.
- `checks.template` validates the template contract.
- `checks.module-shape` rejects `lib.mkMerge` and pages without `@menu`.
- `checks.no-secrets` rejects tracked secret material.
- `checks.cluster-vm` boots a master and a node and checks Swarm and overlay
  behavior.
- GUI checks cover packages, frontend files, smoke behavior, and a VM service
  test.

## Not included

The cluster flake does not include `nix-web-gui`, the Fleet controller or
manager, Kubernetes, or automatic public ingress. The cluster web GUI is the
cluster-specific browser surface.
