# Budget Control

**Budget Control** is an active menu module. The full menu places it under **Platform → Administration**. Open it from **Menu → Platform → Administration → Budget Control**.

The module has no landing page. The Budget Control menu is a group with an empty link. `/budget-control` does not open a home screen. Choose a child page from the menu. App routes use `/budget-control`. The menu id is `bgt`.

Shared company records live in [Enterprise Data Management](/modules/edm/overview). Chart of accounts stay in [General Ledger](/modules/general-ledger/overview).

## Menu sections

| Section | Pages |
| --- | --- |
| Transactions | Budget Ledger |

You see only the pages your role grants. Set access in [Users and roles](/modules/configuration/users-roles).

## Open a page

1. Select **Menu** in the header, or press **Ctrl+K** / **⌘K**.
2. Filter **Domain** to **Platform**.
3. Filter **Capability** to **Administration**.
4. Open **Budget Control**, then a page.

Switch the working company from the header when needed. See [Switch company](/guide/switch-company).

## Active menu pages

| Page | Route | What you do |
| --- | --- | --- |
| Budget Ledger | `/budget-control/transaction/budget-ledger` | Listed in the menu |

**Budget Ledger** is listed in the menu and has no screen in this version.

The app loads `/budget-control`. Opening a seeded Budget Control address does not open a list or a form.

If you open a seeded Budget Control address, the app shows **Page Not Found**. Select **Go Home**. See [Common messages](/guide/common-messages).

List, search, add, view, edit, and save are not available on this page in this version, because the screen is not present.

No Budget Control menu is hidden in this version. No Budget Control feature flag hides a page in this environment.

## Budget Ledger

Open **Transactions → Budget Ledger** at `/budget-control/transaction/budget-ledger`.

**Budget Ledger** is listed in the menu and has no screen in this version.

The document type is **Budget Ledger** (`BGT-BL`). Auto naming uses `BL-{FiscalYearShort}-[#####]`. Workflow is off for this document type in the seed. Review document types in [Document Type](/modules/configuration/customizations). Configure a workflow later in [Workflow and automation](/modules/configuration/workflows) if your process needs approval. Approvers then use [Pending tasks](/guide/pending-tasks). Those screens still need a Budget Ledger form, which this version does not open.

## Hidden menus

The Budget Control seed has no hidden menus. Budget Control, Transactions, and Budget Ledger are Active.

## Menus with no screen

These active menus have no screens in this version:

- **Budget Ledger** (`/budget-control/transaction/budget-ledger`)

## Related pages

- [Platform](/modules/platform/overview)
- [Corporate](/modules/corporate/overview)
- [Full menu](/guide/full-menu)
- [Switch company](/guide/switch-company)
- [Users and roles](/modules/configuration/users-roles)
- [Enterprise Data Management](/modules/edm/overview)
- [Company and enterprise structure](/modules/edm/enterprise-structure)
- [General Ledger](/modules/general-ledger/overview)
- [Accounts Payable](/modules/accounts-payable/overview)
- [Tax Management](/modules/tax-management/overview)
- [Document Type](/modules/configuration/customizations)
- [Workflow and automation](/modules/configuration/workflows)
- [Pending tasks](/guide/pending-tasks)
- [Common messages](/guide/common-messages)
- [Email](/modules/email/overview)
