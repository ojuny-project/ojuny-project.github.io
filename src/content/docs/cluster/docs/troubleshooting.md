---
title: Cluster troubleshooting
description: Checks for the cluster GUI, Swarm, overlay, secrets, and deploys.
sidebar:
  order: 6
type: how-to
audience: user
appliesTo: ojuny-cluster
source: ~/repos/fleet/ojuny-cluster/docs/01-gui.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Cluster is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## The cluster GUI does not start

- Run mode refuses a `/nix/store` path. Use a writable checkout.
- Confirm the flake path exists and is writable by the signed-in account.
- In service mode, check `systemctl status ojuny-cluster-ui` and the PAM service
  name configured in `ojuny.cluster.ui.pamService`.
- Run mode prints a one-time token URL. Open the URL from the same host or
  forward the port if needed.

## A save is rejected

- Read the validation message in the save response. The GUI validates Nix
  syntax and bracket balance before writing and leaves files unchanged on
  failure.
- Use the raw Nix editor to fix the file, then stage and save again.
- A failed diff or save does not modify the working tree.

## A node does not join Docker Swarm

- Confirm `ojuny.cluster.swarm.enable` is true on the master and node.
- Check the manager and worker token files under `ojuny.cluster.stateDir` and
  the first master address in `ojuny.cluster.nodeAddresses`.
- Check `systemctl status ojuny-cluster-swarm` on both nodes and confirm port
  `2377` is reachable.

## Overlay peers are unreachable

- Confirm `ojuny.cluster.overlay.enable`, the node address and prefix length,
  and the peer public keys and endpoints.
- Check that the configured UDP port is open and that the overlay interface
  exists.
- Confirm the WireGuard private key file is provided by SOPS or another path.

## Secrets do not decrypt

- Confirm `ojuny.cluster.secrets.enable` and the age key path
  `ojuny.cluster.secrets.ageKeyFile`.
- Check that `secrets/*.yaml` is encrypted to a recipient in `.sops.yaml` and
  that the node has the matching age key.
- Run `nix run .#check` and the cluster checks after changing secrets wiring.

## A deploy fails or rolls back

- Run `cluster-deploy build <host>` first and read the build output.
- Confirm SSH to the node overlay address works as the configured deploy user
  and port.
- Check deploy-rs magic rollback and confirm timeout settings. A node that fails
  confirmation returns to its previous generation.
- Read the deploy log on the node and the deploy history under
  `/var/lib/ojuny-cluster/deploy-history.jsonl`.

## Follower master replication is stale

- Check `systemctl status ojuny-cluster-flake-sync` and its timer on the
  follower.
- Confirm the leader hostname in `ojuny.cluster.replication.leader` and the
  branch and remote URL.
- Confirm SSH from the follower to the leader for the default remote.

## Run the checks

```sh
nix run .#check
nix flake check
```
