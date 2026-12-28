---
title: Fleet installation
description: The planned controller and endpoint install paths.
sidebar:
  order: 8
type: how-to
audience: user
appliesTo: ojuny-fleet-controller, ojuny-fleet-manager
source: ~/repos/fleet/ojuny-fleet-controller/DRAFT.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Fleet is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

No controller or endpoint can be installed yet. The repositories contain no
flake, scripts, ISO, or service code.

## Planned controller install

1. Prepare a headless NixOS host and the controller repository.
2. Serve OFM behind the internal reverse proxy.
3. Configure the VPN, cache, storage, DNS, and deployment engine.
4. Declare the administrator, operator, auditor, and read-only accounts.
5. Apply the controller configuration.

## Planned endpoint paths

- **Prepared live ISO**: the controller generates an install image addressed to
  the controller. One USB device can be retargeted for a different endpoint.
- **Existing NixOS**: deploy-rs pushes the managed configuration to a running
  machine over the VPN or LAN.
- **Fresh machine**: nixos-anywhere installs over SSH from a prepared
  repository.

## Planned enrollment

An endpoint joins the fleet, trusts the controller CA, resolves controller
services through internal DNS, and receives its first configuration. Controlled
devices are managed through the endpoint template in the controller repository.

## Planned tests

The drafts list VM checks for controller evaluation, service startup, endpoint
enrollment and deployment, failure rollback, cache serving, backup restore,
queue and audit persistence, and ISO targeting. None exist.

## Not available

There is no `provision` or `install` app, no ISO, no controller service, and no
manager package in the current repositories.
