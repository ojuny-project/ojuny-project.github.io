---
title: Cluster configuration
description: The cluster flake, ojuny.cluster options, components, and web pages.
sidebar:
  order: 3
type: reference
audience: operator
appliesTo: ojuny-cluster
source: ~/repos/fleet/ojuny-cluster/modules/cluster/00-options.nix
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Cluster is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

The cluster configuration is a flake-parts flake. Edit the Nix files directly or
use the cluster web GUI, which stages changes, shows a diff, validates Nix
syntax and brackets, and saves atomically after confirmation.

## Node declarations

Each node directory contains:

- `host.nix`: hostname, role, system, overlay address, and host details.
- `hardware.nix`: filesystems, boot, and optional disko settings.
- `base-imports.nix`: base host imports, cluster base, and role module.
- `imports.nix`: component module names for that node.

`cluster.nodes.<host>` entries feed `flake.nixosConfigurations.<host>` and
`deploy.nodes.<host>`.

## Options

The main option tree is `ojuny.cluster.*`:

- `enable`, `role` (`master` or `node`), `hostname`, `domain`.
- `flakePath` and `stateDir`, default `/var/lib/ojuny-cluster/flake` and
  `/var/lib/ojuny-cluster`.
- `masters` and `nodeAddresses`.
- `topology`, the computed service topology from the flake components.
- `swarm.enable` and the Swarm manager and worker token paths.
- `ui.enable`, `ui.package`, `ui.port`, `ui.listenAddress`, `ui.pamService`,
  `ui.user`, and `ui.stateDir`.
- `replication.enable`, `leader`, `branch`, `remoteUrl`, and `interval`.
- `secrets.enable`, `ageKeyFile`, and `directory`.
- `overlay.enable`, `address`, `prefixLength`, `port`, `privateKeyFile`,
  `peers`, `entry`, `dnsEnable`, `proxyEnable`, and `gerbilPackage`.
- `deploy.sshUser`, `sshPort`, `magicRollback`, `autoRollback`, and
  `confirmTimeout`.

The System and cluster settings pages expose common options in `nix-web-gui`.
The cluster web GUI also edits node, user, service, share, secret, network, and
link files directly.

## Components

Services, users, and shares are flake-parts modules in their directories.

```nix
{ self, ... }:
{
  flake.cluster.services.example = {
    kind = "nixos";
    ports = [ { name = "http"; port = 8080; protocol = "tcp"; } ];
  };
  flake.modules.nixos.service-example = { config, lib, pkgs, ... }: {
    ...
  };
}
```

Set `kind = "docker"` with `image`, `ports`, `environment`, and `volumes` for a
Docker service. A node's `imports.nix` lists `service-<name>`, `user-<name>`, and
`share-<name>` module names. The cluster library resolves peers and topology
from those lists.

## Links and secrets

The cluster panel stores connections in `cluster/links.json`. Cluster and
firewall links connect nodes and service ports. SOPS files live under
`secrets/` and are wired with `sops-nix`; `.sops.yaml` holds creation rules.
The web GUI can stage secret files and `.sops.yaml` changes through `sops`.

## Replication and deploy

The leader master owns flake writes. Follower masters replicate the repository
over the configured branch and remote URL. Deploy settings feed `deploy.nodes`
for every declared node; magic rollback and automatic rollback default to true.
