---
title: Obunny configuration
description: The parent settings pages and the options behind them.
sidebar:
  order: 4
type: reference
audience: operator
appliesTo: obunny-template, obunny-desktop
source: ~/repos/obunny/obunny-template/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Obunny is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

Every parent setting is a Nix option with an annotated page in the settings GUI. The interface below is the intended shape of the family product.

## Family page

- `ojuny.obunny.parent` chooses the parent administrator account.
- `ojuny.obunny.child.name` sets the child's display name.
- `ojuny.obunny.child.avatar` selects a picture from the built-in set.

## Apps page

- `ojuny.obunny.apps.learning`, `drawing`, `music`, and `games` enable categories from the reviewed shelf.
- `ojuny.obunny.apps.packages` adds explicit nixpkgs packages to the shelf.
- `ojuny.obunny.apps.browser` sets the browser home page and the enabled site categories.

## Schedule page

- `ojuny.obunny.schedule.weekday` and `weekend` set the daily window as start and end times.
- `ojuny.obunny.schedule.windDownMinutes` shows the reminder before the window closes.
- `ojuny.obunny.schedule.lockOnEnd` returns to the sign-in screen when time is up.

## Session page

- `ojuny.obunny.session.singleWindow` keeps one application visible at a time.
- `ojuny.obunny.session.wallpaper` selects a preset from the family wallpaper set.
- `ojuny.obunny.session.quietBar` controls the clock and sign-out bar.

## Updates and recovery

- `ojuny.updates.*` keeps the normal Ojuny update policy for the parent account.
- `ojuny.obunny.recovery.enable` adds a recovery menu entry that opens the parent session when the kid session cannot start.

## Applying changes

Save in the parent settings page or edit the flake, then rebuild. The child session is regenerated from the same declaration, so a shelf change does not depend on mutable per-child settings inside the desktop.
