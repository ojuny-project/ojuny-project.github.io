---
title: Fleet manager
description: Current state and intended pages of the Fleet web manager.
sidebar:
  order: 3
type: explanation
audience: user
appliesTo: ojuny-fleet-manager
source: ~/repos/fleet/ojuny-fleet-manager/DRAFT.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Fleet is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

`ojuny-fleet-manager` is not implemented. The repository contains a README,
`DRAFT.md`, a license, and a gitignore. There is no server, frontend, package,
or test.

## Intended scope

The draft describes a browser interface over the managed Nix files with pages
for users, groups, endpoints, servers, applications, policies, templates,
settings, logs, and deployments. The draft intends to reuse the
`nix-settings-gui` backend and annotation model and to provide role-based access,
diff previews, save, and deploy actions.

No pages, API, login flow, or configuration options exist yet. The fleet manager
cannot be run or configured until the controller and manager are implemented.
