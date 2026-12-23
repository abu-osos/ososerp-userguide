# Accounts Receivable

**Accounts Receivable** is an active menu module. The full menu places it under **Platform → Administration**. Open it from **Menu → Platform → Administration → Accounts Receivable**.

The module has no landing page. The Accounts Receivable menu is a group with an empty link. `/accounts-receivable` does not open a home screen. Choose a child page from the menu. App routes use `/accounts-receivable`. The menu id is `arv`.

## Menu sections

| Section | Pages |
| --- | --- |
| Transaction | Receipt Voucher, Credit note, Customer Invoice |

You see only the pages your role grants. A user can receive Receipt Voucher without seeing Customer Invoice. Set access in [Users and roles](/modules/configuration/users-roles).

Shared company, bank, and customer records live in [Enterprise Data Management](/modules/edm/overview). In this environment `edmNewMenus` is **off**. **Customer Master** stays hidden while that flag is off. See [Reference data and masters](/modules/edm/reference-and-masters).

## Open a page

1. Select **Menu** in the header, or press **Ctrl+K** / **⌘K**.
2. Filter **Domain** to **Platform**.
3. Filter **Capability** to **Administration**.
4. Open **Accounts Receivable**, then a page.

Switch the working company from the header when needed. See [Switch company](/guide/switch-company).

## Active menu pages

| Page | Route | What you do |
| --- | --- | --- |
| Receipt Voucher | `/accounts-receivable/transaction/receipt-voucher` | Listed in the menu |
| Credit note | `/accounts-receivable/transaction/credit-note` | Listed in the menu |
| Customer Invoice | `/accounts-receivable/transaction/customer-invoice` | Listed in the menu |

Receipt Voucher, Credit note, and Customer Invoice are listed in the menu and have no screens in this version.

If you open a seeded Accounts Receivable address, the app shows **Page Not Found**. Select **Go Home**. See [Common messages](/guide/common-messages).

## Receipt Voucher

Open **Transaction → Receipt Voucher** at `/accounts-receivable/transaction/receipt-voucher`.

**Receipt Voucher** is listed in the menu and has no screen in this version.

## Credit note

Open **Transaction → Credit note** at `/accounts-receivable/transaction/credit-note`.

**Credit note** is listed in the menu and has no screen in this version.

## Customer Invoice

Open **Transaction → Customer Invoice** at `/accounts-receivable/transaction/customer-invoice`.

**Customer Invoice** is listed in the menu and has no screen in this version.

## Hidden menus

No Accounts Receivable menu is hidden in this version. Accounts Receivable, Transaction, Receipt Voucher, Credit note, and Customer Invoice are Active.

## Menus with no screen

These active menus have no screens in this version:

- **Receipt Voucher** (`/accounts-receivable/transaction/receipt-voucher`)
- **Credit note** (`/accounts-receivable/transaction/credit-note`)
- **Customer Invoice** (`/accounts-receivable/transaction/customer-invoice`)

## Related pages

- [Platform](/modules/platform/overview)
- [Corporate](/modules/corporate/overview)
- [Full menu](/guide/full-menu)
- [Switch company](/guide/switch-company)
- [Users and roles](/modules/configuration/users-roles)
- [Enterprise Data Management](/modules/edm/overview)
- [Reference data and masters](/modules/edm/reference-and-masters)
- [Common messages](/guide/common-messages)
- [Email](/modules/email/overview)
