# Users and roles

Administrators add people in **Users**, then grant access in **Roles**. Both pages are under **Configuration → Users & Permissions**.

## Users

Open **Users**. The route is `/configurations/users`. The list includes User Name, Email, Full Name, User Type, and Status.

### Add a user

1. Select **Add User**.
2. If directory import is available, choose **Add New User** or **Import Directory Users**, then **Continue**.
3. Fill **Basic Information**: User Name, Email, Title, Full Name, User Type, Language, Timezone, Company Name.
4. Fill **More Information** if needed: Gender, Mobile No, Birth Date.
5. Select **Save**.

On success the app shows **User added successfully**.

If the license user limit is reached, you cannot add more users. Update the license from [Tenant Configuration](/modules/configuration/tenant-subscription).

### Import directory users

When LDAP is integrated, **Add User** can open import. Select directory users, review Language, Time Zone, Company, and User Type, then **Save**.

Use **Sync** on the list to refresh directory users.

### View, edit, and password

- Open a row to view the user. The view can include **Roles**.
- Edit the profile, then **Save**. Success: **User updated successfully**.
- Use **Change Password** from the list when you need to set a password for that user.
- Use **Active** / **Inactive** on the form.

## Roles

Open **Roles**. The route is `/configurations/roles`.

### Create a role

1. Select **Add Role**.
2. Enter Role ID, Role Name, User Type, and Remark.
3. Turn on **Global Role** if the role applies to every company. The tooltip is **Set this as a Global Role for the companies**.
4. If the role is not global, assign a Company.
5. Select **Save**. Success: **Role created successfully.**

### Grant access

On the role editor, use the tabs:

| Tab | What you grant |
| --- | --- |
| Modules | Menu access and grants such as Read, Create, Edit, Delete, Print, Export, Execute, Share, All |
| Users | People who have this role. Use **Add User** |
| Companies | Companies for a non-global role. Use **Add Company** |
| Report | Report grants |
| Dataset | Dataset grants |
| Dashboard | Dashboard grants |

Search with **Search By Keyword** where the tab offers it.

A clerk can receive a single Configuration page, such as Activity Log, without seeing Users.

## Related pages

- [My account](/guide/my-account)
- [Configuration](/modules/configuration/overview)
- [Dashboard](/modules/dashboard/overview)
