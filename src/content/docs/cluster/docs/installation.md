---
title: Cluster installation
description: Prepare a cluster fork, add nodes, and deploy configurations.
sidebar:
  order: 2
type: how-to
audience: user
appliesTo: ojuny-cluster
source: ~/repos/fleet/ojuny-cluster/docs/00-flake-contract.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Cluster is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## Before you begin

- A fork or clone of `ojuny-cluster`.
- NixOS nodes with `nix-command` and `flakes` enabled and `git` on `PATH`.
- A trusted LAN or VPN addresses for the nodes.
- SSH access for deploy-rs. The default deploy user is `root`.
- A WireGuard private key file when the overlay is enabled. Use SOPS to provide
  the key.
- KVM for the cluster VM tests.

## Prepare the repository

The flake exposes the standard template apps:

```sh
nix run .#setup
nix run .#check
nix run .#prepare-repo -- --root <path> ...
nix run .#regenerate-hardware -- --root <path> ...
```

`setup` clones a fork, lists its branches, generates the host hardware and user
modules, creates the first system node, and prints the rebuild command. Pass
`--branch <name>` or set `OJUNY_BRANCH=<name>` to skip the branch prompt.

Run the cluster flake check before deploying:

```sh
nix run .#check
nix flake check
```

## Add nodes

`ojuny-cluster-scaffold-node <hostname> <overlay-address> <master|node> <system>`
creates `nodes/<hostname>/` from the node template. `create-new-system` also
creates a node directory with the same files.

```sh
nix run .#scaffold-node -- node-b 10.44.0.2 node x86_64-linux
nix run .#generate-hw -- --force
nix run .#generate-user -- --force
```

Set each node's role, address, masters list, and overlay settings in its
`host.nix` and `base-imports.nix`. Add component module names to the node's
`imports.nix`.

## Open the cluster web GUI

Run the GUI against a writable working tree:

```sh
nix run .# -- --flake .
```

Run mode prints a one-time token URL to the terminal, uses the invoking working
directory by default, and refuses a `/nix/store` path. It does not require PAM
or root. A node can be targeted with `--node <name>`.

The installed service mode runs on a master when `ojuny.cluster.ui.enable = true`
and `ojuny.cluster.ui.package` is set. It uses PAM login and binds to
`ojuny.cluster.ui.listenAddress` and `ojuny.cluster.ui.port` (default
`0.0.0.0:8787`).

## Deploy a node

deploy-rs definitions are exposed at `deploy.nodes.<host>`:

```sh
nix run .#cluster-deploy -- build <host>
nix run .#cluster-deploy -- push <host>
nix run .#cluster-deploy -- confirm <host>
```

The helper records results in `/var/lib/ojuny-cluster/deploy-history.jsonl`.
`push` runs deploy-rs with magic rollback enabled by default. `confirm` checks
SSH reachability on the node overlay address.

## Node provisioning module

`flake.modules.nixos.cluster-provisioning-iso` provides a deploytarget NixOS
module. It writes `/etc/ojuny-cluster/deploytarget.json` with the node name,
role, overlay address, and masters list, enables SSH, and includes Git.
