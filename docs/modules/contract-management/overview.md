# Contract Management

**Contract Management** is where teams keep contracts, contract masters, and contract reports. Open it from **Menu → Corporate → Information → Contract Management**.

The module has no landing page. `/cms` does not open a home screen. Choose a child page from the menu. App routes use `/cms`. The menu id is `cms`. The breadcrumb title is **Contract Management**.

The seeded menu group is **Master**. The breadcrumb for that group is **Masters**. The menu title is **Contract User Group**. The breadcrumb is **Contract User Groups**. The menu title is **Users Management**. The breadcrumb is **User Management**. The menu title is **Contract Reports**. The breadcrumb is **Reports**.

## Menu sections

| Section | Pages |
| --- | --- |
| Contracts | Contract records |
| Master | Document Type |
| Admin Settings | Contract User Group, Contract Type, Users Management |
| Approvals | Contracts |
| Insight Hub | Published contract dashboards |
| Contract Reports | Contract reports |

You see only the pages your role grants. A user can receive Contracts without seeing Admin Settings.

## Typical path

1. Add a default [Contract User Group](#contract-user-group) and assign users.
2. Add a [Contract Type](#contract-type) and a [Document Type](#document-type).
3. Add a [contract](#contracts), complete Contract Information and Contract Settings, then **Publish Contract**.
4. Review [Insight Hub](#insight-hub) and run [Contract Reports](#contract-reports).

Company users stay in [Users and roles](/modules/configuration/users-roles). Supplier records stay in [Enterprise Data Management](/modules/edm/overview).

## Open a page

1. Select **Menu** in the header, or press **Ctrl+K** / **⌘K**.
2. Filter **Domain** to **Corporate**.
3. Filter **Capability** to **Information**.
4. Open **Contract Management**, then a page.

## Working in lists

Most Contract Management pages are lists. Use **Search**, **Filter**, **Sort**, **Column Selection**, and **Refresh**. Typical row actions are **View** and **Delete**. Open a row, then use **Edit** on the form. On a form, use **Save** and **Cancel**. Use **Active** / **Inactive** when the form shows that toggle. Use **History** when the header shows it. Use **Activity Log** when the list header shows it. Mark a row **Favorite** or **Unfavorite**.

## Contracts

Open **Contracts** at `/cms/contracts`. The list shows Contract Code, Original Contract Code, Previous Contract Code, Contract Details, Contract Dates, Contract Type, Approval Status, Contract Status, Created Date, Updated Date, Created By, and Updated By. Contract Details includes Contract Title, Reference Code, Counterparty Type, and Counterparty Name. Contract Dates includes Commencement Date and End Date. Row actions include **View**, **Clone**, and **Delete**.

### Add a contract

Create a default Contract User Group before you add a contract. If no default group exists, the app shows **At least one default group is required to create a contract**.

1. Select **Add Contract**.
2. On **Basic Information**, enter Contract Code and Contract Title. Choose Contract Type.
3. Select **Save**.

The add form starts with Contract Code, Contract Title, and Contract Type. After **Save**, the app returns to the list. Open the contract to complete the remaining fields.

### Open a contract

Open a row, or use **View**. The sidebar title is **View Contract**. The inner menu lists the pages your contract access grants. BOQ, Milestones & Deliverables, Milestone & Payment Schedule, Retention, Penalty, Payment Terms, and Attachment Documents appear after you turn those sections on in Contract Settings.

| Inner page | What you do |
| --- | --- |
| Contract Information | Review and edit Basic Information and Contract Dates |
| Contract Settings | Turn sections on. Set reminders |
| User & User Group | Assign users and user groups |
| BOQ | Pull items and enter Quantity and Price |
| Milestones & Deliverables | Add milestones and deliverables |
| Milestone & Payment Schedule | Add payment schedule rows for the selected type |
| Retention | Enter overall or milestone retention |
| Penalty | Enter overall or milestone penalty |
| Payment Terms | Add payment terms |
| Attachment Documents | Add documents |

1. Select **Edit**.
2. On **Contract Information**, complete Reference Code, Contract Owner, Amount, Renewal Grace Period (Days), Counterparty Type, Counterparty Name, and Description. Counterparty Type is **Supplier**. Choose Counterparty Name from suppliers.
3. Set **Contract Dates**: Effective Date (**Agreement Signed Date** or **Commencement Date**), Agreement Signed Date, Commencement Date, and End Date.
4. Select **Save**.
5. Open **Contract Settings**. Turn on **BOQ**, **Milestone and Deliverables**, **Milestone and Payment Schedules**, **Retentions**, **Penalties**, **Payment Terms**, or **Attachment Documents** when the contract needs those sections. When Milestone and Payment Schedules is on, set Milestone and Payment Schedule Types: **Milestone Payment**, **Time And Material**, or **Periodic Billing**. When Retentions is on, set Retention Types: **Overall Retention** or **Milestone Retention**. When Penalties is on, set Penalty Types: **Overall Penalty** or **Milestone Penalty**.
6. On **Reminder Configuration**, open a row. Set Send Reminder Before, Send Reminder After Every, and **Enable Reminder**. Select **Save**. Reminder scenarios include Contract Expiry, Milestone Due Date, Milestone Deliverable, Document Expiry, and Renewal Grace Period Ending.
7. Select **Save** on Contract Settings.

Required fields after the first save include Contract Title, Contract Type, Contract Owner, Counterparty Type, Counterparty Name, Effective Date, Agreement Signed Date, and End Date.

Use **Publish Contract** when that button appears. The confirm text is **Are you sure you want to publish this contract?** Use workflow **Action** when a workflow is configured. Use **Audit Log** when a section shows it.

### User & User Group

1. Open **User & User Group**.
2. Select **Edit**.
3. Select **Add User & User Groups**. The slider title is **Add User And User Group**.
4. Choose users or groups. Select **Save**.

The list shows User / User Group Name, Assigned Date, and Assigned By.

### BOQ, milestones, and payments

On **BOQ**, select **Edit**, then **Pull From Item Master**. The dialog is **Select Items**. Enter Quantity and Price. Use **Export** when BOQ rows exist. Select **Save**.

On **Milestones & Deliverables**, select **Edit**. Select **Add Milestone**. Enter Milestone Title, Description, Status, Milestone Due Date, and Actual Completion Date. Select **Add Deliverable**. Enter Deliverable Title, Description, Milestone, and Due Date.

On **Milestone & Payment Schedule**, the page follows the type set on Contract Settings. Select **Add Milestone Payment Schedule**, or **Add** for Time And Material. For Periodic Billing, enter Amount, Start Date, End Date, Occurrences, Due In Days, Number Of Installments, and Installment Payment Amount, then **Save**.

### Retention, penalty, payment terms, and documents

On **Retention**, enter the fields for Overall Retention or add **Add Milestone Retention**. Select **Save**.

On **Penalty**, enter the fields for Overall Penalty or select **Add Milestone Penalty**. Select **Save**.

On **Payment Terms**, select **Edit**, then **Add Payment Term**. Enter Title and Description. Select **Save**.

On **Attachment Documents**, select **Edit**, then **Add Document**. Enter Document Name. Choose Document Type. Set Expiry Date or Due Date, Description, and Upload. Select **Save**.

Use **Clone** on the list to copy a contract. The dialog is **Clone Contract**. Confirm with **Yes**.

## Master

**Master** is a menu group. It has no landing page.

### Document Type

Open **Document Type** at `/cms/document-type`. The list shows Document Type Code, Document Type Name, Description, Status, Created Date, Created By, Updated Date, and Updated By.

1. Select **Add Document Type**.
2. On **Basic Details**, enter Document Type Code and Document Type Name. Enter Description when needed.
3. Select **Save**.

Open a row, or use **View**. Select **Edit** to change the record, then **Save**. Document Type Code stays locked on edit. Use **Active** / **Inactive** when the header shows that toggle.

## Admin Settings

**Admin Settings** is a menu group. It has no landing page.

### Contract User Group

Open **Contract User Group** at `/cms/contract-user-groups`. The list shows Code, User Group Name, Is Default, Created Date, Created By, Status, Updated Date, and Updated By.

1. Select **Add Contract User Group**.
2. On **General**, enter User Group Name. Turn on **Is Default** when this group should be assigned to new contracts.
3. Select **Save**.
4. Open the group. Select **Edit**.
5. Select **Add Users**. The slider title is **Add User**. Choose users. Select **Save**. The Users list shows User Name, Added By, and Added Date.
6. Select **Save**. Set **Active** when the group has users.

### Contract Type

Open **Contract Type** at `/cms/contract-types`. The list shows Code, Name, Intent, Status, Created Date, Updated Date, Created By, and Updated By.

1. Select **Add Contract Type**.
2. On **General Info**, enter Code and Name. Set Intent (**Buy** or **Sell**), Party A, Party B, and Counterparty Type. Party A and Party B can be **Organization** or **Counterparty**. Counterparty Type is **Supplier**. Enter Description when needed.
3. Select **Save**.

Open a row, or use **View**. Select **Edit**, then **Save**. Code stays locked on edit. Use **Active** / **Inactive** when the header shows that toggle.

### Users Management

Open **Users Management** at `/cms/users-management`. The list shows User Type, User ID, Full Name, Email, User Name, Company Name, Created Date, Created By, Updated Date, Updated By, and Status.

1. Use **Search**, **Filter**, **Sort**, **Column Selection**, and **Refresh**.
2. Open a row, or use **View**.
3. Review **Basic Information**: User Name, Email, Title, Full Name, User Type, Language, Timezone, and Company Name.
4. Review **More Information**: Gender, Mobile No, and Birth Date.
5. Review **Roles** when role history is present.

This list has no add button. Add people in [Users and roles](/modules/configuration/users-roles). The record is read-only on this page.

## Approvals

**Approvals** is a menu group. It has no landing page.

**Contracts** under Approvals is listed at `/cms/approval-contracts` and has no screen in this version. Publish a contract from [Contracts](#contracts), then use workflow **Action** on the contract when a workflow is configured.

## Insight Hub

Open **Insight Hub** at `/cms/insightHub`. Use dashboard tabs to review published dashboards. Authors add tabs with **Add New Tab** when granted.

## Contract Reports

Open **Contract Reports** at `/cms/reports`. In this environment `boldReports` is **on**.

1. Use **Search**, **Filter**, **Sort**, **Column Selection**, and **Refresh**.
2. Filter by **Report Category**, or leave **All Reports**.
3. The list shows Report Code, Title, Module, Report Type, Description, and Document Category.
4. Open a row, or use **View**.
5. Select **Generate**. Set parameters on **Set Parameters** when the report asks for them. Review **Report Settings** and **General Information**. The page can show **Please set the parameters to generate the report.**

Authors can select **Add Report** when granted.

## Active menu pages

| Page | Route | What you do |
| --- | --- | --- |
| Contracts | `/cms/contracts` | Select **Add Contract**, then **Save** |
| Document Type | `/cms/document-type` | Select **Add Document Type**, then **Save** |
| Contract User Group | `/cms/contract-user-groups` | Select **Add Contract User Group**, then **Save** |
| Contract Type | `/cms/contract-types` | Select **Add Contract Type**, then **Save** |
| Users Management | `/cms/users-management` | Review users. Select **View** |
| Approvals → Contracts | `/cms/approval-contracts` | Listed in the menu |
| Insight Hub | `/cms/insightHub` | Review published contract dashboards |
| Contract Reports | `/cms/reports` | Open a report. Select **Generate** |

## Hidden menus

These menus are hidden:

| Menu | Route |
| --- | --- |
| Contracts V2 | `/cms/contractsV2` |
| Amendment | `/cms/contracts/{parentContractId}/history/amendment/{id}` |
| Addendum | `/cms/contracts/{parentContractId}/history/addendum/{id}` |
| Supersede | `/cms/contracts/{parentContractId}/history/supersede/{id}` |
| Extension | `/cms/contracts/{parentContractId}/history/extension/{id}` |
| Termination | `/cms/contracts/{parentContractId}/history/termination/{id}` |
| Renewal | `/cms/contracts/{parentContractId}/history/renewal/{id}` |

## Menus with no screen

**Approvals → Contracts** is listed in the menu and has no screen in this version.

**Contracts V2** is hidden and has no screen in this version.

## Related pages

- [Corporate](/modules/corporate/overview)
- [Full menu](/guide/full-menu)
- [Users and roles](/modules/configuration/users-roles)
- [Enterprise Data Management](/modules/edm/overview)
- [Event Management System](/modules/event-management/overview)
- [Project Management](/modules/project-management/overview)
- [Fleet Management](/modules/fleet-management/overview)
- [CRM](/modules/crm/overview)
- [Sourcing Management](/modules/sourcing-management/overview)
