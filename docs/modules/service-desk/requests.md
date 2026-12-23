# Requests and tasks

This page covers Insight Hub, Requests, Task, and Reports. Open Service Desk Management from **Menu → Corporate → Service → Service Desk Management**. Lists use **Search**, **Filter**, **Sort**, **Column Selection**, and **Refresh**.

Keep [Service Units](/modules/service-desk/admin-masters), [Departments](/modules/service-desk/admin-masters), [Service Client](/modules/service-desk/admin-masters), and [Priority Matrix](/modules/service-desk/admin-masters) ready before you add requests.

## Insight Hub

Open **Insight Hub** at `/sdm/insightHub`. Use dashboard tabs to review published dashboards. If dashboards cannot load, the page shows **Dashboards could not be loaded. Please try again.** Building dashboards is covered in [Dashboard](/modules/dashboard/overview).

## Requests

Open **Requests** at `/sdm/requests`. The list shows ID, Subject, Request Type, Channel, Requester Name, Technician, Department, Service Unit, Priority, Created By, Created Date, Updated Date, Updated By, Status, and Request Status. Row actions include **View**, **Favorite**, **Unfavorite**, and **Delete**.

KPI cards include **Total Requests**, **My Requests**, **Active**, **Overdue**, **Unassigned**, **High / Critical**, and **Resolved / Closed**. Select **Customize KPI cards** to choose cards. Select **Clear KPI Filter** to leave a card filter.

Requester users see a shorter list. They do not see Technician, Priority, and the agent KPI cards.

### Create a request

1. Select **Create Request**. The create page is `/sdm/requests/new`. The breadcrumb is **Create Request**.
2. Agents see tabs **Default Request** and **Direct Incident**. Fill the form on the page.
3. On **Requester & Organization**, choose Requester Name, Department, Team, and Technician. Requesters skip Requester Name, Team, and Technician.
4. On **Request Classification**, set Request Type, Status, Source, Level / Tier, Impact, Urgency, Priority, Category, Sub Category, and Product/Services. Required fields are Request Type, Status, Category, Department, Product/Services, Subject, and Description.
5. On **Request Details**, add Emails to Notify when you are an agent. Enter Subject and Description. Attach files with **Browse**.
6. Select **Save**. Use **Reset** to clear the form, or **Cancel** to leave.

Priority is filled from the active Priority Matrix for the Service Unit. If no matrix is configured, the form shows **No active Priority Matrix is configured for this Service Unit. Priority may fall back to server rules.** If the Impact and Urgency pair has no cell, the form shows **No Priority is configured for the selected Impact and Urgency combination. Contact your administrator.**

If the requester is not linked to an active Service Client, the form shows **This requester is not associated with an active Service Client and cannot create a request.** If that client is inactive, the form shows **The requester's Service Client is inactive and cannot be used for new requests.**

Seeded Request Type values include **Incident**, **Service Request**, **Change Request**, and **Problem**. Seeded Status values include **Open**, **In Progress**, **On Hold**, **Resolved**, **Closed**, and **Cancelled**. Seeded Source values include **Email**, **Portal**, **Call**, and **Walk-in**.

### Open a request

Open a row with **View**. The header shows the request code, Subject, Priority, Requested By, and Request Status. Agents can change Request Status from the header while editing. Select **Export** when the header shows it. The dialog is **Export Request**. Choose sections, then **Export PDF**.

Use **Edit**, then **Save**. Use **Cancel** to leave. Use workflow actions when they appear.

| Tab | Use it to |
| --- | --- |
| Conversation | Read emails, auto notifications, and notes. Select **Compose Email** or **Add Internal Note** |
| Details | Review and edit Requester & Organization, Request Classification, and Request Details. Agents also see Service Client, Service Unit, SLA, Response Due Date, and Resolution Due Date |
| Attachments | Select **Upload Attachment**. The list shows File Name, Source, Added By, Created Date, and Size |
| Link Request | Select **Link Existing Requests**. Use **Open Request** or **Unlink Request** |
| Approval | Opens **Approval Workflow**. In this version the tab shows **No Records Found** |
| Tasks | Select **Add Task**, then **Save** |
| History | Review status, team, SLA pause, and escalation events |

Use **Show properties** to open the **Properties** panel. Sections include Status, Priority & Impact, Assignment, Classification, and Service Settings.

Requester users see Conversation and Details only. They cannot edit the request.

On Conversation, filter **Emails**, **Auto Notifications**, **Notes**, and **Description**. Use **Reply** or **Reply All**. The **Add Notes** dialog asks for Notes. Turn on **Show this note to requesters** or **Email the technician for notes addition** when needed, then **Save**.

If Portal Settings asks for a comment on a status change, the dialog is **Add Status Change Comment**. Enter Comment, then **Save**.

### Delete a request

1. Select **Delete** on the list.
2. Confirm with **Delete Request**. The message is **Are you sure you want to delete this Request? The Request will be removed from active Request Management, but its information will be retained in the system.**

## Task

Open **Task** at `/sdm/tasks`. Cards show **All Tasks**, **Open**, **In Progress**, and **Completed**. Use **Search & Filters**. Search placeholder: **Search task, request, description or assignee**. Filter by **All Statuses**, **All Priorities**, **All Owners**, **All Departments**, and **All Task Types**.

The list shows Code, Task, Associated Request, Owner, Department, Task Type, Start Date, Due Date, Attachments, Priority, and Status. Open a row with **View**.

### Add a task

1. Select **Add Task**. The create page is `/sdm/tasks/new`.
2. On **Basic Details**, choose Associated Request. The hint is **The task will also be visible from the selected request's Tasks tab.**
3. Enter Title. Set Start Date and Due Date. Choose Owner / Assignee and Department. Set Task Type, Task Status, and Priority. Add Description and Attachments.
4. Select **Save**.

If Due Date is earlier than Start Date, the form shows **Due date cannot be earlier than start date.**

You can also add a task from the request **Tasks** tab. The dialog is **Add Task**.

Seeded Task Type values include **Approval Task**, **Action Task**, **Follow-up Task**, and **Review Task**. Seeded Task Status values are **Open**, **In Progress**, and **Completed**.

## Reports

Open **Reports** at `/sdm/reports` to run service-desk reports. In this environment `boldReports` is **on**.

1. Use **Search**, **Filter**, **Sort**, **Column Selection**, and **Refresh**.
2. Filter by **Report Category**, or leave **All Reports**.
3. The list shows Report Code, Title, Module, Report Type, Description, and Document Category.
4. Open a row, or use **View**.
5. Select **Generate**. Set parameters on **Set Parameters** when the report asks for them.

Authors can select **Add Report** when granted.

## Related pages

- [Service Desk Management](/modules/service-desk/overview)
- [Admin and masters](/modules/service-desk/admin-masters)
- [Corporate](/modules/corporate/overview)
- [Full menu](/guide/full-menu)
- [Users and roles](/modules/configuration/users-roles)
- [Dashboard](/modules/dashboard/overview)
