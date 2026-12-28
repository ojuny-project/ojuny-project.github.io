---
title: Pro installation
description: Draft install media and flow for the workplace edition.
sidebar:
  order: 2
type: how-to
audience: user
appliesTo: ojuny-pro-installer, ojuny-pro-template
source: ~/repos/pro/ojuny-pro-installer/DRAFT.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Pro is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

Nothing in this page is implemented. `ojuny-pro-installer` contains only a
README, a draft, a license, and a gitignore. There is no ISO, installer engine,
or build output.

## Planned media

- Attended online ISO.
- Attended offline ISO with the full Pro closure.
- Attended discovery ISO using local Ojuny cache peers.
- Unattended ISO with a declarative answer file.

The draft intends to reuse the terminal installer engine and to allow another
Ojuny template to be installed from the same media.

## Planned install flow

1. Choose the template, Pro by default.
2. Choose the GNOME layout preset: default, Windows-like, or macOS-like.
3. Choose disk, optional LUKS2 encryption, and bootloader mode.
4. Create the administrator account and hostname.
5. Review the security baseline and any disabled control.
6. Install and reboot into GDM.

## Planned security choices

Encryption is recommended rather than silently forced. Secure Boot enrollment
is offered after install within the documented hardware limits. The summary
lists firewall, SSH, remote desktop, and update policy. There is no telemetry,
cloud account, or Fleet enrollment.

## Limits in the draft

`x86_64-linux` only, no Wi-Fi in unattended installs, no NTFS resizing or
BitLocker handling, no automatic Secure Boot enrollment, no Fleet enrollment,
no custom package repository, and no certification or enterprise support claim.

## Open questions

The draft leaves open whether the installer is graphical or terminal, whether
presets are fixed at install or changeable after first boot, and whether the
offline image includes a local cache server.
