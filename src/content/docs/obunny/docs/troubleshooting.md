---
title: Obunny troubleshooting
description: What to check when the kid session, shelf, or schedule does not behave.
sidebar:
  order: 6
type: how-to
audience: user
appliesTo: obunny-template, obunny-desktop
source: ~/repos/obunny/obunny-desktop/README.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Obunny is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

## The kid session does not start

1. Sign in as the parent at the login screen.
2. Check that the child profile exists under users and that its session is set to Obunny.
3. Run a rebuild and watch the evaluation output for a missing application.
4. If the session still fails, choose the recovery entry and inspect the session journal from the parent account.

## An application is missing from the shelf

1. Open the parent Apps page and confirm the application or category is enabled.
2. Check that the package name is correct in the flake.
3. Rebuild and sign back in as the child. A tile appears only after the rebuild completes.

## The schedule does not lock

1. Confirm the weekday and weekend windows are set; the reminder alone does not lock the session.
2. Check that `lockOnEnd` is enabled.
3. Rebuild after editing a schedule. The running session reads the generated schedule at sign-in.

## The wrong wallpaper or palette appears

- The child session uses the family wallpaper preset selected on the Session page.
- The base16 scheme is the product default unless the parent changes it from the theme picker.
- Rebuild, then sign out and back in.

## A parent page will not save

- The parent account must own the flake and the settings process.
- Check that the flake directory is writable by the parent account.
- Read the validation message; a bad package name or time window fails before the file is written.

## Reset the family settings

Keep a copy of the flake before large changes. To start over, restore the parent, child, apps, and schedule declarations from the copy and rebuild.
