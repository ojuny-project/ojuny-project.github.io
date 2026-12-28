---
title: Pro overview
description: Draft scope for the workplace GNOME edition of Ojuny.
sidebar:
  order: 1
type: explanation
audience: user
appliesTo: ojuny-pro-template, ojuny-pro-desktop, ojuny-pro-installer
source: ~/repos/pro/ojuny-pro-template/DRAFT.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Pro is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

Ojuny Pro is planned as the workplace edition of Ojuny. Its three repositories
currently contain only a README, a license, a gitignore, and a draft scope
document. Nothing is built: there is no flake, GNOME module, preset, installer,
ISO, or test.

## Draft scope

- **ojuny-pro-template**: a GNOME-only Ojuny template with GDM, three layout
  presets, a reviewed extension allowlist, a readable security baseline, and
  the same template contract and generated module paths as the core template.
- **ojuny-pro-desktop**: a standalone GNOME desktop flake consumed by the
  template, with layout presets, branding, security defaults, and an undecided
  option namespace.
- **ojuny-pro-installer**: a guided installer with attended online, offline,
  discovery, and unattended media, reusing the terminal installer engine.

## Security baseline in the draft

Nixpkgs stable targeting 26.11, trusted flake inputs, disk encryption offered at
install, Secure Boot through the post-install path, firewall default deny, SSH
off, no remote desktop listener, and one readable Security page. The draft
leaves open whether Flatpak is allowed at all and whether the security page
exposes a compliance report.

## Boundaries

Pro is individualized in the draft: no Fleet enrollment, no shared control
plane, no tenant wiring, and no general-purpose MDM claim. Fleet deploys its own
integrated endpoint template instead.

## Open questions

The desktop option namespace, whether the Windows-like and macOS-like presets
need non-core extensions, the nested runner feasibility, whether presets are
data or Nix, and who owns default applications are unresolved in the draft.

## Next

Read [installation](/pro/docs/installation/),
[configuration](/pro/docs/configuration/), and
[GNOME presets](/pro/docs/gnome-presets/).
