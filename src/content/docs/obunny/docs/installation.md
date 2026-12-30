---
title: Obunny installation
description: Run the Obunny desktop or add its NixOS module.
sidebar:
  order: 2
type: how-to
audience: user
appliesTo: obunny-template, obunny-installer, obunny-desktop
source: ~/repos/obunny/obunny-desktop/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Obunny is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## Run without installing

```sh
nix run github:ojuny-project/obunny-desktop
```

The runner creates temporary XDG config, state, cache, data, and runtime
directories, links the generated configuration, applies a Mesa fallback when
`/run/opengl-driver` is absent, and starts the session under `dbus-run-session`.
The temporary directories are removed on exit. It starts the compositor, bar,
and helpers only, not system services.

## Add the NixOS module

```nix
{
  inputs.obunny-desktop.url = "github:ojuny-project/obunny-desktop";

  outputs = { nixpkgs, obunny-desktop, ... }: {
    nixosConfigurations.family = nixpkgs.lib.nixosSystem {
      system = "x86_64-linux";
      modules = [
        obunny-desktop.nixosModules.default
        {
          desktop.obunny.enable = true;
        }
      ];
    };
  };
}
```

Rebuild the host. The module registers the `obunny` Wayland session, enables
GDM and its themed login screen by default, sets the default session to
`obunny`, wires portals and polkit, and installs the session packages. Set
`desktop.obunny.greeter.enable = false` to keep another display manager or
greeter.

Add extra applications to `desktop.obunny.apps` and rebuild to place them in the
drawer.

## Template and installer status

`obunny-template` and `obunny-installer` contain README files only. There is no
template setup app, ISO, unattended install, account creation flow, or parental
control configuration to run yet.
