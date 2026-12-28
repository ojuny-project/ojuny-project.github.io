---
title: Pro security
description: The draft security baseline, trusted inputs, and unresolved controls.
sidebar:
  order: 5
type: reference
audience: operator
appliesTo: ojuny-pro-template, ojuny-pro-installer
source: ~/repos/pro/ojuny-pro-template/DRAFT.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Pro is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

No security control in this page is implemented. The repository contains no
code.

## Planned baseline

- Nixpkgs stable by default, targeting the 26.11 release.
- Flake inputs from trusted organizations; personal forks and arbitrary
  third-party flakes are not allowed by default.
- Disk encryption offered at install and recommended by the security page.
- Secure Boot supported through the existing post-install path with the same
  limits as the core template.
- Firewall default deny, SSH off, and no remote desktop listener unless enabled.
- One Security page for audit, update, and integrity settings.
- Application sources limited to nixpkgs and an approved Flatpak remote, if
  Flatpak is allowed at all.

## Planned input and patch rules

The template draft plans a reviewed extension allowlist with pinned sources and
a no-untrusted-input check. The patch switch follows the core template behavior.
No Pro repository carries these checks yet.

## Planned installer choices

Encryption is recommended, not forced. Secure Boot enrollment is offered after
install without automatic enrollment. The install summary lists firewall, SSH,
remote desktop, and update policy. There is no telemetry or remote management
connection.

## Open questions

Whether Flatpak is allowed or the application set is nixpkgs-only is unresolved
in the draft. Whether the Security page exposes a compliance report or only
configuration switches is also unresolved.

## Project posture

Ojuny itself is not a security-focused distribution and does not claim upstreams
are secure by default. Patches are trusted code evaluated with full privileges.
Pro's baseline is a draft plan, not a hardened product.
