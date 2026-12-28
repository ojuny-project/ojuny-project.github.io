---
title: Pro tools
description: What the Pro draft expects from the shared Ojuny tools.
sidebar:
  order: 8
type: reference
audience: user
appliesTo: ojuny-pro-template, ojuny-pro-desktop, ojuny-pro-installer
source: ~/repos/pro/ojuny-pro-template/DRAFT.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Pro is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

No Pro-specific tool exists yet. The draft expects the shared Ojuny tooling to
work with the Pro template once it is built.

## Expected compatibility

- The installer can install Pro through the generic template path and keeps its
  own logic in the installer repositories.
- The settings GUI reads Pro's `@menu` and `@option` pages once the template
  declares them.
- The CLI and lifecycle scripts consume the same generated module names as the
  core template.
- The patch switch follows the core template pattern; no Pro patch registry is
  planned.

## Planned installer media

Attended online, attended offline, attended discovery, and unattended images are
planned in `ojuny-pro-installer`. The draft says the terminal installer engine
is reused, so no separate installer binary or settings client is planned.

## Shared Ojuny tools

The desktop tools (`nix-settings-gui`, `nix-regedit`, `nix-shell-gui`,
`simple-nix-update-gui`, `nix-cleaner`, `nix-cache-discovery`) and command-line
tools (`ojuny`, `ojuny-patches`) exist in the shared repositories. Pro has not
wired or packaged any of them yet.

## Not planned in the draft

- No Fleet enrollment or central management agent.
- No custom Pro package repository.
- No remote desktop listener by default.
- No gaming or emulation stack.
