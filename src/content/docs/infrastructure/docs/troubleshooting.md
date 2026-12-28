---
title: Infrastructure troubleshooting
description: What to check when a build, cache, timer, or node fails.
sidebar:
  order: 10
type: how-to
audience: user
appliesTo: ojuny-ci-server, ojuny-ci-workflows
source: ~/repos/infra/ojuny-ci-server/docs/troubleshooting.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Infrastructure is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## Hydra does not build

- Check `systemctl status hydra-server hydra-queue-runner hydra-builder`.
- Read the journals for those units.
- Confirm the disk free floors and memory settings allow builds.
- Check the jobset exists and its repository revision resolved.

## Jobset is missing

The jobsets service runs daily. Trigger it manually or run the oneshot unit
`ojuny-ci-jobsets`. Check the configured target toggles, standard repository
list, and extra repository rows.

## The cache is unreachable

- Confirm nix-cache-discovery is running on port 5055.
- Check that the cache firewall option is enabled and the client is on a
  private or link-local network range.
- Check discovery ranges and peer availability.

## Web panel or nix-connect is unreachable

- Confirm the service is enabled and listening on the server interface.
- Check the firewall ports for 8787, 5060, and 5061.
- Sign in to the panel with an account in the `wheel` group.

## A mount is rejected

Extra filesystems reject network filesystems on `/nix`, the PostgreSQL store,
and the Hydra store. Use a local filesystem for those paths.

## An aarch64 build fails

Confirm `ci.jobs.systems.aarch64.enable` is on, the aarch64 builder guest is
healthy, and the target files exist under the aarch64 CI directory. The guest
needs the configured RAM and disk image.

## A rollout or update does not apply

There is no `provision` app or `ci.disk.device` option. Use the setup app,
nix-connect, the installer ISO, or Proxmox, then rebuild. For generator updates,
run `prepare-repo` or `regenerate-hardware`.

## Heavy CI checks are skipped

Heavy checks need KVM and the self-hosted runner. Without them the runner
records a skip (exit code 4 when everything is skipped).
