# Projects

This page covers Insight Hub, Projects Portfolio, Manage Task, Manage Action Items, Manage Issues, and Project Reports. Open Project Management from **Menu → Corporate → Delivery → Project Management**.

Keep [Settings and Project Setup](/modules/project-management/setup) ready before you add a project.

## Insight Hub

Open **Insight Hub** at `/pmo/insight-hub`. Use dashboard tabs to review published dashboards. Authors add tabs with **Add New Tab** when granted. Building dashboards is done in [Dashboard Configuration](/modules/configuration/dashboard-configuration). See [Dashboard](/modules/dashboard/overview).

## Projects Portfolio

Open **Projects Portfolio** at `/pmo/projects`.

The page has **Portfolio**, **Program**, and **Project** tabs. Use **Search**, **Filter**, **Sort**, **Column Selection**, and **Refresh**. Filter chips include Portfolio, Program, Project, Project Sponsor, Project Manager, Department, Project Category, Project Sub Category, Project Type, Constraints Type, Status, RAG, Priority, and Year. Use **All filters**, **Quick filters**, and **Clear all**.

The Project tab lists Project Code, Title, RAG, Priority, Status, Duration (Days), Start, Finish, % Completion, Project Manager, and related columns. On Portfolio and Program tabs, expand a group card to open its projects.

When export is granted, use **Save View** to **Save snapshot** or **View saved snapshots**. A snapshot banner shows the saved view. Select **Back to live view** to return.

Select one or more projects when you can edit. Use **Move to Portfolio** or **Move to Program**.

### Add a project

1. Select **Add Project**.
2. On **General**, set **Where does this project belong?**: Portfolio (optional) and Program (optional). Resulting structure can be Portfolio + Program, Portfolio only, Program only, or Independent.
3. Fill Title, Project Code, Short Code, Reference Number, Project Manager, Project Sponsor, Department, Project Type, Category, Sub Category, Priority, Project Status, RAG, Description, and **Is External** when that toggle appears.
4. On **Schedule**, set Start, Duration (in Days), and related schedule fields.
5. On **Cost and Revenue**, enter Budget, Revised Budget, and Revenue when needed.
6. Select **Save**.

Required project fields include Title, Project Code, Short Code, Project Manager, Project Sponsor, Department, Project Type, Category, Priority, Project Status, RAG, and Start.

In this environment `enableDynamicProjectDetails` is **on**. The add and view routes check that flag. The form that opens is the standard project detail page with the tabs above.

### Open a project

Open a row. The project sidebar lists the inner pages your permission group grants. The sidebar title is **Projects Portfolio**.

| Inner page | Route | What you do |
| --- | --- | --- |
| Insight Hub | `/pmo/projects/:id/insight-hub` | Review Project Status, RAG Tree Map, Status Wise Task, Task Progress, and related charts |
| Project Info | `/pmo/projects/:id` | View or edit the project. Use **History**. Use **Set Baseline** when it appears. Use **Projects** to return |
| Task | `/pmo/projects/:id/task` | Select **Add New Task**, then **Save** |
| Planning | `/pmo/projects/:id/task-gantt-chart` | Plan tasks. Use **Add**, **Edit**, **Publish**, and **MS Project Import** |
| Work Summary | `/pmo/projects/:id/workSummary` | Select **Add Work Log** |
| Resource Plan | `/pmo/projects/:id/resourcePlan` | Review allocation. In this environment `resourcePlanAllViews` is **on** |
| Milestones | `/pmo/projects/:id/milestone` | Review milestones, deliverables, and phases |
| Reports | `/pmo/projects/:id/reports` | Run reports. Open Snapshots. Select **Create Snapshot** |
| Project Documents | `/pmo/projects/:id/document` | Select **Add Document** |
| Manage Issues | `/pmo/projects/:id/issues` | Select **Add Issue**, then **Save** |
| Manage Dependencies | `/pmo/projects/:id/dependency` | Select **Add Dependency**, then **Save** |
| Manage Assumption | `/pmo/projects/:id/assumption` | Select **Add Assumption**, then **Save** |
| Manage Stakeholders | `/pmo/projects/:id/stakeholders` | Select **Add Stakeholder**, then **Save**. Switch **List View** or **Grid View** |
| Manage Action Items | `/pmo/projects/:id/actionItems` | Select **Add Action**, then **Save** |
| Manage Decision | `/pmo/projects/:id/decision` | Select **Add Decision**, then **Save** |
| Meeting Notes | `/pmo/projects/:id/meetingNotes` | Select **Add Meeting Notes**, then **Save** |
| Project Calendar | `/pmo/projects/:id/calendar` | Maintain Holidays & Exceptions, Work Week, Non-Working Days, and Working Time |
| Settings | `/pmo/projects/:id/settings` | Set Baseline, Publish, Task Mode, Maximum Duration, Claim Flexible Work Hour, and Notification Settings |
| Permission Group | `/pmo/projects/:id/permission-group` | Select **Permission Group**. Enter Permission Group Code and Permission Group Title. Use **Manage Permission** and **Assign User** |

These inner pages are seeded as disabled: **Project Resource**, **Manage Risks**, **Manage Constraints**, **Manage Change Request**, **Manage Escalation**, and **Lesson Learnt**. Resource Plan still opens. Add project resources from Resource Plan when that page offers **Add Resource**.

A project that contains one or more tasks cannot be deleted. The app shows **Unable to Delete Project**.

### Add a task

1. Open **Task**.
2. Select **Add New Task**.
3. Fill **General**: Task Title, Task Status, Task Category, Task Sub Category, Mode, RAG, Priority, and Description. Turn on **Subtask** and choose Main Task when needed.
4. Fill **Schedule**: Actual Start, Actual Finish, Duration (in Days), and % Actual Completion.
5. Add Dependent Task, Resource, and documents when those sections appear. Use **Add Document** on documents.
6. Select **Save**.

Required task fields include Task Title, Task Status, Priority, RAG, and Duration.

On **Planning**, select **MS Project Import**. Use **Download Template**, **Browse**, **Import**, and **Validate**. Select **Publish** when granted.

### Add an issue

1. Open **Manage Issues** on the project.
2. Select **Add Issue**.
3. Fill Title, Description, Due Date, Date Identified, Category, Level, Source, Priority, Status, and Owner. Add Tags and Action Plan when needed. Set Reference Type and Reference ID when those fields appear.
4. Use **Add Document** on Documents. Use Comments after the record exists.
5. Select **Save**.

### Add an action item

1. Open **Manage Action Items** on the project.
2. Select **Add Action**.
3. Fill Title, Description, Due Date, Date Identified, Category, Status, Priority, and Owner. Add Tags, Action Plan, and Meeting Link when needed.
4. Use **Add Document** on Documents.
5. Select **Save**.

### Add a meeting note

1. Open **Meeting Notes**.
2. Select **Add Meeting Notes**.
3. Fill Title, Meeting Note Category, Status, Chair By, Organized By, Managed By, and Description. Add Tags and Attendees. Use **Add Attendees** when that button appears.
4. Select **Save**.

## Manage Task

Open **Manage Task** at `/pmo/manage-task`. The list shows Task Code, Task Title, Project Code & Title, RAG, Duration (Days), Start, Finish, % Completion, Resources, Priority, and Status.

This list has no add button. Use **Search**, **Filter**, **Sort**, **Column Selection**, and **Refresh**. Open a row, or use **View**, to open the task on its project.

## Manage Issues

Open **Manage Issues** at `/pmo/manage-issues`. The list shows Issue Code, Title, Project Code & Title, Category, Due Date, Priority, Owner, and Status.

This list has no add button. Search the list, then open a row to view the issue on its project. Add issues from the project **Manage Issues** page.

## Manage Action Items

Open **Manage Action Items** at `/pmo/manage-action-items`. The list shows Action Item Code, Title, Project Code & Title, Category, Due Date, Priority, Owner, and Status.

This list has no add button. Search the list, then open a row to view the action item on its project. Add action items from the project **Manage Action Items** page.

## Project Reports

Open **Project Reports** at `/pmo/reports` to run project reports. In this environment `boldReports` is **on**.

A project also has **Reports** on the inner sidebar. From project Reports, open Snapshots, select **Create Snapshot**, and use **Back to Report**.

## Hidden module menus

**Manage Risk**, **Manage Change Request**, and **Dashboard Preview** are hidden and have no screens in this version.

## Related pages

- [Project Management](/modules/project-management/overview)
- [Settings and Project Setup](/modules/project-management/setup)
- [Admin](/modules/project-management/admin)
- [Dashboard](/modules/dashboard/overview)
- [Dashboard Configuration](/modules/configuration/dashboard-configuration)
- [Users and roles](/modules/configuration/users-roles)
