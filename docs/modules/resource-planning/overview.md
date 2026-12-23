# Resource Planning

**Resource Planning** is where teams keep resource catalogs, resource types and statuses, and resource schedules. Open it from **Menu → Corporate → Delivery → Resource Planning**.

The module has no landing page. If you open `/rms`, choose a child page from the menu. The breadcrumb title is **Resource Management System**. The menu title is **Resource Planning**.

The seeded menu group is **Master**.

In this environment `resourcePlanAllViews` is **on**. That flag shows extra views on Project Management **Resource Plan**. See [Project Management](/modules/project-management/overview).

## Menu sections

| Section | Pages |
| --- | --- |
| Insight Hub | Seeded menu |
| Resource Catalog | Resources in the catalog |
| Scheduling Calendar | Calendar and list of resource schedules |
| Conflict Management | Seeded menu |
| User Management | Seeded menu |
| Request & Approval | Seeded menu |
| Master | Resource Type, Resource Sub Type, Resource Status, Domain |
| Resource Layout Builder | Seeded menu |

You see only the pages your role grants. A user can receive Resource Catalog without seeing Scheduling Calendar.

## What each area is for

| Area | Use it to |
| --- | --- |
| Resource Catalog | Add and keep resources |
| Scheduling Calendar | Review schedules and add a schedule |
| Master | Keep Resource Type and Resource Status |
| Insight Hub, Conflict Management, User Management, Request & Approval, Resource Sub Type, Domain, Resource Layout Builder | Listed in the menu. These pages have no screens in this version |

## Typical path

1. Add a [Resource Type](#resource-type) and a [Resource Status](#resource-status).
2. Add a [Resource](#resource-catalog).
3. Add a schedule on [Scheduling Calendar](#scheduling-calendar).

Company users stay in [Users and roles](/modules/configuration/users-roles). Company and department masters stay in [Enterprise Data Management](/modules/edm/overview).

## Open a page

1. Select **Menu** in the header, or press **Ctrl+K** / **⌘K**.
2. Filter **Domain** to **Corporate**.
3. Filter **Capability** to **Delivery**.
4. Open **Resource Planning**, then a page.

## Working in lists

Resource Catalog, Resource Type, and Resource Status are lists. Use **Search**, **Filter**, **Sort**, **Column Selection**, and **Refresh**. Resource Type and Resource Status also open **Activity Log**. Typical row actions are **View** and **Delete**. Open a row, then use **Edit** on the form. On a form, use **Save** and **Cancel**. Use **Active** / **Inactive** when the form shows that toggle. Use **Is Default** when the master shows that field. Use the history icon when the header shows it.

## Active menu pages

| Page | Route | What you do |
| --- | --- | --- |
| Insight Hub | `/rms/insight-hub` | Listed in the menu |
| Resource Catalog | `/rms/resource-catalog` | Select **Add Resource**, then **Save** |
| Scheduling Calendar | `/rms/scheduling-calendar` | Review the calendar or list. Select **Add Schedule**, then **Save** |
| Conflict Management | `/rms/conflict-management` | Listed in the menu |
| User Management | `/rms/user-management` | Listed in the menu |
| Request & Approval | `/rms/request-and-approval` | Listed in the menu |
| Resource Type | `/rms/resource-type` | Select **Add Resource Type**, then **Save** |
| Resource Sub Type | `/rms/resource-sub-type` | Listed in the menu |
| Resource Status | `/rms/resource-status` | Select **Add Resource Status**, then **Save** |
| Domain | `/rms/domain` | Listed in the menu |
| Resource Layout Builder | `/rms/resource-layout-builder` | Listed in the menu |

These active menus have no screens in this version: Insight Hub, Conflict Management, User Management, Request & Approval, Resource Sub Type, Domain, and Resource Layout Builder.

Published dashboards are covered in [Dashboard](/modules/dashboard/overview).

## Resource Catalog

Open **Resource Catalog** at `/rms/resource-catalog`. The list shows Resource Code, Manual Code, Resource Title, Resource Category, Resource Type, Ownership, Created Date, Created By, Updated Date, Updated By, Status, Level, Description, and Parent Resource.

### Add a resource

1. Select **Add Resource**. The breadcrumb is **Add Resource**.
2. Fill **General Information**: Resource Code, Resource Title, Resource Category, Resource Type, Ownership, and Parent Resource.
3. After you choose Resource Type, fill **Attributes** when the type has attribute definitions.
4. Select **Save**.

Required fields include Resource Code, Resource Title, Resource Category, Resource Type, and Ownership. Parent Resource is optional.

Resource Category values come from the catalog. Seeded titles are **Human**, **Material**, and **Facility**. Ownership values come from the catalog. Seeded titles are **Owned**, **Leased**, and **Rented**.

If the type has no attributes, the Attributes panel shows **No Records Found**. If you change Resource Type after you enter attributes, the app shows **Switch Resource Type?**: **Switching the Resource Type will clear all attribute values you have entered. Continue?**

On success the app shows **Resource added successfully**.

### Open a resource

Open a row, or select **View**. The breadcrumb is **View Resource Catalog**. Select **Edit**. The breadcrumb is **Edit Resource**. Resource Code stays locked while you edit. Select **Save**.

If you leave with unsaved changes, the app shows **Discard changes?**: **You have unsaved changes. If you leave, they will be lost.** Use **Stay on Page** or **Discard & Leave**.

A resource that is in use cannot be deleted. The app shows **Cannot Delete Resource Catalog**: **This resource catalog is being used and cannot be deleted.**

## Scheduling Calendar

Open **Scheduling Calendar** at `/rms/scheduling-calendar`. The page opens in calendar view. Use the list and calendar toggles. The toggles are **List view** and **Calendar view**.

The calendar shows **Daily**, **Week**, and **Month**. Use the period buttons. **Agenda** lists schedules for the selected date. If that date has no schedules, the page shows **No schedules for this date**. Open an event or an agenda row to view the schedule. A conflicted booking shows **Conflicted**.

### List view

Switch to list view. The filter panel is **Resource Schedule Filter**. Filter by Category, Resource Type, and Resource Status. Use **All Categories**, **All Types**, and **All Statuses**.

The list shows Resource Code, Resource Title, Resource Category, Resource Type, Source, From, To, Created By, Created Date, and Status. Source can be **API**, **Other**, **RMS**, or **EMS**. Select **View** on a row.

The list toolbar shows the view toggles and **Add Schedule**.

### Add a schedule

1. Select **Add Schedule**.
2. Fill **Basic Information**: Resource, Status, Duration Mode, Effective From Date/Time, Effective To Date/Time, Source, and Reason / Notes.
3. Select **Save**.

Required fields include Resource, Status, Duration Mode, and Effective From Date/Time. Duration Mode can be **Indefinite** or **Specific Duration**. Effective To Date/Time is required when Duration Mode is **Specific Duration**. Source is **RMS**.

The Status list shows statuses for the selected resource category. Statuses of type **Available** stay off that list.

If Effective To Date/Time is earlier than Effective From Date/Time, the form shows **Effective To Date/Time cannot be earlier than Effective From Date/Time.**

If a schedule already exists for that resource in the selected range, the app shows **Schedule Conflict**: **A schedule already exists for the selected resource during the specified date range. Please review existing schedules before proceeding.** Select **Ok**.

### Open a schedule

Open the schedule from the calendar or the list. The breadcrumb title is **View Resource Schedule**. Review Reference No., Resource, Resource Title, Resource Category, Resource Type, Status, Duration Mode, Effective From Date/Time, Effective To Date/Time, Source, and Reason / Notes.

**Status Logs** lists Reference No., Changed Date/Time, Source, Effective State, Duration, From, To, Resolved By, Reason, and Status. If the resource has no logs, the page shows **No status log entries found for this resource.**

Select **Edit** when granted. On edit, Status is **New Status**, and Current Status appears. New Status must differ from the current status. The form shows **New status must be different from the current status.** Select **Save**.

## Master

**Master** is a menu group. It has no landing page.

Create Resource Type and Resource Status before you add a resource or a schedule.

### Resource Type

Open **Resource Type** at `/rms/resource-type`. The list shows Code, Name, Resource Category, Description, Is Default, Created Date, Created By, Updated Date, Updated By, and Status.

#### Add a resource type

1. Select **Add Resource Type**.
2. Fill **Basic Information**: Code, Name, Resource Category, Is Default, and Description.
3. Select **Save**.

Required fields include Code, Name, and Resource Category. The Is Default hint is **Mark this resource type as the default for its category.**

On success the app shows **Resource Type added successfully**.

#### Open a resource type

Open a row, or select **View**. The breadcrumb is **View Resource Type**. Select **Edit**, change the fields, then **Save**.

After the type is saved, **Attribute Definitions** appears. Select **Add Attribute**. Use **Select from existing** or **Create new attribute**, then **Manage Display Order**. Create new attribute uses Resource Type Name, Display Name, Data type, Default value, and **Is Required field**. Data type can be **Text**, **Integer**, **Decimal**, **Date**, or **Boolean**. Select **Save**.

If no attributes exist, the panel shows **No attribute definitions yet.** Use **Edit Attribute** and **Delete Attribute** when granted.

A default resource type cannot be set Inactive. The app shows **Default items cannot be deactivated. Please uncheck 'Is Default' first to deactivate.**

### Resource Status

Open **Resource Status** at `/rms/resource-status`. The list shows Code, Title, Resource Category, Color, Type, Is Default, Created Date, Created By, Updated Date, Updated By, Status, and Description.

#### Add a resource status

1. Select **Add Resource Status**.
2. Fill **Basic Information**: Code, Title, Color Code, Resource Category, Type, Is Default, and Description.
3. Select **Save**.

Required fields include Code, Title, Color Code, Resource Category, Type, and Description. Type can be **Available**, **Occupied**, **Under Maintenance**, **Temporarily Unavailable**, **Unavailable**, **Reserved**, or **Disposed**. The Is Default hint is **If Yes, resource status is set as default**.

Seeded titles include Available, Occupied, Under Maintenance, Temporary Unavailable, Unavailable, Reserved, and Disposed. Available is the seeded default.

On success the app shows **Resource Status added successfully**.

#### Open a resource status

Open a row, or select **View**. The breadcrumb is **View Resource Status**. Select **Edit**, change the fields, then **Save**.

A default resource status cannot be set Inactive. The app shows **Default items cannot be deactivated. Please uncheck 'Is Default' first to deactivate.**

## Hidden menus

**Resource Schedule** is hidden. The seeded route is `/rms/resource-schedule`. That address has no screen in this version. Use [Scheduling Calendar](#scheduling-calendar) to list, add, and open schedules.

## Related pages

- [Corporate](/modules/corporate/overview)
- [Full menu](/guide/full-menu)
- [Users and roles](/modules/configuration/users-roles)
- [Enterprise Data Management](/modules/edm/overview)
- [Project Management](/modules/project-management/overview)
- [Fleet Management](/modules/fleet-management/overview)
- [Dashboard](/modules/dashboard/overview)
