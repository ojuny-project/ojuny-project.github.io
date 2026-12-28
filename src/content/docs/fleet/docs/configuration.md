---
title: Fleet configuration
description: The planned managed configuration model and open design choices.
sidebar:
  order: 5
type: reference
audience: operator
appliesTo: ojuny-fleet-controller, ojuny-fleet-manager
source: ~/repos/fleet/ojuny-fleet-controller/DRAFT.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Fleet is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

Nothing in the Fleet configuration model is implemented.

## Planned configuration shape

The draft plans either one multi-system flake or one flake per endpoint, stored
in Git and edited by the manager. That choice is an open question, not a
supported option.

Entities are users, groups, endpoints, servers, applications, policies, and
templates. Each is a Nix file. Policies are Nix modules bound at user, group,
device, or application level with explicit precedence. Endpoint configuration
includes the NixOS system, hardware data, and device-bound policies. Server
configuration uses the same model with a server-oriented default structure and
container support.

## Planned editing rules

- `@menu` and `@option` annotations drive pages and controls.
- Options are declared at module top level. List, `lib.mkMerge`, `map`,
  `forEach`, and `lib.optionalAttrs` shapes are not supported by the scanner.
- Freeform values use descriptor sidecars.
- Every page offers edit-raw-Nix.
- Saves parse with `rnix`, format with `nixfmt`, write atomically, and commit.
- A diff is shown before save and before deploy.
- Conflicts are shown to a person rather than merged automatically.

## Planned deployment

A deploy builds the endpoint configuration, shows the result, and queues a push
through the controller. deploy-rs serves an existing NixOS target; nixos-anywhere
provisions a fresh machine from a prepared live ISO. Failed builds and
deployments are recorded and the previous generation stays bootable.

## Planned audit

Every write, build, deployment, and login is recorded. Secrets never enter the
Nix store, the managed repository, the browser, logs, or diffs.

## Open questions

The repository shape, policy evaluation location, conflict resolution, live
statistics collection, remote SSH interface, and secrets backend remain open in
the drafts.
