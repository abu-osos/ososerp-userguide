# View and build dashboards

OSOS ERP has two dashboard entry points: the **Dashboard** menu for opening dashboards, and **Dashboard Configuration** for authors.

## Open the Dashboard menu

1. Open **Menu**.
2. Filter **Platform → Administration**.
3. Select **Dashboard**.

The seeded menu address is `/configurations/dashboard`. The working list is **Configuration → Dashboard Configuration → Dashboard** at `/configurations/dashboard-configuration/dashboard`. If the top-level Dashboard item does not open a page, use Dashboard Configuration, or open a published dashboard from a module Insight Hub or Dashboard Hub.

Any signed-in user can be allowed to open Dashboard. Building still needs Configuration grants.

## View a published dashboard

1. Open the dashboard from the list, or from a module dashboard hub.
2. If filters are assigned, use **Toggle Filters**.
3. Set each filter. Period filters can use **Relative**, **Fixed range**, or **Use this range**, with **From** and **To**.
4. Select **Apply**, or **Reset**.
5. Select **Back** to return.

If the dashboard has no widgets, the viewer shows **No widgets configured for this dashboard**.

On a module hub, switch dashboard tabs. A default dashboard can show a star. A shared dashboard can show a group icon when sharing is enabled.

## Build, publish, and share

Authors work in [Dashboard Configuration](/modules/configuration/dashboard-configuration):

- Create with **Add Dashboard** or **Import**
- Prepare Dataset, Hierarchy, and Filtering first when the dashboard needs them
- **Save as Draft** while you work
- **Save & Publish** when viewers should see it
- **Clone** when clone is enabled
- **Share** when dataset access sharing is enabled. In this environment sharing is off, so Share may not appear
- Grant dashboard access on the role **Dashboard** tab. See [Users and roles](/modules/configuration/users-roles)

Unpublish, Archive, and Restore are list actions for authors who can manage the dashboard.

## Related pages

- [Dashboard Configuration](/modules/configuration/dashboard-configuration)
- [Users and roles](/modules/configuration/users-roles)
- [Platform](/modules/platform/overview)
