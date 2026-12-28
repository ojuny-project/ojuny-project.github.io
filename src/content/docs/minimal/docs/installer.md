---
title: Minimal terminal installer
description: The screens, keys, disk layout, and install phases of the console installer.
sidebar:
  order: 3
type: reference
audience: user
appliesTo: ojuny-minimal-installer
source: ~/repos/minimal/ojuny-minimal-installer/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Minimal is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

`ojuny-minimal-installer` is a console-only live ISO with a full-screen TUI. It
installs the embedded Minimal template by default or a git URL with optional
token and branch, and leaves the installed system at a console login.

## Media

- `ojuny-minimal-iso` is the online ISO.
- `ojuny-minimal-iso-discovery` runs `nix-cache-discovery` and uses LAN cache
  peers before falling back to public substituters.
- There is no offline closure, unattended variant, or persistent image.

Build either image:

```sh
nix build .#ojuny-minimal-iso
nix build .#ojuny-minimal-iso-discovery
```

## Screens

- Welcome, Template, Git origin, System, Disk, Summary.
- Progress, Failure, and Finished.

The Template screen accepts a repository URL, an access token, and a branch.
An empty URL installs the embedded template. The System screen records locale,
keymap, timezone, hostname, username, full name, and password. The shell is
fixed to bash. The Disk screen sets firmware, target disk, mode, filesystem,
swap, encryption, and the optional second `/home` drive.

## Keys

- Arrows or Tab and Shift-Tab move focus.
- Enter edits, opens, toggles, or presses. Space toggles or presses.
- Esc cancels an edit; Ctrl-U clears an edit.
- Typing filters long lists.
- `q` or Ctrl-C quits to the root shell.

## Disk layout

The installer erases the whole disk or uses the largest free region of at least
30 GiB. It creates a BIOS boot partition when needed, a 4 GiB ESP, optional
swap, and a root filesystem in ext4, btrfs (with `@`, `@home`, and `@nix`
subvolumes), xfs, or f2fs. LUKS2 can wrap root. A separate home drive can be
kept on root, reformatted with optional LUKS2, or mounted from an existing
supported partition.

## Install phases

1. Check the target.
2. Prepare the template.
3. Partition and format.
4. Prepare the home filesystem.
5. Generate hardware.
6. Install Ojuny with `nixos-install`.
7. Finish the configuration and write the log, report, and flake.
8. Unmount.

## Limits

No NTFS resize or shrink, no Wi-Fi configuration, no Secure Boot enrollment, no
keeping an existing ESP, and no offline install.
