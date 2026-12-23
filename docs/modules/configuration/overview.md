# Configuration

**Configuration** is the tenant administration module. Open it from **Menu → Platform → Administration → Configuration**.

Configuration has no home page. Select a child page. The breadcrumb is **Configuration**.

## Menu groups

| Group | Pages |
| --- | --- |
| Tenant | **Tenant Configuration**, **Subscription** |
| Users & Permissions | **Users**, **Roles** |
| Company Configuration | **Calendar**, **Default Terms**, **Segment** |
| System Settings | **General**, **Emails & Notifications**, **Schedule Jobs**, **Localization**, **Layout Builder**, **Configuration Management** |
| Customizations | Navigator, Appearance Designer, Document Type, and related builders |
| Workflow & Automation | Workflows, actions, groups, statuses, Automation |
| Logs | **Activity Log**, **Access Log** |
| Other | **Integration**, **Survey**, **Dashboard Configuration**, **Template Builder** when that flag is on |

Live **Company** master data is in [Enterprise Data Management](/modules/edm/enterprise-structure), at `/edm/companies`. The old Configuration **Company** menu item is hidden.

**Platform Calendar** is listed in the menu seed but has no screen in this version. **Integration Configuration → Applications** also has no screen.

## Typical admin path

<ol class="step-list">
  <li>Review <a href="/modules/configuration/tenant-subscription">Tenant Configuration</a> and the license.</li>
  <li>Create <a href="/modules/edm/enterprise-structure">companies</a> if you need more than the first-time default company.</li>
  <li>Add <a href="/modules/configuration/users-roles">users and roles</a>.</li>
  <li>Set calendars, system settings, and workflows as the tenant needs them.</li>
</ol>

First-time license and default company screens stay in [First-time setup](/guide/first-time-setup). After setup, change the license from Tenant Configuration.

## Related pages

- [Platform](/modules/platform/overview)
- [Users and roles](/modules/configuration/users-roles)
- [Dashboard Configuration](/modules/configuration/dashboard-configuration)
