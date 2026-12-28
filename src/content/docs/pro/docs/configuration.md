---
title: Pro configuration
description: Draft settings pages and the open option questions.
sidebar:
  order: 3
type: reference
audience: operator
appliesTo: ojuny-pro-template, ojuny-pro-desktop
source: ~/repos/pro/ojuny-pro-template/DRAFT.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Pro is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

Nothing is implemented. The draft plans settings pages that follow the same
`@menu` and `@option` annotation rules as the core template, but no Pro module
or page file exists.

## Planned page areas

- Users and shared user settings.
- GNOME desktop, layout preset, displays, input, and appearance.
- Browser, office, mail and calendar, VPN, and remote desktop.
- Security baseline, firewall, disk encryption status, and update policy.
- Networking, hardware report, boot, and recovery.

## Planned desktop options

The option namespace is undecided between `desktop.ojuny.pro.*` and
`desktop.ojuny.gnome.*`. The draft intends one shared option surface for the
NixOS and Home Manager modules covering:

- Layout preset selection.
- Dock, panel, overview, and workspace behavior.
- Keybinding presets.
- GDM and login behavior.
- Theme, accent color, wallpaper, fonts, and cursor.
- Reviewed extension enablement and settings.
- Default browser and default applications, whose ownership is an open question.
- Lock screen, screen blanking, animation, and accessibility defaults.

## Compatibility target

The template is planned to expose the same flake outputs, generated hardware,
host, and user module paths, setup prompts, annotation rules, patch switch, and
installer injection interface as the core template. The installer, settings GUI,
CLI, and patch system should consume it without product-specific forks.

## Not decided

Whether the desktop layer or template owns default applications, whether
presets ship as data or generated Nix, and whether a nested runner is feasible
for GNOME remain open in the draft.
