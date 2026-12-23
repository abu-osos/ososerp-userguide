# Admin

Use these pages to review Document Management System users, keep access groups and sharing permissions, set recycle-bin configuration, and keep document masters. Open **Menu → Corporate → Information → Document Management System**.

**Admin**, **Settings**, and **Master** are menu groups. They have no landing pages. Choose a child page.

Lists use **Search**, **Filter**, **Sort**, **Column Selection**, and **Refresh**. Typical row actions are **View** and **Delete**. Open a row, then use **Edit** when the record can still change. On a form, use **Save** and **Cancel**. Use **Active** / **Inactive** when the form shows that toggle. Use **History** when the header shows it.

Add people and grant module access in [Users and roles](/modules/configuration/users-roles).

## Users Management

Open **Users Management** at `/dms/usersManagement`. The breadcrumb is **User Management**. The list shows User Type, User ID, Full Name, Email, User Name, Company Name, Created Date, Created By, Updated Date, Updated By, and Status. This list has no add button.

1. Use **Search**, **Filter**, **Sort**, **Column Selection**, and **Refresh**.
2. Open a row, or use **View**. The breadcrumb is **Manage User**.
3. Review **Basic Information**: User Name, Email, Title, Full Name, User Type, Language, Timezone, and Company Name.
4. Review **More Information**: Gender, Mobile No, and Birth Date.
5. Review **Roles**. A global role shows **Global Role**.

This page is read-only. Add people in [Users and roles](/modules/configuration/users-roles).

## Access Group

Open **Access Group** at `/dms/accessGroup`. The page title is **Manage Groups**. The list shows Group Name, Created Date, Created By, Status, Updated Date, Updated By, and Description.

### Add a group

1. Select **Add Group**.
2. On **General**, enter Group Name and Group Description.
3. Select **Save**. The list opens again.
4. Open the group with **View**. Select **Add Users**. Search users, turn on **Select All** when needed, then **Save**.

Open a saved group with **View**, then **Edit** to change the name or description. Remove a user from the Users list when needed.

## Sharing Permissions

Open **Sharing Permissions** at `/dms/sharing-permissions`. The page title is **Sharing Permission**. The list shows Permission Group Code, Permission Group Title, Short Description (Hint), Default, Status, Created Date, Created By, Updated Date, and Updated By.

### Add a sharing permission

1. Select **Add Sharing Permission**.
2. On **General Info**, enter Permission Group Code and Permission Group Title. Turn on **Is Default** when this group should be the default. The hint is **If yes, Sharing Permission Group will Default**. Enter Short Description (Hint) and Description. Set Icon Selection when needed.
3. On **Sharing Permission**, turn on the actions this group allows: Download, Preview, Modify, Delete, Rename, Copy To, Move To, Metadata Info, Copy Link, and Share.
4. Select **Save**.

A default sharing permission cannot be edited. A sharing permission that is in use cannot be deleted. The app shows **Sharing permission is currently in use and cannot be deleted**.

Space **Share** uses these permission groups. See [Workspace](/modules/document-management/workspace).

## Settings

**Settings** is a menu group. The active child is **Configuration**.

### Configuration

Open **Configuration** at `/dms/configuration`. The page redirects to **Recycle Bin** at `/dms/configuration/recycle-bin-setting`. The inner description is **Manage Recycle Bin Settings**.

1. Under **Deleted Items Cycle**, set **Auto delete from recycle bin after**. Day values are 10, 20, and 30. The unit label is **Days**.
2. Under **Notifications**, turn on **Notify before auto deleting from recycle bin**. Set the notify days from 1 to 10.
3. Select **Save**. Use **Cancel** to leave.

Space-bin auto-delete fields are hidden on this form.

### Inactive Settings children

These Settings children are Inactive. They stay out of the day-to-day menu. The seeded addresses have no screens in this version.

| Menu | Route |
| --- | --- |
| Application | `/dms/application` |
| Sharing Privilege | `/dms/sharing-privilege` |
| Meta Data | `/dms/meta-data` |

## Master

**Master** is a menu group. The breadcrumb is **Masters**. Opening a master address loads that list.

These lists use the same add, view, edit, and save pattern unless noted.

| Page | Route | Add button | Main fields |
| --- | --- | --- | --- |
| Document Category | `/dms/document-category` | **Add Document Category** | Category Code, Category Title, Description |
| Document Sub Category | `/dms/document-subcategory` | **Add Document Sub Category** | Sub Category Code, Title, Category Title, Description |
| Document Classification | `/dms/document-classification` | **Add Document Classification** | Classification Code, Classification Title, Description |
| Reason for Transmittals | `/dms/transmittal-reasons` | **Add Reason For Transmittal** | Transmittal Code, Transmittal Title, Description, Is Default |

Master forms use the section **General Info**.

### Add Document Category

1. Open **Document Category** at `/dms/document-category`.
2. Select **Add Document Category**.
3. Enter Category Code and Category Title. Add Description.
4. Select **Save**.

A category that is already used cannot be deleted. The app shows **This document category is already used in one or more documents.**

### Add Document Sub Category

1. Open **Document Sub Category** at `/dms/document-subcategory`.
2. Select **Add Document Sub Category**.
3. Enter Sub Category Code and Title. Choose Category Title. Add Description.
4. Select **Save**.

Create the category first. A sub category that is already used cannot be deleted. The app shows **This document sub category is already used in one or more documents.**

### Add Document Classification

1. Open **Document Classification** at `/dms/document-classification`.
2. Select **Add Document Classification**.
3. Enter Classification Code and Classification Title. Add Description.
4. Select **Save**.

A classification that is already used cannot be deleted. The app shows **This document classification is already used in one or more documents.**

### Add Reason for Transmittals

The menu title is **Reason for Transmittals**. The add button is **Add Reason For Transmittal**.

1. Open **Reason for Transmittals** at `/dms/transmittal-reasons`.
2. Select **Add Reason For Transmittal**.
3. Enter Transmittal Code and Transmittal Title. Add Description. Turn on **Is Default** when needed. The hint is **If Yes, Set as a Default**.
4. Select **Save**.

A transmittal that is already used cannot be deleted. The app shows **Cannot Delete the Record** and **This Transmittal is already used in one or more documents.**

## Related pages

- [Document Management System](/modules/document-management/overview)
- [Workspace](/modules/document-management/workspace)
- [Corporate](/modules/corporate/overview)
- [Full menu](/guide/full-menu)
- [Users and roles](/modules/configuration/users-roles)
- [Enterprise Data Management](/modules/edm/overview)
