---
title: Fleet endpoints
description: The planned integrated endpoint template and enrollment path.
sidebar:
  order: 4
type: explanation
audience: user
appliesTo: ojuny-fleet-controller
source: ~/repos/fleet/ojuny-fleet-controller/DRAFT.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Fleet is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## Status

Draft scope only. No endpoint template, enrollment path, or endpoint image
exists. The draft keeps the endpoint template inside the controller repository
as part of the managed configuration.

## Planned endpoint model

An endpoint is declared with:

- Its NixOS system configuration.
- Generated hardware data.
- Device-bound policies.
- Its user and group policy bindings.
- Its server or application assignments where applicable.

Policies are Nix modules bound at user, group, device, or application level.
The draft requires policy precedence to be explicit and testable.

## Planned enrollment

An endpoint is intended to connect out to the controller over the VPN, trust a
controller-generated CA, resolve controller services through internal DNS, and
receive its first configuration from the managed flake. The controller deploys
over the VPN address, so the endpoint does not need a public address.

## Planned install media

The controller builds pre-addressed live ISOs for endpoints. One image targets
one controller address; the USB device can be retargeted for another endpoint
without reflashing. Fresh machines can also be installed with nixos-anywhere
over SSH.

## Planned tests

The draft lists VM checks for endpoint enrollment, receiving a configuration,
applying a deployment, rollback on failure, and install image targeting. None
exist.

## Limits and open questions

There is no Windows endpoint management and no multi-controller high
availability. Whether the managed configuration is one multi-system flake or
one repository per endpoint is still open.
