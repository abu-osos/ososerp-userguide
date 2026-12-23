# Address and finance setup

These Enterprise Data Management pages control address rules and finance templates. They appear when `edmNewMenus` is on.

## Address Type Rules

Open **Address → Address Type Rules**. The route is `/edm/address/rules`.

This is a rules editor, not a standard master list. Review **Address Types**, then set Purpose, Field Key, Display Label, Visible, and Required. Select **Save**.

## Address Requirements

Open **Address Requirements**. The route is `/edm/address/requirements`.

If nothing is configured, the page says **No address types configured. Click "Add Address Types" to begin.**

1. Select **Add Address Types**.
2. In **Manage Address Types**, choose the types to use.
3. Set Purpose, Mandatory, and Enforced At.
4. Select **Save**.

## Financial Template

Open **Financial Template**. The route is `/edm/financial-template`.

1. Select **Add Financial Template**.
2. Enter Template Code, Template Type, Template Name, Template Group, and Category.
3. Set Consolidation, Public, and Default as needed.
4. Build the template with headers, rows, and subcategories.
5. Select **Save**.

## Accounting Calendar

Open **Enterprise Data Management → Configuration → Accounting Calendar**. The route is `/edm/accounting-calendar`.

1. Select **Add Calendar**.
2. Enter Calendar Code, Calendar Name, Number of Periods per Year, Fiscal Year, and Fiscal Year Start Month.
3. Select **Save**.
4. Open period management on the calendar when you need to maintain periods. Sharing is available from the calendar when granted.

Working calendars and holidays are maintained in [Configuration calendars](/modules/configuration/company-setup), not here.

## Item Finance Category

Open **Item Finance Category**. The route is `/edm/item-finance-category`.

1. Select **Add Subcategory**.
2. Enter Category Description and Category Type.
3. Set Balance Sheet GL, Consumption GL, COGS GL, and Revenue GL.
4. Use **Enable** / **Disable**. Share status can be Restricted, Shared, or Global. Use **Share** when granted.

## Hidden tax screens

Tax Authority, Tax Jurisdiction, and Tax Setup exist under Enterprise Data Management routes but are hidden in the menu. Use Tax module setup for tax maintenance.

## Related pages

- [Reference data and masters](/modules/edm/reference-and-masters)
- [Calendars, terms, and segments](/modules/configuration/company-setup)
- [Enterprise Data Management](/modules/edm/overview)
