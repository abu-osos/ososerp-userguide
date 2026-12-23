# CRM

**CRM** is Customer Relationship Management. Sales and service teams capture inquiries, convert them to leads and deals, keep contacts and accounts, and log tasks, meetings, calls, and campaigns. Open it from **Menu → Corporate → Service → CRM**.

The module subtitle is **Customer Relationship Management**. If you open `/crm`, the app redirects to **Dashboard** at `/crm/dashboard`.

## Menu sections

| Section | Pages |
| --- | --- |
| Dashboard | CRM dashboards and widgets |
| Inquiry | Internal Inquiry List, External Inquiry List, Convert To Leads List |
| Leads | Leads List, Convert Leads List |
| Contacts | Contact records |
| Accounts | Account records |
| Deals | Deal records |
| Tasks | Task records |
| Meetings | Meeting records |
| Calls | Scheduled and logged calls |
| Campaigns | Campaign records |
| Master | Account Master through Task Master |
| Administration | Manage Roles, Manage Users, Company Profile, Team Management |
| Reports | Inquiry, lead, account, deal, campaign, and email reports |
| Configurations | Custom Data Sources |

You see only the pages your role grants. A user can receive Inquiry without seeing Deals.

## Typical path

1. Maintain [masters](/modules/crm/masters-admin) such as Inquiry Master, Lead Master, Deal Master, and Account Master. Add [Custom Data Sources](/modules/crm/reports) when custom fields need lists.
2. Capture an inquiry on [Internal Inquiry List](/modules/crm/pipeline), or receive a public inquiry.
3. Convert the inquiry to a lead, then qualify and convert the lead to a deal, contact, and account.
4. Log [tasks, meetings, calls, and campaigns](/modules/crm/activities) against those records.
5. Run [reports](/modules/crm/reports) for status, pipeline, and campaign results.

Company users and roles stay in [Users and roles](/modules/configuration/users-roles). Shared company records stay in [Enterprise Data Management](/modules/edm/overview).

## Open a page

1. Select **Menu** in the header, or press **Ctrl+K** / **⌘K**.
2. Filter **Domain** to **Corporate**.
3. Filter **Capability** to **Service**.
4. Open **CRM**, then a page.

## Working in lists

Most CRM pages are lists. Use **Search**, **Filter**, **Sort**, **Column Selection**, and **Refresh**. Typical row actions are **View**, **Edit**, and **Delete**. Mark a row **Favorite** or **Unfavorite**. On a form, use **Save** and **Cancel**. Use **Active** / **Inactive** when the form shows that toggle. Use **History** when the header shows it.

Several lists also offer import. Inquiry uses **Import Excel**. The inquiry dialog is **Import Inquiry**. Deals use **Import Excel**.

## Dashboard

Open **Dashboard** at `/crm/dashboard`.

1. Switch dashboard tabs.
2. Select **Create Dashboard** when granted. Enter Name, then **Save**.
3. Select **Assign Widgets** to add widgets. Use **Add Widgets** on a role when widgets are granted from Manage Roles.
4. Use **Edit Dashboard** or **Share Dashboard** when those actions appear.

Widget titles include **Org Overview**, **Lead Analytics**, **Open Tasks**, **Calls This Week**, **Meetings This Week**, **Over Due Tasks**, **Deals In Pipeline**, and **Revenue This Month**. Building tenant dashboards is covered in [Dashboard](/modules/dashboard/overview).

## Public inquiry

External visitors can submit an inquiry without signing in. The public route is `/crm/external/portal/request/` plus the company code. The form title uses the company name and **Inquiry Form**. Required fields are First Name, Last Name, Mobile, Email, and **Type your inquiry here**. The visitor turns on **I agree to the Privacy Policy**, then **Submit**. Success shows **The inquiry form has been submitted successfully!**

Review those records from External Inquiry List. See [Pipeline](/modules/crm/pipeline).

## Active menu pages

| Page | Route | What you do |
| --- | --- | --- |
| Dashboard | `/crm/dashboard` | Review widgets. Select **Create Dashboard** |
| Internal Inquiry List | `/crm/inquiry` | Select **Add Inquiry**, then **Save** |
| External Inquiry List | `/crm/inquiry/external` | Review public inquiries. Select **Migrate Data** |
| Convert To Leads List | `/crm/inquiry/pending-leads` | Open a pending conversion |
| Leads List | `/crm/leads` | Select **Add**, then **Save** |
| Convert Leads List | `/crm/leads/pending-deals` | Open a pending deal conversion |
| Contacts | `/crm/contacts` | Select **Add**, then **Save** |
| Accounts | `/crm/accounts` | Select **Add**, then **Save** |
| Deals | `/crm/deals` | Select **Add**, then **Save** |
| Tasks | `/crm/tasks` | Select **Add**, then **Save** |
| Meetings | `/crm/meetings` | Select **Add**, then **Save** |
| Calls | `/crm/calls` | Select **Create Call**, then **Schedule a Call** or **Log a call** |
| Campaigns | `/crm/campaigns` | Select **Add**, then **Save** |
| Account Master | `/crm/master/accountMaster` | Select **Add Account Master**, then **Save** |
| Call Master | `/crm/master/scheduleCallMaster` | Select **Add Schedule Call Master**, then **Save** |
| Campaign Master | `/crm/master/campaignMaster` | Select **Add Campaign Master**, then **Save** |
| Custom Field Master | `/crm/master/dynamicFieldMaster` | Select **Add Custom Field**, then **Save** |
| Deal Master | `/crm/master/dealMaster` | Select **Add Deal Master**, then **Save** |
| Inquiry Master | `/crm/master/inquiry` | Select **Add Inquiry Master**, then **Save** |
| Lead Master | `/crm/master/leadMaster` | Select **Add Lead Master**, then **Save** |
| Meeting Master | `/crm/master/meetingMaster` | Select **Add Meeting Master**, then **Save** |
| Task Master | `/crm/master/taskMaster` | Select **Add Task Master**, then **Save** |
| Manage Roles | `/crm/administration/manage-roles` | Select **Add Role**, then **Save** |
| Manage Users | `/crm/administration/manage-users` | Open a user. Assign Team, then **Save** |
| Company Profile | `/crm/administration/company-profile` | Open a company profile |
| Team Management | `/crm/administration/team-management` | Select **Create Team**, then **Save** |
| Reports | `/crm/reports/...` | Run a report. See [Reports](/modules/crm/reports) |
| Custom Data Sources | `/crm/configurations/custom-data-sources` | Select **Add Custom Data Source**, then **Save** |

The seeded **External Inquiry List** menu address is `/crm/inquiry/external`. The working page is `/crm/inquiry/inquiryExternalList`.

The seeded **Manage Roles** menu address is `/crm/administration/manage-roles`. The working page is `/crm/administration/manage-roles/rolesManagement`.

The seeded **Converted Leads** report title includes a trailing space.

## Hidden menus

These menus are hidden. Some still have screens if you open the address and your role grants the page.

| Menu | Route |
| --- | --- |
| Approval workflow Action History | `/crm/approval-workflow-list` |
| System Applications | `/crm/administration/system-applications` |
| System Modules | `/crm/administration/system-modules` |
| Roles Classification | `/crm/administration/manageRoles/roles-classification` |
| Roles Management | `/crm/administration/manageRoles/roles-management` |
| Workflow User Group | `/crm/administration/workflow-user-group` |
| Approval Workflows | `/crm/administration/approval-workflows` |
| Inquiry Reports | Group menu, hidden |
| Lead Report | Group menu, hidden |
| Account and Contact Report | Group menu, hidden |
| Deal Report | Group menu, hidden |
| Campaign Reports | Group menu, hidden |
| Email Reports | Group menu, hidden |
| Notification Configuration | Group menu, hidden |
| Notification Configuration List | `/crm/configurations/notification-template/list` |
| Manage Liquid Variables List | `/crm/configurations/liquid-viable-configuration` |
| System Configurations | `/crm/configurations/system-configurations` |

The menu translation for Approval workflow Action History is **Arppoval Workflow Action History**. The seed title is **Approval workflow Action History**.

**SIS Web Master** at `/crm/master/sisWebMaster` has a screen and is not in the CRM menu. **External Configurations** at `/crm/configurations/external-configurations` also has a screen and is not in the menu.

## Related pages

- [Pipeline](/modules/crm/pipeline)
- [Activities](/modules/crm/activities)
- [Master and administration](/modules/crm/masters-admin)
- [Reports](/modules/crm/reports)
- [Corporate](/modules/corporate/overview)
- [Full menu](/guide/full-menu)
- [Users and roles](/modules/configuration/users-roles)
