---
title: Pro security
description: Security defaults in the Pro desktop layer and the limits of the template.
sidebar:
  order: 5
type: reference
audience: operator
appliesTo: ojuny-pro-template, ojuny-pro-installer, ojuny-pro-desktop
source: ~/repos/pro/ojuny-pro-desktop/docs/design.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Pro is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## Implemented desktop defaults

The `ojuny-pro-desktop` module applies these defaults when the desktop module is
enabled:

- Screen locking is enabled, with a configurable lock delay.
- Screen blanking is enabled with a 300 second idle default.
- Telemetry settings are disabled in the generated dconf configuration.
- GNOME remote desktop, GNOME Online Accounts, GNOME User Share, and the GNOME
  browser connector are disabled.
- Extension installation is disabled. Only the reviewed allowlist in
  `lib/extension-allowlist.nix` is available, resolved from the pinned nixpkgs
  extension packages.
- On NixOS, the enabled and disabled extension lists and the installation lock
  are locked in the dconf profile.

The allowlist contains `dash-to-panel`, `dash-to-dock`, `arcmenu`, and
`just-perfection`. Preset runners and module evaluation are checked by the
flake checks, including the allowlist pin check.

## Current template limit

`ojuny-pro-template` has no flake yet, so the planned Pro template security
baseline, installer choices, encryption flow, and Secure Boot flow are not
available. The Pro desktop module does not define accounts, SSH, firewall rules,
disk encryption, or boot settings. The template and installer draft documents
remain the only source for those future controls.

Ojuny does not claim that upstream projects are secure by default. Patches are
trusted code evaluated with full privileges.
