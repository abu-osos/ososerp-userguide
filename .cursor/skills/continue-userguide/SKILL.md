---
name: continue-userguide
description: Continue the OSOS ERP user guide from ososerp-userguide/guide-state.json. Use when the user asks to continue the user guide, resume userguide work, add modules to the guide, or pick up unfinished guide pages.
---

# Continue the OSOS user guide

Resume documentation work from the saved state. Do not rewrite finished modules unless the user asks, or source commits moved and labels for unfinished work must be rechecked.

To refresh finished pages after product commits move, follow `ososerp-userguide/.cursor/skills/update-userguide/SKILL.md` when the user asks to update, refresh, or sync the user guide.

## Start here

1. Read `ososerp-userguide/guide-state.json`.
2. Treat modules with `status: "done"` as finished. Do not restart them.
3. Resume at `next`. If `next` is empty, report that the recorded work is complete and wait for the user.
4. Compare current product commits with the recorded SHAs:

```bash
git -C ososerp-web rev-parse HEAD
git -C ososerp rev-parse HEAD
```

If either SHA differs, re-check English labels for the unfinished module before writing. Record the new SHAs when you update the state file.

## How to write pages

- Match the existing guide voice: short procedures, real button and field names, related-page links.
- Take labels from `ososerp` English server translations, `ososerp-web` templates, routes, and menu seed. Do not invent labels.
- Day-to-day coverage: open the page, list/search, add, view, edit, save, and the main fields.
- Note feature flags when a page is hidden in the current environment.
- Do not copy secrets from `ososerp-web/src/assets/config/app-config.json`.
- Wire new pages in `ososerp-userguide/docs/.vitepress/config.mts`.

## After each finished module

1. Mark that module `done` in `guide-state.json`.
2. Set `next` to the following pending module or page id.
3. Refresh `updatedAt` and both source commits.
4. Build with `npm run docs:build` in `ososerp-userguide` when a module's pages are in place.

## Out of scope unless the user asks

People, finance, and other non-Platform domains; Arabic pages; product code changes; git commits.
