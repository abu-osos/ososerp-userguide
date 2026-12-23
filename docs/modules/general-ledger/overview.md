# General Ledger

**General Ledger** is where finance teams keep the company chart of accounts. Open it from **Menu → Corporate → Finance → General Ledger**.

The module has no landing page. `/general-ledger` does not open a home screen. Choose a child page from the menu. App routes use `/general-ledger`. The menu id is `gld`.

The seeded menu title is **Chart Of Account**. The menu translation is **Chart of Account**.

## Menu sections

| Section | Pages |
| --- | --- |
| Masters | Chart of Account, Chart of Account Configuration |
| Reports | General Ledger |
| Transactions | Journal Voucher |

You see only the pages your role grants. A user can receive Chart of Account without seeing the other General Ledger pages. Set access in [Users and roles](/modules/configuration/users-roles).

In this environment `edmNewMenus` is **off**. **Financial Template** is hidden while that flag is off. Chart of Account uses a Default & Active Balance Sheet or Profit & Loss Financial Template. See [Address and finance setup](/modules/edm/address-and-finance).

## What each area is for

| Area | Use it to |
| --- | --- |
| Chart of Account | List, add, view, edit, and save accounts |
| Chart of Account Configuration | Listed in the menu |
| Journal Voucher | Listed in the menu |
| Reports → General Ledger | Listed in the menu |

## Typical path

1. Maintain a Default Template for Balance Sheet and Profit & Loss on [Financial Template](/modules/edm/address-and-finance). Build the template with headers and subcategories.
2. Open [Chart of Account](#chart-of-account), then **Add Account**.
3. Complete Basic Information, complete Link Template when Group Linking stays on, then **Save**.

Company records stay in [Enterprise Data Management](/modules/edm/overview). Switch the working company from the header. See [Switch company](/guide/switch-company).

## Open a page

1. Select **Menu** in the header, or press **Ctrl+K** / **⌘K**.
2. Filter **Domain** to **Corporate**.
3. Filter **Capability** to **Finance**.
4. Open **General Ledger**, then a page.

## Working in lists

Chart of Account is a list. Use **Search**, **Filter**, **Sort**, **Column Selection**, **Refresh**, **Export**, and **Activity Log**. Mark a row **Favorite** or **Unfavorite**. Row actions are **View**, **Edit**, and **Delete**. **Edit** and **Delete** appear when the account belongs to the current company. Open a row, or use **View**. On the form, use **Edit**, then **Save** and **Cancel**. Use **Active** / **Inactive** when the header shows that toggle.

## Active menu pages

| Page | Route | What you do |
| --- | --- | --- |
| Chart of Account | `/general-ledger/masters/chart-of-account` | Select **Add Account**, then **Save** |
| Chart of Account Configuration | `/general-ledger/masters/chart-of-account-configuration` | Listed in the menu |
| Journal Voucher | `/general-ledger/transactions/journal-voucher` | Listed in the menu |
| Reports → General Ledger | `/general-ledger/reports` | Listed in the menu |

**Chart of Account Configuration**, **Journal Voucher**, and **Reports → General Ledger** are listed in the menu and have no screens in this version.

## Chart of Account

Open **Masters → Chart of Account** at `/general-ledger/masters/chart-of-account`. The list shows Account Code, Account Description, Category, Category BL or PL, Default Report Template, Default Template Category, Is Bank, Approval Status, and Status. Category BL or PL shows **Balance Sheet** or **Profit & Loss**. Is Bank shows **Yes** or **No**. Approval Status can be **Completed**, **Archived**, **Deleted**, or **Warning**. A draft account shows **Inactive**.

Open Account Code or Account Description to view the account.

### Add an account

Create a Default & Active Balance Sheet or Profit & Loss Financial Template for the company before you add an account. If none exists, Template Type shows **No Default & Active Balance Sheet or Profit & Loss template found for {{company}}. Please configure a template before creating an account.**

1. Select **Add Account**. The add route is `/general-ledger/masters/chart-of-account/new`.
2. On **Basic Information**, review Account Code. The placeholder is **Auto-generated**. Account Code stays locked.
3. Choose Primary Company. The placeholder is **Select primary company**.
4. Enter Account Description. The placeholder is **Enter account description**.
5. Choose Template Type. The placeholder is **Select Template Type**. Each option shows **Balance Sheet** or **Profit & Loss**, then the template code and name.
6. Review Category BL or PL. The placeholder is **Auto-filled from template**. That field stays locked.
7. Choose Sub Category. The placeholder is **Select Sub Category**.
8. Choose Sub Sub Category. The placeholder is **Select Sub Sub Category**. After you choose Sub Sub Category, Account Code fills from the preview.
9. Turn on **Control Account** when the hint applies: **If Yes, this Account will be a Control Account**.
10. When Category BL or PL is **Balance Sheet**, turn on **Is Bank** when the hint applies: **If Yes, GL will be Linked with the Bank Account**.
11. Group Linking starts on for a new account. The hint is **If Enable, Template can link to group to Global Template**. Turn Group Linking off when the account does not link to a group Global template.
12. When Group Linking is on, complete **Link Template**: Select Company, Select Global Template, Header Fields, and Least Sub Category. Use **Add link row** for another group company. Use **Remove link row** to clear a row.
13. Set **Active** or **Inactive**.
14. Select **Save**.

Required fields are Primary Company, Account Description, Template Type, Sub Category, and Sub Sub Category. Account Description cannot exceed 70 characters.

After a successful create, the app shows **Chart of Account {{code}} – {{description}} created successfully.** If the previewed code is taken, the dialog title is **Account Code Changed**. Select **Ok**.

If Template Type uses a Global template owned by a group company, you need access to that group company. The form shows **You need access to {{company}}, the group company that owns this Global template, to create a Chart of Account for a linked company.**

### Open an account

Open a row, or use **View**. Select **Edit** to change the record, then **Save**. Primary Company stays locked on edit. Use **Active** / **Inactive** when the header shows that toggle.

If the account has transactions, classification fields stay locked and the form shows **This Chart of Account has transactions against it and cannot be reclassified. Create a new Chart of Account instead.** If a later account exists in the same Sub Sub Category, the form shows **Only the last account in a sequence can be reclassified. {{code}} exists after this account under this Sub Sub Category.**

If a classification change also changes Account Code, the dialog title is **Change Classification**. The message is **Changing this classification will change the Account Code from {{oldCode}} to {{newCode}}. Continue?** Select **Continue**.

**Delete** is available for an account that belongs to the current company. Delete needs an account with no transactions and no later account in the same Sub Sub Category. If the account has transactions, the app shows **This Chart of Account has transactions against it and cannot be deleted. Deactivate it instead.** If a later account exists, the app shows **A Chart of Account with a later sequence ({0}) already exists under this Sub Sub Category. Delete {0} first.**

## Chart of Account Configuration

**Chart of Account Configuration** is listed under Masters. That page has no screen in this version.

## Journal Voucher

**Journal Voucher** is listed under Transactions. That page has no screen in this version.

## Reports

**Reports** is a menu group. It has no landing page.

**General Ledger** under Reports is listed at `/general-ledger/reports` and has no screen in this version.

## Menus with no screen

These active menus have no screens in this version:

- **Chart of Account Configuration** (`/general-ledger/masters/chart-of-account-configuration`)
- **Journal Voucher** (`/general-ledger/transactions/journal-voucher`)
- **Reports → General Ledger** (`/general-ledger/reports`)

## Related pages

- [Corporate](/modules/corporate/overview)
- [Full menu](/guide/full-menu)
- [Switch company](/guide/switch-company)
- [Users and roles](/modules/configuration/users-roles)
- [Enterprise Data Management](/modules/edm/overview)
- [Address and finance setup](/modules/edm/address-and-finance)
- [Event Management System](/modules/event-management/overview)
- [Travel Management](/modules/travel-management/overview)
- [Contract Management](/modules/contract-management/overview)
