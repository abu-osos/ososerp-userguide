---
name: update-userguide
description: Refresh the OSOS ERP user guide from product commits recorded in ososerp-userguide/guide-state.json. Use when the user asks to update, refresh, or sync the user guide after pulling ososerp-web or ososerp changes.
---

# Update the OSOS user guide

Refresh finished guide pages from product commits that landed after the SHAs in `ososerp-userguide/guide-state.json`. Run this skill only when the user asks to update, refresh, or sync the user guide. A `git pull` by itself does not start this work.

`continue-userguide` still owns unfinished first-pass writing. This skill rewrites `done` modules when product evidence for those pages changed.

Read [reference.md](reference.md) for source paths, module mapping, and git commands.

## Start here

1. Read `ososerp-userguide/guide-state.json`.
2. Read current product commits:

```bash
git -C ososerp-web rev-parse HEAD
git -C ososerp rev-parse HEAD
```

3. For each product repo, verify the recorded SHA exists and is an ancestor of `HEAD`. If a SHA is missing, or history was rewritten so the recorded SHA is not an ancestor, stop and report that. Do not guess a new baseline.
4. If both SHAs match `HEAD`, report that the guide is already current and wait.
5. Diff each moved repo from the recorded SHA to `HEAD`. Collect commits and changed files.

## Map the diff

Inspect user-facing sources listed in [reference.md](reference.md): menu seed, English translations, routes, templates, full-menu taxonomy, and feature flags.

Treat a change as guide-relevant when it can change what a user sees or does: menu titles or status, labels, fields, buttons, routes, screens, redirects, or flags that hide menus.

Skip internal refactors, tests, migrations, and backend-only changes that do not affect labels, screens, or menus.

Map each relevant file to a `guide-state.json` module and to existing pages under that module's `pages` list. Use the route prefixes in [reference.md](reference.md) and `MenuId` values from `Menus.cs` when a path is ambiguous.

If a change hits shared chrome, update `docs/guide/` pages and the Corporate, Platform, or home overviews only when those pages would otherwise be wrong.

If a new active root module or user-facing screen appears, add the module or page. Wire new pages in `docs/.vitepress/config.mts`. Modules missing from the full-menu taxonomy belong under Platform → Administration.

## Write the updates

- Rewrite only affected pages, including modules already marked `done`.
- Leave untouched modules unchanged.
- Match the existing guide voice: short procedures, real button and field names, related-page links.
- Take labels from `ososerp` English translations (`translate.menu.<menuId>`), `ososerp-web` templates, routes, and `Menus.cs`. Do not invent labels.
- Day-to-day coverage stays: open the page, list/search, add, view, edit, save, and the main fields.
- Note feature flags when a page is hidden in the current environment. Read flag names from `feature-flags.constants.ts`. Read only boolean flag values. Do not copy secrets, URLs, or licenses from `app-config.json` or `environment.ts`.
- Hidden or Inactive menus stay out of day-to-day steps unless the user can still reach the screen; then note that the menu is hidden.
- If a documented screen is gone, has no route child, or the menu has no screen, say it has no screen in this version.
- Empty menu groups that the full-menu adapter drops stay documented as omitted from Menu.
- Internal links may point only to pages that exist.
- English only. No Arabic pages. No product code changes. No git commits unless the user asks.

If several modules changed, update them in waves of at most five module folders at a time. The orchestrator owns `guide-state.json`, `docs/.vitepress/config.mts`, `docs/index.md`, domain overviews, `README.md`, and `package.json`.

## Close out

1. Run `npm run docs:build` in `ososerp-userguide`. Fix dead links before finishing.
2. Update `guide-state.json`:
   - Refresh `updatedAt` and both source commits to current `HEAD`.
   - Update notes for modules whose product behavior changed.
   - Add any new module as `done` after its pages exist.
   - Leave `next` unchanged unless this pass created unfinished work.
3. If the commits moved but no user-facing guide text needed to change, report that, skip page rewrites, still record the new SHAs, and build only if shared files changed.

## Report

Tell the user:

- Old and new SHAs for each product repo
- Modules and pages updated, added, or left unchanged because the diff was not user-facing
- Screens that gained or lost coverage
- Build result
