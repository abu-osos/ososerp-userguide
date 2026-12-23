# Fixed Asset

**Fixed Asset** is an active menu module. The full menu places it under **Platform → Administration**. Open it from **Menu → Platform → Administration → Fixed Asset**.

The module has no landing page. The Fixed Asset menu is a group with an empty link. `/fixed-asset` does not open a home screen. Choose a child page from the menu. The seeded route prefix is `/fixed-asset`. The menu id is `fat`.

The app does not load a Fixed Asset screen in this version.

Shared company, item, and chart of account records live in [Enterprise Data Management](/modules/edm/overview) and [General Ledger](/modules/general-ledger/overview). Item finance setup stays on **Item Finance Category**. See [Address and finance setup](/modules/edm/address-and-finance).

## Menu sections

| Section | Pages |
| --- | --- |
| Set Up | Asset Finance Category |

The seeded menu titles and the English menu translations match: **Fixed Asset**, **Set Up**, and **Asset Finance Category**.

You see only the pages your role grants. Set access in [Users and roles](/modules/configuration/users-roles).

## Open a page

1. Select **Menu** in the header, or press **Ctrl+K** / **⌘K**.
2. Filter **Domain** to **Platform**.
3. Filter **Capability** to **Administration**.
4. Open **Fixed Asset**, then a page.

Switch the working company from the header when needed. See [Switch company](/guide/switch-company).

## Active menu pages

| Page | Route | What you do |
| --- | --- | --- |
| Asset Finance Category | `/fixed-asset/setup/asset-finance-category` | Listed in the menu |

**Asset Finance Category** is listed in the menu and has no screen in this version.

If you open a seeded Fixed Asset address, the app shows **Page Not Found**. Select **Go Home**. See [Common messages](/guide/common-messages).

List, search, add, view, edit, and save are not available on this page in this version, because the screen is not present.

## Asset Finance Category

Open **Set Up → Asset Finance Category** at `/fixed-asset/setup/asset-finance-category`.

**Asset Finance Category** is listed in the menu and has no screen in this version.

The document type is **Asset Finance Category** (`FAT-AFC`). Review document types in [Document Type](/modules/configuration/customizations).

**Item Finance Category** keeps item categories, including the category name **Fixed Asset**, at `/edm/item-finance-category`. That Enterprise Data Management page appears when `edmNewMenus` is on. In this environment that flag is **off**. See [Address and finance setup](/modules/edm/address-and-finance).

## Enterprise Data Management route

The Enterprise Data Management seed still lists **Asset Finance Category** at `/edm/asset-finance-category`. That menu is hidden and deleted (`Status.Hide`, `IsDeleted`). The seeded document type code is `EDM-AFC`. No `EDM-AFC` document type is seeded in this version.

Enterprise Data Management routes do not include `asset-finance-category`. Opening `/edm/asset-finance-category` does not open an Asset Finance Category list or form.

Tax Management still has hidden Enterprise Data Management screens that users can open by route. Asset Finance Category has no such screen. See [Tax Management](/modules/tax-management/overview).

## Menus with no screen

This active menu has no screen in this version:

- **Asset Finance Category** (`/fixed-asset/setup/asset-finance-category`)

The deleted Enterprise Data Management address `/edm/asset-finance-category` also has no screen.

## Hidden menus

No Fixed Asset menu is hidden in this version. Fixed Asset, Set Up, and Asset Finance Category are Active.

The Enterprise Data Management **Asset Finance Category** menu is hidden and deleted. It is not a day-to-day menu.

## Related pages

- [Platform](/modules/platform/overview)
- [Corporate](/modules/corporate/overview)
- [Full menu](/guide/full-menu)
- [Users and roles](/modules/configuration/users-roles)
- [Switch company](/guide/switch-company)
- [Enterprise Data Management](/modules/edm/overview)
- [Address and finance setup](/modules/edm/address-and-finance)
- [Reference data and masters](/modules/edm/reference-and-masters)
- [General Ledger](/modules/general-ledger/overview)
- [Tax Management](/modules/tax-management/overview)
- [Document Type](/modules/configuration/customizations)
- [Common messages](/guide/common-messages)
- [Email](/modules/email/overview)
