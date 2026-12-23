# Enterprise Data Management

**Enterprise Data Management** is the shared master-data module. Open it from **Menu → Platform → Administration → Enterprise Data Management**.

The module has no landing page. `/edm` does not open a home screen. Choose a child page from the menu.

## Menu sections

| Section | Examples |
| --- | --- |
| Reference Data Management | Lookup types and values |
| Masters | Units, currency, location, bank, supplier, customer, item, warehouse |
| Enterprise Structure | Company, department, business unit, branch, finance centre, legal entity |
| Address | Address Type Rules, Address Requirements |
| Configuration | Accounting Calendar |
| Other | Financial Template, Item Finance Category |

## What this environment shows

Many Enterprise Data Management menus are controlled by the `edmNewMenus` flag. In this environment that flag is **off**.

Pages that stay available without that flag include:

- **Company**
- **Department Master**
- **Location Master**
- **Bank Master**

When `edmNewMenus` is on, the rest of the masters appear. This guide documents the full menu so you can follow a page when your environment shows it.

Tax Authority, Tax Jurisdiction, and Tax Setup are hidden on the Enterprise Data Management menu. Tax setup for day-to-day finance work lives in the Tax module, which is outside this Platform guide.

## Who uses it

Master-data owners and administrators maintain these lists. Other modules consume the records. You see only the pages your role grants.

## Related pages

- [Working with masters](/modules/edm/working-with-masters)
- [Reference data and masters](/modules/edm/reference-and-masters)
- [Company and enterprise structure](/modules/edm/enterprise-structure)
- [Address and finance setup](/modules/edm/address-and-finance)
- [Platform](/modules/platform/overview)
