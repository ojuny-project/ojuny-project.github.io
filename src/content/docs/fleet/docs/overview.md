---
title: Fleet overview
description: Draft scope for the controller, the web manager, and the endpoint template.
sidebar:
  order: 1
type: explanation
audience: user
appliesTo: ojuny-fleet-controller, ojuny-fleet-manager
source: ~/repos/fleet/ojuny-fleet-controller/DRAFT.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Fleet is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

Ojuny Fleet is planned as a self-hosted control plane for a set of Ojuny
machines. Both Fleet repositories contain only a README, a license, a gitignore,
and a draft scope document. Nothing is built.

## Planned parts

- **OFC, the controller** (`ojuny-fleet-controller`): the headless server host,
  deployment queue, VPN, cache, storage, DNS, proxy, optional Git host, install
  media builder, and an integrated endpoint template.
- **OFM, the web manager** (`ojuny-fleet-manager`): the browser interface over
  the managed Nix files for users, groups, endpoints, servers, applications,
  policies, templates, deployments, and logs.
- **Endpoint template**: planned inside the controller repository, not a
  separate product repository.

## Planned model

Entities are Nix files stored in Git. The manager edits the files, checks them,
and shows a diff before save or deploy. Policies are Nix modules bound at user,
group, device, or application level. Deployments are reproducible from a commit
and recorded by the controller.

## Planned network

Endpoints connect out to the controller over a VPN. The controller deploys over
the VPN address, prefers a closed-port setup, publishes services through
internal DNS and a TLS reverse proxy, and defaults the firewall to deny.

## Boundaries

Fleet does not manage Ojuny Pro, Console, or Home Server installations. It
deploys its own integrated endpoint template. There is no Windows endpoint
management, no cloud service, no multi-controller high availability in the
first scope, and no SSO, LDAP, or Kerberos layer.

## Open questions

The VPN technology, account declaration and rotation, secrets backend, whether
the managed configuration is one multi-system flake or one repository per
endpoint, backup transport, whether the Git host is mandatory, and how a
controller upgrade preserves enrolled endpoints are unresolved in the draft.

## Related page

The separate [Cluster](/cluster/) product is not described in the Fleet draft;
its repository only states "cluster server setup for ojuny".
