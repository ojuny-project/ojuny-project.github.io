---
title: Fleet configuration
description: Current configuration state of the Fleet repositories.
sidebar:
  order: 5
type: reference
audience: operator
appliesTo: ojuny-fleet-controller, ojuny-fleet-manager
source: ~/repos/fleet/ojuny-fleet-controller/DRAFT.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Fleet is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

There are no Fleet configuration options, modules, or settings pages yet. The
controller and manager repositories contain only README and DRAFT files.

## Intended scope

The draft describes a Nix-file configuration model where users, groups,
endpoints, servers, applications, policies, and templates are stored in Git and
edited through the manager. Saves would show a diff before writing, and deploys
would build from a recorded commit.

No option names, file paths, or commands are defined in code. Until the
repositories publish a flake, there is no Fleet configuration to edit.

## Related template

The [Cluster template](/cluster/) has a working flake, deployment definitions,
and a web GUI for multi-node server management. Its options are documented on
the [Cluster configuration](/cluster/docs/configuration/) page.
