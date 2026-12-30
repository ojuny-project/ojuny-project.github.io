---
title: ojuny CLI
description: Command surface, settings integration, output, and limits for ojuny.
sidebar:
  order: 1
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

`ojuny` wraps the system tools that own a feature: network, Wi-Fi, Bluetooth,
VPN, audio, media, display, storage, services, Secure Boot, Nix, shell, and
diagnostics. It does not store configuration or edit Nix files. Persistent
changes go through `ojuny settings` or the Nix files.

## Install

```sh
nix profile install github:ojuny-project/ojuny-cli#ojuny-cli
```

The package installs `ojuny`, its manual page, and bash, zsh, and fish
completions.

## Usage

```sh
ojuny status
ojuny wifi list
ojuny vpn up work
ojuny settings displays
ojuny build nixpkgs#hello
ojuny rebuild
```

Every command accepts `--help` and `--json`. A bare category runs its default
command, such as `ojuny vpn` for status and `ojuny keybinds` for the keybind
viewer. `ojuny settings <page>` opens that page in `nix-settings-gui`;
`ojuny raw-settings <page>` opens the matching module in `$VISUAL`, `$EDITOR`,
or `nano`. `ojuny raw-settings --list` prints the page and file table.

## Flake and rebuild

```sh
ojuny rebuild
ojuny rebuild boot
ojuny flake validate
ojuny flake update <input>
ojuny flake activate
ojuny flake rollback
```

The flake path resolves from `--flake`, `OJUNY_FLAKE`, the nix-settings-gui
configuration, then the current git root. Rebuild options follow
`nixos-rebuild` modes: `switch` is the default, `boot` makes the generation the
default for the next boot, and `rollback` activates a previous generation.
`ojuny rebuild` does not reload the desktop; nix-settings-gui owns reload and
splash behavior when it starts the rebuild.

`ojuny flake activate`, `ojuny flake gc`, `ojuny flake rollback`, and
`ojuny secureboot` mutations need root. The CLI prints a `sudo` hint.

## Services and logs

`ojuny service` and `ojuny logs` use `systemctl --user` and `journalctl --user`
unless run as root. To control a system service, run with `sudo`. Power and
session commands use `systemctl` and `loginctl`, so polkit may ask for
authentication.

## Output and diagnostics

- Human output uses aligned tables and color on a TTY. `NO_COLOR` and
  `CLICOLOR=0` disable color.
- `--json` prints one document with a stable envelope. `--quiet` prints only the
  primary value. `--verbose` prints the resolved backend command.
- `--dry-run` prints the command without running it.
- Exit codes: `0` success, `2` usage, `3` missing dependency, `4` backend
  failure, `5` validation failure, `6` conflict.
- `ojuny status --json` uses schema 2 with `data.network`, `data.audio`, and
  `data.shell` objects.
- `ojuny print-system-details` prints a support bundle with flake, host, kernel,
  session, backend versions, patch state, failed units, and recent journals.
- `ojuny debug on|off|status|tail|clear` controls debug logging.
- `ojuny ipc` exposes a Unix socket at `$XDG_RUNTIME_DIR/ojuny/ipc.sock` with
  `call`, `watch`, and `serve` subcommands.

## Limits

- `ojuny` wraps existing tools and does not implement network, audio, Bluetooth,
  or display stacks.
- Desktop commands that use the shell session exit with code 3 when run outside
  a running Dux Modular Shell session.
- `ojuny` does not manage Flatpak, Docker, containers, or virtualization. Those
  belong to optional patches.
- Command sets and flags can change before release.

## Reference

- [ojuny-cli repository](https://github.com/ojuny-project/ojuny-cli)
- `man ojuny`
- [ojuny-patches CLI](/cli/ojuny-patches/)
