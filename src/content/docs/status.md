---
title: Project status
description: Release state, implemented components, known limitations, and support policy.
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

Ojuny is pre-release. There is no release date and no published ISO. Use the
status words below to read the table and the template pages.

## Status words

| Word | Meaning |
| --- | --- |
| tested | A person ran it on a named system and date and recorded the result |
| untested | The code exists and the documentation describes it, but nobody recorded a run |
| pending | Scheduled or in progress, not ready to use |
| not implemented | The repository does not contain working code for this feature |

## Components

| Component | State | Notes |
| --- | --- | --- |
| Base desktop and template | tested on hardware for mainline work; see template page | Mainline repositories are in use on two devices |
| Installer and Media Creator | untested | ISOs build and boot in QEMU; no full hardware install is recorded |
| Live image | in testing | Persistence and home-manager activation need retesting |
| CLI | pending | `ojuny` core commands are implemented; patch stacks and some tools remain incomplete |
| Patch registry | untested | Catalogue is generated; patch behavior is not covered by a full test matrix |
| Pro desktop | implemented, not yet integrated with a template | Pro template and Pro installer are not implemented |
| Obunny desktop | untested | Obunny template and Obunny installer are not implemented |
| Console desktop and template | implemented, not hardware-tested | Console installer is not implemented |
| Home Server template | in progress | Modular server and server modules are in progress; installer is not implemented |
| Infrastructure CI server | implemented, in maintenance | CI workflows are implemented; pentest server is not implemented |
| Fleet | not implemented | Controller and manager repositories contain README and draft files only |
| Cluster | in progress | Flake, modules, GUI, and checks exist; no release yet |

## Known limitations

- There is no release schedule, no binary cache, and no paid support.
- Several components build from source and can take time on low-end hardware.
- Hardware profile coverage is a tested list, not a certification program. See
  [Hardware coverage](/hardware/).
- Patches are third-party Nix code with build privileges and no sandbox.
- Runtime settings changes through the shell are not persistent. Save changes
  to the flake.
- The base desktop uses MangoWM and Dux Modular Shell. Pro uses GNOME, Console
  uses gamescope, and Obunny uses a restricted MangoWM session.

## Report a problem

Open an issue on the repository that owns the component at
[github.com/ojuny-project](https://github.com/ojuny-project). Include the output
of `ojuny doctor` and the flake commit when possible.

## Related

- [Downloads](/downloads/)
- [Hardware coverage](/hardware/)
- [Troubleshooting](/troubleshooting/)
- [What is Ojuny?](/getting-started/what-is-ojuny/)
