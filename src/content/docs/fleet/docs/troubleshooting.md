---
title: Fleet troubleshooting
description: The checks planned for deployments, cache, and endpoints.
sidebar:
  order: 9
type: how-to
audience: user
appliesTo: ojuny-fleet-controller, ojuny-fleet-manager
source: ~/repos/fleet/ojuny-fleet-controller/DRAFT.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Fleet is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

There is no Fleet code to troubleshoot. The draft defines planned checks and
recovery behavior, not current commands or logs.

## Planned controller checks

- The server flake evaluates and builds.
- Each service starts in a VM and answers on its expected address.
- The controller restart preserves the deployment queue and audit log.
- Backup and restore round-trip a home directory.
- The cache serves a path that Hydra built.

## Planned endpoint checks

- An endpoint enrolls, pulls a configuration, and receives a deployment.
- A failed deployment leaves the endpoint on its previous generation.
- A generated install ISO targets the correct controller address.

## Planned recovery

- Recovery access is documented and tested in the draft.
- Failed builds and deployments are recorded with logs and the previous
  generation remains bootable.
- Controller restore from backup and queue/audit preservation are test targets.
- Certificate, VPN, and cache-key rotation are planned operational tasks.

## Current state

No test, log page, deployment engine, or recovery path exists. The repositories
contain only a README, a draft, a license, and a gitignore.
