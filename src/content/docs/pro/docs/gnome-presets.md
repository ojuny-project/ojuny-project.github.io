---
title: Pro GNOME presets
description: The three planned layout presets and the remaining open questions.
sidebar:
  order: 4
type: explanation
audience: user
appliesTo: ojuny-pro-desktop, ojuny-pro-template
source: ~/repos/pro/ojuny-pro-desktop/DRAFT.md
---

<!-- unreleased-marker -->
> **Unreleased.** Ojuny Pro is not released. This page is unreviewed, may contain placeholders, and is subject to change without notice.

The three layout presets are draft scope only. No preset files, dconf values, or
tests exist yet.

## Planned presets

- **Default**: stock GNOME behavior with Ojuny branding and defaults.
- **Windows-like**: bottom panel, application menu, and a taskbar-style window
  list.
- **macOS-like**: top status bar, bottom dock, and a global menu if the
  extension set supports it.

A preset is intended to be a complete, versioned set of GNOME settings and
extension configuration. Presets must not change the application set, security
baseline, or account model.

## Planned behavior

The draft intends presets to be selectable at install and changeable later from
the settings GUI. The installer draft treats whether presets are fixed at
install as an open question, so that behavior is not settled.

## Planned tests

The desktop draft lists planned tests for evaluation of both modules, valid
dconf values for each preset, a headless GNOME session, an extension allowlist
with no unpinned source, and a rebuild that changes the session without a new
account. None of these tests exists yet.

## Open questions

Whether the Windows-like and macOS-like layouts need extensions outside the
GNOME core set, whether a preset is an extension set, a shell theme, or both,
whether presets are shipped as data files or generated from Nix, and whether
the nested runner is feasible for GNOME are unresolved.
