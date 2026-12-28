---
title: Obunny requirements
description: Hardware, accounts, and network needs for the family machine.
sidebar:
  order: 5
type: reference
audience: user
appliesTo: obunny-template, obunny-installer
source: ~/repos/obunny/obunny-installer/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Obunny is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## Hardware

- An `x86_64-linux` machine with a display and a keyboard.
- UEFI firmware is recommended; BIOS boot works through GRUB.
- Enough storage for the base system and the enabled applications.
- A network adapter that works during the install; Wi-Fi can be configured after first boot.
- A second disk only if you choose to keep family files on separate storage.

## Accounts

- One parent administrator account with a password.
- One child profile with a display name and a simple sign-in.
- The child profile does not need a password when the lock-screen flow is used at home, but a password is recommended for portability.

## Network

- A wired connection during the online install.
- Access to the Ojuny binary cache or a reachable LAN cache.
- A browser only when the family browser feature is enabled.

## Not required

- No cloud account and no remote family service.
- No printer, joystick, or television.
- No second administrator account.

## Supported profile

- The child session is designed for a single local child profile.
- A parent can add another parent administrator after install from the parent settings page.
- Multiple child profiles are outside the first scope.
