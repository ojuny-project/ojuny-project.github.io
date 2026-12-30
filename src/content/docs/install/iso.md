---
title: Installer ISO
description: Build the Calamares installer ISO or use the Media Creator.
sidebar:
  order: 1
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

The Ojuny installer is a Calamares live ISO built from `ojuny-installer`. It
boots the Ojuny desktop, runs Calamares, partitions and mounts the target,
copies the template, generates the hardware, user, and host modules, and runs
`nixos-install --flake`.

The [Media Creator](/tools/media-creator/) builds and writes the installer
images from a desktop application. Use the commands below to build directly.

## Variants

- `ojuny-iso`: attended online installer.
- `ojuny-iso-discovery`: attended installer using local cache discovery.
- `ojuny-iso-offline`: attended full-system image with the default target
  closure and locked template inputs.

Both `x86_64-linux` and `aarch64-linux` images are available. aarch64 is
UEFI-only; x86_64 supports UEFI and BIOS.

## Requirements

- Nix with flakes enabled.
- 4 GiB RAM and a 30 GiB target disk.
- An 8 GB USB key. Offline images are checked against 8,000,000,000 bytes.
- Network access for online and discovery installs. Offline installs cover the
  default full system without network; unusual hardware and optional patches may
  still need network access.

## Build

```sh
git clone https://github.com/ojuny-project/ojuny-installer
cd ojuny-installer
nix build .#ojuny-iso
```

Build an explicit architecture with
`nix build .#packages.aarch64-linux.ojuny-iso`. Discovery and offline use
`ojuny-iso-discovery` and `ojuny-iso-offline`. Images land in
`result/iso/*.iso`.

To build around a modified template:

```sh
nix build .#ojuny-iso --override-input ojuny-template path:$HOME/repos/my-template
```

## Install

Calamares pages cover welcome, template, locale, keyboard, users, git origin,
partitioning, summary, install, and finish.

- Template mode chooses bundled or custom. Bundled uses the pinned template.
  Custom clones the repository, branch, and optional token entered on the page.
  The installer writes the new user, hostname, and hardware into the clone.
- The account and git origin pages configure the primary user, git repository,
  and optional credentials.
- Erase disk, replace partition, and install alongside support ext4, btrfs, xfs,
  f2fs, and vfat shrink. NTFS resize is not supported. Windows must be installed
  first; shrink Windows partitions in Windows Disk Management and keep the
  BitLocker recovery key.
- LUKS2 root encryption is offered. On BIOS with encrypted boot, the installer
  generates `/boot/crypto_keyfile.bin` and enables GRUB cryptodisk.
- Every partition choice offers a swap choice: none, swap without hibernate, or
  swap with hibernate.
- A second drive or partition can be used as `/home` in reformat or existing
  mode. Existing mode accepts ext4, btrfs, xfs, f2fs, or LUKS; vfat and NTFS are
  rejected.
- The installer enables the optional rEFInd multiboot helper when another
  internal ESP or operating system would not be visible to systemd-boot.
- The installed system enables the recovery UKI by default and adds an
  `Ojuny Recovery` firmware entry.

## What the installer writes

- Configuration at `/home/<user>/repos/nix-flake`, initialized as a git
  repository.
- Generated hardware, bootloader, user, host, and facter modules using the
  template module contract.
- A boot order that places `Linux Boot Manager` and `Ojuny Recovery` at the top
  of the internal entries.
- The installer runs the template's `seed-home` app when present.

## Limits

- The offline ISO covers the default full system. Out-of-tree drivers, unusual
  hardware, and optional patches may need the network.
- The ISO installs the template revision it was built with.
- The live, discovery, and offline images currently include a temporary debug
  SSH probe in `nixos/debug.nix`; it is planned for removal before release.
- Remote setup and remote install scripts are deprecated. Use `nix-connect` for
  remote deployment.

## Related

- [Unattended ISO](/install/unattended-iso/)
- [Media Creator](/tools/media-creator/)
- [Multiboot](/install/multiboot/)
- [Recovery](/install/recovery/)
