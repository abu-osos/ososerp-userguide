# Treasury

**Treasury** is an active menu module. The full menu places it under **Platform → Administration**. Open it from **Menu → Platform → Administration → Treasury**.

The module has no landing page. The Treasury menu is a group with an empty link. `/treasury` does not open a home screen. Choose a child page from the menu. App routes use `/treasury`. The menu id is `trs`.

Bank and bank-account records live in [Enterprise Data Management](/modules/edm/overview). Cheque payments on a supplier voucher stay in [Accounts Payable](/modules/accounts-payable/overview).

## Menu sections

| Section | Pages |
| --- | --- |
| Transactions | Cheque Register |

You see only the pages your role grants. Set access in [Users and roles](/modules/configuration/users-roles).

## Open a page

1. Select **Menu** in the header, or press **Ctrl+K** / **⌘K**.
2. Filter **Domain** to **Platform**.
3. Filter **Capability** to **Administration**.
4. Open **Treasury**, then a page.

**Bank Master** stays available when `edmNewMenus` is off. **Bank Account** appears when that flag is on. In this environment `edmNewMenus` is **off**. See [Reference data and masters](/modules/edm/reference-and-masters). Switch the working company from the header. See [Switch company](/guide/switch-company).

## Active menu pages

| Page | Route | What you do |
| --- | --- | --- |
| Cheque Register | `/treasury/transactions/cheque-register` | Listed in the menu |

**Cheque Register** is listed in the menu and has no screen in this version.

If you open the seeded Cheque Register address, the app shows **Page Not Found**. Select **Go Home**. See [Common messages](/guide/common-messages).

List, search, add, view, edit, and save are not available on this page in this version, because the screen is not present.

No Treasury feature flag hides a page in this environment.

## Cheque Register

Open **Transactions → Cheque Register** at `/treasury/transactions/cheque-register`.

**Cheque Register** is listed in the menu and has no screen in this version.

The document type is **Cheque Register** (`TRS-CR`). Auto naming uses `CB-[#####]`. Workflow is enabled for this document type in the seed. Review document types in [Document Type](/modules/configuration/customizations). Configure workflows in [Workflow and automation](/modules/configuration/workflows). Approvers use [Pending tasks](/guide/pending-tasks) when a workflow is waiting. Those screens still need a Cheque Register form, which this version does not open.

On [Payment Voucher](/modules/accounts-payable/overview), **Cheque Number** is a list with no cheques in this version. The placeholder is **No cheques available**.

## Menus with no screen

These active menus have no screens in this version:

- **Cheque Register** (`/treasury/transactions/cheque-register`)

## Shared masters

Keep the records a cheque book would use in Enterprise Data Management:

| Record | Where |
| --- | --- |
| Bank Master, Bank Account | [Reference data and masters](/modules/edm/reference-and-masters) |
| Company | [Company and enterprise structure](/modules/edm/enterprise-structure) |

## Hidden menus

The Treasury seed has no hidden menus. Treasury, Transactions, and Cheque Register are Active.

## Related pages

- [Platform](/modules/platform/overview)
- [Corporate](/modules/corporate/overview)
- [Full menu](/guide/full-menu)
- [Switch company](/guide/switch-company)
- [Users and roles](/modules/configuration/users-roles)
- [Enterprise Data Management](/modules/edm/overview)
- [Reference data and masters](/modules/edm/reference-and-masters)
- [Company and enterprise structure](/modules/edm/enterprise-structure)
- [Accounts Payable](/modules/accounts-payable/overview)
- [Document Type](/modules/configuration/customizations)
- [Workflow and automation](/modules/configuration/workflows)
- [Pending tasks](/guide/pending-tasks)
- [Common messages](/guide/common-messages)
- [Email](/modules/email/overview)
- [Order Fulfillment](/modules/order-fulfillment/overview)
