# Workspace

Use **Space**, **My Space**, **Shared With/ By Me**, and **Recycle Bin** for day-to-day document work. Open **Menu → Corporate → Information → Document Management System**, then choose a page.

Lists use **Search** and **Filter**. Switch grid view or list view. Use **All**, **Recent**, and **Favorite** when those tabs appear.

Maintain [Document Category](/modules/document-management/admin), [Document Classification](/modules/document-management/admin), and [Sharing Permissions](/modules/document-management/admin) before you classify and share files.

## Home

**Home** is listed at `/dms/home` and has no screen in this version.

## Inbox

**Inbox** is listed at `/dms/inbox` and has no screen in this version.

## Space

Open **Space** at `/dms/space`. The list shows Name, Owner, Created Date, Modified Date, Sharing, Item, and Tags. Tabs are **All**, **Recent**, and **Favorite**. The storage bar shows used space of the tenant total. If used storage is over 90%, the page shows **Total used storage is over 90%, file uploads will be slow**. If storage is full, the page shows **Storage is full! Please free up space to continue**.

Open an active space. An inactive space stays closed.

### Create a space

1. Select **Create Space**. The dialog is **Create a New Space**.
2. Enter Name. Choose Space Color.
3. Select **Save**.

If the name is already used, the app shows **Name already exist** and **Do you want to replace or keep this?** Use **Replace Space** or **Keep Both Spaces**.

### Work in a space

Inside a space, the list shows Name, Opened, Owner, Sharing, and Activity. Use **Comments** on the space.

1. Select **New**, then **Folder**. The dialog is **Create a New Folder**. Enter Folder Name, choose Folder Color, then **Save**.
2. Select **Upload**, then **File** or **Folder**. File upload opens **Upload Files**. Folder upload opens **Upload Folder**.
3. Open a folder to add nested folders and files with the same **New** and **Upload** actions.
4. Open a file to preview it. Use **Download** when your permission grants it.

The **New** menu also lists **Word Document**, **Excel Document**, **Power Point Present**, and **One Note**. Use **Folder** to create a folder.

Row actions can include **Open**, **Rename**, **Share**, **Manage Access**, **Properties**, **Favorite**, **Set Active**, **Set Inactive**, **Delete**, and **Audit Log**. Rename opens **Rename Space**, **Rename Folder**, or **Rename File**.

A space that still has files cannot be deleted. The app shows **Space is not empty**.

### Share and manage access

1. Open the row menu. Select **Share**, or select **Manage Access** then **Share**.
2. On **Sharing Settings**, add User(s)/ Group(s). Choose Permission. Add Message when needed.
3. Turn on **More Options** to set Expiry.
4. Select **Send**. Use **Copy Link** when that action appears.

### Properties

Select **Properties**. The dialog title is **Properties**. Review **Property Details**. Fields include ID (Auto generated), Name, Title, Classification, Category, Sub Category, Owner, Number, Short Code, Tags, and Description. A file also shows Version, Type, Extension, and Size.

Use **Links** to relate items. Select **Add Items**, then **Link Item**. Use **Customize** to change color or icon when those tabs appear. Select **Save**.

In this environment `enableDynamicDmsProperties` is **off**, so Properties uses this standard dialog.

Space also shows **GAITH** when your subscription is not perpetual. Use it to ask about documents when that button appears.

## My Space

Open **My Space** at `/dms/my-space`. The page opens your personal space. Use **All**, **Recent**, and **Favorite**. Open a folder to continue.

Create folders and upload files with the same **New** and **Upload** steps as Space. Use **Properties**, **Share**, and **Download** when those actions appear.

In this environment My Space uses the standard screens.

## Shared With/ By Me

Open **Shared With/ By Me** at `/dms/shared`. The list shows Name, Opened, Owner, Path, and Company Name. This list has no add button.

1. Use **With Me** for items shared with you.
2. Use **By Me** for items you shared.
3. Open a row to preview a file or folder.

If nothing is shared, the page shows **No files shared**.

## Archive

**Archive** is listed at `/dms/archive` and has no screen in this version.

## Retention

**Retention** is listed at `/dms/retention` and has no screen in this version.

## Recycle Bin

Open **Recycle Bin** at `/dms/recycle-bin`. The list shows Name, Created By, Date Deleted, Deleted By, Space, Original Path, and Permanent Delete After. Days remaining show as **Days Left**. This list has no add button.

1. Use **Search** and **Filter**.
2. Select one or more items.
3. Select **Restore** to put items back. The dialog is **Restore**. Confirm the restore. Success shows **Restored successfully**.
4. Select **Delete** to remove items permanently. The dialog is **Are you sure?** Success shows **Permanently deleted successfully**.
5. Select **Empty Recycle Bin** to delete all files. The dialog is **Empty Recycle Bin**. Confirm with **Are you sure you want to delete all files?** Success shows **Recycle bin emptied successfully**.

Set how long items stay in the bin on [Configuration](/modules/document-management/admin).

## Approvals

**Approvals** is Inactive. The seeded address is `/dms/approvals`. That address has no screen in this version.

## Related pages

- [Document Management System](/modules/document-management/overview)
- [Admin](/modules/document-management/admin)
- [Corporate](/modules/corporate/overview)
- [Full menu](/guide/full-menu)
- [Users and roles](/modules/configuration/users-roles)
