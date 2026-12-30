---
title: Tools
description: Ojuny command-line tools, desktop tools, and services with links to each repository.
sidebar:
  order: 1
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

This page lists the command-line tools, desktop applications, and services in
the Ojuny repositories. Each repository owns the detailed reference for its
tool.

## Command-line tools

| Tool | What it does |
| --- | --- |
| [`ojuny`](/cli/ojuny/) | Runtime and flake commands for display, network, audio, services, Nix, and diagnostics |
| [`ojuny-patches`](/cli/ojuny-patches/) | Manages git-backed patch repositories and installs patch modules |
| [`server-modules`](/home-server/docs/services/) | Lists, previews, installs, and checks server module pages from locked inputs |
| [`ojuny-cluster-gui`](/cluster/docs/tools/) | Runs the cluster web GUI against a flake checkout or as a system service |

## Desktop and management tools

| Tool | What it does | Reference |
| --- | --- | --- |
| [Media Creator](/tools/media-creator/) | Builds install and live images and writes USB media | [README](https://github.com/ojuny-project/ojuny-media-creator) |
| [nix-settings-gui](/configuration/settings-gui/) | Edits annotated Nix settings pages in a GTK window | [OPTIONS.md](https://github.com/ojuny-project/nix-settings-gui/blob/main/OPTIONS.md) |
| [nix-web-gui](https://github.com/ojuny-project/nix-web-gui) | Browser settings editor with PAM login, per-user workers, and a git workflow | [README](https://github.com/ojuny-project/nix-web-gui) |
| [ojuny-welcome](https://github.com/ojuny-project/ojuny-welcome) | First-boot setup wizard for monitors, audio, browser, theme, apps, patches, and settings | [README](https://github.com/ojuny-project/ojuny-welcome) |
| [nix-regedit](https://github.com/ojuny-project/nix-regedit) | Registry-style editor for flake attributes and module values | [OPTIONS.md](https://github.com/ojuny-project/nix-regedit/blob/main/OPTIONS.md) |
| [nix-shell-gui](https://github.com/ojuny-project/nix-shell-gui) | Searches nixpkgs and launches packages with `nix run` or `nix shell` | [OPTIONS.md](https://github.com/ojuny-project/nix-shell-gui/blob/main/OPTIONS.md) |
| [simple-nix-update-gui](/configuration/updates/) | Checks whether the running system matches its flake and starts a rebuild | [OPTIONS.md](https://github.com/ojuny-project/simple-nix-update-gui/blob/main/OPTIONS.md) |
| [nix-cleaner](/configuration/updates/#garbage-collection-and-the-store) | Shows GC roots and store usage and removes selected roots through `pkexec` | [OPTIONS.md](https://github.com/ojuny-project/nix-cleaner/blob/main/OPTIONS.md) |
| [nix-cache-discovery](/configuration/updates/#lan-cache) | LAN binary-cache proxy with peer discovery and public fallback | [OPTIONS.md](https://github.com/ojuny-project/nix-cache-discovery/blob/main/OPTIONS.md) |
| [nix-connect](https://github.com/ojuny-project/nix-connect) | LAN discovery, pairing, SSH, install, deploy, and update service with CLI, TUI, and GTK client | [README](https://github.com/ojuny-project/nix-connect) |
| [nix-builder-discovery](https://github.com/ojuny-project/nix-builder-discovery) | LAN remote-builder discovery with explicit pairing and a Nix build hook | [README](https://github.com/ojuny-project/nix-builder-discovery) |
| [nix-cve](https://github.com/ojuny-project/nix-cve) | Web panel that scans registered public flakes for vulnerabilities | [README](https://github.com/ojuny-project/nix-cve) |
| [desktop-scratchpad](https://github.com/ojuny-project/desktop-scratchpad) | Temporary spatial file workspace for the desktop | [Design](https://github.com/ojuny-project/desktop-scratchpad/tree/main/docs/design) |
| [ojuny-login-splash](https://github.com/ojuny-project/ojuny-login-splash) | Login splash shown while MangoWM and the shell start | [README](https://github.com/ojuny-project/ojuny-login-splash) |
| [ojuny-liveimg](https://github.com/ojuny-project/ojuny-liveimg) | Builds, writes, and updates persistent live USB images | [README](https://github.com/ojuny-project/ojuny-liveimg) |

## Included with specific templates

- The base template includes `nix-settings-gui`, `ojuny`, `ojuny-patches`,
  update checking, cache discovery, the manual, and the desktop tools.
- The Console template uses `nix-web-gui` and `nix-connect` for management and
  does not install `nix-settings-gui`.
- The Home Server templates include `nix-web-gui`, `nix-connect`, the web
  manual, and the server module workflow.
- The CI server includes Hydra, `nix-cache-discovery`, `nix-web-gui`,
  `nix-connect`, and `ojuny`.

## Limits

Individual tools state their own requirements and limits in their repository
documentation. Patches are third-party Nix modules with full build privileges;
review a patch before installing it.
