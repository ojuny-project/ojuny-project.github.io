---
title: Console requirements
description: Hardware, software, Steam, and network needs for Ojuny Console.
sidebar:
  order: 7
type: reference
audience: user
appliesTo: ojuny-console-template, ojuny-console-desktop, ojuny-console-installer
source: ~/repos/console/ojuny-console-template/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Console is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## Template

- `x86_64-linux`.
- NixOS with the `nix-command` and `flakes` experimental features enabled.
- `git` on `PATH`.
- Steam from nixpkgs with unfree packages allowed.
- A Steam account owned by the user. The repository stores none.
- A GPU and display that Steam and gamescope support.

## Desktop session layer

- NixOS or Home Manager with flakes enabled.
- Steam, gamescope, and a Wayland display manager.
- The same Steam account requirement.

## Network

- A LAN connection for `nix-web-gui` on port 8787 and `nix-connect` on ports
  5060 and 5061.
- The firewall opens those ports on the LAN by default. Restrict them from the
  Nix settings page when the network is not trusted.
- A working network for the first Steam sign-in and any online game features.

## Hardware

- A controller is recommended but not required for the first boot; the setup app
  is terminal-based.
- HDR and VRR depend on the GPU, kernel, Mesa, and display.
- A display with standard HDMI or DisplayPort audio is required for TV sound.

## Installer

The console installer repository contains a design draft only. Its requirements describe
a planned installer and are not backed by code yet.
