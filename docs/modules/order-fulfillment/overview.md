# Order Fulfillment

**Order Fulfillment** is an active menu module. The full menu places it under **Platform → Administration**. Open it from **Menu → Platform → Administration → Order Fulfillment**.

The module has no landing page. The Order Fulfillment menu is a group with an empty link. `/order-fulfillment` does not open a home screen. Choose a child page from the menu. App routes use `/order-fulfillment`. The menu id is `ofl`.

## Menu sections

| Section | Pages |
| --- | --- |
| Transaction | Quotation, Sales Order |

You see only the pages your role grants. A user can receive Quotation without seeing Sales Order. Set access in [Users and roles](/modules/configuration/users-roles).

Shared company, customer, item, and finance centre records live in [Enterprise Data Management](/modules/edm/overview). In this environment `edmNewMenus` is **off**. **Customer Master** stays hidden while that flag is off. See [Reference data and masters](/modules/edm/reference-and-masters).

## Open a page

1. Select **Menu** in the header, or press **Ctrl+K** / **⌘K**.
2. Filter **Domain** to **Platform**.
3. Filter **Capability** to **Administration**.
4. Open **Order Fulfillment**, then a page.

Switch the working company from the header when needed. See [Switch company](/guide/switch-company).

## Active menu pages

| Page | Route | What you do |
| --- | --- | --- |
| Quotation | `/order-fulfillment/quotation` | Listed in the menu |
| Sales Order | `/order-fulfillment/sales-order` | Listed in the menu |

Quotation and Sales Order are listed in the menu and have no screens in this version.

If you open a seeded Order Fulfillment address, the app shows **Page Not Found**. Select **Go Home**. See [Common messages](/guide/common-messages).

List, search, add, view, edit, and save are not available on these pages in this version, because the screens are not present.

## Quotation

Open **Transaction → Quotation** at `/order-fulfillment/quotation`.

**Quotation** is listed in the menu and has no screen in this version.

## Sales Order

Open **Transaction → Sales Order** at `/order-fulfillment/sales-order`.

**Sales Order** is listed in the menu and has no screen in this version.

## Hidden menus

No Order Fulfillment menu is hidden in this version. Order Fulfillment, Transaction, Quotation, and Sales Order are Active.

## Menus with no screen

These active menus have no screens in this version:

- **Quotation** (`/order-fulfillment/quotation`)
- **Sales Order** (`/order-fulfillment/sales-order`)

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
