---
title: Obunny desktop
description: The kid session, the app shelf, and what stays behind the parent account.
sidebar:
  order: 3
type: explanation
audience: user
appliesTo: obunny-template, obunny-desktop
source: ~/repos/obunny/obunny-desktop/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Obunny is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

The Obunny desktop has two faces: the child session that opens after the child signs in, and the parent session that keeps the normal tools.

## Kid session

- A large app shelf with friendly icons and readable names.
- One window at a time by default, so a child can always find the way back.
- A quiet bar with the clock, the current schedule state, and a sign-out button.
- No terminal, no package manager, no system settings, and no file manager browsing outside the chosen folders.
- A wallpaper and palette taken from the family default, with a small set of preset alternatives.

## Parent session

The parent account is a normal Ojuny session. It keeps the settings GUI, the patch interface, the package manager, and the terminal. Parent tools are never visible to the child account.

## App shelf

The shelf is built from the flake's allowlist. Each allowed application gets a tile with its icon and a short label. Enabling an application from the parent page adds it after the next rebuild; removing it takes the tile away without touching saved files.

The following categories are offered as starters:

- Learning and reading applications.
- Drawing and music applications.
- Games from the reviewed set.
- The family browser with its configured home page.

## Schedules

The schedule page can define a daily window, a weekend window, and a wind-down reminder. When the window ends, the session shows a friendly lock screen and returns to the sign-in screen. The parent account can always unlock the machine.

## Sign-in and recovery

The child signs in from a simple picture list. The parent signs in with a password. If the child session fails to start, the login screen still offers the parent account and the recovery shell.

## Limits

- The child session is not a web filter on its own. Browser filtering comes from the parent browser policy.
- Applications not on the shelf cannot be launched from the child session.
- The shelf does not silently install packages from outside nixpkgs.
