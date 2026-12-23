# OSOS ERP User Guide

English user-guide website for OSOS ERP 3.0. It covers the core shell, People, Corporate, and Platform modules, including extra Administration modules that are missing from the People and Corporate taxonomy.

## Run locally

```bash
npm install
npm run docs:dev
```

Then open the URL printed in the terminal (usually `http://localhost:5173`).

## Build

```bash
npm run docs:build
npm run docs:preview
```

The static site is written to `docs/.vitepress/dist`.

## GitHub Pages

Pushes to `main` build the guide and publish it to [https://abu-osos.github.io/ososerp-userguide/](https://abu-osos.github.io/ososerp-userguide/).

The GitHub Actions workflow is [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). In the repository Pages settings, the source is GitHub Actions.

## Continue unfinished guide work

Progress is stored in [`guide-state.json`](guide-state.json): product commit IDs, finished modules, and the next page to write.

To resume unfinished pages, follow [`.cursor/skills/continue-userguide/SKILL.md`](.cursor/skills/continue-userguide/SKILL.md). The workspace also loads that skill from `.cursor/skills/continue-userguide/`.

## Update the guide after product changes

After you pull `ososerp-web` or `ososerp`, ask to update the user guide. Follow [`.cursor/skills/update-userguide/SKILL.md`](.cursor/skills/update-userguide/SKILL.md). The workspace also loads that skill from `.cursor/skills/update-userguide/`. That skill diffs product commits after the SHAs in `guide-state.json` and refreshes the affected pages.
