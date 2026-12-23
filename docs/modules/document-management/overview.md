# Document Management System

**Document Management System** is where teams keep spaces, files, sharing, and document masters. Open it from **Menu → Corporate → Information → Document Management System**.

The module has no landing page. `/dms` does not open a home screen. Choose a child page from the menu. The breadcrumb title is **Document Management**. App routes use `/dms`.

The seeded menu group is **Master**. The breadcrumb for that group is **Masters**.

In this environment `enableDynamicDmsProperties` is **off**. File and folder **Properties** use the standard dialog. **My Space** uses the standard My Space screens.

## Menu sections

| Section | Pages |
| --- | --- |
| Home | Seeded menu |
| Inbox | Seeded menu |
| Space | Company spaces, folders, and files |
| My Space | Your personal space |
| Shared With/ By Me | Files and folders shared with you or by you |
| Admin | Users Management, Access Group, Sharing Permissions |
| Archive | Seeded menu |
| Retention | Seeded menu |
| Recycle Bin | Deleted files and folders |
| Settings | Configuration |
| Master | Document Category, Document Sub Category, Document Classification, Reason for Transmittals |

You see only the pages your role grants. A user can receive My Space without seeing Admin.

## What each area is for

| Area | Use it to |
| --- | --- |
| [Workspace](/modules/document-management/workspace) | Create spaces, keep files in My Space, review shared items, and restore items from Recycle Bin |
| [Admin](/modules/document-management/admin) | Review module users, keep access groups and sharing permissions, set recycle-bin configuration, and keep document masters |

## Typical path

1. Maintain [masters](/modules/document-management/admin) such as Document Category, Document Sub Category, and Document Classification.
2. Set [recycle-bin Configuration](/modules/document-management/admin).
3. Create an [Access Group](/modules/document-management/admin) and a [Sharing Permission](/modules/document-management/admin) when sharing needs a named permission group.
4. Create a [Space](/modules/document-management/workspace), add folders, and upload files.
5. Share a space, folder, or file, then review it on [Shared With/ By Me](/modules/document-management/workspace).
6. Restore deleted items from [Recycle Bin](/modules/document-management/workspace) when needed.

Company users and roles stay in [Users and roles](/modules/configuration/users-roles). Shared company records stay in [Enterprise Data Management](/modules/edm/overview).

## Open a page

1. Select **Menu** in the header, or press **Ctrl+K** / **⌘K**.
2. Filter **Domain** to **Corporate**.
3. Filter **Capability** to **Information**.
4. Open **Document Management System**, then a page.

## Working in lists

Most Document Management System pages are lists. Use **Search** and **Filter**. Typical row actions are **View** and **Delete**. Open a row, then use **Edit** when the record can still change. On a form, use **Save** and **Cancel**. Use **Active** / **Inactive** when the form shows that toggle. Use **History** when the header shows it.

Space, My Space, and Shared With/ By Me also use grid and list views. Space actions include **Open**, **Rename**, **Share**, **Properties**, **Download**, **Manage Access**, and **Audit Log** when your permission grants them.

## Active menu pages

| Page | Route | What you do |
| --- | --- | --- |
| Home | `/dms/home` | Listed in the menu |
| Inbox | `/dms/inbox` | Listed in the menu |
| Space | `/dms/space` | Select **Create Space**, then **Save** |
| My Space | `/dms/my-space` | Open folders. Select **New**, then **Folder**, or **Upload** |
| Shared With/ By Me | `/dms/shared` | Review **With Me** and **By Me** |
| Users Management | `/dms/usersManagement` | Review users. Select **View** |
| Access Group | `/dms/accessGroup` | Select **Add Group**, then **Save** |
| Sharing Permissions | `/dms/sharing-permissions` | Select **Add Sharing Permission**, then **Save** |
| Archive | `/dms/archive` | Listed in the menu |
| Retention | `/dms/retention` | Listed in the menu |
| Recycle Bin | `/dms/recycle-bin` | Select items, then **Restore** or **Delete** |
| Configuration | `/dms/configuration` | Set recycle-bin days, then **Save** |
| Document Category | `/dms/document-category` | Select **Add Document Category**, then **Save** |
| Document Sub Category | `/dms/document-subcategory` | Select **Add Document Sub Category**, then **Save** |
| Document Classification | `/dms/document-classification` | Select **Add Document Classification**, then **Save** |
| Reason for Transmittals | `/dms/transmittal-reasons` | Select **Add Reason For Transmittal**, then **Save** |

The menu title is **Users Management**. The breadcrumb is **User Management**. The menu title is **Sharing Permissions**. The page title is **Sharing Permission**. The menu title is **Reason for Transmittals**. The breadcrumb is **Reason For Transmittal**. The menu title is **Space**. The breadcrumb is **Spaces**.

## Inactive menus

These menus are Inactive. They stay out of the day-to-day menu.

| Menu | Route | Screen in this version |
| --- | --- | --- |
| Approvals | `/dms/approvals` | No screen |
| Application | `/dms/application` | No screen |
| Sharing Privilege | `/dms/sharing-privilege` | No screen |
| Meta Data | `/dms/meta-data` | No screen |

**Application**, **Sharing Privilege**, and **Meta Data** are Inactive children of **Settings**.

## Menus with no screen

These active menus have no screens in this version:

- **Home** (`/dms/home`)
- **Inbox** (`/dms/inbox`)
- **Archive** (`/dms/archive`)
- **Retention** (`/dms/retention`)

The seed also includes an Active group **Document Management System** (`dms.dashboardPreview`). It has no link and no child pages.

## Related pages

- [Workspace](/modules/document-management/workspace)
- [Admin](/modules/document-management/admin)
- [Corporate](/modules/corporate/overview)
- [Full menu](/guide/full-menu)
- [Users and roles](/modules/configuration/users-roles)
- [Enterprise Data Management](/modules/edm/overview)
