# Project Management

**Project Management** is where teams plan projects, track tasks, and keep project masters. Open it from **Menu → Corporate → Delivery → Project Management**.

If you open `/pmo`, the app redirects to **Projects Portfolio**. Choose a child page from the menu. The breadcrumb title is **Project Management**.

The seeded menu group is **Project Setup**. The breadcrumb for that group is **Master**.

In this environment `enableDynamicProjectDetails` is **on**. Project routes check that flag. Add Project and Project Info still open the standard project form with **General**, **Schedule**, **Cost and Revenue**, and **Comments**. See [Projects](/modules/project-management/projects).

Configure **Settings** before you add a project. If calendar settings are missing, the app shows **Calendar settings are not configured. Please navigate to Project Management > Settings to configure the calendar.**

## Menu sections

| Section | Pages |
| --- | --- |
| Insight Hub | Published project dashboards |
| Projects Portfolio | Portfolio, Program, and Project views of projects |
| Manage Task | Tasks across projects |
| Manage Issues | Issues across projects |
| Manage Action Items | Action items across projects |
| Settings | Company calendar and risk axes |
| Project Setup | Portfolio, Program, Resource Pool, and other masters |
| Admin | User Management, Centralized Permission Settings |
| Project Reports | Project reports |

You see only the pages your role grants. A user can receive Manage Task without seeing Admin.

## What each area is for

| Area | Use it to |
| --- | --- |
| [Projects](/modules/project-management/projects) | Open Insight Hub, work in Projects Portfolio, review Manage Task, Manage Issues, and Manage Action Items, and run Project Reports |
| [Settings and Project Setup](/modules/project-management/setup) | Set the company calendar and keep Portfolio, Program, Resource Pool, and other masters |
| [Admin](/modules/project-management/admin) | Review module users and assign permission groups across projects |

## Open a page

1. Select **Menu** in the header, or press **Ctrl+K** / **⌘K**.
2. Filter **Domain** to **Corporate**.
3. Filter **Capability** to **Delivery**.
4. Open **Project Management**, then a page.

Department values on a project come from [Enterprise Data Management](/modules/edm/overview). Company users stay in [Users and roles](/modules/configuration/users-roles).

## Working in lists

Most Project Management pages are lists. Use **Search**, **Filter**, **Sort**, **Column Selection**, and **Refresh**. Typical row actions are **View**, **Edit**, and **Delete**. On a form, use **Save** and **Cancel**. Use **Active** / **Inactive** when the form shows that toggle. Use **Is Default** when the master shows that field.

## Active menu pages

| Page | Route | What you do |
| --- | --- | --- |
| Insight Hub | `/pmo/insight-hub` | Review published project dashboards |
| Projects Portfolio | `/pmo/projects` | Select **Add Project**, then **Save** |
| Manage Task | `/pmo/manage-task` | Search tasks. Open a row to view the task on its project |
| Manage Issues | `/pmo/manage-issues` | Search issues. Open a row to view the issue on its project |
| Manage Action Items | `/pmo/manage-action-items` | Search action items. Open a row to view the action item on its project |
| Settings | `/pmo/settings` | Review Calendar Option. Select **Edit**, then **Save** |
| Portfolio | `/pmo/project-setup/portfolio` | Select **Add Portfolio**, then **Save** |
| Program | `/pmo/project-setup/program` | Select **Add Program**, then **Save** |
| Resource Pool | `/pmo/project-setup/resource-pool` | Select **Add Resource**, then **Save** |
| Resource Group | `/pmo/project-setup/resource-group` | Select **Add Resource Group**, then **Save** |
| Project Category | `/pmo/project-setup/project-category` | Select **Add Project Category**, then **Save** |
| Project Sub Category | `/pmo/project-setup/project-sub-category` | Select **Add Project Sub Category**, then **Save** |
| Project Type | `/pmo/project-setup/project-type` | Select **Add Project Type**, then **Save** |
| Constraints Type | `/pmo/project-setup/constraints-type` | Select **Add Constraints Type**, then **Save** |
| Status | `/pmo/project-setup/status` | Select **Add Status**, then **Save** |
| RAG | `/pmo/project-setup/rag` | Select **Add RAG**, then **Save** |
| Priority | `/pmo/project-setup/priority` | Select **Add Priority**, then **Save** |
| Level | `/pmo/project-setup/level` | Select **Add Level**, then **Save** |
| Task Category | `/pmo/project-setup/task-category` | Select **Add Task Category**, then **Save** |
| Task Sub Category | `/pmo/project-setup/task-sub-category` | Select **Add Task Sub Category**, then **Save** |
| Action Item Category | `/pmo/project-setup/action-item-category` | Select **Add Action Item Category**, then **Save** |
| Issue Category | `/pmo/project-setup/issue-category` | Select **Add Issue Category**, then **Save** |
| Meeting Note Category | `/pmo/project-setup/meeting-note-category` | Select **Add Meeting Note Category**, then **Save** |
| Decision Category | `/pmo/project-setup/decision-category` | Select **Add Decision Category**, then **Save** |
| User Management | `/pmo/user-management` | Review users. Select **View** |
| Centralized Permission Settings | `/pmo/cps` | Select a user, add projects, then **Save** |
| Project Reports | `/pmo/reports` | Run project reports |

The menu translation is **Centralized Permission Settings**. The breadcrumb is **Centralize Permission Settings**. The seed title is **Centralize Permission Settings**.

## Hidden menus

These menus are hidden:

| Menu | Route | Screen in this version |
| --- | --- | --- |
| Manage Risk | `/pmo/manage-risk` | No screen |
| Manage Change Request | `/pmo/manage-change-request` | No screen |
| Dashboard Preview | `/pmo/dashboard-preview` | No screen |
| Document Category | `/pmo/project-setup/document-category` | No screen |
| Project Detail Menu | `/pmo/project-setup/project-detail-menu` | No screen |
| Risk Details | `/pmo/project-setup/risk-details` | Risk Category, Risk Response Strategy, and Risk Event open if you go to the route |

Project Documents uses document categories from Configuration. See [Settings and Project Setup](/modules/project-management/setup).

## Related pages

- [Projects](/modules/project-management/projects)
- [Settings and Project Setup](/modules/project-management/setup)
- [Admin](/modules/project-management/admin)
- [Corporate](/modules/corporate/overview)
- [Full menu](/guide/full-menu)
- [Users and roles](/modules/configuration/users-roles)
