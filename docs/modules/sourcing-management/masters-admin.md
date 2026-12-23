# Master, Admin, and Supplier KYC

Use these pages to keep sourcing setup, module users, and supplier KYC. Open **Menu → Corporate → Service → Sourcing Management**. Lists use **Search**, **Filter**, **Sort**, **Column Selection**, and **Refresh**. On a form, use **Save** and **Cancel**. Use **Active** / **Inactive** when the form shows that toggle.

Shared company, department, bank, and supplier records stay in [Enterprise Data Management](/modules/edm/overview). Tenant users stay in [Users and roles](/modules/configuration/users-roles).

## Master

These lists use the same add, view, edit, and save pattern unless noted.

| Page | Route | Add button | Main fields |
| --- | --- | --- | --- |
| Document Types | `/srm/document-types` | **Add Document Type** | Document Type, SRM Action (**Not Visible**, **Read Only**, **Read and Upload**) |
| Calendar Dates | `/srm/calendar-dates` | **Add Calendar Date** | Description |
| Price Bid Format | `/srm/price-bid-format` | **Add Price Bid Format** | Price Bid Format Code, Price Bid Format Name, Description. Use **Add Item**, **Add Sub-Item**, and **Build Formula** |
| Technical Criteria | `/srm/technical-criteria` | **Add Technical Criteria** | Technical Criteria Code, Technical Criteria Name, Description. Use **Add Criteria Item** and **Add Child** |
| Tender Committee | `/srm/tender-committee` | Hidden on the list in this version | Tender Committee Code, Tender Committee Name, Tender Type, Tender Group. Use **+ Add Users** |
| Document Master | `/srm/document-master` | **Add Document** | Document Code, Document Name, Document Area, Envelope Type, Default To Tender, Default To RFX, Upload Document |

### Document Types

Open **Document Types** at `/srm/document-types`. The list shows Document Type, SRM Action, Created By, and Created Date.

1. Select **Add Document Type**.
2. Enter Document Type. Set SRM Action.
3. Select **Save**.

Document Types that have no company cannot be edited or deleted.

### Calendar Dates

Open **Calendar Dates** at `/srm/calendar-dates`. The list shows Description, Created Date, Created By, Updated Date, and Updated By.

1. Select **Add Calendar Date**.
2. Enter Description.
3. Select **Save**.

Calendar Dates that come with the product cannot be edited or deleted.

### Price Bid Format

Open **Price Bid Format** at `/srm/price-bid-format`. The list shows Code, Format Name, Description, Created By, Created Date, and Status.

1. Select **Add Price Bid Format**.
2. Enter Price Bid Format Code, Price Bid Format Name, and Description.
3. Select **Save**.
4. Open the record. Select **Add Item**. Set Item Name, Field Type (**Number**, **Percentage**, or **Formula**), Internal Reference, and BOQ Applicable. Turn on **Is Section** when the item is a section. Use **Add Sub-Item** and **Build Formula** for Formula items.
5. Turn **Active** when sections have items and formulas are complete.

An active Price Bid Format cannot be deleted until you deactivate it.

### Technical Criteria

Open **Technical Criteria** at `/srm/technical-criteria`. The list shows Technical Criteria Name, Description, and Status.

1. Select **Add Technical Criteria**.
2. Enter Technical Criteria Code, Technical Criteria Name, and Description.
3. Select **Save**.
4. Add criteria items. Set Criteria Name, Description, Answer Type (**Number**, **Yes/No**, **Percentage**, or **Descriptive**), Weightage, Passing Weightage, and Final Level.
5. Activate after at least one criteria item is added. A criterion with no children must be marked as Final.

### Tender Committee

Open **Tender Committee** at `/srm/tender-committee`. The list shows Tender Committee Code, Tender Committee Name, Tender Type, Status, Tender Group, Users, and Assignments. **Add Tender Committee** is hidden on the list in this version.

Open a committee to review General Information and User Assignments. Tender Group values include **Technical Committee**, **Commercial Committee**, **Opening Committee**, and **Award Committee**. Save the committee before you assign users. Select **+ Add Users**. At least one user must be assigned to a tender group. You can also open assigned users from the list.

### Document Master

Open **Document Master** at `/srm/document-master`.

1. Select **Add Document**.
2. Enter Document Name. Choose Document Area: **Invitation To Tender**, **Tender Common Forms**, **Information To Be Provided By Bidder**, or **Amendments**. Set Envelope Type when the form shows it (**Commercial**, **Technical**, or **Common**).
3. Turn on **Default To Tender** or **Default To RFX**. At least one of those toggles is required.
4. Upload the document, then **Save**.

### Menus with no screen

**Procurement Categories**, **Department Master**, and **Email Master** are listed in the menu and have no screens in this version. Tender and RFX General Information still ask for Procurement Category and Department. Maintain departments in [Enterprise Data Management](/modules/edm/overview).

## Admin

Open **User Management** at `/srm/users-management`. The list shows User Type, User ID, Full Name, Email, User Name, Company Name, and Status. Open a row with **View**. Review **Basic Information**, **More Information**, and **Roles**. Basic Information includes User Name, Email, Title, Full Name, User Type, Language, Timezone, and Company Name. More Information includes Gender, Mobile No, and Birth Date. This page is read-only. Add people and grant access from [Users and roles](/modules/configuration/users-roles).

## Supplier Management

### Supplier KYC

Open **Supplier KYC** at `/srm/supplier-management/supplier-kyc`. The list shows Supplier Name, Email, Registration Number, Created At, Supplier Details, Supplier Master Status, Status, and Approval Status. This list has no add button.

Select **Generate Link** to invite a supplier. The dialog is **Generate Link**. Use **Link Generation** or **Link History**.

- For a public link, turn on **Public Link**, enter Description and Expiry Date, then **Generate public link**. Use **Copy Link**.
- For private links, enter Email, Company Name, and Registration Number. Use **Invite Only to Bid Tenders** and **Send email** when needed. Select **Add New Link** for another row, then generate.
- Open **Link History** to review **Private Links** and **Public Links**, including Created By, Generated Date, and Expiry Status. Use **Resend Link** when it is available.

Open a row with **View**. Sections include **General Details**, **Attachments**, **Affiliations**, **Corporate Details**, **Finance Details**, **VAT Details**, **Bank Accounts**, **Products & Services**, **Supplier Certification**, **Supplier Address**, and **Supplier Contacts**. Use the workflow actions on the view page when they appear.

After Approval Status is approved, list actions can include **Create New Supplier**, **Link**, and **View Linked Supplier**. **Create New Supplier** asks you to confirm. **Link** opens **Link Supplier KYC**. Search Supplier, then **Select**. A new supplier is created in Pending status and needs approval before activation.

## Related pages

- [Sourcing Management](/modules/sourcing-management/overview)
- [Approval and Transactions](/modules/sourcing-management/transactions)
- [Corporate](/modules/corporate/overview)
- [Users and roles](/modules/configuration/users-roles)
- [Enterprise Data Management](/modules/edm/overview)
- [Workflows](/modules/configuration/workflows)
- [Full menu](/guide/full-menu)
