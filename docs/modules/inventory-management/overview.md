# Inventory Management

**Inventory Management** is where warehouse and operations teams receive goods, request material, and issue material. The full menu places it under **Platform → Administration**. Open it from **Menu → Platform → Administration → Inventory Management**.

The module has no landing page. The Inventory Management menu is a group with an empty link. `/inventory-management` does not open a home screen. Choose a child page from the menu. App routes use `/inventory-management`. The menu id is `ivm`.

Shared item, warehouse, location, supplier, unit, currency, and company records live in [Enterprise Data Management](/modules/edm/overview). Purchase orders that can lead to a goods receipt stay in [Procurement Management](/modules/procurement/overview).

## Menu sections

| Section | Pages |
| --- | --- |
| Transaction | Goods Receipt Voucher, Material Request, Material Issue |
| Review | Material Issue |

You see only the pages your role grants. A user can receive Goods Receipt Voucher without seeing Material Issue. Set access in [Users and roles](/modules/configuration/users-roles).

The seeded Review titles are **Review** and **Material Issue**. English menu translations for `translate.menu.ivm.review` and `translate.menu.ivm.review.materialIssue` are not in this version. The menu reads those keys. When a key is missing, the menu can show the key.

## Open a page

1. Select **Menu** in the header, or press **Ctrl+K** / **⌘K**.
2. Filter **Domain** to **Platform**.
3. Filter **Capability** to **Administration**.
4. Open **Inventory Management**, then a page.

Keep items, warehouses, locations, suppliers, units, currencies, departments, business units, and accounting calendars ready in Enterprise Data Management. Many of those masters appear when `edmNewMenus` is on. **Location Master**, **Company**, and **Department Master** stay available when that flag is off. See [Enterprise Data Management](/modules/edm/overview). Switch the working company from the header. See [Switch company](/guide/switch-company).

## Active menu pages

| Page | Route | What you do |
| --- | --- | --- |
| Goods Receipt Voucher | `/inventory-management/goods-receipt-voucher` | Listed in the menu |
| Material Request | `/inventory-management/material-request` | Listed in the menu |
| Material Issue | `/inventory-management/material-issue` | Listed in the menu |
| Review → Material Issue | `/inventory-management/review/material-issue` | Listed in the menu |

These active menus have no screens in this version: Goods Receipt Voucher, Material Request, Material Issue, and Review → Material Issue.

The app loads `/inventory-management`. Opening a seeded Inventory Management address does not open a list or a form.

No Inventory Management menu is hidden in this version.

## Goods Receipt Voucher

**Transaction → Goods Receipt Voucher** is listed at `/inventory-management/goods-receipt-voucher` and has no screen in this version.

The document type is **Goods Receipt Voucher** (`IVM-GRV`). Review document types in [Document Type](/modules/configuration/customizations).

On a purchase order, **Document Tracing** can show a Goods Receipt Voucher stage. That trace stays on the Purchase Order screen. See [Procurement Management](/modules/procurement/overview).

## Material Request

**Transaction → Material Request** is listed at `/inventory-management/material-request` and has no screen in this version.

The document type is **Material Request** (`IVM-MR`).

## Material Issue

**Transaction → Material Issue** is listed at `/inventory-management/material-issue` and has no screen in this version.

The document type is **Material Issue** (`IVM-MI`). Workflow is enabled for this document type in the seed. Configure workflows in [Workflow and automation](/modules/configuration/workflows). Approvers use [Pending tasks](/guide/pending-tasks) when a workflow is waiting. Those screens still need a Material Issue form, which this version does not open.

## Review

**Review** is a menu group. It has no landing page.

**Review → Material Issue** is listed at `/inventory-management/review/material-issue` and has no screen in this version.

## Menus with no screen

These active menus have no screens in this version:

- **Goods Receipt Voucher** (`/inventory-management/goods-receipt-voucher`)
- **Material Request** (`/inventory-management/material-request`)
- **Material Issue** (`/inventory-management/material-issue`)
- **Review → Material Issue** (`/inventory-management/review/material-issue`)

## Shared masters

Keep the records those documents use in Enterprise Data Management:

| Record | Where |
| --- | --- |
| Item Master, Warehouse, Supplier Master, UOM Master | [Reference data and masters](/modules/edm/reference-and-masters) |
| Company, Department Master, Business Unit, Branch Master, Finance Centre | [Company and enterprise structure](/modules/edm/enterprise-structure) |
| Accounting Calendar, Item Finance Category | [Address and finance setup](/modules/edm/address-and-finance) |

## Hidden menus

The Inventory Management seed has no hidden menus. Transaction, Review, Goods Receipt Voucher, Material Request, Material Issue, and Review → Material Issue are Active.

## Related pages

- [Platform](/modules/platform/overview)
- [Full menu](/guide/full-menu)
- [Users and roles](/modules/configuration/users-roles)
- [Switch company](/guide/switch-company)
- [Enterprise Data Management](/modules/edm/overview)
- [Reference data and masters](/modules/edm/reference-and-masters)
- [Company and enterprise structure](/modules/edm/enterprise-structure)
- [Address and finance setup](/modules/edm/address-and-finance)
- [Procurement Management](/modules/procurement/overview)
- [Document Type](/modules/configuration/customizations)
- [Workflow and automation](/modules/configuration/workflows)
- [Pending tasks](/guide/pending-tasks)
- [Common messages](/guide/common-messages)
- [Corporate](/modules/corporate/overview)
