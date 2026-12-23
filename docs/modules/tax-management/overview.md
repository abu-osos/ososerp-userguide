# Tax Management

**Tax Management** is where finance teams keep tax authorities, tax jurisdictions, and company tax setups. Open it from **Menu → Platform → Administration → Tax Management**.

The full menu places Tax Management under **Platform → Administration**. The menu id is `tax`. App routes use `/tax`.

The module has no landing page. `/tax` does not open a home screen. Choose a child page from the menu.

[Enterprise Data Management](/modules/edm/overview) notes that tax setup for day-to-day finance work lives in this module.

## Menu sections

| Section | Pages |
| --- | --- |
| Set Up | Tax Authority, Tax Jurisdictions, Tax Setup |

The seeded menu title is **Tax Jurisdictions**. The menu translation is **Tax Jurisdiction**.

You see only the pages your role grants. A user can receive Tax Authority without seeing Tax Setup. Set access in [Users and roles](/modules/configuration/users-roles).

## What this environment shows

In this environment `edmNewMenus` is **off**.

The Tax Management menus are Active. The seeded links are `/tax/setup/tax-authority`, `/tax/setup/tax-jurisdiction`, and `/tax/setup/tax-setup`. Those addresses have no screens in this version. If you open a seeded Tax Management address, the app shows **Page Not Found**. Select **Go Home**. See [Common messages](/guide/common-messages).

The working screens remain on Enterprise Data Management routes. Their Enterprise Data Management menus are hidden:

| Hidden Enterprise Data Management menu | Route |
| --- | --- |
| Tax Authority | `/edm/master/tax-authority` |
| Tax Jurisdiction | `/edm/master/tax-jurisdiction` |
| Tax Setup | `/edm/master/tax-setup` |

Open Tax Authority and Tax Jurisdiction from those routes when your role still grants the hidden Enterprise Data Management menus. See [Address and finance setup](/modules/edm/address-and-finance).

**Tax Setup** at `/edm/master/tax-setup` stays blocked while `edmNewMenus` is off. The app returns to the start of the app.

Country Master, Currency Master, and Supplier Master appear when `edmNewMenus` is on. Tax Authority needs Country and Linked Supplier. Tax Jurisdiction needs Country and Currency. See [Reference data and masters](/modules/edm/reference-and-masters).

## Open a page

1. Select **Menu** in the header, or press **Ctrl+K** / **⌘K**.
2. Filter **Domain** to **Platform**.
3. Filter **Capability** to **Administration**.
4. Open **Tax Management**, then a page.

Create Tax Authority before Tax Jurisdiction. Keep an active jurisdiction under that authority before you add a Tax Setup.

Switch the working company from the header. See [Switch company](/guide/switch-company). Tax Setup lists records for the selected company.

## Working in lists

Tax Authority, Tax Jurisdiction, and Tax Setup are lists. Use **Search**, **Filter**, **Sort**, **Column Selection**, **Refresh**, and **Activity Log**. Mark a row **Favorite** or **Unfavorite**. Row actions are **View** and **Delete**. Open a row, then use **Edit** on the form. On a form, use **Save** and **Cancel**. Use **Active** / **Inactive** when the form shows that toggle. Use **History** when the header shows it.

See [Working with masters](/modules/edm/working-with-masters) for the same list actions.

## Active menu pages

| Page | Route | What you do |
| --- | --- | --- |
| Tax Authority | `/tax/setup/tax-authority` | Listed in the menu |
| Tax Jurisdictions | `/tax/setup/tax-jurisdiction` | Listed in the menu |
| Tax Setup | `/tax/setup/tax-setup` | Listed in the menu |

These Tax Management menus have no screens in this version. Day-to-day work uses the Enterprise Data Management routes below.

## Tax Authority

Open `/edm/master/tax-authority` when your role grants the hidden **Tax Authority** menu. The list title translation is **Tax Authorities**. Default columns are Code, Name, Country, Linked Supplier, Filing Frequency, and Status.

### Add a tax authority

Keep Country and an active supplier ready. See [Reference data and masters](/modules/edm/reference-and-masters).

1. Select **Add Tax Authority**. The add route is `/edm/master/tax-authority/new`.
2. On **General Information**, enter **Code** and **Name**. These fields are required. If document auto-naming is on, Code is read-only and shows **Auto Generated Field**.
3. Choose **Country**. The placeholder is **Select Country**.
4. Choose **Filing Frequency**: **Monthly**, **Quarterly**, **Annually**, or **Bi-Annually**.
5. Choose **Linked Supplier**. The placeholder is **Select Linked Supplier**. Each option shows the supplier code and name.
6. Select **Save**. Success: **Tax Authority added successfully**.

A new tax authority starts **Active**.

Open a row with **View**. Use **Edit**, then **Save**. Code cannot be changed after save. Use **History** when the header shows it. Use **Delete** from the list. Success: **Tax Authority deleted successfully**.

## Tax Jurisdictions

Open `/edm/master/tax-jurisdiction` when your role grants the hidden **Tax Jurisdiction** menu. The list title translation is **Tax Jurisdictions**. Default columns are Code, Jurisdiction, Tax Authority, Country, Currency, and Status.

Create an active Tax Authority first.

### Add a tax jurisdiction

1. Select **Add Tax Jurisdiction**. The add route is `/edm/master/tax-jurisdiction/new`.
2. On **General Information**, enter **Code** and **Name**. These fields are required. If document auto-naming is on, Code is read-only and shows **Auto Generated Field**.
3. Choose **Tax Authority**. Country fills from the authority.
4. Choose **Country** when needed. The placeholder is **Select Country**.
5. Choose **Currency**. The placeholder is **Select Currency**. Each option shows the currency short code and name.
6. Select **Save**. Success: **Tax Jurisdiction added successfully**.

A new tax jurisdiction starts **Active**.

Open a row with **View**. Use **Edit**, then **Save**. Code cannot be changed after save. Use **History** when the header shows it. Use **Delete** from the list.

The jurisdiction form uses **Save** and **Cancel**.

## Tax Setup

Open `/edm/master/tax-setup` when `edmNewMenus` is on and your role grants the hidden **Tax Setup** menu. In this environment that flag is **off**, so the route stays blocked.

The list title translation is **Tax Setups**. The list is filtered by the selected company. Default columns are Code, Tax Setup Name, Tax Type, Tax Authority, Tax Jurisdiction, Effective Date, Filing Frequency, Approval Status, and Status.

Create an active Tax Authority and an active Tax Jurisdiction under that authority first.

### Add a tax setup

1. Select **Add Tax Setup**. The add route is `/edm/master/tax-setup/new`.
2. On **General Info**, review **Setup code**. If document auto-naming is on, Setup code is read-only and shows **Auto Generated Field**.
3. Enter **Setup name**.
4. Choose **Tax Type**, **Tax authority**, **Jurisdiction**, **Registration number**, **Effective from**, and **Filing cadence**. These fields are required.
5. Tax Type options come from reference data. Seeded values are **VAT**, **WHT**, **Excise Tax**, **Corporate Tax**, and **Contribution**. The default is **VAT**.
6. Filing cadence options come from reference data. Seeded values are **Monthly**, **Quarterly**, **Bi-Annually**, and **Annually**. The default is **Monthly**.
7. Jurisdiction lists active jurisdictions for the selected Tax authority.
8. Changing Tax Type clears Tax authority, Jurisdiction, and Filing cadence. Changing Tax authority clears Jurisdiction.
9. On a new setup, the status toggle stays locked. The tooltip is **The tax setup becomes active once its approval is completed.**
10. Select **Draft** to save a draft, or **Save & Continue** to save and open the setup.

Success: **Tax Setup added successfully**.

### Header details

After the first save, the inner menu title is **Tax Configuration**.

| Section | What you do |
| --- | --- |
| Header details | Review and edit the setup header |
| Tax Categories & Rates | Add category rates |
| GL Configuration | Choose tax GL accounts |
| Supply Rules | Open the section |
| Determination | Open the section |

**Supply Rules** and **Determination** show **This section is not available yet.**

On **Header details**, use **Edit**, then **Save**. Use **History** when the header shows it.

When the setup can still be published, **Publish** appears in **Edit**. Confirm **Are you sure you want to publish this Tax Setup?** Use workflow **Action**, **Submit**, **Reject**, **Refer Back**, or **Revert** when those controls appear. Approvers can also open waiting items from [Pending tasks](/guide/pending-tasks). Configure workflows in [Workflow and automation](/modules/configuration/workflows).

### Tax Categories & Rates

Open **Tax Categories & Rates**. Use **Edit** on the setup first. Select **Add Category & Rate**. The dialog title is **Add a rate to a tax category**.

1. Choose **Category**. Seeded values are **Standard-rated**, **Zero-rated**, **Exempt**, **Out of scope**, and **Reverse-charge**. Options show the short code and name, for example **STD - Standard-rated**.
2. Enter **Rate %**. The rate must be from 0 to 100.
3. Set **Effective From**. The date cannot be earlier than the setup **Effective from**.
4. Choose **Rounding**. Seeded values are **No Rounding**, **Half Up, Perline**, and **Half Down, Perline**. The default is **No Rounding**.
5. Choose **Calculation method**: **Net amount** or **Gross Amount**. **Net amount** is the default. The notes are **Rate applied to the line value net of tax** and **Rate applied to the line gross value**.
6. Select **Save**. Success: **Tax Category Rate added successfully**.

The table shows Code, Category, Rate %, and Effective From. Use **Edit** and **Delete** on a rate row. Edit opens **Edit a rate to a tax category**.

### GL Configuration

Open **GL Configuration**. Use **Edit** on the setup first. Keep chart of account records ready. See [General Ledger](/modules/general-ledger/overview).

On **General accounts**, choose:

- **Input {{taxType}} GL Account**
- **Input {{taxType}} Transfer GL Account**
- **Output {{taxType}} GL Account**
- **Output {{taxType}} Transfer GL Account**
- **Tax Settlement GL Account**
- **Rounding Difference GL Account**

The placeholder is **Choose an Account**. Input, transfer, output, and settlement accounts are required. Rounding Difference is optional. The `{{taxType}}` value is the tax type short code, such as **VAT**.

**Category-specific accounts** lists each category that has a rate. For each category, choose **Exempt {{taxType}} Control GL Account** and **Exempt {{taxType}} Expense GL Account**. If no rates exist, the page says **No categories with rates yet.**

Select **Save**. Success: **Tax Setup updated successfully**.

Open a row with **View**. Use **Edit** when the workflow still allows changes. Use **Delete** from the list.

## Menus with no screen

These Tax Management menus are listed and have no screens in this version:

- **Tax Authority** (`/tax/setup/tax-authority`)
- **Tax Jurisdictions** (`/tax/setup/tax-jurisdiction`)
- **Tax Setup** (`/tax/setup/tax-setup`)

## Hidden menus

These Enterprise Data Management menus are hidden. The screens still exist:

- **Tax Authority** (`/edm/master/tax-authority`)
- **Tax Jurisdiction** (`/edm/master/tax-jurisdiction`)
- **Tax Setup** (`/edm/master/tax-setup`)

**Tax Setup** also stays blocked while `edmNewMenus` is off.

No Tax Management menu is hidden in this version.

## Related pages

- [Platform](/modules/platform/overview)
- [Corporate](/modules/corporate/overview)
- [Full menu](/guide/full-menu)
- [Users and roles](/modules/configuration/users-roles)
- [Enterprise Data Management](/modules/edm/overview)
- [Address and finance setup](/modules/edm/address-and-finance)
- [Reference data and masters](/modules/edm/reference-and-masters)
- [Working with masters](/modules/edm/working-with-masters)
- [General Ledger](/modules/general-ledger/overview)
- [Workflow and automation](/modules/configuration/workflows)
- [Pending tasks](/guide/pending-tasks)
- [Switch company](/guide/switch-company)
- [Common messages](/guide/common-messages)
