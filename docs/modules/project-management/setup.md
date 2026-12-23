# Settings and Project Setup

Use these pages to set the company project calendar and keep Project Setup masters. Open **Menu → Corporate → Delivery → Project Management**.

Lists use **Search**, **Filter**, **Sort**, **Column Selection**, and **Refresh**. On a form, use **Save** and **Cancel**. Use **Active** / **Inactive** when the form shows that toggle. Use **Is Default** when the master shows that field. A master that is in use cannot be deleted. The app shows **Cannot Delete the Record**.

The group **Project Setup** has no landing page. If you open `/pmo/project-setup`, the app redirects to **Resource Pool**. The breadcrumb for the group is **Master**.

## Settings

Open **Settings** at `/pmo/settings`. The page opens **Calendar Option**. Use **Edit** to change values, then **Save**. Use **Projects** to open Projects Portfolio.

1. Set **Time Configuration**: Start Time and Finish Time.
2. Review **Hour Configuration**: Hours Per Day, Hours Per Week, and Days Per Month.
3. Set **Week Configuration**: Week Start On, Working Days, and Non Working Days.
4. Set **Risk Settings**: X Axis and Y Axis.
5. Select **Save**.

If Start Time or Finish Time is invalid, the page shows **Invalid time range: Finish time cannot be the same as or earlier than start time**.

Configure Settings before you add a project.

## Project Setup masters

These lists use the same add, view, edit, and save pattern unless noted.

| Page | Route | Add button | Main fields |
| --- | --- | --- | --- |
| Portfolio | `/pmo/project-setup/portfolio` | **Add Portfolio** | Portfolio Code, Portfolio Title, Description |
| Program | `/pmo/project-setup/program` | **Add Program** | Program Code, Program Title, Portfolio, Description |
| Resource Pool | `/pmo/project-setup/resource-pool` | **Add Resource** | Name, Type, Group, Email, Code, Initial, Contact #, Unit Allocation %, Is External |
| Resource Group | `/pmo/project-setup/resource-group` | **Add Resource Group** | Group Code, Resource Group Name, Default Group |
| Project Category | `/pmo/project-setup/project-category` | **Add Project Category** | Project Category Code, Project Category Title, Description, Is Default |
| Project Sub Category | `/pmo/project-setup/project-sub-category` | **Add Project Sub Category** | Project Sub Category Code, Project Sub Category Title, Project Category Title, Description |
| Project Type | `/pmo/project-setup/project-type` | **Add Project Type** | Project Type Code, Project Type Title, Description, Is Default |
| Constraints Type | `/pmo/project-setup/constraints-type` | **Add Constraints Type** | Constraints Type Code, Constraints Type Title, Description, Is Default |
| Status | `/pmo/project-setup/status` | **Add Status** | Status Code, Status Title, Status Code Color, Description, Is Default |
| RAG | `/pmo/project-setup/rag` | **Add RAG** | RAG Code, RAG Title, RAG, RAG Color, Description, Is Default |
| Priority | `/pmo/project-setup/priority` | **Add Priority** | Priority Code, Priority Title, Priority Color, Priority, Description, Is Default |
| Level | `/pmo/project-setup/level` | **Add Level** | Level Code, Level Title, Level, Description, Is Default |
| Task Category | `/pmo/project-setup/task-category` | **Add Task Category** | Task Category Code, Task Category Title, Description, Is Default |
| Task Sub Category | `/pmo/project-setup/task-sub-category` | **Add Task Sub Category** | Task Sub Category Code, Task Sub Category Title, Task Category, Description |
| Action Item Category | `/pmo/project-setup/action-item-category` | **Add Action Item Category** | Action Item Category Code, Action Item Category Title, Description, Is Default |
| Issue Category | `/pmo/project-setup/issue-category` | **Add Issue Category** | Issue Category Code, Issue Category Title, Description, Is Default |
| Meeting Note Category | `/pmo/project-setup/meeting-note-category` | **Add Meeting Note Category** | Meeting Note Category Code, Meeting Note Category Title, Description, Is Default |
| Decision Category | `/pmo/project-setup/decision-category` | **Add Decision Category** | Decision Category Code, Decision Category Title, Description, Is Default |

### Add Portfolio

1. Open **Portfolio** at `/pmo/project-setup/portfolio`.
2. Select **Add Portfolio**.
3. Enter Portfolio Code and Portfolio Title. Add Description.
4. Select **Save**.

A Portfolio used by programs or projects cannot be deleted. A Portfolio with assigned projects or active programs cannot be set Inactive.

### Add Program

1. Open **Program** at `/pmo/project-setup/program`.
2. Select **Add Program**.
3. Enter Program Code and Program Title. Choose Portfolio, or leave **None**. Add Description.
4. Select **Save**.

If the program is already linked to a portfolio, the app asks **Change Portfolio**. A Program used by projects cannot be deleted or set Inactive.

### Add Resource Pool

1. Open **Resource Pool** at `/pmo/project-setup/resource-pool`.
2. Select **Add Resource**. Choose **Choose From Users** or **Add New**.
3. For **Add New**, enter Name and Type. Type can be **Manned**, **Work**, **Material**, or **Cost**. Choose Group. Add Email, Code, Initial, Contact #, and Unit Allocation %. Turn on **Is External** when needed.
4. Select **Save**.

A Resource used by projects cannot be deleted.

### Add Resource Group

1. Open **Resource Group** at `/pmo/project-setup/resource-group`.
2. Select **Add Resource Group**.
3. Enter Group Code and Resource Group Name. Turn on **Default Group** when needed.
4. Select **Save**.

A default Resource Group cannot be edited or deleted. A Resource Group used by resources cannot be deleted.

### Add Project Category

1. Open **Project Category** at `/pmo/project-setup/project-category`.
2. Select **Add Project Category**.
3. Enter Project Category Code and Project Category Title. Add Description. Turn on **Is Default** when needed.
4. Select **Save**.

### Add Project Sub Category

1. Open **Project Sub Category** at `/pmo/project-setup/project-sub-category`.
2. Select **Add Project Sub Category**.
3. Enter Project Sub Category Code and Project Sub Category Title. Choose Project Category Title. Add Description.
4. Select **Save**.

### Add Project Type

1. Open **Project Type** at `/pmo/project-setup/project-type`.
2. Select **Add Project Type**.
3. Enter Project Type Code and Project Type Title. Add Description. Turn on **Is Default** when needed.
4. Select **Save**.

### Add Constraints Type

1. Open **Constraints Type** at `/pmo/project-setup/constraints-type`.
2. Select **Add Constraints Type**.
3. Enter Constraints Type Code and Constraints Type Title. Add Description. Turn on **Is Default** when needed.
4. Select **Save**.

### Add Status

1. Open **Status** at `/pmo/project-setup/status`.
2. Select **Add Status**.
3. Enter Status Code and Status Title. Set Status Code Color. Add Description. Turn on **Is Default** when needed.
4. Select **Save**.

### Add RAG

1. Open **RAG** at `/pmo/project-setup/rag`.
2. Select **Add RAG**.
3. Enter RAG Code and RAG Title. Set RAG and RAG Color. Add Description. Turn on **Is Default** when needed.
4. Select **Save**.

### Add Priority

1. Open **Priority** at `/pmo/project-setup/priority`.
2. Select **Add Priority**.
3. Enter Priority Code and Priority Title. Set Priority Color and Priority. Add Description. Turn on **Is Default** when needed.
4. Select **Save**.

### Add Level

1. Open **Level** at `/pmo/project-setup/level`.
2. Select **Add Level**.
3. Enter Level Code and Level Title. Set Level. Add Description. Turn on **Is Default** when needed.
4. Select **Save**.

### Add Task Category

1. Open **Task Category** at `/pmo/project-setup/task-category`.
2. Select **Add Task Category**.
3. Enter Task Category Code and Task Category Title. Add Description. Turn on **Is Default** when needed.
4. Select **Save**.

### Add Task Sub Category

1. Open **Task Sub Category** at `/pmo/project-setup/task-sub-category`.
2. Select **Add Task Sub Category**.
3. Enter Task Sub Category Code and Task Sub Category Title. Choose Task Category. Add Description.
4. Select **Save**.

### Add Action Item Category

1. Open **Action Item Category** at `/pmo/project-setup/action-item-category`.
2. Select **Add Action Item Category**.
3. Enter Action Item Category Code and Action Item Category Title. Add Description. Turn on **Is Default** when needed.
4. Select **Save**.

### Add Issue Category

1. Open **Issue Category** at `/pmo/project-setup/issue-category`.
2. Select **Add Issue Category**.
3. Enter Issue Category Code and Issue Category Title. Add Description. Turn on **Is Default** when needed.
4. Select **Save**.

### Add Meeting Note Category

1. Open **Meeting Note Category** at `/pmo/project-setup/meeting-note-category`.
2. Select **Add Meeting Note Category**.
3. Enter Meeting Note Category Code and Meeting Note Category Title. Add Description. Turn on **Is Default** when needed.
4. Select **Save**.

### Add Decision Category

1. Open **Decision Category** at `/pmo/project-setup/decision-category`.
2. Select **Add Decision Category**.
3. Enter Decision Category Code and Decision Category Title. Add Description. Turn on **Is Default** when needed.
4. Select **Save**.

Maintain departments in [Enterprise Data Management](/modules/edm/overview).

## Hidden Project Setup menus

**Document Category** at `/pmo/project-setup/document-category` is hidden and has no screen in this version. Project documents still use document categories.

**Project Detail Menu** at `/pmo/project-setup/project-detail-menu` is hidden and has no screen in this version. Inner project pages follow the seeded project menu and each user's permission group.

**Risk Details** at `/pmo/project-setup/risk-details` is hidden. If you open that route, the page starts on **Risk Category**. Inner pages are Risk Category, Risk Response Strategy, and Risk Event. Use **Add Risk Category**, **Add Risk Response Strategy**, and **Add Risk Event**, then **Save**.

## Related pages

- [Project Management](/modules/project-management/overview)
- [Projects](/modules/project-management/projects)
- [Admin](/modules/project-management/admin)
- [Enterprise Data Management](/modules/edm/overview)
- [Users and roles](/modules/configuration/users-roles)
