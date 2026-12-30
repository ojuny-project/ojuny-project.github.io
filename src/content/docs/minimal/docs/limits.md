---
title: Minimal limits
description: What the template and installer deliberately do not do.
sidebar:
  order: 7
type: reference
audience: user
appliesTo: ojuny-minimal-template, ojuny-minimal-installer
source: ~/repos/minimal/ojuny-minimal-installer/docs/limits.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Minimal is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## Template limits

- No desktop, compositor, settings GUI, application catalog, or patch switch.
- No Home Manager input in the starter.
- No secrets store, binary cache, Hydra, or multi-machine deployment shape.
- No promise of a comfortable daily-driver desktop.
- Both `x86_64-linux` and `aarch64-linux` hosts are declared, but the aarch64
  host is not a separate installer target.

## Installer limits

- `x86_64-linux` only.
- Online or discovery only; no offline closure.
- No unattended template variant or persistent image.
- No graphical installer; the UI is a console TUI.
- No Wi-Fi configuration, Secure Boot enrollment, or automatic Secure Boot key
  handling.
- No NTFS resize or shrink, and no reuse of an existing ESP.
- LUKS2 supports the root partition and the optional home partition. There is no
  encrypted swap or LVM/RAID/ZFS management.
- The installer never modifies a prepared template's system account for a URL
  template differently from the embedded template; the System-screen values are
  applied to both.

## Build and test limits

- The online and discovery ISOs are checked against a size cap, but no hardware
  install has been completed.
- The QEMU checks cover the layout, settings, and disk simulation; they are not
  a substitute for testing on the target hardware.
- The live ISO currently imports a temporary debug SSH probe in `nixos/iso.nix`.
  It is intended to be removed before release.
