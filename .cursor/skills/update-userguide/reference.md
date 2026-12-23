# Update user-guide reference

## Git commands

Run these from the workspace root `c:\D\DEV-OSOS`. Replace `<sha>` with the recorded commit.

```bash
git -C ososerp-web cat-file -e <sha>^{commit}
git -C ososerp-web merge-base --is-ancestor <sha> HEAD
git -C ososerp-web log --oneline <sha>..HEAD
git -C ososerp-web diff --name-status <sha>..HEAD
```

Repeat the same four commands for `ososerp`. `merge-base --is-ancestor` exits 0 only when the recorded SHA is an ancestor of `HEAD`.

## Product sources

| Kind | Path |
| --- | --- |
| Menu seed | `ososerp/src/Toolbox/CommonServices/Menus.cs` |
| Project menus | `ososerp/src/Toolbox/CommonServices/ProjectMenus.cs` |
| English translations | `ososerp/src/Toolbox/CommonServices/SystemTranslations/**/*EnUs.cs` |
| App routes | `ososerp-web/src/app/app.routes.ts` |
| Feature routes | `ososerp-web/**/*.routes.ts` |
| Templates | `ososerp-web/**/*.html` |
| Full-menu taxonomy | `ososerp-web/libs/features/layout/src/lib/components/full-menu/full-menu-taxonomy.constants.ts` |
| Empty-group adapter | `ososerp-web/libs/features/layout/src/lib/components/full-menu/full-menu.adapter.ts` |
| Feature-flag names | `ososerp-web/libs/core/constants/src/lib/constants/feature-flags.constants.ts` |
| Flag values | Boolean `featureFlags` keys only in `ososerp-web/src/assets/config/app-config.json` and `ososerp-web/src/assets/environments/environment.ts` |

Do not copy secrets, URLs, tokens, or licenses from config or environment files.

## Guide files the orchestrator owns

- `ososerp-userguide/guide-state.json`
- `ososerp-userguide/docs/.vitepress/config.mts`
- `ososerp-userguide/docs/index.md`
- `ososerp-userguide/docs/modules/corporate/overview.md`
- `ososerp-userguide/docs/modules/platform/overview.md`
- `ososerp-userguide/docs/guide/full-menu.md`
- `ososerp-userguide/README.md`
- `ososerp-userguide/package.json`

Module writers may edit only `ososerp-userguide/docs/modules/<folder>/`.

## Module map

Use `guide-state.json` `pages` as the current page list. Route prefixes below are the current app loads. Recheck `app.routes.ts` after each pull.

| Id | Guide folder | Route prefix |
| --- | --- | --- |
| `core-shell` | `docs/guide/` and `docs/index.md` | `/home`, `/pending-task`, header chrome |
| `people` | `docs/modules/people/` | `/emc`, `/att`, `/lvm`, `/pay`, `/cnb`, `/loa`, `/sse`, `/recruitment`, `/lnd`, `/appraisal`, `/competency` |
| `platform` | `docs/modules/platform/` | Platform overview |
| `configuration` | `docs/modules/configuration/` | layout root; documented URLs use `/configurations/...` |
| `edm` | `docs/modules/edm/` | `/edm` |
| `dashboard` | `docs/modules/dashboard/` | `/configurations/dashboard` |
| `corporate` | `docs/modules/corporate/` | Corporate overview |
| `crm` | `docs/modules/crm/` | `/crm` |
| `flt` | `docs/modules/fleet-management/` | `/fleet` |
| `ems` | `docs/modules/event-management/` | `/ems` |
| `pmo` | `docs/modules/project-management/` | `/pmo` |
| `sms` | `docs/modules/sourcing-management/` | `/srm` |
| `dms` | `docs/modules/document-management/` | `/dms` |
| `cms` | `docs/modules/contract-management/` | `/cms` |
| `sdm` | `docs/modules/service-desk/` | `/sdm` |
| `rms` | `docs/modules/resource-planning/` | `/rms` |
| `trm` | `docs/modules/travel-management/` | `/trm` |
| `gld` | `docs/modules/general-ledger/` | `/general-ledger` |
| `exp` | `docs/modules/expense-management/` | `/exp` |
| `prm` | `docs/modules/procurement/` | `/procurement` |
| `sup` | `docs/modules/succession-planning/` | `/sup` |
| `email` | `docs/modules/email/` | no `/email` load in current `app.routes.ts` |
| `apy` | `docs/modules/accounts-payable/` | `/accounts-payable` |
| `arv` | `docs/modules/accounts-receivable/` | `/accounts-receivable` |
| `ivm` | `docs/modules/inventory-management/` | `/inventory-management` |
| `tax` | `docs/modules/tax-management/` | `/tax`; hidden EDM tax screens remain at `/edm/master/tax-*` |
| `ofl` | `docs/modules/order-fulfillment/` | `/order-fulfillment` |
| `bgt` | `docs/modules/budget-control/` | `/budget-control` |
| `trs` | `docs/modules/treasury/` | `/treasury` |
| `fat` | `docs/modules/fixed-asset/` | no `/fixed-asset` load in current `app.routes.ts` |
| `lcm` | `docs/modules/landed-cost/` | no `/landed-cost-management` load in current `app.routes.ts` |
| `ast` | `docs/modules/asset-management/` | `/asset-management` |
| `csm` | `docs/modules/cash-management/` | `/cash-management` |

Hidden root **Human Resource** (`humanresource`) stays out of the guide unless the user asks.

Translation folders often use the module id or English name, for example `SystemTranslations/GLD/` and `SystemTranslations/Fleet/`. Search `translate.menu.<menuId>` rather than guessing the folder.
