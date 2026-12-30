---
title: Fleet requirements
description: Current requirements state for the unimplemented Fleet templates.
sidebar:
  order: 7
type: reference
audience: user
appliesTo: ojuny-fleet-controller, ojuny-fleet-manager
source: ~/repos/fleet/ojuny-fleet-controller/DRAFT.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Fleet is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

There are no Fleet installation requirements because there is nothing to install.
The controller and manager repositories contain only README and DRAFT files.

## Intended scope

The draft describes a dedicated controller host with enough storage for managed
configurations, cache, backups, and install media, a trusted network with VPN
access for endpoints, Git for the managed configuration, and accounts with
administrator, operator, auditor, and read-only roles.

No supported architecture, memory, disk, network, or account requirements exist
in code yet. See [Project status](/status/) for current component availability.
