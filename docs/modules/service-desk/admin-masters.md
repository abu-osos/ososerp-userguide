# Admin and masters

Use these pages to keep service-desk organization, SLA, portal, users, clients, and Priority Matrix. Open **Menu → Corporate → Service → Service Desk Management**. Lists use **Search**, **Filter**, **Sort**, **Column Selection**, and **Refresh**. On a form, use **Save** and **Cancel**. Use **Active** / **Inactive** when the form shows that toggle. Use **History** when the header shows it.

Shared company records stay in [Enterprise Data Management](/modules/edm/overview). Tenant users stay in [Users and roles](/modules/configuration/users-roles).

## Admin

**Admin** is a menu group. If you open `/sdm/admin`, the app redirects to **Organization**.

### Organization

Open **Organization** at `/sdm/admin/organization`. The app redirects to **Service Units**. The inner menu lists **Service Units**, **Departments**, **Hierarchy Configurations**, and **Organizational Roles**.

#### Service Units

Open **Service Units** at `/sdm/admin/organization/service-units`. The list shows Service Unit Name, Backend Identifier, Company, Department Count, SLA Policy, Status, Description, Created Date, Created By, Updated Date, and Updated By. SLA Policy shows **Configured** or **Not configured**.

1. Select **Create Service Units**.
2. On **Basic Details**, enter Service Unit Name. Parent Company is filled for the current company. Backend Identifier is auto-assigned on save. Enter Description.
3. Select **Save**.

If the service unit is used, delete shows **Cannot delete record**: **This service unit is used in one or more sections or other records**.

#### Departments

Open **Departments** at `/sdm/admin/organization/departments`. The list shows Department Name, Backend Identifier, Service Unit, Department Head, Approver, Section Count, Status, Description, Created Date, Created By, Updated Date, and Updated By.

1. Select **Create Departments**.
2. On **Basic Details**, enter Department Name. Choose Parent Service Unit, Department Head, and Approver. Backend Identifier is auto-assigned on save. Enter Description.
3. Select **Save**.

These Departments are service-desk records. Shared company departments stay in [Enterprise Data Management](/modules/edm/overview).

#### Hierarchy Configurations

Open **Hierarchy Configurations** at `/sdm/admin/organization/hierarchy-configuration`. Summary cards show Tenant / Company, Service Units, Departments, Teams, and Total Nodes.

1. Select **Add Hierarchy Node**.
2. Enter Name. Choose Hierarchy Type and Parent Hierarchy. Set **Is Active**.
3. Select **Save**.

Hierarchy Type values include **Tenant/Company**, **Service Unit**, **Department**, **Section**, **Sub-Section**, and **Team**.

#### Organizational Roles

Open **Organizational Roles** at `/sdm/admin/organization/organization-roles`. The list shows Organizational Role, Hierarchy Level, Organizational Unit, Assigned Technicians, Ticket Visibility, Status, Created Date, and Created By.

1. Select **Create Organizational Roles**.
2. On **Role Definition**, enter Organizational Role Name. Choose Hierarchy Level and Service Unit / Department / Team / Section. Enter Description.
3. On **Assigned Technicians**, select technicians. Tick **Escalation**, **Approval**, or **Notification**. The hint is **Tick what each selected Technician is used for.**
4. When **Ticket Visibility Restriction** appears, turn on **Restrict ticket visibility** if needed.
5. Select **Save**.

### Operations

Open **Operations** at `/sdm/admin/operations`. The page shows the **Operations** heading. Day-to-day request work stays on [Requests](/modules/service-desk/requests).

### Core Masters

**Core Masters** is hidden. The seeded address is `/sdm/admin/core-masters`. That menu has no screen in this version.

### SLA Policies

Open **SLA Policies** at `/sdm/admin/sla-policies`. The list shows SLA Name, Service Unit, Applies To, Status, Response Time, Resolution Time, Escalations, Code, Description, Created Date, and Created By.

1. Select **Create SLA Policy**.
2. On **General Information**, enter Name. Choose Service Unit. Code is auto-generated on save. Enter Description.
3. On **Conditions**, choose **Apply conditions based on criteria** or **Apply no condition**. For criteria, set Trigger, Condition, and value. Use **Add condition** for another row.
4. Set **Responded within** and **Resolved within** with Days, Hours, and Minutes. Turn on **Should be resolved irrespective of operational hours**, **Including holidays**, or **Including weekends** when needed.
5. On an escalation level, turn on **Enable Level 1 Escalation**. Set Escalation Type (**Escalation After** or **Escalation Before**). Choose Escalate To: **Organizational Roles** or **Technician**. Use **Add Notification** and **Add Field Update**. Use **Add escalation level** for another level.
6. Select **Save**.

If resolution is shorter than response, the form shows **Resolution target must be greater than or equal to the Response target.**

Trigger fields include Request Type, Request Status, Source, Level / Tier, Impact, Urgency, Priority, Category, Sub Category, Department, Requester, Technician, Service Client, and Product/Services.

### Portal Settings

Open **Portal Settings** at `/sdm/admin/portal-settings`. Tabs are **Admin** and **Requestor**.

On **Admin**:

1. Under **Requester status visibility**, set **Hide statuses from requesters**.
2. Under **Halt SLA Status**, set **Halt SLA on selected statuses**.
3. Under **Request Settings**, turn on **Prompt for a comment when a request status changes**. Choose **Trigger On Status**.
4. Select **Save Changes**.

The **Requestor** tab shows **Requestor Settings**. If settings fail to load, the page shows **Portal settings could not be loaded. Save stays disabled until they load.**

### User Management

Open **User Management** at `/sdm/admin/user-management`. The list shows User Type, Full Name, Email, User Name, Company Name, Created Date, Created By, Updated Date, Updated By, and Status. This list has no add button. Add people in [Users and roles](/modules/configuration/users-roles).

1. Open a row with **View**.
2. Review **Basic Information**: User Name, Email, Title, Full Name, User Type, Language, Timezone, and Company Name.
3. Review **More Information**: Gender, Mobile Number, and Birth Date.
4. Review **User Roles** when role history is present.

The record is read-only on this page.

### Service Client

Open **Service Client** at `/sdm/admin/service-client`. The list shows Client Name, Client Code, Requesters, Available Products/Services, Status, Created date, Created by, and Description. Use **Search & Filters**. Search placeholder: **Search by client name or client code**. Filter by **All Statuses**, **Active**, or **Inactive**.

1. Select **Add Service Client**.
2. On **Basic Information**, enter Client Code, Client Name, and Description. Add a logo under **Client Logo Branding**. Use **Browse**. Allowed files are PNG, JPG, JPEG, or WebP, maximum 1 MB.
3. Select **Save**.
4. Open the client. On **Requesters**, select **Add Requesters**. The dialog shows **Only SDM Requester users with SDM module access are shown.**
5. On **Product/Services Access**, turn on **All Products/Services**, or select products. The form shows **Select at least one product/service.** when none are chosen.
6. Select **Save**.

Use **Upload Logo**, **Replace Logo**, or **Remove Logo**. Remove a requester with **Remove**.

## Masters

**Masters** is a menu group. If you open `/sdm/masters`, the page shows a heading only.

### Priority Matrix

Open **Priority Matrix** at `/sdm/masters/priority-matrix`. The list shows Matrix Name, Code, Service Unit, Impact Values, Urgency Values, Default, Override Allowed, Status, Created Date, Created By, Updated Date, and Updated By.

1. Select **Create Matrix**.
2. On **Priority Matrix Details**, enter Matrix Name and Service Unit. Review Impact Values, Urgency Values, and Configured Cells.
3. On **Priority Matrix**, set a Priority for each Impact and Urgency cell. Axes are **Impact ↓** and **Urgency →**.
4. Turn on **Allow requesters and technicians to override the priority matrix** when needed.
5. Select **Save**.

Only one active priority matrix is allowed per service unit. The message is **Only one active priority matrix is allowed per service unit.**

Seeded Impact values include **Extensive**, **Significant**, **Moderate**, and **Minor**. Seeded Urgency values include **Critical**, **High**, **Medium**, and **Low**. Seeded Priority values include **Critical**, **High**, **Medium**, and **Low**.

### Menus with no screen

These Masters menus are listed and have no screens in this version:

| Page | Route |
| --- | --- |
| Request Status | `/sdm/masters/request-status` |
| Request Category | `/sdm/masters/request-category` |
| Request Subcategory | `/sdm/masters/request-subcategory` |
| Priority Levels | `/sdm/masters/priority-levels` |
| Impact Levels | `/sdm/masters/impact-levels` |
| Urgency Levels | `/sdm/masters/urgency-levels` |
| Level / Tier | `/sdm/masters/level-tier` |
| Mode | `/sdm/masters/mode` |
| Request Type | `/sdm/masters/request-type` |
| Worklog Type | `/sdm/masters/worklog-type` |
| Closure Code | `/sdm/masters/closure-code` |
| Task Type | `/sdm/masters/task-type` |

Request forms still use the seeded lookup values for those lists. **Priority Matrix** is the Masters page with a working screen.

## Related pages

- [Service Desk Management](/modules/service-desk/overview)
- [Requests and tasks](/modules/service-desk/requests)
- [Corporate](/modules/corporate/overview)
- [Full menu](/guide/full-menu)
- [Users and roles](/modules/configuration/users-roles)
- [Enterprise Data Management](/modules/edm/overview)
