---
title: Patches overview
description: Third-party flake-parts modules that extend an Ojuny template.
sidebar:
  order: 1
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

A patch is a flake-parts module with nix-settings-gui annotations. A patch can
add packages, enable services, change options, define new options, add a settings
page, or replace the desktop. It is regular NixOS configuration and runs with
build privileges.

## Install and enable

```sh
ojuny-patches sync
ojuny-patches list available
ojuny-patches install patch-development
```

Enable the patch under Patches in the settings menu, then rebuild. Installation
does not enable the patch. See the [ojuny-patches CLI](/cli/ojuny-patches/) for
removal, configuration, and repository commands, and
[Creating patches](/patches/creating/) for the module shape.

## Registry

The default registry is
[ojuny-patches](https://github.com/ojuny-project/ojuny-patches). The generated
`CATALOGUE.md` lists the current patches, versions, tags, and descriptions. The
site [Catalogue](/catalogue/) shows the same registry entries and the server
module catalogue.

The registry owns patch names, metadata, and module content. A template may
include copies of selected registry patches; the registry remains the source of
truth and updates to a copy require a new template build.

## Pre-included patches

The base template pre-includes selected patches under `modules/patches`. They are
disabled by default and can be enabled from the Patches page. Additional
patches, including `patch-secondary-desktop` and `patch-impermanence`, are
available from the registry.

## Dependencies

Patch metadata may list dependencies as patch IDs. Installation checks the
local patch directory for each dependency and installs missing dependencies
first. Dependency cycles are rejected. The check confirms that a file exists; it
does not verify its contents.

## Trust

Patches are third-party code and Ojuny does not review every patch in every
repository. Read the module before installing or enabling it. See
[Patch security](/patches/security/).
