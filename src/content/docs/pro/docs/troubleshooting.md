---
title: Pro troubleshooting
description: The checks planned for the session, greeter, and installer.
sidebar:
  order: 7
type: how-to
audience: user
appliesTo: ojuny-pro-template, ojuny-pro-desktop, ojuny-pro-installer
source: ~/repos/pro/ojuny-pro-desktop/DRAFT.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Pro is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

There is no Pro code to troubleshoot yet. The following checks are planned in the
draft scope and do not exist as tests.

## Planned template checks

- The flake evaluates and the GNOME system builds.
- Each layout preset produces a valid session.
- The setup script produces a bootable configuration.
- The installer installs the template through the generic path.
- A no-gaming check and a no-untrusted-input check pass.

## Planned desktop checks

- Both NixOS and Home Manager modules evaluate.
- Each preset produces valid dconf values.
- A headless GNOME session starts with the generated configuration.
- The extension allowlist contains no unpinned source.
- A rebuild changes the session without requiring a new account.

## Planned installer checks

- Each ISO boots in QEMU.
- A Pro install reaches GDM with each layout preset.
- An offline install completes without network access.
- An attended install of a non-Pro Ojuny template succeeds.
- An encrypted install prompts correctly and boots.

## Current state

The repositories contain only a README, a draft, a license, and a gitignore. No
flake, installer, session, or test can be run.
