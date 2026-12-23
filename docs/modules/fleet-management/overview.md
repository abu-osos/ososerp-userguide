# Fleet Management

**Fleet Management** is where teams keep vehicles, operators, assignments, inspections, incidents, and fleet masters. Open it from **Menu → Corporate → Delivery → Fleet Management**.

The module has no home page. If you open `/fleet`, the app redirects to **Administration → Company Settings**. Choose a child page from the menu.

The seeded menu group is **Master**. The breadcrumb for Vehicle is **Vehicles**. The breadcrumb for Fuel Card is **Fuel Cards**. The breadcrumb for Vehicle Assignment is **Vehicle Assignments**. The breadcrumb for Incidents is **Incidents**.

## Menu sections

| Section | Pages |
| --- | --- |
| Dashboard | Fleet dashboard |
| Vehicle | Vehicle List, Fuel Card, Vehicle Maintenance, Vehicle Unavailability, Vehicle Assignment, Meter History, Traffic Violation, Expenses History, Fuel History, Vehicle Accessories/Equipment |
| Route Management | Check Point Master, Route Master, Ride Master |
| Request | Vehicle and operator requests |
| Contacts | Contacts, Operator Unavailability |
| Inspections | Vehicle, operator, and assignment inspections |
| Incidents | Incident List, Corrective Tasks |
| Watch | Watched fleet documents |
| Reports | Vehicle Summary through Depreciation Category Summary Report |
| Master | Plate Master through Vehicle Registration & Insurance |
| Administration | Manage Role, Maintenance Admin Portal, Company Settings, System Settings |
| Maintenance | Seeded menu |

You see only the pages your role grants. A user can receive Request without seeing System Settings.

## What each area is for

| Area | Use it to |
| --- | --- |
| [Vehicles](/modules/fleet-management/vehicles) | Keep vehicles, fuel cards, assignments, meters, fuel, expenses, and accessories |
| [Operations](/modules/fleet-management/operations) | Run Route Management, Request, Contacts, Inspections, Incidents, and Watch |
| [Masters](/modules/fleet-management/masters) | Keep plate, vehicle, operator, holiday, department, and fuel catalogs |
| [Reports](/modules/fleet-management/reports) | Review fleet reports and export the list |

## Open a page

1. Select **Menu** in the header, or press **Ctrl+K** / **⌘K**.
2. Filter **Domain** to **Corporate**.
3. Filter **Capability** to **Delivery**.
4. Open **Fleet Management**, then a page.

Create fleet masters such as Vehicle Type, Vehicle Make, and Vehicle Year before you add a vehicle. See [Masters](/modules/fleet-management/masters).

## Working in lists

Most Fleet Management pages are lists. Use **Search**, **Filter**, **Sort**, **Column Selection**, and **Refresh**. Typical row actions are **View**, **Edit**, and **Delete**. On a form, use **Save** and **Cancel**. Use **Active** / **Inactive** when the form shows that toggle.

When a list uses the default add action, the button is **Add**. Some masters use a named add button, for example **Add Plate** or **Add Vehicle Year**.

## Dashboard

Open **Dashboard** at `/fleet/dashboard`. The page title is **My Dashboard**.

1. Select **Create Dashboard**.
2. Enter Name.
3. Use **Assign Widgets** to add fleet widgets, then set **Widgets per row** to **One per row**, **Two per row**, or **Three per row**.
4. Use **Edit** or **Delete** from **More actions**.

If no dashboard exists, the page shows **No dashboards yet. Create a dashboard to start adding widgets.**

Fleet Dashboard is separate from [View and build dashboards](/modules/dashboard/overview).

## Administration

**Administration** is a menu group. If you open `/fleet/administration`, the app redirects to **Company Settings**.

### Manage Role

Open **Manage Role** at `/fleet/administration/manage-role`. The breadcrumb is **Manage Roles**.

1. Use **Search**, **Filter**, **Sort**, **Column Selection**, and **Refresh**.
2. Open a row, or use **View**.
3. Review role details, then the **Widgets** tab.

This list has no add button. The record is read-only on this page. Add people and roles in [Users and roles](/modules/configuration/users-roles).

### Company Settings

Open **Company Settings** at `/fleet/administration/company-settings`.

1. Use **Search**, **Filter**, **Sort**, **Column Selection**, and **Refresh**.
2. Open a row, or use **View**.
3. Review **Details**: **Basic Information** (Company Code, Company Name, Parent Company, Enable VAT) and **Company Information** (Company Description, Address, Country, Phone, Email, Website).
4. On the code setup tab, review Document, Sequential, Doc Ref No, Prefix, Serial No, Format Length, and Format 1 through Format 6. Sequential options are **Sequential Code**, **Random Code**, and **User Setup**.
5. Select **Edit** when the code setup tab is open, change the rows you need, then **Save**.

This list has no add button. Shared company records stay in [Enterprise Data Management](/modules/edm/overview).

### System Settings

Open **System Settings** at `/fleet/administration/system-settings`. The page title is **Accessible Features**. The page says **Turn Fleet features on or off for this environment.**

1. Turn the features you need on or off.
2. Select **Save**.

| Feature | What it controls |
| --- | --- |
| Fuel Card | Fuel card management and fuel card details on fuel history |
| Inspections | Inspections and inspection checklists |
| Route Management | Route, ride, and checkpoint masters |
| Traffic Violations | Traffic violation management |
| External Vehicle Sync | Vehicles synced from external systems |
| Manual Vehicle Addition | Vehicles added by hand |
| Manual Contact Addition | Contacts added by hand |
| Manual User Addition | Users added by hand |
| Maintenance Redirection | Maintenance actions sent to the maintenance module |
| Notification Configurations | Notification configurations and templates |
| Google Maps | Maps for routes and locations |
| ERP IVMS Third-Party APIs | ERP IVMS third-party integration |
| Top Manager Group | Top manager group |

If a gated page is off, the app shows **This feature is not enabled.**

## Active menu pages

| Page | Route | What you do |
| --- | --- | --- |
| Dashboard | `/fleet/dashboard` | Select **Create Dashboard**, then **Assign Widgets** |
| Vehicle List | `/fleet/vehicle/list` | Select **Add** when Manual Vehicle Addition is on, then **Save** |
| Fuel Card | `/fleet/vehicle/fuel-card` | Select **Add**, then **Save**. Requires Fuel Card |
| Vehicle Maintenance | `/fleet/vehicle/maintenance` | Search by Vehicle and Date Range. This list has no add button |
| Vehicle Unavailability | `/fleet/vehicle/unavailability` | Review From Date and To Date. This list has no add button |
| Vehicle Assignment | `/fleet/vehicle/assignment` | Select **Add**, then **Save** |
| Meter History | `/fleet/vehicle/meter-history` | Select **Add**, then **Save** |
| Traffic Violation | `/fleet/vehicle/traffic-violation` | Select **Add**, then **Save**. Requires Traffic Violations |
| Expenses History | `/fleet/vehicle/expenses-history` | Select **Add**, use **Add Values**, then **Save** |
| Fuel History | `/fleet/vehicle/fuel-history` | Select **Add**, then **Save** |
| Vehicle Accessories/Equipment | `/fleet/vehicle/accessories-equipment` | Select **Add**, then **Save** |
| Check Point Master | `/fleet/route-management/check-point-master` | Select **Add**, then **Save**. Requires Route Management |
| Route Master | `/fleet/route-management/route-master` | Select **Add**, add checkpoints, then **Save**. Requires Route Management |
| Ride Master | `/fleet/route-management/ride-master` | Select **Add**, then **Save as Draft** or **Save for Approval**. Requires Route Management |
| Request | `/fleet/request` | Select **Add**, then **Save as Draft** or **Submit** |
| Contacts | `/fleet/contacts` | Select **Add** when Manual Contact Addition is on, then **Save** |
| Operator Unavailability | `/fleet/contacts/operator-unavailability` | Select **Add**, then **Save** |
| Inspections | `/fleet/inspections` | Select **Add**, then **Save**. Requires Inspections |
| Incident List | `/fleet/incidents/list` | Select **Add**, then **Save As Draft** or **Submit** |
| Corrective Tasks | `/fleet/incidents/corrective-tasks` | Review tasks. This list has no add button |
| Watch | `/fleet/watch` | Select **View** or **Remove from Watch** |
| Reports | `/fleet/reports/...` | Review the list and use **Export**. See [Reports](/modules/fleet-management/reports) |
| Master | `/fleet/master/...` | Add and save fleet catalogs. See [Masters](/modules/fleet-management/masters) |
| Manage Role | `/fleet/administration/manage-role` | Review roles. Select **View** |
| Maintenance Admin Portal | `/fleet/administration/maintenance-admin-portal` | Listed in the menu |
| Company Settings | `/fleet/administration/company-settings` | Review company settings. Select **View** |
| System Settings | `/fleet/administration/system-settings` | Turn Accessible Features on or off, then **Save** |
| Maintenance | `/fleet/maintenance` | Listed in the menu |

## Hidden menus

These menus are hidden:

- **Approval Workflow Action History** (`/fleet/approval-workflow-action-history`)
- **Approval Workflow** (`/fleet/administration/approval-workflow`)
- **Workflow User Group** (`/fleet/administration/workflow-user-group`)

Use workflow actions on Request, Vehicle Assignment, Ride Master, and Incident List when they appear.

## Menus with no screen

These active menus have no screens in this version:

- **Vehicle Summary & Insurance** (`/fleet/reports/vehicle-summary-insurance`)
- **Maintenance Admin Portal** (`/fleet/administration/maintenance-admin-portal`)
- **Maintenance** (`/fleet/maintenance`)

The hidden workflow menus also have no screens in this version. `/fleet/approval-workflow-list` opens an empty page.

## Related pages

- [Vehicles](/modules/fleet-management/vehicles)
- [Operations](/modules/fleet-management/operations)
- [Masters](/modules/fleet-management/masters)
- [Reports](/modules/fleet-management/reports)
- [Corporate](/modules/corporate/overview)
- [Full menu](/guide/full-menu)
- [Users and roles](/modules/configuration/users-roles)
- [Enterprise Data Management](/modules/edm/overview)
- [View and build dashboards](/modules/dashboard/overview)
