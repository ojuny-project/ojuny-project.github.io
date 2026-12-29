---
title: Creating patches
description: Repository layout, metadata, and the module shape.
sidebar:
  order: 2
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

A patch repository contains one or more patches and their metadata.

A patch is a flake-parts module with nix-settings-gui annotations. It is not
Ojuny-exclusive: the annotations do not affect how the module functions, so the
same module can be used standalone on any NixOS install. Any flake-parts module
can become a patch with minor modifications.

The best practice is a global enable toggle plus settings GUI annotations. A
patch can change anything a flake-parts module can change, and there is no
special patch API or sandbox.

## Layout

```text
modules/patches/<id>.nix
<id>/metadata.md
```

The ID includes the `patch-` prefix. Use lowercase letters, digits, and single
dashes, for example `patch-distrobox`.

An existing legacy install named `<NN>-<id>.nix`, including the older
`<NN>-patch-<name>.nix` form, is upgraded to `<id>.nix`. Installation refuses
when the current file and a legacy file both exist, or when more than one
legacy file matches.

## Metadata

```text
name: Distrobox
id: patch-distrobox
description: Container-based distro environments backed by Podman
dependencies:
version: 1
```

`name`, `description`, `version`, and `id` are required. The value of `id` must
match the directory and file name. `dependencies` is optional. It is a
comma-separated list of patch IDs.

The dependency check looks for files in the local patch directory; it does not
compare versions. Missing dependencies are installed first, recursively.
Dependency cycles are rejected. The check confirms that a file exists; it does
not verify its contents.

## Why patches instead of forks

Patches work like game modding. Each patch is a self-contained file, so patches
do not create merge conflicts with each other or with your configuration. That
is much simpler than maintaining a fork for one feature.

## Module shape

The default patch module has one wrapper module and up to two backend modules:

- `flake.modules.nixos.patch-<name>` is the wrapper. It declares only the
  `ojuny.patch.<namespace>.enable` option, its `@option` annotation and
  disabled default, conditionally imports the backends, and links the Home
  Manager backend through `home-manager.sharedModules`.
- `flake.modules.nixos.<name>-backend` and
  `flake.modules.homeManager.<name>-backend` hold the implementation. Each has
  an `options = { ... };` section for the patch's options and a
  `config = { ... };` section for option assignments and gated install logic.
  Use the exact `<name>-backend` binding names; leave the sections empty when a
  backend has no work.

A backend module can also declare top-level `imports = [ ... ];` beside
`options` and `config` for modules from additional flake inputs, for example
`imports = [ inputs.obunny-desktop.nixosModules.obunny-desktop-base ];`. Keep
`imports` a top-level module attribute; do not put it inside `options` or
`config`. In the Patch Creator, adding an input under Additional inputs resolves
the NixOS and Home Manager module exports from its flake, and clicking an export
toggles it into the matching backend's top-level `imports` list.

`<namespace>` is the camelCase form of `<name>`; for example `my-patch` uses
`myPatch`. Keep the `@menu` header before the first `flake.modules` binding and
put `# @inputs` markers at the top of the file. The reference template is
`templates/patch-template.nix` in the `ojuny-patches` registry.

```nix
/*
  @menu
  displayname = "My patch";
  icon = "application-x-executable-symbolic";
  order = 100;
  description = "Adds a small custom feature to the host.";
  category = "Patches";
  systems = [ "all" ];
*/

{ self, inputs, ... }:

{
  flake.modules.nixos.patch-my-patch =
    args@{ config, lib, pkgs, options, ... }:
    {
      options = {
        ojuny.patch.myPatch.enable = lib.mkEnableOption "the My patch patch";
      };

      imports = [
        (lib.mkIf (
          config.ojuny.patch.myPatch.enable && (config.ojuny.patches or true)
        ) (self.modules.nixos.my-patch-backend args))
      ];

      config = {
        # @option widget = "switch"; label = "My patch"; group = "Patches"; description = "Enable the My patch patch.";
        ojuny.patch.myPatch.enable = false;

        home-manager.sharedModules = lib.mkIf (
          config.ojuny.patch.myPatch.enable && (config.ojuny.patches or true)
        ) [ self.modules.homeManager.my-patch-backend ];
      };
    };

  flake.modules.nixos.my-patch-backend =
    { config, lib, pkgs, options, ... }:
    {
      options = { };

      config = { };
    };

  flake.modules.homeManager.my-patch-backend =
    { config, lib, pkgs, osConfig ? { }, options, ... }:
    {
      options = { };

      config = { };
    };
}
```

The installer rejects a module that defines neither
`flake.modules.nixos.patch-<name>` nor
`flake.modules.homeManager.patch-<name>`. The template imports every `patch-*`
module while `ojuny.patches` is enabled, and it also gates Home Manager patch
modules on the host's `ojuny.patches`. The `config.ojuny.patches or true`
expression keeps the patch usable standalone, where the template option may
not exist. In a real patch, add custom options under
`ojuny.patch.<namespace>.*` in the backend `options` section, and put option
assignments and `@option` annotations in the backend `config` section. Do not
put non-enable options, option assignments, or annotations in the wrapper
`config`.

## Add options to the settings GUI

A patch can be a normal settings page. Add an `@menu` header and `@option`
comments if you want it to appear in the GUI:

```nix
/* @menu
   displayname = "Distrobox";
   icon = "application-x-executable-symbolic";
   order = 32;
   description = "Container-based distro environments backed by Podman";
   category = "Patches";
   systems = [ "all" ];
*/
```

The `@menu` header is file-level and must appear before the first
`flake.modules.*` binding. `@option` binds to the assignment directly below it.
In the default patch shape, the enable annotation lives above the enable
assignment in the wrapper `config`. Every other annotated option assignment
belongs in the matching backend's plain `config = { ... };` set, next to the
option it configures. Keep `config` a plain attribute set; do not merge it with
`//` or `lib.optionalAttrs` around annotated assignments. Do not put annotated
assignments inside a `lib.mkIf` body, `lib.mkMerge`, a list literal, `map`,
`forEach`, or `lib.optionalAttrs`; the scanner does not descend into those
shapes, so the control is missing or loses its annotation. Gate install logic
with `lib.mkIf` on unannotated assignments or by conditionally importing the
backend. Inside an annotated submodule, an unannotated child is still rendered,
so set `hidden = true` on that child when it must stay out of the GUI.

Editor patches declare an off-by-default `defaultEditor` switch instead of
writing `EDITOR` unconditionally. The template owns the global editor default
(`micro`, at `mkDefault` priority), so an editor patch switch overrides it. The
template asserts that at most one of the nixvim, emacs, helix, and zed
`defaultEditor` switches is enabled.

Installation does not enable the patch, but the page can still be shown so the
user can turn it on. Patches are disabled by default.

## Test a patch

Add the repository, sync it, and install the patch by ID:

```sh
ojuny-patches repo add https://github.com/<you>/<repo>
ojuny-patches sync
ojuny-patches list available
ojuny-patches install <id>
```

Enable it in the settings GUI, rebuild, and confirm that disabling it removes
the packages and services cleanly. Turn the patch off and rebuild before
removing it; removing a module while its options are still set fails
evaluation.

The registry keeps the annotation check at `tests/annotations.py`. Run it from
the repository root before publishing:

```sh
python3 tests/annotations.py
```

## Publish

Push the repository to a git host and add its URL, or a local clone path:

```sh
ojuny-patches repo add https://github.com/<you>/<repo>
ojuny-patches sync
```

The default registry is
[ojuny-patches](https://github.com/ojuny-project/ojuny-patches). Document the
patches, their dependencies, and any manual steps in the repository README.
Authors maintain their own patches.

Patches that are vibe-coded must be marked in the registry. Responsibility for
an AI-assisted patch stays with the person who made it.

## Next

- [Patch security](/patches/security/)
- [ojuny-patches CLI](/cli/ojuny-patches/)
