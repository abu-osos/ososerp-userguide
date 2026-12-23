# Procurement Management

**Procurement Management** is where teams raise purchase requests and create purchase orders. Open it from **Menu → Corporate → Finance → Procurement Management**.

The module has no landing page. `/procurement` does not open a home screen. Choose a child page from the menu. App routes use `/procurement`. The menu id is `prm`.

## Menu sections

| Section | Pages |
| --- | --- |
| Transaction | Purchase Request, Purchase Order |
| Setup | Purchase Order Terms and Conditions |
| Review | Purchase Request, Purchase Order |

You see only the pages your role grants. A user can receive Purchase Request without seeing Purchase Order. Set access in [Users and roles](/modules/configuration/users-roles).

Tender and RFX work lives in [Sourcing Management](/modules/sourcing-management/overview). Shared supplier, item, currency, location, department, and finance centre records live in [Enterprise Data Management](/modules/edm/overview).

## Open a page

1. Select **Menu** in the header, or press **Ctrl+K** / **⌘K**.
2. Filter **Domain** to **Corporate**.
3. Filter **Capability** to **Finance**.
4. Open **Procurement Management**, then a page.

Keep finance centres, locations, items, units, currencies, suppliers, and departments ready before you raise a request or order. Many of those masters appear when `edmNewMenus` is on. **Location Master** stays available when that flag is off. See [Enterprise Data Management](/modules/edm/overview).

## Working in lists

Purchase Request and Purchase Order are lists. Use **Search**, **Filter**, **Sort**, **Column Selection**, and **Refresh**. Mark a row **Favorite** or **Unfavorite**. Typical row actions are **View**, **Edit**, **Document Tracing**, and **Delete**. Open a row, then use **Edit** when the record can still change. On a form, use **Save** or **Save & Continue**, and **Cancel**. Use **Active** / **Inactive** when the form shows that toggle.

Purchase Order also shows **Activity Log**.

## Active menu pages

| Page | Route | What you do |
| --- | --- | --- |
| Purchase Request | `/procurement/purchase-request` | Select **Add Purchase Request**, then **Save & Continue** |
| Purchase Order | `/procurement/purchase-order` | Select **Add Purchase Order**, then **Save & Continue** |
| Purchase Order Terms and Conditions | `/procurement/setup/purchase-order-terms-and-conditions` | Listed in the menu |
| Review → Purchase Request | `/procurement/review/purchase-request` | Listed in the menu |
| Review → Purchase Order | `/procurement/review/purchase-order` | Listed in the menu |

**Purchase Order Terms and Conditions**, **Review → Purchase Request**, and **Review → Purchase Order** are listed in the menu and have no screens in this version.

No Procurement Management menu is hidden in this version.

## Purchase Request

Open **Transaction → Purchase Request** at `/procurement/purchase-request`. The list is filtered by the selected company. Default columns are PR Code, PR Title, Finance Centre, Location, Priority, Budget Year, Category, Attachments, Created Date, Created By, and Status.

Select **PR Code** or **PR Title** to open the request. Select **Attachments** to open the attachments dialog. Select **Status** to open approval status.

Row actions are **View**, **Edit**, **Document Tracing**, and **Delete**.

The **Budget Year** column is blank in this version. **Attachments** can show a count, but the attachments dialog currently has no attachment list. **Document Tracing** opens a dialog with the request code and title. Linked documents are not shown in this version.

In this version the Purchase Request list is not mapped to its column file. If the table does not appear, the list still loads, but column metadata may be empty.

If Status is **Active**, the pill shows **0/0 Approved**. Select it to review Finance Centre, Required Location, and Priority. If no workflow is configured, the dialog says so.

### Add a purchase request

1. Select **Add Purchase Request**.
2. On **General Information**, leave **PR Number** as Auto-generated. Enter **PR Title**.
3. Set **Finance Centre**, **Currency**, **Required Location**, and **Priority**. These fields are required.
4. Set **Buyer**, **Budget Year**, and **Department** when needed. Budget Year and Department accept more than one value.
5. Select **Save & Continue**. Success: **Purchase Request created successfully**.

The first save creates the request and opens it for edit. Item lines, comments, and notes appear after that save.

On a new request, **Requested Date**, **Requested By**, and **Reference No** appear after the header is saved. Reference No placeholder is **Enter reference number**.

### Add request lines

After the request is saved, open **Comments and Notes** and the request lines. The line section subtitle is **Add request items to the list below and proceed**.

1. Select **Edit** if the form is in view mode.
2. Enter **Comment**, **Internal Note**, and **Justifications** when needed.
3. Add lines. Select the add-line control, or use **Add Multiple Items**.
4. On a line, choose the item. Set UOM, Qty Requested, and Estimated Unit Cost. Qty Requested and Estimated Unit Cost must be greater than zero.
5. Set Alternative UOM and Alternative UOM Qty when the line uses a second unit. Finance Centre on the line accepts more than one value. Enter Comment when needed.
6. Save the line with the line save control. Delete a saved line with the line delete control. The last remaining empty line cannot be deleted.
7. Select **Save**. Success: **Purchase Request updated successfully**.

**Add Multiple Items** opens a search dialog. Use keyword, main category, and subcategory, select items, then **Save**. Selected items are added as lines. Complete quantity and cost, then save each line.

The line grid also shows part number, Total, Qty In Hand, Qty On Order, Item Category, Last Purchase Price, and Line Status. In this version Qty In Hand and Qty On Order show `0`. Last Purchase Price shows **N/A**. Line Status shows **Open**.

The form shows Transaction Amount and Functional Amount after lines are saved. Use **History** when the header shows it. Use **Active** / **Inactive** on the header.

Open a saved request with **View**. Use **Edit** to change it. **Delete** is available from the list.

## Purchase Order

Open **Transaction → Purchase Order** at `/procurement/purchase-order`. The breadcrumb is **Purchase Order**. Default columns are PO Code, PO Title, Amount, Supplier Name, Supplier Code, Type, Item Finance Category, Finance Centre, Reference Number, Delivery Date, Budget Year, Narration, Approval Status, Approved Date, Created Date, and Created By.

Select **PO Code** or **PO Title** to open the order. Row actions are **View**, **Edit**, **Document Tracing**, and **Delete**. Delete confirmation: **Are you sure you want to delete this Purchase Order?**

**Item Finance Category** is blank on the list in this version. **Amount** comes from the saved order. This form saves header fields only. Line items, terms, VAT, shipping, and payment schedule are not on this screen in this version.

### Add a purchase order

1. Select **Add Purchase Order**.
2. On **Basic Information**, enter **Purchase Order Code** and **PO Title**. If document auto-naming is on, Purchase Order Code is read-only and shows **Auto Generated Field**.
3. Set **Type**, **Finance Centre**, **Supplier**, **Currency**, **Supplier Site**, **Delivery Location**, and **Expected Delivery Date**. These fields are required.
4. When you choose Supplier, Currency and Supplier Site can fill from the supplier default currency and primary site.
5. Set **Reference No**, **Narration**, and **Budget Year** when needed. Budget Year is a four-digit year.
6. Expected Delivery Date cannot be a past date. If it is, the app shows **Date cannot be a past date**.
7. Select **Save & Continue**. The app returns to the list after a successful create.

Required empty fields show **Required**.

If workflow is enabled for Purchase Order and the workflow is not ready, the app asks whether to create it. One message is **Are you sure you want to create it? The workflow has not been created yet!** The other is **Are you sure you want to create it? The workflow is complete for this document type**. Continue only if you intend to stay on the form. Otherwise the form cancels.

Open a saved order with **View**. Use **Edit**, then **Save & Continue**. Use workflow **Action**, **Submit**, **Reject**, **Refer Back**, or **Revert** when those controls appear. Approvers can also open waiting items from [Pending tasks](/guide/pending-tasks). Configure workflows in [Workflow and automation](/modules/configuration/workflows).

Comments appear on the order when comments exist or when a workflow comment is enabled.

### Document Tracing

Select **Document Tracing** on a purchase order. The page is `/procurement/purchase-order/{id}/document-trace`.

The summary shows Created Date, Created By, PO Code, Amount, Supplier Name, Supplier Code, Budget Year, and Reference Number.

The trace shows Purchase Request, then Purchase Order, Goods Receipt Voucher, Supplier Invoice, and Payment. Each card can show Document Date, Currency, and Amount. A missing stage shows **Not yet available**.

Select **Cancel** to return to the purchase order list.

## Purchase Order Terms and Conditions

**Setup → Purchase Order Terms and Conditions** is listed at `/procurement/setup/purchase-order-terms-and-conditions`. That page has no screen in this version. Default terms for other documents stay in [Default Terms](/modules/configuration/company-setup).

## Review

**Review → Purchase Request** (`/procurement/review/purchase-request`) and **Review → Purchase Order** (`/procurement/review/purchase-order`) are listed in the menu and have no screens in this version.

Review a purchase order from the Purchase Order form and from [Pending tasks](/guide/pending-tasks) when a workflow is configured. Purchase Request Status on the list opens the approval-status dialog described above.

## Menus with no screen

These menus are listed and have no screens in this version:

- **Purchase Order Terms and Conditions** (`/procurement/setup/purchase-order-terms-and-conditions`)
- **Review → Purchase Request** (`/procurement/review/purchase-request`)
- **Review → Purchase Order** (`/procurement/review/purchase-order`)

## Related pages

- [Corporate](/modules/corporate/overview)
- [Full menu](/guide/full-menu)
- [Users and roles](/modules/configuration/users-roles)
- [Enterprise Data Management](/modules/edm/overview)
- [Reference data and masters](/modules/edm/reference-and-masters)
- [Company and enterprise structure](/modules/edm/enterprise-structure)
- [Sourcing Management](/modules/sourcing-management/overview)
- [Workflow and automation](/modules/configuration/workflows)
- [Pending tasks](/guide/pending-tasks)
- [Event Management System](/modules/event-management/overview)
