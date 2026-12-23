# Accounts Payable

**Accounts Payable** is where finance teams record supplier, employee, and other outgoing payments. The full menu places it under **Platform → Administration**. Open it from **Menu → Platform → Administration → Accounts Payable**.

The module has no landing page. The Accounts Payable menu is a group with an empty link. `/accounts-payable` does not open a home screen. Choose a child page from the menu. App routes use `/accounts-payable`. The menu id is `apy`.

Supplier, currency, bank, bank account, department, and accounting calendar records live in [Enterprise Data Management](/modules/edm/overview). Purchase orders that can lead to a supplier payment stay in [Procurement Management](/modules/procurement/overview). Chart of accounts stay in [General Ledger](/modules/general-ledger/overview).

## Menu sections

| Section | Pages |
| --- | --- |
| Transaction | Payment Voucher, Invoice Supplier, Debit Note |

You see only the pages your role grants. A user can receive Payment Voucher without seeing Invoice Supplier. Set access in [Users and roles](/modules/configuration/users-roles).

## Open a page

1. Select **Menu** in the header, or press **Ctrl+K** / **⌘K**.
2. Filter **Domain** to **Platform**.
3. Filter **Capability** to **Administration**.
4. Open **Accounts Payable**, then a page.

Keep suppliers, currencies, banks, bank accounts, departments, and an Accounts Payable accounting calendar ready before you add a payment voucher. Many of those masters appear when `edmNewMenus` is on. **Company**, **Department Master**, and **Bank Master** stay available when that flag is off. See [Enterprise Data Management](/modules/edm/overview). Switch the working company from the header. See [Switch company](/guide/switch-company).

Payment Type, Payment Mode, Transaction Type, Payee Type, and Refund Type come from Reference Data Management. See [Reference data and masters](/modules/edm/reference-and-masters).

## Working in lists

Payment Voucher is a list. Use **Search**, **Filter**, **Sort**, **Column Selection**, and **Refresh**. Mark a row **Favorite** or **Unfavorite**. Open **Activity Log** from the list header. Typical row actions are **View**, **Edit**, **Document Tracing**, and **Delete**. Open a row with **View**. On a form, use **Save & Continue** and **Cancel**.

## Active menu pages

| Page | Route | What you do |
| --- | --- | --- |
| Payment Voucher | `/accounts-payable/transaction/payment-voucher` | Select **Add Payment Voucher**, then **Save & Continue** |
| Invoice Supplier | `/accounts-payable/transaction/invoice` | Listed in the menu |
| Debit Note | `/accounts-payable/transaction/debit-note` | Listed in the menu |

**Invoice Supplier** and **Debit Note** are listed in the menu and have no screens in this version.

No Accounts Payable menu is hidden in this version. No Accounts Payable feature flag hides a page in this environment.

## Payment Voucher

Open **Transaction → Payment Voucher** at `/accounts-payable/transaction/payment-voucher`. The breadcrumb is **Payment Voucher**. Default columns are Document Code, Payment Voucher Number, Payment Type, Payment Mode, Amount, Supplier Name, Supplier Code, Supplier Amount, Bank Amount, Reference Number, Payment Date, Payment Posted Date, Narration, Created By, Created Date & Time, and Approval Status.

Row actions are **View**, **Edit**, **Document Tracing**, and **Delete**.

This form saves header fields only. Direct Payment Details, GL lines, VAT, and amount entry are not on this screen in this version. After create, Amount, Supplier Amount, and Bank Amount stay `0`. Payment Voucher Number, Reference Number, Payment Date, and Payment Posted Date stay blank on the list after create.

Use **View** to open a saved voucher. The form header does not show **Edit** in this version. List **Edit** is listed and does not open the form for edit in this version. **Document Tracing** is listed and does not open a trace page in this version.

The document type is **Payment Voucher** (`APY-PV`). Auto naming uses `PV-[#####]`. Workflow is off for this document type in the seed. Review document types in [Document Type](/modules/configuration/customizations). Configure a workflow later in [Workflow and automation](/modules/configuration/workflows) if your process needs approval. Approvers then use [Pending tasks](/guide/pending-tasks).

### Add a payment voucher

1. Select **Add Payment Voucher**. The add route is `/accounts-payable/transaction/payment-voucher/new`.
2. On **Basic Information**, review **Document Code**. If document auto-naming is on, Document Code is read-only and shows **Auto Generated Field**.
3. Set **Payment Type**. The placeholder is **Select payment type**. Seeded types are **Supplier Payment**, **Direct Payment**, **Supplier Advance Payment**, **Refund**, **Employee Payment**, and **Employee Advance Payment**.
4. Set **Payment Mode**. The placeholder is **Select payment mode**. Seeded modes are **Cash**, **Cheque**, **Bank Transfer**, and **Card Payment**.
5. Enter **Invoice Number**. The placeholder is **Enter invoice number**. Invoice Number is required and cannot exceed 120 characters.
6. Complete the payee field that Payment Type requires. See [Payee fields](#payee-fields).
7. Set **Currency**. The placeholder is **Select currency**. The list shows the currency short code and name.
8. Set **Bank**. The placeholder is **Select bank**.
9. Set **Bank Account**. Choose Bank and Currency first. The placeholder is **Select bank and currency first** until both are set. Then the placeholder is **Select bank account**. If no active account matches that bank and currency, the placeholder is **No active account for this bank and currency**.
10. Set **Accounting Year** and **Accounting Period**. Placeholders are **Select accounting year** and **Select accounting period**. A new voucher starts on the current Accounts Payable period when one exists.
11. Set **Pay Invoice Date** and **Document Date**. Pay Invoice Date starts as today. Both dates reject a future date. The message is **Future date is not allowed.**
12. Set **Department** when needed. The placeholder is **Select department**. The list shows the signed-in user's department. A new voucher starts on that department when it exists.
13. Enter **Narration** when needed. The placeholder is **Enter narration**.
14. Select **Save & Continue**. The app opens the saved voucher in view mode. Success: **Payment Voucher added successfully**.

Required empty fields show **This field is required**. Select **Cancel** to return to the list.

Payment Type, Payment Mode, Invoice Number, Currency, Bank, Bank Account, Accounting Year, Accounting Period, Pay Invoice Date, and Document Date are required.

### Payee fields

| Payment Type | Fields that appear |
| --- | --- |
| Supplier Payment, Supplier Advance Payment | **Supplier**. Placeholder: **Select supplier** |
| Employee Payment, Employee Advance Payment | **Employee**. Placeholder: **Select employee**. Options show employee code and name |
| Direct Payment | **Transaction Type** and **Payee Type**, then Supplier, Employee, Customer, or Payee Name |
| Refund | **Refund Type** and **Customer** |

**Supplier Payment** is the default Payment Type in the seed.

When you choose a supplier, Currency can fill from the supplier default currency. Currency options then stay on that supplier's active finance currencies.

If the supplier country differs from the company country, the dialog title is **Reverse Charge Mechanism**. The message is **The selected supplier is registered in a different country from the company. Do you want to apply the Reverse Charge Mechanism?** Select **Yes** or **Cancel**. **Is Reverse Charge Mechanism** then appears on the form.

### Direct Payment

When Payment Type is **Direct Payment**, set **Transaction Type** and **Payee Type**. Placeholders are **Select transaction type** and **Select payee type**. Seeded transaction types are **General**, **Inter Bank Account Transfer**, and **Expense Claim**. Seeded payee types are **Supplier**, **Employee**, **Customer**, and **Other**. Payee Type is required. A new Direct Payment starts Transaction Type as **General**.

**Inter Bank Account Transfer** sets Payee Type to **Other**. **Expense Claim** sets Payee Type to **Employee**.

**Other** shows **Payee Name**. The placeholder is **Enter payee name**. Payee Name is required and cannot exceed 100 characters.

**Customer** stays disabled. The placeholder is **No customers available**.

### Refund

When Payment Type is **Refund**, set **Refund Type**. The placeholder is **Select refund type**. Seeded refund types are **Advance Refund**, **Sales Return Refund**, **Invoice Refund**, and **Direct Receipt Refund**. **Customer** stays disabled with **No customers available**.

### Cheque Information

When Payment Mode is **Cheque**, the form shows **Cheque Information**.

**Cheque Number** is a list with no cheques in this version. The placeholder is **No cheques available**. Set **Cheque Date**. Cheque Date is required for Cheque. Turn on **Is Post Dated Cheque** when the cheque is post-dated.

### Open a payment voucher

Select **View** on a row. The form opens in view mode. Review Basic Information, payee fields, and Cheque Information when Payment Mode is Cheque. Select **Cancel** to return to the list.

**Delete** opens **Delete Confirmation**. The message is **Are you sure you want to delete this? This action cannot be undone.** In this version the voucher stays on the list after you confirm.

## Invoice Supplier

**Transaction → Invoice Supplier** is listed at `/accounts-payable/transaction/invoice` and has no screen in this version.

The document type is **Supplier Invoice** (`APY-INV`). Auto naming uses `INV-[#####]`. Workflow is enabled for this document type in the seed. Configure workflows in [Workflow and automation](/modules/configuration/workflows). Approvers use [Pending tasks](/guide/pending-tasks) when a workflow is waiting. Those screens still need an Invoice Supplier form, which this version does not open.

If you open the seeded Invoice Supplier address, the app shows **Page Not Found**. Select **Go Home**. See [Common messages](/guide/common-messages).

## Debit Note

**Transaction → Debit Note** is listed at `/accounts-payable/transaction/debit-note` and has no screen in this version.

The document type is **Debit Note** (`APY-DN`). Workflow is enabled for this document type in the seed.

If you open the seeded Debit Note address, the app shows **Page Not Found**. Select **Go Home**. See [Common messages](/guide/common-messages).

## Menus with no screen

These active menus have no screens in this version:

- **Invoice Supplier** (`/accounts-payable/transaction/invoice`)
- **Debit Note** (`/accounts-payable/transaction/debit-note`)

## Shared masters

Keep the records Payment Voucher uses in Enterprise Data Management:

| Record | Where |
| --- | --- |
| Supplier Master, Currency Master, Bank Master, Bank Account, Reference Data Management | [Reference data and masters](/modules/edm/reference-and-masters) |
| Company, Department Master | [Company and enterprise structure](/modules/edm/enterprise-structure) |
| Accounting Calendar | [Address and finance setup](/modules/edm/address-and-finance) |

Employee records used on Employee Payment stay in [Employee Management Center](/modules/people/employee-management).

## Hidden menus

The Accounts Payable seed has no hidden menus. Transaction, Payment Voucher, Invoice Supplier, and Debit Note are Active.

## Related pages

- [Platform](/modules/platform/overview)
- [Full menu](/guide/full-menu)
- [Users and roles](/modules/configuration/users-roles)
- [Switch company](/guide/switch-company)
- [Enterprise Data Management](/modules/edm/overview)
- [Working with masters](/modules/edm/working-with-masters)
- [Reference data and masters](/modules/edm/reference-and-masters)
- [Company and enterprise structure](/modules/edm/enterprise-structure)
- [Address and finance setup](/modules/edm/address-and-finance)
- [Procurement Management](/modules/procurement/overview)
- [General Ledger](/modules/general-ledger/overview)
- [Expense Management](/modules/expense-management/overview)
- [Employee Management Center](/modules/people/employee-management)
- [Document Type](/modules/configuration/customizations)
- [Workflow and automation](/modules/configuration/workflows)
- [Pending tasks](/guide/pending-tasks)
- [Common messages](/guide/common-messages)
- [Corporate](/modules/corporate/overview)
