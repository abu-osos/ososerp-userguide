# Activities

This page covers Tasks, Meetings, Calls, and Campaigns. Open CRM from **Menu → Corporate → Service → CRM**. Lists use **Search**, **Filter**, **Sort**, **Column Selection**, and **Refresh**.

Keep Task Master, Meeting Master, Call Master, and Campaign Master in [Master and administration](/modules/crm/masters-admin). You can also add a task, meeting, call, or campaign from a lead, contact, account, or deal when **Open Activities** is shown.

## Tasks

Open **Tasks** at `/crm/tasks`. The list shows Code, Subject, Due Date, Status, Priority, Related To, Contact Name, Task Owner, and Approval Status.

### Add a task

1. Select **Add**.
2. Fill **Task Information**: Task Owner, Subject, Due Date, Priority, Reminder, and Repeat.
3. Fill **More Fields**: Contact Name, Related To, Status, and Description.
4. If Reminder is on, set On, At, and Type.
5. Select **Save**.

Priority values include **High**, **Highest**, **Low**, **Lowest**, and **Normal**. Status values include **Waiting for Input**, **In Progress**, **Completed**, **Deferred**, and **Not Started**.

Open a row to view the task. Use **Edit**, then **Save**. A completed task cannot take a reminder. The app shows **Reminder cannot be enabled for completed task**.

## Meetings

Open **Meetings** at `/crm/meetings`. The list shows Code, Title, From, To, Related To, Contact Name, Host, and Approval Status.

### Add a meeting

1. Select **Add**.
2. Fill **Meeting Information**: Title, Location, Related To, Host, From, Start Time, To, End Time, and Description.
3. Turn on **Make this an online meeting** or **All Day** when needed.
4. Set Reminder and Repeat when those fields appear.
5. Use **Add Participants** when the form shows Participants. Set Participant Type.
6. Select **Save**.

Open a row to view the meeting. Use **Edit**, then **Save**.

## Calls

Open **Calls** at `/crm/calls`. The list shows Code, Subject, Call Type, Call Start Time, Call Duration, Related To, Contact Name, Call Owner, and Call State. The list add control is **Create Call**.

### Schedule a call

1. Select **Create Call**, then **Schedule a Call**.
2. Fill **Call Information**: Call To, Related To, Call Type, Outgoing Call Status, Start Date, Time, Call Owner, and Subject.
3. Set Reminder: On, At, and Type.
4. Fill **Purpose Of Outgoing Call**: Call Purpose and Call Agenda.
5. Select **Save**.

### Log a call

1. Select **Create Call**, then **Log a call**.
2. Fill **Call Information**: Call To, Related To, Call Type, Outgoing Call Status, Start Date, Time, Call Duration, and Subject.
3. Fill **Purpose Of Outgoing Call**: Call Purpose and Call Agenda.
4. Fill **Outcome Of Outgoing Call**: Call Result and Description.
5. Select **Save**.

Call Duration must be greater than zero. The app shows **Call duration should be greater than zero!**

Open a row to view the call. Use **Edit**, then **Save**. Scheduled calls can use **Re-schedule** or **Cancel Call** when those actions appear. Success for a status change shows **Successfully Updated the Call Status**.

## Campaigns

Open **Campaigns** at `/crm/campaigns`. The list shows Code, Campaign Name, Type, Start Date, End Date, Campaign Owner, Status, and Approval Status.

### Add a campaign

1. Select **Add**.
2. Fill **Campaign Information**: Campaign Owner, Type, Campaign Name, Status, Start Date, End Date, Expected Revenue, Budget Cost, Actual Cost, Expected Response, Number Sent, and Description.
3. Select **Save**.

Start Date must be before End Date. The app shows **Start date should be less than end date**.

Status values include **Planning**, **Active**, **Complete**, and **Inactive**.

Open a row to view the campaign. Use **Edit**, then **Save**. From a lead, contact, or account you can use **Add Campaigns To Lead**, **Add Campaigns To Contact**, or **Add Campaigns To Account**. Quick create uses **Quick Add Campaign** or **Quick Create Campaign**.

## Related pages

- [CRM](/modules/crm/overview)
- [Pipeline](/modules/crm/pipeline)
- [Master and administration](/modules/crm/masters-admin)
- [Reports](/modules/crm/reports)
- [Users and roles](/modules/configuration/users-roles)
