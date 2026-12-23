# Reports

**Reports** holds native fleet lists. Open it from **Menu → Corporate → Delivery → Fleet Management → Reports**.

The group has no landing page. If you open `/fleet/reports`, choose a child page from the menu.

These lists have no add button. Use **Search**, **Filter**, **Sort**, **Column Selection**, and **Refresh**. Use **Export** to download the list. PDF export is available on these report lists.

**Reports** has 11 children in the menu seed.

The menu title is **Contact Summary**. The page title is **Contact Report**. The menu title is **Meter History Reports**. The page title is **Meter History Report**. The menu title is **Depreciation Register Monthly Report**. The page title is **Depreciation Register Monthly**. The menu title is **Depreciation Category Summary Report**. The page title is **Depreciation Category Summary**.

## Report pages

| Page | Route | What you see |
| --- | --- | --- |
| Vehicle Summary | `/fleet/reports/vehicle-summary` | Vehicle Code, Reference, Name, Plate, Vehicle Type, Vehicle Category, Vehicle Class, VIN, Status, Year, Make, Model, Body Type, Color, Ownership, Source |
| Vehicle Summary & Insurance | `/fleet/reports/vehicle-summary-insurance` | Listed in the menu |
| Assignment Summary | `/fleet/reports/assignment-summary` | Assignment Code, Period, Duration, From Date, To Date, Status, Department, Requested By, Request For, Source |
| Assignment Details | `/fleet/reports/assignment-details` | Assignment, Code & Name, Plate # / License #, Assign Operator / Vehicle, Actual Start Date / Time, Actual End Date / Time, Status, Comments |
| Contact Summary | `/fleet/reports/contact-summary` | Driver Code, Reference #, First Name, Last Name, Job Title, Mobile, Email, Status, Department, Source, Company |
| Fuel History Reports | `/fleet/reports/fuel-history` | Vehicle Code - Name, Current Odometer, Last Odometer, Refueled Date, Fuel Type, Usage, Consumption l/100KM |
| Meter History Reports | `/fleet/reports/meter-history` | Assignment, Vehicle, Odometer Date, Out Odometer, In Odometer, Usage, Consumption l/100KM |
| Operator Summary | `/fleet/reports/operator-summary` | Operator Code, Reference #, Name, Operator Type, Operator Category, Mobile #, License #, Status |
| Depreciation Register Monthly Report | `/fleet/reports/depreciation-register-monthly` | Asset Code, Asset Description, Asset Category, Source, monthly amounts |
| Depreciation Detail Summary Report | `/fleet/reports/depreciation-detail-summary` | Asset Code, Asset Description, Cost Amount, Depreciation Percentage(%), Opening Depreciation, Current Year Depreciation |
| Depreciation Category Summary Report | `/fleet/reports/depreciation-category-summary` | Asset Category, Source, Cost Amount, Current Year Depreciation, Accumulated Depreciation, Net Book Value |

## Open a report

1. Open the report from **Reports**.
2. Use **Search**, **Filter**, **Sort**, **Column Selection**, and **Refresh**.
3. On depreciation reports, set **Year** or **Month** when those filters appear.
4. Use **Export**.

Enter vehicle, assignment, contact, fuel, and meter records on [Vehicles](/modules/fleet-management/vehicles) and [Operations](/modules/fleet-management/operations). Keep registration and insurance on the vehicle. Review remaining duration on [Vehicle Registration & Insurance](/modules/fleet-management/masters).

## Menus with no screen

**Vehicle Summary & Insurance** is listed at `/fleet/reports/vehicle-summary-insurance` and has no screen in this version.

## Related pages

- [Fleet Management](/modules/fleet-management/overview)
- [Vehicles](/modules/fleet-management/vehicles)
- [Operations](/modules/fleet-management/operations)
- [Masters](/modules/fleet-management/masters)
- [Corporate](/modules/corporate/overview)
- [Full menu](/guide/full-menu)
