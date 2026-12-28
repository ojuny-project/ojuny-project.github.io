---
title: Obunny installation
description: How to install the family machine and create the parent and child accounts.
sidebar:
  order: 2
type: how-to
audience: user
appliesTo: obunny-template, obunny-installer
source: ~/repos/obunny/obunny-installer/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Obunny is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

Obunny installs from its own image or from an existing NixOS system. Both paths create a parent administrator account and one child profile.

## Before you begin

- An `x86_64-linux` machine with a UEFI or BIOS boot path and at least one display.
- A wired network for the online install.
- The name and password for the parent administrator.
- The name and a simple sign-in for the child profile.
- A target disk that can be erased if you install from media.

## Install from the Obunny ISO

1. Write the Obunny ISO to a USB key.
2. Boot the key and choose the family install.
3. Select the system disk and confirm the destructive write.
4. Create the parent administrator account and hostname.
5. Create the child profile and set its display name.
6. Optionally enable disk encryption for the family machine.
7. Install and reboot.

The machine boots into the parent account on first boot so the shelf and schedule can be configured before the child uses it.

## Install from an existing NixOS system

Add the Obunny template and desktop modules to a running flake, then rebuild. The parent account remains the owner of the flake; the child profile is declared by the template.

## Unattended install

The unattended path takes a declarative answer file with the parent, the child, the hostname, and the disk selection. The same file can enable disk encryption and choose the default palette. It is meant for a machine you prepared ahead of time and it wipes the selected disk.

## After install

1. Open the parent settings page in a browser on the LAN, or sign in at the desktop with the parent account.
2. Choose the applications that should appear on the shelf.
3. Set the daily screen-time window and the wind-down reminder.
4. Sign out and let the child sign in.

## Limits on this page

- The unattended path does not configure Wi-Fi.
- Disk encryption is recommended for a portable machine and optional for a family desktop.
- There is no cloud account during install.

## Next

Read [desktop](/obunny/docs/desktop/) for the session layout, or
[configuration](/obunny/docs/configuration/) for the parent pages.
