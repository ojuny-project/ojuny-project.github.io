---
title: Patch security
description: Patch trust, review rules, supply chain limits, and reporting.
sidebar:
  order: 3
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

Patches are Nix modules evaluated during rebuild with the same privileges as the
rest of the configuration. They are third-party code and there is no sandbox.

## Rules

1. Add only repositories you trust.
2. Read the full module before enabling it.
3. Review changes before reinstalling a patch after `ojuny-patches sync`.
4. Remove patches you no longer use.
5. Keep secrets out of patch repositories.

A patch can add packages, enable services, change system settings, add
activation scripts, and define new options. It can also change behavior in
existing modules. Review the whole module.

## Supply chain

`ojuny-patches` clones repositories with git and copies the module into the
flake. There is no hash verification, signature verification, or provenance
check for patches, repositories, or dependencies. Those checks are current
limits of the tool.

Dependencies are resolved by file presence in the local patch directory. A
missing dependency is installed recursively, and dependency cycles are rejected.
A dependency can still contain unexpected code. Review its metadata and module.

`ojuny-patches sync` updates the local repository clone. Installed patches keep
their files until reinstalled.

## Marking and responsibility

AI-assisted patches must be marked in the registry. Responsibility for a patch
stays with the person who made or published it.

## Secrets

Keep vaults and keys outside tracked files. An encrypted vault committed to a
repository is an exception, not a default. `patch-secrets` decrypts files at
runtime from a key outside the repository and the Nix store. It does not make a
secret stored in a tracked file safe.

## Reporting

Report a vulnerability in a patch to the repository that publishes it. Report
issues in the patch manager to
[ojuny-cli](https://github.com/ojuny-project/ojuny-cli/issues).

## Related

- [Patches overview](/patches/overview/)
- [Creating patches](/patches/creating/)
