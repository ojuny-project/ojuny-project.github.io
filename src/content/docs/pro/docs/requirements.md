---
title: Pro requirements
description: The draft assumptions for hardware, firmware, network, and accounts.
sidebar:
  order: 6
type: reference
audience: user
appliesTo: ojuny-pro-installer, ojuny-pro-template
source: ~/repos/pro/ojuny-pro-installer/DRAFT.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Pro is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

Nothing in the Pro repositories is implemented. These are the assumptions stated
in the draft scope.

## Hardware

- `x86_64-linux`.
- A disk with a bootloader mode choice.
- Support for launching the GNOME session, which is a planned desktop layer.
- Disk space for an optional offline closure.

## Firmware and boot

- UEFI is the expected path for Secure Boot.
- The installer draft does not fix BIOS versus UEFI behavior beyond the
  bootloader mode choice.
- Secure Boot enrollment is offered after install within the documented
  hardware limits, not automatically.

## Security choices at install

- LUKS2 root encryption is offered and recommended.
- Firewall, SSH, remote desktop, and update policy are reviewed before install.
- There is no remote management, cloud account, or Fleet enrollment.

## Network

- The online and discovery paths need network access during install.
- The offline path is intended to carry the full Pro closure.
- Wi-Fi is not part of the unattended install path.

## Accounts

- One administrator account is created during install.
- No domain join, SSO, or enrolled endpoint identity is part of the plan.
