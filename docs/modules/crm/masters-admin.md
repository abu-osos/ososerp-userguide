# Master and administration

Use these pages to keep CRM lookups, custom fields, module users, company profile, and teams. Open **Menu → Corporate → Service → CRM**. Lists use **Search**, **Filter**, **Sort**, **Column Selection**, and **Refresh**. On a form, use **Save** and **Cancel**. Use **Active** / **Inactive** when the form shows that toggle.

Shared company records stay in [Enterprise Data Management](/modules/edm/overview). Tenant users stay in [Users and roles](/modules/configuration/users-roles).

## Master

**Master** is a menu group. It has no landing page.

These lists use the same add, view, edit, and save pattern unless noted.

| Page | Route | Add button | Main fields |
| --- | --- | --- | --- |
| Account Master | `/crm/master/accountMaster` | **Add Account Master** | Name, Secondary Name, Account Type |
| Call Master | `/crm/master/scheduleCallMaster` | **Add Schedule Call Master** | Name, Secondary Name, Call Type |
| Campaign Master | `/crm/master/campaignMaster` | **Add Campaign Master** | Name, Secondary Name, Campaign Type |
| Custom Field Master | `/crm/master/dynamicFieldMaster` | **Add Custom Field** | Field, Primary Label, Secondary Label, Data Type |
| Deal Master | `/crm/master/dealMaster` | **Add Deal Master** | Name, Secondary Name, Deal Type |
| Inquiry Master | `/crm/master/inquiry` | **Add Inquiry Master** | Name, Secondary Name, Inquiry Type |
| Lead Master | `/crm/master/leadMaster` | **Add Lead Master** | Name, Secondary Name, Lead Type |
| Meeting Master | `/crm/master/meetingMaster` | **Add Meeting Master** | Name, Secondary Name, Meeting Type |
| Task Master | `/crm/master/taskMaster` | **Add Task Master** | Name, Secondary Name, Task Type |

The menu title is **Call Master**. The page title and add button use **Schedule Call Master**.

Inquiry Type values are seeded as InquiryStatus, InquirySource, InquiryIndustry, and InquiryRating. Lead Type values include LeadStatus, LeadSource, LeadIndustry, and LeadRating. Account Type values include AccountType, Industry, Rating, and Ownership. Deal Type values include DealType, DealStage, and ContactRole. Task Type values include Subject, Status, and Priority. Call Type values include CallType, CallPurpose, CallStatus, and CallResult. Meeting Type includes ParticipantType. Campaign Type values include CampaignType and CampaignStatus.

### Add Inquiry Master

1. Open **Inquiry Master** at `/crm/master/inquiry`.
2. Select **Add Inquiry Master**.
3. Fill **Inquiry Master Information**: Name, Secondary Name, and Inquiry Type.
4. Select **Save**.

Use the same steps on Lead Master, Account Master, Deal Master, Task Master, Meeting Master, Call Master, and Campaign Master. Choose the matching type field on each form.

### Custom Field Master

1. Open **Custom Field Master** at `/crm/master/dynamicFieldMaster`.
2. Select **Add Custom Field**.
3. On **Basic Information**, enter Field, Primary Label, and Secondary Label. Choose Data Type. Data Type values include **Boolean**, **Date**, **Number**, **Text**, **Url**, and **List**.
4. For **List**, choose Custom Data Source. Turn on **Multiple Selection** when needed. Add Sub Category Label and Sub Classification Label when those fields appear.
5. Select **Next**.
6. On **Module Panels**, assign the field. The hint is **Assign this field to up to 4 module panels**. Set Module, Panel, and Required. Panel values include **Basic Details**, **Contact Details**, **Address Details**, and **Attachment Details**.
7. On **Field Sequence**, set the order.
8. Select **Save**.

Create the list first on [Custom Data Sources](/modules/crm/reports). If a field name or label is already used, the app shows **A custom field with this Field name already exists. Please use a different Field name.** or **A custom field with this Label already exists. Please use a different Label.**

### Master not in the menu

**SIS Web Master** at `/crm/master/sisWebMaster` has a screen in this version and is not listed in the CRM menu. The add button is **Add Status**. Fields include Index and Status.

## Administration

**Administration** is a menu group. It has no landing page.

### Manage Roles

The seeded menu address is `/crm/administration/manage-roles`. The working page is `/crm/administration/manage-roles/rolesManagement`.

The list shows Role Name, User, Created Date, and Status.

1. Select **Add Role**.
2. On **Details**, enter Role ID, Role Name, User Type, and Remark.
3. Select **Save**.
4. Open the role. Select **Add Widgets** to assign dashboard widgets. The tab is **Widgets**.

Hidden child menus **Roles Classification** and **Roles Management** stay out of the day-to-day menu. Grant tenant menu access from [Users and roles](/modules/configuration/users-roles).

### Manage Users

Open **Manage Users** at `/crm/administration/manage-users`. The list shows User ID, User Name, Contact Number, Email, and Status. This list has no add button. Add people in [Users and roles](/modules/configuration/users-roles).

1. Open a row.
2. Review **Basic Information**: User ID, User Name, Email, Full Name, Contact Number, and Assigned Date.
3. Set Team. Turn on **Team Manager** or **Is Privileged User** when needed.
4. If **Is Privileged User** is on, use **Add** or **View** for Reference Users.
5. Enter Remarks, then **Save**.

### Company Profile

Open **Company Profile** at `/crm/administration/company-profile`. The list shows Company Code, Company Name, Address, Phone, Email, Company Profile Name, Short Code, Parent Company, Logo, Status, and Approval Status. The list has no add button in this version.

Open a row to view or edit the company profile. Create fields include Registration Number, Company Profile Short Code, Company Profile Name, Company Profile Name (Arabic), Country, and Address, plus **Company Profile Images**. Shared company master data stays in Enterprise Data Management.

### Team Management

Open **Team Management** at `/crm/administration/team-management`. The list shows Name, Secondary Name, Parent Team, and Status.

1. Select **Create Team**.
2. Fill **Team Information**: Name, Secondary Name, and Parent Team. Turn on **Active** when needed.
3. Select **Save**.

When a team is activated or deactivated, all its sub-teams are automatically set to the same status.

## Hidden Administration menus

These Administration menus are hidden. Some still have screens if you open the address and your role grants the page.

| Menu | Route | What the screen holds |
| --- | --- | --- |
| System Applications | `/crm/administration/system-applications` | App ID, App Name, Remarks |
| System Modules | `/crm/administration/system-modules` | Module Id, Module Name, App ID, Customer Name, Customer Code, Remarks |
| Workflow User Group | `/crm/administration/workflow-user-group` | Approval Group Name, Users |
| Approval Workflows | `/crm/administration/approval-workflows` | Title, Company, Module, From Date, To Date, No Of Levels |
| Roles Classification | `/crm/administration/manageRoles/roles-classification` | Hidden child of Manage Roles |
| Roles Management | `/crm/administration/manageRoles/roles-management` | Hidden child of Manage Roles |

**Approval workflow Action History** at `/crm/approval-workflow-list` is hidden. The screen shows **Pending Tasks** and **Completed Tasks**, including **Pending Approval Workflow Tasks** and **Completed Approval Workflow Tasks**. Convert To Lead and Convert Lead reviews can appear there.

Tenant workflow setup for other modules is covered in Configuration. CRM day-to-day users work from the pipeline and activity pages.

## Related pages

- [CRM](/modules/crm/overview)
- [Pipeline](/modules/crm/pipeline)
- [Activities](/modules/crm/activities)
- [Reports](/modules/crm/reports)
- [Users and roles](/modules/configuration/users-roles)
- [Enterprise Data Management](/modules/edm/overview)
