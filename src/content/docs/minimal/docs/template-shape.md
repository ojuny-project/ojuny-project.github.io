---
title: Minimal template shape
description: The generated modules, flake outputs, scripts, and minimum requirements.
sidebar:
  order: 2
type: reference
audience: contributor
appliesTo: ojuny-minimal-template
source: ~/repos/minimal/ojuny-minimal-template/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Minimal is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## Repository layout

```text
flake.nix
flake.lock
modules/
  00-hardware.nix
  00-host.nix
  00-user.nix
  minimal-system.nix
scripts/
  setup.sh
  generate-hw.sh
  generate-user.sh
  create-new-system.sh
  prepare-repo.py
  regenerate-hardware.sh
  check-template.py
  flake_structure.py
```

The flake also has CI targets under `ci/`.

## Modules and outputs

- `minimal-system.nix` declares `host-imports`, `system-configuration`, and
  `system-networking`.
- The generated modules declare `system-hardware`, `system-bootloader`, and
  `users`; `00-host.nix` declares the host.
- Flake outputs include `nixosConfigurations.ojuny` and
  `nixosConfigurations.ojuny-aarch64`, seven apps per system, and
  `checks.template`.
- The generated placeholder modules are tracked in git. Only
  `modules/facter.json` is gitignored.

## Apps

`setup`, `generate-hw`, `generate-user`, `create-new-system`, `prepare-repo`,
`regenerate-hardware`, and `check` are exposed for `x86_64-linux` and
`aarch64-linux`.

## Minimum template requirements

A template is valid when it has an `x86_64-linux` or `aarch64-linux` flake with
at least one host, no hand-edited machine data in tracked files, generated
hardware, user, and host modules at the documented paths, setup and generator
apps, and an install path that accepts an injected user, hostname, and hardware
profile. A settings GUI, patch switch, desktop, and application catalog are
optional additions.

## Checks

`nix run .#check` validates required files, module declarations, and hosts. It
runs Nix host-list evaluation by default, skips Nix with `--static`, and
evaluates the first host toplevel with `--system`. `nix flake check` runs the
static `checks.template`.
