# Asset Management

**Asset Management** is an active menu module. The menu id is `ast`. App routes use `/asset-management`.

Asset Management is not in the Corporate taxonomy. The full menu places modules that are missing from that taxonomy under **Platform → Administration**.

The seed has the root module and no child menus. The Asset Management menu is a group with an empty link. **Menu** drops groups that have no pages, so Asset Management does not appear in the menu in this version. Search in **Menu** also has no Asset Management page to open.

The module has no pages in this version. List, search, add, view, edit, and save are not available.

Fixed Asset is a separate menu module. Its menu id is `fat`.

## Open the module

You see only the modules and pages your role grants. Set access in [Users and roles](/modules/configuration/users-roles).

A role can still grant **Asset Management**. **Menu** has no child page under that grant, so the module stays out of the list.

To look for the module:

1. Select **Menu** in the header, or press **Ctrl+K** / **⌘K**.
2. Filter **Domain** to **Platform**.
3. Filter **Capability** to **Administration**.

Asset Management is absent from that list in this version. See [Full menu](/guide/full-menu).

Switch the working company from the header when needed. See [Switch company](/guide/switch-company).

## The `/asset-management` route

The app loads `/asset-management`. That route checks that you are signed in, then opens no home screen, list, or form. There is no Asset Management page component in this version.

If you open an unknown address, the app shows **Page Not Found**. Select **Go Home**. See [Common messages](/guide/common-messages).

## Menu pages

The Asset Management seed has one menu:

| Page | Route | What you do |
| --- | --- | --- |
| Asset Management | empty link | Root group. No child page |

There is no landing page and no day-to-day screen.

## Hidden menus

The Asset Management seed has no hidden menus. **Asset Management** is Active. No feature flag hides this module.

## Menus with no screen

These active menus have no screens in this version:

- **Asset Management** (root group, empty link)

## Related pages

- [Platform](/modules/platform/overview)
- [Corporate](/modules/corporate/overview)
- [Full menu](/guide/full-menu)
- [Switch company](/guide/switch-company)
- [Users and roles](/modules/configuration/users-roles)
- [Common messages](/guide/common-messages)
- [Email](/modules/email/overview)
- [Home page](/guide/home)
