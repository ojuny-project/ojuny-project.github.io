---
title: Console installation
description: The setup app, the session module path, and the draft installer state.
sidebar:
  order: 2
type: how-to
audience: user
appliesTo: ojuny-console-template, ojuny-console-desktop, ojuny-console-installer
source: ~/repos/console/ojuny-console-template/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Console is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## Requirements first

The machine needs `x86_64-linux`, NixOS with flakes enabled, `git` on `PATH`, Steam from nixpkgs with unfree packages allowed, a Steam account, and a GPU and display that gamescope supports.

## Fork and setup

1. Fork `ojuny-console-template`.
2. On the target, run `nix run .#setup`.
3. The setup app asks for the fork URL, a branch, and a clone location. It runs the hardware generator, the user generator, and the new-system generator.
4. Accept the rebuild and reboot prompt when the configuration is ready.

The setup app writes the generated hardware, user, and host modules. After reboot, open `http://<host>:8787` for `nix-web-gui` and sign in with a `wheel` account.

## Check before install

```sh
nix run .#check
nix run .#check -- --system
```

The check validates required files, module declarations, hosts, and annotation placement.

## Add the session layer to an existing NixOS system

```nix
{
  inputs.ojuny-console-desktop.url = "github:ojuny-project/ojuny-console-desktop";

  outputs = { nixpkgs, ojuny-console-desktop, ... }: {
    nixosConfigurations.console = nixpkgs.lib.nixosSystem {
      system = "x86_64-linux";
      modules = [
        ojuny-console-desktop.nixosModules.default
        {
          nixpkgs.config.allowUnfree = true;

          desktop.ojuny.console = {
            enable = true;
            autoLogin.enable = true;
            autoLogin.user = "player";
          };
        }
      ];
    };
  };
}
```

Do not enable `programs.steam.gamescopeSession`. It writes `steam.desktop` and claims the `steam` session id; the module refuses that configuration.

## Home Manager

The Home Manager module installs the session file under
`~/.local/share/wayland-sessions/`, plus gamescope, Steam, session variables,
and the optional theme service. Auto-login, power, and the greeter are
NixOS-only.

## Installer

`ojuny-console-installer` contains a design draft only. There are no ISO images, no raw
disk image, and no first-boot flow. That repository currently contains only a
README, a draft document, a license, and a gitignore.

## Panel defaults

`nix-web-gui` listens on `0.0.0.0:8787` with the firewall port opened on the LAN
and `allowedGroups = [ "wheel" ]`. `nix-connect` is enabled with its info and
control ports opened on the LAN. Restrict both from the Nix settings page when
the console is on an untrusted network.
