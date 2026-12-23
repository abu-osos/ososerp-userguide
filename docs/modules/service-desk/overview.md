# Service Desk Management

**Service Desk Management** is where teams log support requests, assign technicians, track tasks, and keep service-desk setup. Open it from **Menu → Corporate → Service → Service Desk Management**.

If you open `/sdm`, the app redirects to **Insight Hub** at `/sdm/insightHub`. The breadcrumb title is **Service Desk Management**. The Insight Hub breadcrumb is **Dashboard**.

## Menu sections

| Section | Pages |
| --- | --- |
| Insight Hub | Published service-desk dashboards |
| Requests | Request list, create, and view |
| Task | Tasks linked to requests |
| Reports | Service-desk reports |
| Admin | Organization, Operations, SLA Policies, Portal Settings, User Management, Service Client |
| Masters | Request Status through Task Type, including Priority Matrix |

You see only the pages your role grants. A user can receive Requests without seeing Admin.

## What each area is for

| Area | Use it to |
| --- | --- |
| [Requests and tasks](/modules/service-desk/requests) | Open Insight Hub, create and work requests, add tasks, and run Reports |
| [Admin and masters](/modules/service-desk/admin-masters) | Keep Service Units, Departments, SLA Policies, Portal Settings, Service Client, User Management, and Priority Matrix |

## Typical path

1. Maintain [Service Units](/modules/service-desk/admin-masters) and [Departments](/modules/service-desk/admin-masters). Add a [Service Client](/modules/service-desk/admin-masters) and its requesters.
2. Keep an active [Priority Matrix](/modules/service-desk/admin-masters) for each Service Unit. Create [SLA Policies](/modules/service-desk/admin-masters) when response and resolution targets apply.
3. Review [Portal Settings](/modules/service-desk/admin-masters) for requester status visibility and SLA halt statuses.
4. Create a [request](/modules/service-desk/requests), assign a technician, then add [tasks](/modules/service-desk/requests) as work proceeds.
5. Run [Reports](/modules/service-desk/requests) when you need a printed or exported list.

Company users and roles stay in [Users and roles](/modules/configuration/users-roles). Shared company records stay in [Enterprise Data Management](/modules/edm/overview). Published dashboards are covered in [Dashboard](/modules/dashboard/overview).

## Open a page

1. Select **Menu** in the header, or press **Ctrl+K** / **⌘K**.
2. Filter **Domain** to **Corporate**.
3. Filter **Capability** to **Service**.
4. Open **Service Desk Management**, then a page.

## Working in lists

Most Service Desk Management pages are lists. Use **Search**, **Filter**, **Sort**, **Column Selection**, and **Refresh**. Typical row actions are **View** and **Delete**. Open a row, then use **Edit** on the form. On a form, use **Save** and **Cancel**. Use **Active** / **Inactive** when the form shows that toggle. Use **History** when the header shows it.

Request Status, Request Category, Request Type, Impact, Urgency, Priority, Mode, Level / Tier, Task Type, and Closure Code values used on requests come from seeded lookups. The matching **Masters** menus, except **Priority Matrix**, have no screens in this version.

## Active menu pages

| Page | Route | What you do |
| --- | --- | --- |
| Insight Hub | `/sdm/insightHub` | Review published dashboards |
| Requests | `/sdm/requests` | Select **Create Request**, then **Save** |
| Task | `/sdm/tasks` | Select **Add Task**, then **Save** |
| Reports | `/sdm/reports` | Open a report. Select **Generate** |
| Organization | `/sdm/admin/organization` | Opens **Service Units**. Use the inner menu for Departments, Hierarchy Configurations, and Organizational Roles |
| Operations | `/sdm/admin/operations` | Opens a heading page in this version |
| SLA Policies | `/sdm/admin/sla-policies` | Select **Create SLA Policy**, then **Save** |
| Portal Settings | `/sdm/admin/portal-settings` | Change settings, then **Save Changes** |
| User Management | `/sdm/admin/user-management` | Review users. Select **View** |
| Service Client | `/sdm/admin/service-client` | Select **Add Service Client**, then **Save** |
| Request Status | `/sdm/masters/request-status` | Listed in the menu |
| Request Category | `/sdm/masters/request-category` | Listed in the menu |
| Request Subcategory | `/sdm/masters/request-subcategory` | Listed in the menu |
| Priority Levels | `/sdm/masters/priority-levels` | Listed in the menu |
| Priority Matrix | `/sdm/masters/priority-matrix` | Select **Create Matrix**, then **Save** |
| Impact Levels | `/sdm/masters/impact-levels` | Listed in the menu |
| Urgency Levels | `/sdm/masters/urgency-levels` | Listed in the menu |
| Level / Tier | `/sdm/masters/level-tier` | Listed in the menu |
| Mode | `/sdm/masters/mode` | Listed in the menu |
| Request Type | `/sdm/masters/request-type` | Listed in the menu |
| Worklog Type | `/sdm/masters/worklog-type` | Listed in the menu |
| Closure Code | `/sdm/masters/closure-code` | Listed in the menu |
| Task Type | `/sdm/masters/task-type` | Listed in the menu |

If you open `/sdm/admin`, the app redirects to **Organization**. If you open `/sdm/admin/organization`, the app redirects to **Service Units** at `/sdm/admin/organization/service-units`.

The Organization inner menu title is **Hierarchy Configurations**. **Masters** is a group. If you open `/sdm/masters`, the page shows a heading only.

In this environment `boldReports` is **on**. `dashboard` is **off** for the top-level Dashboard menu. Module **Insight Hub** still opens.

## Hidden menus

**Core Masters** under Admin is hidden. The seeded address is `/sdm/admin/core-masters`. That menu has no screen in this version.

## Menus with no screen

These active menus are listed and have no screens in this version:

- **Request Status** (`/sdm/masters/request-status`)
- **Request Category** (`/sdm/masters/request-category`)
- **Request Subcategory** (`/sdm/masters/request-subcategory`)
- **Priority Levels** (`/sdm/masters/priority-levels`)
- **Impact Levels** (`/sdm/masters/impact-levels`)
- **Urgency Levels** (`/sdm/masters/urgency-levels`)
- **Level / Tier** (`/sdm/masters/level-tier`)
- **Mode** (`/sdm/masters/mode`)
- **Request Type** (`/sdm/masters/request-type`)
- **Worklog Type** (`/sdm/masters/worklog-type`)
- **Closure Code** (`/sdm/masters/closure-code`)
- **Task Type** (`/sdm/masters/task-type`)

**Operations** opens at `/sdm/admin/operations` and shows the **Operations** heading only.

## Related pages

- [Requests and tasks](/modules/service-desk/requests)
- [Admin and masters](/modules/service-desk/admin-masters)
- [Corporate](/modules/corporate/overview)
- [Full menu](/guide/full-menu)
- [Users and roles](/modules/configuration/users-roles)
- [Enterprise Data Management](/modules/edm/overview)
- [Dashboard](/modules/dashboard/overview)
- [CRM](/modules/crm/overview)
- [Sourcing Management](/modules/sourcing-management/overview)
