---
title: Media Creator
description: Build Ojuny install images and live USB images and write them to USB.
sidebar:
  order: 3
type: how-to
audience: user
appliesTo: ojuny-media-creator
source: ~/repos/core/ojuny-media-creator/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

`ojuny-media-creator` is a GTK4 application for building Ojuny install media and
writing it to USB devices. It has a Build section and a Write section.

## Run with Nix

The Nix package uses the host Nix installation and host store:

```sh
nix run github:ojuny-project/ojuny-media-creator
```

Requirements:

- Nix with flakes enabled.
- GTK4, libadwaita, and VTE4 from the package closure.
- `nixconnect` on `PATH` for deploytarget builds.
- `pkexec` and a working polkit agent for USB writes.

## AppImage

The AppImage runs on Linux systems without Nix. It contains the application
closure, Nix, `nom-cache-discovery`, `ojuny-liveimg`, a static write helper, and
a writable user-owned portable Nix store.

```sh
nix build github:ojuny-project/ojuny-media-creator#packages.x86_64-linux.appimage
```

Use `packages.aarch64-linux.appimage` on aarch64. Each AppImage covers one
architecture. The first launch extracts the portable store under
`$XDG_DATA_HOME/ojuny-media-creator/nix`; later launches reuse it. Builds write
their results into that store.

The AppImage needs FUSE or `APPIMAGE_EXTRACT_AND_RUN=1`, unprivileged user
namespaces for `bwrap` or `ptrace` access for the `proot` fallback, network
access for builds and flake inputs, and a polkit agent for USB writes.

## Build

### Attended

Select a template and an available attended installer variant:

- Ojuny: Normal, Discovery, and Offline.
- Minimal: Normal and Discovery.

The build uses Nix and streams output through `nom`. Successful artifacts appear
in the Write section.

### Unattended

Select a template and available unattended variant, complete the settings
wizard, and build with a generated settings flake. Unattended variants are
currently available for Ojuny Normal, Discovery, and Offline. The wizard covers
template, account, locale and keyboard, target disk and storage, home drive,
advanced settings, and review. Account passwords are hashed with `mkpasswd`;
settings files containing secrets are written with mode `0600` and secrets are
not passed in argv or written to the log.

### Deploytarget

Deploytarget builds a nix-connect deploy target ISO through `nixconnect
build-iso`, and polls it with `nixconnect job`. It requires `nixconnect` on
`PATH` and a configured nix-connect daemon and management key.

### Live image

The Live image flow builds a persistent USB image with the pinned
`ojuny-liveimg` input and the selected template. It covers the template,
account, hostname, total size, root size, home size, and automatic sizing from a
selected USB device. Minimum total size is 16 GiB; root has an 8 GiB floor and
home has a 2 GiB floor. Explicit sizes must fit inside the total.

The live image is built with `ojuny-liveimg build` and written with the
`ojuny-liveimg install` applet using the layout stored at build time.

## Write

The Write section lists cached media. Each entry can be opened in its folder,
written, or deleted. `Clear list` removes cache entries without deleting Nix
store paths.

Writing requires confirmation and a polkit authentication. Raw ISO writes
overwrite the whole device. The helper revalidates the device as root and
refuses internal disks, read-only disks, mounted targets, and the disk holding
the running system or live medium. A live-image write uses the layout recorded
at build time.

## Cache

The cache lives under `$XDG_CACHE_HOME/ojuny-media-creator`:

```text
cache/
  targets/<entry-id>.iso|.img   symlinks to artifacts
  entries/<entry-id>.json       metadata
  artifacts/<entry-id>/         owned live-image files
```

Deleting an entry removes its symlink, metadata, and owned live-image file. It
does not remove Nix store paths.

## Template coverage

The catalog offers a template only when its installer flake publishes the
matching package output. Ojuny and Minimal are available now. Pro, Console, and
Obunny appear as unavailable until their installer flakes publish outputs.
Availability is probed with `nix eval` and cached.

## Limits

- Raw ISO writes overwrite the full device. An interrupted write requires
  rewriting the device.
- The AppImage maps `/nix/store` through `bwrap` or `proot`; hardened systems
  that block both cannot run the portable store.
- USB writes need a working polkit agent.
- Live-image updates use the layout recorded at build time.
- Building media needs the same network access as the underlying installer or
  flake build.

## Repository

[ojuny-project/ojuny-media-creator](https://github.com/ojuny-project/ojuny-media-creator)
