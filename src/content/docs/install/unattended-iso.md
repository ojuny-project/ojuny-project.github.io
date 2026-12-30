---
title: Unattended ISO
description: Build a pre-configured installer that wipes a disk and installs without prompts.
sidebar:
  order: 4
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

The unattended ISO is built for a specific template and target disk. It boots a
console environment, partitions the target with disko, copies the template to
`/home/<user>/repos/nix-flake`, regenerates hardware, and runs
`nixos-install --flake` without interaction. It wipes the configured disk.

The [Media Creator](/tools/media-creator/) provides a graphical unattended
wizard and builds the same variants.

## Variants

- Online: `unattended-iso`. Live environment and install need network access.
- Offline: `unattended-iso-offline`. Carries the target closure and build
  inputs for a network-free default install.
- Discovery: `unattended-iso-discovery`. Adds `nix-cache-discovery` to the
  online image.

Both `x86_64-linux` and `aarch64-linux` targets are available; aarch64 is
UEFI-only.

## Requirements

- Nix with flakes enabled.
- 4 GiB RAM and a target disk of at least 30 GiB.
- A stable disk path such as `/dev/disk/by-id/...`.
- A wired connection for online and discovery variants. Wi-Fi is not configured.
- An 8 GB USB key for the ISO.

## Build

```sh
nix run github:ojuny-project/ojuny-installer#make-unattended-iso -- \
  --flake https://github.com/ojuny-project/ojuny-template \
  --disk /dev/disk/by-id/...
```

The wrapper passes the template URL or local path through `--override-input`.
Add `--offline` or `--discovery`; the flags are mutually exclusive. Use
`--dry-run` to inspect settings and build commands without building. Pass
`--system aarch64-linux` for an aarch64 image from an x86_64 host.

The script accepts firmware, mode, account, password, SSH keys, timezone, locale,
keymap, swap size, confirmation delay, final action, and optional home drive
settings. Output goes to `result-unattended/`.

## Modes

- Prepared: use the fork as-is and regenerate only hardware data.
- Bundled: copy the fork and run `prepare-repo` with the installer settings to
  generate user, host, and configuration values.

## Install flow

1. The live ISO boots to a console and starts `ojuny-unattended-install`.
2. The service waits for the target disk and optional countdown, then wipes it.
3. disko creates a GPT layout with a BIOS boot partition on x86_64, an ESP, an
   ext4 root or LUKS2 encrypted root, and optional swap.
4. The flake snapshot is copied to `/mnt/home/<user>/repos/nix-flake`.
5. `regenerate-hardware` writes the hardware module and facter report, and the
   installer adds the disko layout.
6. The copy is committed and `nixos-install --flake` installs the system.
7. The machine reboots or powers off.

On failure the service prints the error and starts a root shell on tty1.

## Limits

- Destructive: the configured disk is wiped without prompts.
- Wi-Fi is not configured. The unattended network path needs a wired connection.
- UEFI and BIOS are separate builds; firmware is fixed at build time.
- There is no automatic revert. Use the NixOS generation menu or an explicit
  rollback.
- The installed flake is modified before install, so it records the installed
  configuration rather than the pristine fork.

## Related

- [Installer ISO](/install/iso/)
- [Media Creator](/tools/media-creator/)
- [Recovery](/install/recovery/)
