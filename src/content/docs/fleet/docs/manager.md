---
title: Fleet manager
description: The planned OFM browser interface over the managed Nix files.
sidebar:
  order: 3
type: explanation
audience: user
appliesTo: ojuny-fleet-manager
source: ~/repos/fleet/ojuny-fleet-manager/DRAFT.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Fleet is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## Status

Draft scope only. `ojuny-fleet-manager` has no server, frontend, tests, or code.

## Planned pages

Users, Groups, Endpoints, Servers, Applications, Policies, Templates, Settings,
Logs, and Deploy.

- Endpoints and Servers edit the NixOS declaration, hardware data, and bound
  policies, and offer deploy, live statistics, and remote SSH actions.
- Policies bind Nix modules at user, group, device, or application level with
  explicit precedence.
- Deploy builds an endpoint configuration, shows the result, queues a push, and
  can generate pre-addressed live ISOs for several targets.

## Planned editing model

OFM is planned as the enterprise version of nix-web-gui, reusing the
`nix-settings-gui` backend. Every entity is a Nix file edited through
`@menu` and `@option` annotations, with an edit-raw-Nix option on every page.
Saves are planned to parse with `rnix`, format with `nixfmt`, write atomically,
and commit; a diff preview appears before save and deploy. Options must be
declared at module top level and not inside `lib.mkMerge`, lists, or
`lib.optionalAttrs`. Descriptor sidecars cover freeform values.

## Planned roles and audit

Accounts and roles are shared with the controller through Nix. Endpoint actions
require an explicit role and are audited. Secrets are never rendered into the
browser, logs, or diffs. A read-only mode supports review.

## Planned tests

Backend scanner and parser tests, metadata lookup, span-patch write and format
tests, role permission tests, a full add-user and deploy flow, rejected-save
safety, and unsupported option-shape reporting. None exist.

## Open questions

How OFM extends the shared nix-web-gui frontend without forking it, the frontend
stack and SSR, conflict resolution between two administrators, whether policies
evaluate on the controller or endpoint, how live statistics are collected, and
whether remote SSH uses a browser terminal or a local client are unresolved.
