# Dashboard Configuration

Authors build dashboards in **Configuration → Dashboard Configuration**. End users open published dashboards from the [Dashboard](/modules/dashboard/overview) menu or from a module Insight Hub.

The parent has no landing page. Open a child.

## Dashboard

Open **Dashboard** at `/configurations/dashboard-configuration/dashboard`.

The list shows ID, Name, Description, Tags, Created Date, Created By, and Status.

### Create a dashboard

1. Select **Add Dashboard**.
2. Enter Code, Dashboard Name, Description, and Module. Set Global Mode and Default Filters if needed. Autosave can be turned on when that option is shown.
3. Save the new dashboard, then open the builder.
4. Add widgets. If the canvas is empty, the builder asks you to select a dataset and add widgets.
5. Use **Save as Draft** or **Save & Publish**. Use **Preview dashboard** to check the layout.

You can also **Import** a dashboard. After import, the app says **Dashboard imported as a draft. Rename it, then save or publish.**

Row actions can include View, Favorite, Clone, Unpublish, Archive, Restore, and Delete. Clone appears when dashboard clone is enabled. Share appears when dataset access sharing is enabled; in this environment that share flag is off.

## Dataset

Open **Dataset** at `/configurations/dashboard-configuration/dataset`. Select **Add Dataset**. Enter Dataset Code, Dataset Name, Global Mode, Module, and Data Source Type. Save.

This list is for dashboard datasets. Customization **Dataset** at `/configurations/data-source` is a different page.

## Hierarchy

Open **Hierarchy** at `/configurations/dashboard-configuration/hierarchy`. Select **Add Hierarchy**. Enter Hierarchy Code, Hierarchy Name, Global Mode, Module, and Reference Dataset. Save.

## Filtering

Open **Filtering** at `/configurations/dashboard-configuration/filtering`. Select **Add Filter**. Enter Code, Name, Display Name, Module Scope, and Value Type. Save.

## Data Sources

`/configurations/dashboard-configuration/data-sources` is a **Data Sources** screen with no Dashboard Configuration menu item. Use it only if your role can open that address. Typical actions are **Add**, **Test connection**, and **Save data source**.

## Related pages

- [View and build dashboards](/modules/dashboard/overview)
- [Users and roles](/modules/configuration/users-roles)
- [Configuration](/modules/configuration/overview)
