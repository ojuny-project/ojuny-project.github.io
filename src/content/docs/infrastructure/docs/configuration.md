---
title: Infrastructure configuration
description: The CI server settings pages and the options behind them.
sidebar:
  order: 4
type: reference
audience: operator
appliesTo: ojuny-ci-server
source: ~/repos/infra/ojuny-ci-server/docs/settings.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Infrastructure is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

The CI server has 19 `@menu` pages and exposes them through nix-web-gui on port
8787, nix-settings-gui on a workstation, or direct edits to the flake. Saving
updates the flake; a rebuild applies the change.

## Server pages

- **Users and system**: primary account and host settings.
- **Network**: interface, DHCP or static addresses, SSH port, firewall.
- **Git**: username, host, and HTTPS protocol. SSH remote protocol is not
  supported.
- **Hydra**: port, bind address, admin password hash, output size, minimum free
  disk, substitutes, evaluator memory.
- **Builder**: cores, max jobs, speed factor, PSI thresholds, free disk floors,
  supported systems.
- **Jobs**: standard target toggles, aarch64 targets, extra repository rows.
- **Cache**: port, discovery, exclusivity, priority, fallback substituters.
- **Web GUI**: listen address, port, allowed groups, sessions, theme.
- **Nix-connect**: ports, discovery ranges, trusted networks, registration.
- **Storage**: extra filesystems and ownership.
- **AArch64 builder**: enablement, VM resources, network, watchdog.
- **Updates and maintenance**: garbage collection and store maintenance.

## Required settings

- Set `ci.git.username` to the Git account or organization used for jobsets.
- Set `ci.hydra.adminPasswordHash` to an Argon2id hash. The default is locked.
- Set the primary account's authorized SSH keys in the generated user module.
- Add `ci.jobs.extraRepositories` rows for forks and test branches.

The old `ci.ssh.authorizedKeys`, `ci.disk.device`, and
`ci.adminHashedPassword` options do not exist.

## Jobsets

Targets are build, checks, VM tests, ISOs, persistent image, reproducibility,
acceptance, and install report. Build, checks, VM tests, and install report are
enabled by default. Jobset names are `<target>-<repository>` for x86_64 and
`aarch64-<target>-<repository>` for aarch64. `ojuny-pentest-server` is disabled
by default.

## Applying changes

Save in the web panel, or edit the flake and rebuild locally or over
nix-connect. The generated settings, listeners, jobsets, and manifest are
derived from the flake at build time.
