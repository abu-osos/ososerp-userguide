# Masters

**Masters** holds the event catalogs that Event Request and Manage Events use. Open it from **Menu → Corporate → Finance → Event Management System → Masters**.

The group has no landing page. If you open `/ems/masters`, the app redirects to **Event Type**.

These lists use the same add, view, edit, and save pattern. Use **Search**, **Filter**, **Sort**, **Column Selection**, and **Refresh**. Open a row or select **View**. Select **Edit**, change the fields, then **Save**. Use **Cancel** to leave the form. Use **Active** / **Inactive** when the header shows that toggle. Use **History** when the header shows it.

**Masters** has 16 children in the menu seed. **Department** is Inactive.

## Working masters

| Page | Route | Add button | Main fields |
| --- | --- | --- | --- |
| Event Type | `/ems/masters/event-type` | **Add Event Type** | Event Type Code, Event Type Name, Description, Is Default |
| Event Category | `/ems/masters/event-category` | **Add Event Category** | Event Category Code, Event Category Name, Description, Is Default |
| Event Sub Category | `/ems/masters/event-sub-category` | **Add Event Subcategory** | Event Subcategory Code, Event Subcategory Name, Event Category, Description |
| Venue | `/ems/masters/venue` | **Add Venue** | Venue Code, Venue Name, Maximum Capacity, Location/Link, Image Path, Is Default |
| Accessories | `/ems/masters/accessories` | **Add Accessory** | Accessory Code, Accessory Name, Description, Is Default |
| Menu Option | `/ems/masters/menu-option` | **Add Menu Option** | Code, Menu Option, Description, Is Default Menu Option |
| Menu Details | `/ems/masters/menu-details` | **Add Menu Detail** | Code, Menu Detail Name, Ingredients/Dishes, Description, Is Default Menu |
| Task Status | `/ems/masters/task-status` | **Add Task Status** | Code, Status Name, Purpose, Description, Is Default Status |
| Task Priority | `/ems/masters/task-priority` | **Add Task Priority** | Code, Priority Name, Priority Level, Color Code, Is Default Priority |
| Document Category | `/ems/masters/document-category` | **Add Document Category** | Document Category Code, Document Category Name, Is Default, Description |
| Document Tag | `/ems/masters/document-tag` | **Add Document Tag** | Code, Tag Name, Color Code, Is Default, Description |

The menu title is **Event Sub Category**. The page title is **Event Subcategory**. The menu title is **Menu Details**. The page title is **Menu Detail**. Master forms use the section **General Info**.

### Add Event Type

1. Open **Event Type** at `/ems/masters/event-type`.
2. Select **Add Event Type**.
3. Enter Event Type Code and Event Type Name. Add Description. Turn on **Is Default** if this type should be the default.
4. Select **Save**.

### Add Event Category

1. Open **Event Category** at `/ems/masters/event-category`.
2. Select **Add Event Category**.
3. Enter Event Category Code and Event Category Name. Add Description. Turn on **Is Default** when needed.
4. Select **Save**.

### Add Event Sub Category

1. Open **Event Sub Category** at `/ems/masters/event-sub-category`.
2. Select **Add Event Subcategory**.
3. Enter Event Subcategory Code and Event Subcategory Name. Choose Event Category. Add Description.
4. Select **Save**.

### Add Venue

1. Open **Venue** at `/ems/masters/venue`.
2. Select **Add Venue**.
3. Enter Venue Code, Venue Name, Maximum Capacity, and Location/Link. Add an image when the form shows Image Path. Turn on **Is Default** for the venue that new requests use.
4. Select **Save**.

A default venue is required before you create an event request or event. See [Events](/modules/event-management/events).

### Add Accessories

1. Open **Accessories** at `/ems/masters/accessories`.
2. Select **Add Accessory**.
3. Enter Accessory Code and Accessory Name. Add Description. Turn on **Is Default** when needed.
4. Select **Save**.

### Add Menu Option

1. Open **Menu Option** at `/ems/masters/menu-option`.
2. Select **Add Menu Option**.
3. Enter Code and Menu Option. Add Description. Turn on **Is Default Menu Option** when needed.
4. Select **Save**.

### Add Menu Details

1. Open **Menu Details** at `/ems/masters/menu-details`.
2. Select **Add Menu Detail**.
3. Enter Code and Menu Detail Name. Add Ingredients/Dishes and Description. Turn on **Is Default Menu** when needed.
4. Select **Save**.

### Add Task Status

1. Open **Task Status** at `/ems/masters/task-status`.
2. Select **Add Task Status**.
3. Enter Code and Status Name. Set Purpose: **To Do**, **Open**, **In Progress**, or **Completed**. Add Description. Turn on **Is Default Status** when needed.
4. Select **Save**.

A default task status is required before you create a task on Manage Events.

### Add Task Priority

1. Open **Task Priority** at `/ems/masters/task-priority`.
2. Select **Add Task Priority**.
3. Enter Code and Priority Name. Set Priority Level: **Low**, **Medium**, **High**, or **Critical**. Add Color Code. Turn on **Is Default Priority** when needed.
4. Select **Save**.

### Add Document Category

1. Open **Document Category** at `/ems/masters/document-category`.
2. Select **Add Document Category**.
3. Enter Document Category Code and Document Category Name. Turn on **Is Default** when needed. Add Description.
4. Select **Save**.

A default document category is required before you upload event documents. If it is missing, the app shows **A default document category is required to upload documents. Please configure a default document category in the system settings before proceeding.**

### Add Document Tag

1. Open **Document Tag** at `/ems/masters/document-tag`.
2. Select **Add Document Tag**.
3. Enter Code and Tag Name. Set Color Code. Turn on **Is Default** when needed. Add Description.
4. Select **Save**.

A master that is in use cannot be deleted or deactivated. The app shows **Cannot Delete the Record** or **Cannot Deactivate**. A default master cannot be deactivated until you turn off **Is Default**. The app shows **Default items cannot be deactivated. Please uncheck 'Is Default' first to deactivate.**

## Hidden and unused masters

**Department** at `/ems/masters/department` is Inactive. Maintain departments in [Enterprise Data Management](/modules/edm/overview).

These Masters pages are listed in the menu and have no screens in this version:

| Page | Route |
| --- | --- |
| Airlines | `/ems/masters/airlines` |
| Airline Class | `/ems/masters/airline-class` |
| Vehicle Type | `/ems/masters/vehicle-type` |
| Room Type | `/ems/masters/room-type` |

## Related pages

- [Event Management System](/modules/event-management/overview)
- [Events](/modules/event-management/events)
- [Resources and administration](/modules/event-management/resources-admin)
- [Enterprise Data Management](/modules/edm/overview)
- [Users and roles](/modules/configuration/users-roles)
- [Corporate](/modules/corporate/overview)
