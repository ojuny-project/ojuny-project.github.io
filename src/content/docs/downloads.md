---
title: Downloads
description: Repositories, media builds, and the source-first release model.
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

Ojuny is distributed as source flakes and GitHub repositories. Some tools also
have release workflows that build prebuilt bundles or AppImages. There is no
package archive, binary cache, or paid tier, and no ISO release exists yet.

## Repositories

| Component | Repository |
| --- | --- |
| Base desktop | [ojuny-desktop](https://github.com/ojuny-project/ojuny-desktop) |
| Base template | [ojuny-template](https://github.com/ojuny-project/ojuny-template) |
| CLI and patch manager | [ojuny-cli](https://github.com/ojuny-project/ojuny-cli) |
| Installer | [ojuny-installer](https://github.com/ojuny-project/ojuny-installer) |
| Minimal template and installer | [ojuny-minimal-template](https://github.com/ojuny-project/ojuny-minimal-template), [ojuny-minimal-installer](https://github.com/ojuny-project/ojuny-minimal-installer) |
| Live image | [ojuny-liveimg](https://github.com/ojuny-project/ojuny-liveimg) |
| Media Creator | [ojuny-media-creator](https://github.com/ojuny-project/ojuny-media-creator) |
| Patch registry | [ojuny-patches](https://github.com/ojuny-project/ojuny-patches) |
| Manual | [ojuny-manual](https://github.com/ojuny-project/ojuny-manual) |
| Site | [ojuny-site](https://github.com/ojuny-project/ojuny-site) |

Template repositories for Pro, Console, Obunny, Home Server, Infrastructure, and
Cluster are listed on their template pages.

## Install media

The [Media Creator](/tools/media-creator/) is the desktop application for
building and writing media. It builds attended and unattended Ojuny and Minimal
installer ISOs, nix-connect deploytarget ISOs, and persistent live USB images,
then writes them to USB devices.

```sh
nix run github:ojuny-project/ojuny-media-creator
```

Per-architecture AppImages are built by the Media Creator release workflow for
Linux systems without Nix. Use `packages.<system>.appimage` to build one
locally; see [Media Creator](/tools/media-creator/) for requirements.

## Build media directly

The main installer repository builds six ISO targets for `x86_64-linux` and
`aarch64-linux`:

```sh
git clone https://github.com/ojuny-project/ojuny-installer
cd ojuny-installer
nix build .#ojuny-iso
```

The attended variants are `ojuny-iso`, `ojuny-iso-discovery`, and
`ojuny-iso-offline`. The unattended wrapper is `make-unattended-iso`, with
`--offline` and `--discovery` selecting the other variants. Images land in
`result/iso/*.iso` or `result-unattended/`. See
[Installer ISO](/install/iso/) and [Unattended ISO](/install/unattended-iso/).

The Minimal installer builds `ojuny-minimal-iso` and
`ojuny-minimal-iso-discovery` for x86_64. See
[Minimal installer](/minimal/docs/installer/).

## Persistent live USB

Use the Media Creator Live image flow or build and write with `ojuny-liveimg`:

```sh
nix run github:ojuny-project/ojuny-liveimg#build -- --size 32G
nix run github:ojuny-project/ojuny-liveimg#install -- --device /dev/sdX --image ojuny-liveimg.img --size 32G --yes
```

The OS runs from a read-only image with an overlay store. `/home` and
`/var/lib/nixos` persist on a separate ext4 partition. Updates replace the OS
image without touching home data.

## Releases

There is no release schedule. Release workflows publish bundles, flake
tarballs, and `SHA256SUMS` for individual tools, and build Media Creator
AppImages on tags or manual dispatch. Repository release pages are the source
for published assets:

- [Installer releases](https://github.com/ojuny-project/ojuny-installer/releases)
- [CLI releases](https://github.com/ojuny-project/ojuny-cli/releases)
- [Template releases](https://github.com/ojuny-project/ojuny-template/releases)
- [Media Creator releases](https://github.com/ojuny-project/ojuny-media-creator/releases)

## Requirements

- Nix with flakes enabled for source builds.
- At least 4 GiB RAM for the Calamares and unattended installers.
- An 8 GB USB key for compressed installer images.
- Wired network for online and discovery installs. Offline images install the
  default system without network access.
- A target disk. The unattended installer wipes the configured disk.

## Verify what you build

Flakes pin repositories and dependencies in `flake.lock`. Review the lock file
and build from a commit you trust. The installer installs the template revision
recorded in its image. A prepared repository keeps its own lock and may rebuild
packages from source.

## Support and license

Support is best effort through GitHub issues on the owning repository. There is
no support team or paid support.

Ojuny is GPL-3.0. It builds on NixOS, nixpkgs, flake-parts, import-tree, Home
Manager, MangoWM, Dux Modular Shell, Stylix, base16-schemes, Calamares, disko,
and the supporting tools named in each repository.
