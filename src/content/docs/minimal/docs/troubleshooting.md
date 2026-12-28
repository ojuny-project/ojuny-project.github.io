---
title: Minimal troubleshooting
description: What to check when the check, preflight, or install fails.
sidebar:
  order: 8
type: how-to
audience: user
appliesTo: ojuny-minimal-template, ojuny-minimal-installer
source: ~/repos/minimal/ojuny-minimal-installer/docs/testing.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Minimal is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## The check fails

`nix run .#check` requires `flake.nix`, `scripts/setup.sh`, `generate-hw.sh`,
`generate-user.sh`, `create-new-system.sh`, and `flake_structure.py`. It also
requires the declarations `host-imports`, `system-configuration`,
`system-hardware`, `system-bootloader`, and `users`, and at least one host.
Generated modules may live at other paths if the declarations are still found
by the structure parser.

Use `--static` to skip Nix evaluation and `--system` to evaluate the first host
to its toplevel derivation.

## The installer cannot find a disk

- The target must be at least 30 GiB or have a free region of that size.
- The installer never shrinks an existing filesystem.
- Check firmware mode and whether the disk is already mounted.

## The install fails at the template step

- For a URL template, confirm the repository URL, branch, and token. The token
  is used through a temporary credential file that is removed after use.
- For the embedded template, no network is needed for the template source, but
  Nix still needs access to a binary cache.
- A bad template URL fails before the disk is written.

## The discovery ISO does not speed up the install

The discovery ISO looks for LAN cache peers with `nix-cache-discovery`. With no
reachable peer it falls back to public caches and behaves like the online ISO.

## The machine does not boot

- Confirm the firmware mode matches the installed bootloader: UEFI uses the
  ESP; BIOS uses the BIOS boot partition and GRUB.
- On UEFI, check the boot order. The installer restores the boot order when it
  creates the entry.
- If root is encrypted, confirm the passphrase is entered at the boot prompt.

## Preparing a template with an existing /home drive fails

The existing mount path rejects the target disk, the live medium, mounted
devices, removable devices, ESP partitions, and unsupported filesystems. For a
LUKS2 partition, confirm the passphrase opens it before the install.
