---
title: Pro installation
description: Install the Pro desktop module or run a preset session.
sidebar:
  order: 2
type: how-to
audience: user
appliesTo: ojuny-pro-template, ojuny-pro-installer, ojuny-pro-desktop
source: ~/repos/pro/ojuny-pro-desktop/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Pro is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## Run a preset session

The desktop flake exports runnable nested GNOME sessions with temporary XDG
directories:

```sh
nix run .#default
nix run .#windows-like
nix run .#macos-like
```

From another directory, use the GitHub flake reference:

```sh
nix run github:ojuny-project/ojuny-pro-desktop#default
```

## Add the NixOS module

```nix
{
  inputs.ojuny-pro-desktop.url = "github:ojuny-project/ojuny-pro-desktop";

  outputs = { nixpkgs, ojuny-pro-desktop, ... }: {
    nixosConfigurations.myhost = nixpkgs.lib.nixosSystem {
      modules = [
        ojuny-pro-desktop.nixosModules.default
        {
          desktop.ojuny.pro.enable = true;
          desktop.ojuny.pro.preset = "default";
        }
      ];
    };
  };
}
```

Rebuild the host after adding the module. The NixOS module enables GNOME, GDM,
the configured Wayland session, portals, the dconf profile, the allowlisted
extensions, and the selected applications.

## Add the Home Manager module

```nix
{
  imports = [ ojuny-pro-desktop.homeManagerModules.default ];

  desktop.ojuny.pro.enable = true;
}
```

Home Manager installs the session entry in the user profile. See
[requirements](/pro/docs/requirements/) for the display manager limit.

## Template and installer status

`ojuny-pro-template` and `ojuny-pro-installer` do not have flake files or
install media yet. There is no Pro ISO, setup app, or unattended install path to
run. Use the desktop module until those repositories are implemented.
