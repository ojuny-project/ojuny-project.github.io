---
title: ojuny-patches CLI
description: Install, inspect, and remove patches with ojuny-patches.
sidebar:
  order: 2
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

`ojuny-patches` manages git repositories that contain patches. Installing a
patch copies one Nix module into the flake and stages it with `git add`. It does
not enable the patch and does not rebuild.

## Install and use

```sh
ojuny-patches sync
ojuny-patches list available
ojuny-patches install patch-development
ojuny-patches list installed
ojuny-patches info patch-development
```

The `patch-` prefix is optional, and the argument may be an extended regular
expression. `install zed`, `install patch-zed`, and `install '^patch-ze'` resolve
the same module. A pattern that matches several patches lists them and stops.

Enable the patch in the settings menu under Patches or set
`ojuny.patch.<namespace>.enable = true`, then rebuild. Patches are disabled by
default.

## Install from a repository

```sh
ojuny-patches repo add <repository-url>
ojuny-patches sync
ojuny-patches install <id>
```

`sync` updates the local clone of each repository. Installed patches keep their
current files until reinstalled.

## Remove a patch

Disable the patch and rebuild first, then remove the module:

```sh
ojuny-patches remove patch-development
```

Rebuild again. Removing a module while its enable switch is still true leaves
an option assignment without a declaration and fails evaluation. Remove
dependent patches before removing a patch they depend on.

## Configuration

The default flake path is `~/repos/nix-flake` and the default patch directory is
`modules/patches`.

```sh
ojuny-patches configure local_repository <path>
ojuny-patches configure patch_directory <path>
```

Repository configuration and clones live under `$XDG_CONFIG_HOME/ojuny/` and
`$XDG_CACHE_HOME/ojuny/patches`.

## Staging

Flakes evaluate the git tree, so an unstaged module is invisible to a rebuild.
`ojuny-patches install` stages the copied module. The settings GUI Sync button
stages the flake worktree, and auto-sync does the same when enabled.

## Trust

Patches are third-party Nix code with build privileges. There is no sandbox and
no hash, signature, or provenance check for a patch or repository. Add only
repositories you trust and read the module before enabling it.

## Reference

- [Patches overview](/patches/overview/)
- [Patch security](/patches/security/)
- [ojuny-patches registry](https://github.com/ojuny-project/ojuny-patches)
- `man ojuny-patches`
