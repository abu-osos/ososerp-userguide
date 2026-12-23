# Events

This page covers Insight Hub, Event Request, Manage Events, the Event child menus, and Event Calendar. Open Event Management System from **Menu → Corporate → Finance → Event Management System**. Lists use **Search**, **Filter**, **Sort**, **Column Selection**, and **Refresh**. Open a row to view it. Use **Edit**, then **Save**.

## Insight Hub

Open **Insight Hub** at `/ems/insightHub`. Use dashboard tabs to review published dashboards. Authors add tabs with **Add New Tab** when granted. Building dashboards is done in [Dashboard Configuration](/modules/configuration/dashboard-configuration).

## Event Request

Open **Event Request** at `/ems/event-request`. The list shows Code, Event Title, Reference Number, Type, Request Title, Event Type, Event Category, Department, Requested User, and Status.

### Add an event request

1. Select **Add Event Request**.
2. Fill **General Information**: Code, Event Title, Reference Number, Type (**External** or **Internal**), Request Title, Event Type, Event Category, Company, Department, Created Date, Requested User, Event Owner, and Event Coordinators.
3. Set **Schedule Information**: From Date & Time, To Date & Time, and Recurring Type. Recurring Type can be **Do Not Repeat**, **Every Weekday (Monday - Friday)**, **Daily**, **Weekly**, **Monthly**, or **Yearly**.
4. Select **Save**.

If no default venue exists, the app shows **A default venue must be configured in the system before creating an event request. Please set up a default venue to continue.** Set a default on [Venue](/modules/event-management/masters).

### Open a request

Open a row to view the request. The header shows Request Code, Request Title, Event Type, and Event Date. Use **Requests** to return to the list. Use **History** when the header shows it. Use workflow actions when they appear.

| Section | Use it to |
| --- | --- |
| Request Details | Review and edit Code, Event Title, Reference Number, Type, Request Title, Event Type, Event Category, Company, Department, Created Date, and Requested User |
| Details | Set Event Title, Event Owner, Event Organizer, Event Host, Event Coordinators, Description, Event Agenda and Detail, and Notes |
| Schedule | Update From Date & Time, To Date & Time, and Recurring Type, then **Save** |
| Guest & Attendees | Add guests. Select **Add Event Guest** or **Import** |
| Venue | Add event venues. Select **Add Venue** |
| Food & Beverages | Add food and beverage records. Select **Add Food and Beverage** |
| Documents | Attach files. Select **Add Document** |
| Permission Groups | Control who can open request sections. Select **Add Permission Group** |

On Details, **Save** stores the form. If you change the schedule, the app can show **Update Schedule Warning**: **Changing the schedule may impact Venue and F&B details. Do you want to proceed?**

### Guests

1. Open **Guest & Attendees**.
2. Select **Add Event Guest**.
3. Fill **Basic Information**: Name, Email, Contact Number, Organization, Nationality, Age, Gender, and Notes.
4. Turn on **F&B for Guest** when that guest needs meals.
5. Select **Save**.

In this version the guest form keeps **Travel & Visa** and **Logistics** off the screen.

Select **Import** to load guests from a file. The dialog is **Import Guests**. Use **Download Sample**, then **Import File**. Supported formats are `.xlsx` and `.csv`. Email is required and updates an existing guest in this event. Rows missing Name or Email are skipped.

### Venue

1. Open **Venue**.
2. Select **Add Venue**.
3. Set Date, From Time, To Time, Venue Type (**External** or **Internal**), Venue or Internal, and Title.
4. Add Layout and Accessories when those fields appear.
5. Select **Save**.

Use **Add New Venue** on the Venue dropdown when the form offers it. A booking conflict can show **Conflict Detected**. Choose **Select Other Venue** or **Continue Anyway**.

### Food and beverages

1. Open **Food & Beverages**.
2. Select **Add Food and Beverage**.
3. Fill **Basic Information**: Date, From Time, To Time, Number of Guests, and Comment.
4. Select **Save**.
5. Open the record. Select **Add Menu**. Choose Menu Option and Menu Details. Select **Add Guest** when you need guests on that meal.

### Documents and permission groups

1. Open **Documents**.
2. Select **Add Document**.
3. Upload the file. Enter Title. Set Category, Version, Expiry Date, Tags, and Description when needed.
4. Select **Save**.

If no default document category exists, the app shows **A default document category is required to upload documents. Please configure a default document category in the system settings before proceeding.** Set a default on [Document Category](/modules/event-management/masters).

On **Permission Groups**, select **Add Permission Group**. Enter Permission Group Code, Permission Group Title, and Description. Use **Manage Permission**, **Permission**, and **Assign User**. Select **Save**.

## Manage Events

Open **Manage Events** at `/ems/manage-events`. The list shows Event Reference, Request Code, Request Type, Request Title, Event Type, Event Category, Event Sub-Category, Company, Department, Request Date, Request By, Event Status, and Event Title.

### Add an event

1. Select **Add Event**.
2. Fill **Event Request Details**: Request Code, Event Title, Request Type, Requested User, Event Type, Event Category, Event Sub Category, Reference Number, Company, Department, Created Date, Event Owner, and Event Coordinators.
3. Set the schedule: From Date & Time, To Date & Time, and Recurring Type.
4. Select **Save**.

If no default venue exists, the app shows **A default venue must be configured in the system before creating an event. Please set up a default venue to continue.**

### Open an event

Open a row. The header shows Request Code, Event Title, Event Type, and Event Date. Use **Requests** to return to the list. Use **History** when the header shows it.

| Section | Use it to |
| --- | --- |
| Details | Event Title, Event Owner, Event Organizer, Event Host, Event Coordinators, Description, Event Agenda and Detail, and Notes |
| Schedule | Update the event dates and recurrence |
| Guests & Attendees | Add guests with **Add Event Guest** or **Import** |
| Venue | Add venues with **Add Venue**. Use **Copy to All** on a recurring event when that action appears |
| Food & Beverages | Add meals with **Add Food and Beverage**, then **Add Menu** |
| Planning & Task | Add tasks with **Add Task** |
| Documents | Attach files with **Add Document** |
| Permission Groups | Add groups with **Add Permission Group** |

### Planning & Task

1. Open **Planning & Task**.
2. Select **Add Task**.
3. Enter Task Title, Reference, Start Date & Time, Due Date & Time, Description, Assignee, and Task Status.
4. Select **Save**.
5. Open a task to add documents and comments on the **Documents** and **Comments** tabs.

If no default task status exists, the app shows **A default task status must be configured in the system before creating a task. Please set up a default task status to continue.** Set a default on [Task Status](/modules/event-management/masters).

## Event

**Event** is a menu group. It has no landing page.

| Page | Route |
| --- | --- |
| Event Guest | `/ems/event/guest` |
| Event Food & Beverage | `/ems/event/food-beverage` |
| Event Venue | `/ems/event/venue` |
| Event Accommodation | `/ems/event/accommodation` |
| Event Transportation | `/ems/event/transportation` |
| Event Travel and Visa | `/ems/event/travel-visa` |
| Event Planning & Tasks | `/ems/event/planning-tasks` |

These seven pages are listed in the menu and have no screens in this version.

Use Event Request for Guest & Attendees, Venue, and Food & Beverages. Use Manage Events for Guests & Attendees, Venue, Food & Beverages, and Planning & Task.

## Event Calendar

Open **Event Calendar** at `/ems/event-calendar`. The page opens **Calendar View**.

1. Switch **Calendar View**, **List View**, or **Analytics View**.
2. On Calendar View, use **Daily**, **Week**, and **Month**. Filter by **Event Category**. Select an event to refresh **Agenda**. If the selected day has no events, Agenda shows **No events scheduled**.
3. On List View, open a request. The list shows Event Reference, Request Code, Request Title, Request Type, Event Type, Event Category, Event Sub Category, Department, and Event Status. Use Event Request when you need **Search**, **Filter**, **Sort**, **Column Selection**, and **Refresh**.
4. Select **Add Event Request**. Fill the same request fields as Event Request, then **Save**.

Open the full request from **Event Request** when you need Guest & Attendees, Venue, Food & Beverages, Documents, or Permission Groups.

Analytics View shows columns **Done**, **Doing**, and **To Be Done**. In this version those cards are sample events.

## Related pages

- [Event Management System](/modules/event-management/overview)
- [Masters](/modules/event-management/masters)
- [Resources and administration](/modules/event-management/resources-admin)
- [Dashboard Configuration](/modules/configuration/dashboard-configuration)
- [Dashboard](/modules/dashboard/overview)
- [Users and roles](/modules/configuration/users-roles)
- [Corporate](/modules/corporate/overview)
