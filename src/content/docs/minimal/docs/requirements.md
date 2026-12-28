---
title: Minimal requirements
description: Architectures, RAM, disk, USB, network, and encryption.
sidebar:
  order: 6
type: reference
audience: user
appliesTo: ojuny-minimal-template, ojuny-minimal-installer
source: ~/repos/minimal/ojuny-minimal-installer/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Minimal is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## Architecture

- The installer and its ISO are `x86_64-linux` only.
- The template builds `ojuny` for `x86_64-linux` and `ojuny-aarch64` for
  `aarch64-linux`.

## Installer machine

- Nix and flakes enabled on the host building the ISO.
- At least 3.5 GB RAM for the live installer.
- A target disk of at least 30 GiB.
- An 8 GB USB key for the ISO.
- A wired network connection.
- BIOS or UEFI firmware; both boot paths are supported.

## ISO variants

- `ojuny-minimal-iso` is the online ISO.
- `ojuny-minimal-iso-discovery` is the discovery ISO and uses LAN cache peers
  before falling back to public substituters.
- Both images are checked to stay under the size limit in the flake; the README
  records the online image at about 1.39 GiB at the time of writing.

## Disk layout

The installer erases a whole disk or takes the largest free region of at least
30 GiB. It creates a BIOS boot partition when needed, a 4 GiB ESP, optional
swap, and a root filesystem in ext4, btrfs, xfs, or f2fs. Root can be wrapped in
LUKS2 with the `cryptroot` mapper.

The optional Home drive supports `none`, `reformat`, and `existing`. Reformat
uses one partition and optional LUKS2 with the `crypthome` mapper. Existing
mounts a supported unencrypted or LUKS2 partition without formatting it.

## Not supported

Offline installs, Secure Boot enrollment, Wi-Fi configuration, NTFS resize or
shrink, keeping an existing ESP, and swap hibernation integration.
