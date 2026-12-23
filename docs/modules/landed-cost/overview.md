# Landed Cost Management

**Landed Cost Management** is an active menu module. The full menu places it under **Platform → Administration**. Open it from **Menu → Platform → Administration → Landed Cost Management**.

The module has no landing page. The Landed Cost Management menu is a group with an empty link. `/landed-cost-management` does not open a home screen. Choose a child page from the menu. The seeded menu links use `/landed-cost-management`. The menu id is `lcm`.

The app does not load `/landed-cost-management` in this version. Opening a seeded Landed Cost Management address shows **Page Not Found**.

Goods receipts stay in [Inventory Management](/modules/inventory-management/overview). Purchase orders stay in [Procurement Management](/modules/procurement/overview). Shared item, supplier, unit, currency, and company records live in [Enterprise Data Management](/modules/edm/overview).

## Menu sections

| Section | Pages |
| --- | --- |
| Set Up | LCM Setup |
| Transactions | Landed Costs |

You see only the pages your role grants. A user can receive LCM Setup without seeing Landed Costs. Set access in [Users and roles](/modules/configuration/users-roles).

## Open a page

1. Select **Menu** in the header, or press **Ctrl+K** / **⌘K**.
2. Filter **Domain** to **Platform**.
3. Filter **Capability** to **Administration**.
4. Open **Landed Cost Management**, then a page.

Switch the working company from the header when needed. See [Switch company](/guide/switch-company).

## Active menu pages

| Page | Route | What you do |
| --- | --- | --- |
| LCM Setup | `/landed-cost-management/setup/lcm-setup` | Listed in the menu |
| Landed Costs | `/landed-cost-management/transactions/landed-costs` | Listed in the menu |

These active menus have no screens in this version: LCM Setup and Landed Costs.

If you open a seeded Landed Cost Management address, the app shows **Page Not Found**. Select **Go Home**. See [Common messages](/guide/common-messages).

List, search, add, view, edit, and save are not available on these pages in this version, because the screens are not present.

## LCM Setup

Open **Set Up → LCM Setup** at `/landed-cost-management/setup/lcm-setup`.

**LCM Setup** is listed in the menu and has no screen in this version.

The document type is **LCM Setup** (`LCM-SU`). Workflow is off for this document type in the seed. Review document types in [Document Type](/modules/configuration/customizations).

## Landed Costs

Open **Transactions → Landed Costs** at `/landed-cost-management/transactions/landed-costs`.

**Landed Costs** is listed in the menu and has no screen in this version.

The document type is **Landed Cost** (`LCM-LC`). Auto naming uses `LC-[#####]`. Workflow is off for this document type in the seed. Review document types in [Document Type](/modules/configuration/customizations).

## Menus with no screen

These active menus have no screens in this version:

- **LCM Setup** (`/landed-cost-management/setup/lcm-setup`)
- **Landed Costs** (`/landed-cost-management/transactions/landed-costs`)

## Hidden menus

The Landed Cost Management seed has no hidden menus. Landed Cost Management, Set Up, LCM Setup, Transactions, and Landed Costs are Active.

No Landed Cost Management feature flag hides a page in this environment.

## Related pages

- [Platform](/modules/platform/overview)
- [Corporate](/modules/corporate/overview)
- [Full menu](/guide/full-menu)
- [Switch company](/guide/switch-company)
- [Users and roles](/modules/configuration/users-roles)
- [Enterprise Data Management](/modules/edm/overview)
- [Inventory Management](/modules/inventory-management/overview)
- [Procurement Management](/modules/procurement/overview)
- [Document Type](/modules/configuration/customizations)
- [Common messages](/guide/common-messages)
- [Email](/modules/email/overview)
