# Event Management System

**Event Management System** is where teams request events, run approved events, and keep event masters. Open it from **Menu → Corporate → Finance → Event Management System**.

The module has no landing page. If you open `/ems`, the app redirects to **Masters → Event Type**. Choose a child page from the menu. The breadcrumb title is **Event Management**.

The seeded menu group is **Masters**. The breadcrumb for that group is **Master**.

## Menu sections

| Section | Pages |
| --- | --- |
| Insight Hub | Published event dashboards |
| Event Request | Request an event, then add schedule, guests, venue, food, documents, and permission groups |
| Manage Events | Create and run events, including Planning & Task |
| Event | Event Guest, Event Food & Beverage, Event Venue, Event Accommodation, Event Transportation, Event Travel and Visa, Event Planning & Tasks |
| Masters | Event Type through Document Tag |
| Event Calendar | Calendar, list, and analytics views of event requests |
| Reports | Event reports |
| Announcements | Seeded menu |
| Survey | Seeded menu |
| Resource | Resource Type, Resource Class, Resource Group, Resource Status, Resource Status Type, Assign Resource |
| Settings | Seeded menu |
| Administration | User Management, Activity Log |

## What each area is for

| Area | Use it to |
| --- | --- |
| [Events](/modules/event-management/events) | Open Insight Hub, raise Event Request, run Manage Events, and use Event Calendar |
| [Masters](/modules/event-management/masters) | Keep Event Type, category, venue, menu, task, and document lists |
| [Resources and administration](/modules/event-management/resources-admin) | Review User Management and Reports, and see which Resource, Settings, Announcements, Survey, and Activity Log menus have no screen |

## Typical path

1. Set a default [Venue](/modules/event-management/masters), [Task Status](/modules/event-management/masters), and [Document Category](/modules/event-management/masters).
2. Raise an [Event Request](/modules/event-management/events), then add guests, venue, food, and documents.
3. Run the event in [Manage Events](/modules/event-management/events), including Planning & Task.
4. Review dates on [Event Calendar](/modules/event-management/events).

Company users stay in [Users and roles](/modules/configuration/users-roles). Departments stay in [Enterprise Data Management](/modules/edm/overview).

## Open a page

1. Select **Menu** in the header, or press **Ctrl+K** / **⌘K**.
2. Filter **Domain** to **Corporate**.
3. Filter **Capability** to **Finance**.
4. Open **Event Management System**, then a page.

You see only the pages your role grants. A user can receive Event Request without seeing Manage Events.

## Working in lists

Most Event Management System pages are lists. Use **Search**, **Filter**, **Sort**, **Column Selection**, and **Refresh**. Typical row actions are **View** and **Delete**. Open a row, then use **Edit** on the form. On a form, use **Save** and **Cancel**. Use **Active** / **Inactive** when the form shows that toggle. Use **Is Default** when the master shows that field. Use **History** when the header shows it.

Create a default **Venue** before you add an event request or event. If no default venue exists, the app shows **A default venue must be configured in the system before creating an event request. Please set up a default venue to continue.**

## Active menu pages

| Page | Route | What you do |
| --- | --- | --- |
| Insight Hub | `/ems/insightHub` | Review published event dashboards |
| Event Request | `/ems/event-request` | Select **Add Event Request**, then **Save** |
| Manage Events | `/ems/manage-events` | Select **Add Event**, then **Save** |
| Event Guest | `/ems/event/guest` | Listed in the menu. Open guests from Event Request or Manage Events |
| Event Food & Beverage | `/ems/event/food-beverage` | Listed in the menu. Open food and beverages from Event Request or Manage Events |
| Event Venue | `/ems/event/venue` | Listed in the menu. Open venues from Event Request or Manage Events |
| Event Accommodation | `/ems/event/accommodation` | Listed in the menu |
| Event Transportation | `/ems/event/transportation` | Listed in the menu |
| Event Travel and Visa | `/ems/event/travel-visa` | Listed in the menu |
| Event Planning & Tasks | `/ems/event/planning-tasks` | Listed in the menu. Open Planning & Task from Manage Events |
| Event Type | `/ems/masters/event-type` | Select **Add Event Type**, then **Save** |
| Event Category | `/ems/masters/event-category` | Select **Add Event Category**, then **Save** |
| Event Sub Category | `/ems/masters/event-sub-category` | Select **Add Event Subcategory**, then **Save** |
| Airlines | `/ems/masters/airlines` | Listed in the menu |
| Airline Class | `/ems/masters/airline-class` | Listed in the menu |
| Venue | `/ems/masters/venue` | Select **Add Venue**, then **Save** |
| Accessories | `/ems/masters/accessories` | Select **Add Accessory**, then **Save** |
| Vehicle Type | `/ems/masters/vehicle-type` | Listed in the menu |
| Room Type | `/ems/masters/room-type` | Listed in the menu |
| Menu Option | `/ems/masters/menu-option` | Select **Add Menu Option**, then **Save** |
| Menu Details | `/ems/masters/menu-details` | Select **Add Menu Detail**, then **Save** |
| Task Status | `/ems/masters/task-status` | Select **Add Task Status**, then **Save** |
| Task Priority | `/ems/masters/task-priority` | Select **Add Task Priority**, then **Save** |
| Document Category | `/ems/masters/document-category` | Select **Add Document Category**, then **Save** |
| Document Tag | `/ems/masters/document-tag` | Select **Add Document Tag**, then **Save** |
| Event Calendar | `/ems/event-calendar` | Review events. Select **Add Event Request** |
| Reports | `/ems/reports` | Open a report. Select **Generate** |
| Announcements | `/ems/announcements` | Listed in the menu |
| Survey | `/ems/survey` | Listed in the menu |
| Resource Type | `/ems/resource/resource-type` | Listed in the menu |
| Resource Class | `/ems/resource/resource-class` | Listed in the menu |
| Resource Group | `/ems/resource/resource-group` | Listed in the menu |
| Resource Status | `/ems/resource/resource-status` | Listed in the menu |
| Resource Status Type | `/ems/resource/resource-status-type` | Listed in the menu |
| Assign Resource | `/ems/resource/assign-resource` | Listed in the menu |
| Settings | `/ems/settings` | Listed in the menu |
| User Management | `/ems/administration/user-management` | Review users. Select **View** |
| Activity Log | `/ems/administration/activity-log` | Listed in the menu |

**Department** under Masters is Inactive. Maintain departments in [Enterprise Data Management](/modules/edm/overview).

These active menus have no screens in this version: Event Guest, Event Food & Beverage, Event Venue, Event Accommodation, Event Transportation, Event Travel and Visa, Event Planning & Tasks, Airlines, Airline Class, Vehicle Type, Room Type, Announcements, Survey, Resource Type, Resource Class, Resource Group, Resource Status, Resource Status Type, Assign Resource, Settings, and Activity Log.

## Related pages

- [Events](/modules/event-management/events)
- [Masters](/modules/event-management/masters)
- [Resources and administration](/modules/event-management/resources-admin)
- [Corporate](/modules/corporate/overview)
- [Full menu](/guide/full-menu)
- [Users and roles](/modules/configuration/users-roles)
- [Enterprise Data Management](/modules/edm/overview)
