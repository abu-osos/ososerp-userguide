# Travel Management

**Travel Management** is where teams keep travel masters and policies, raise travel requests, and process travel reimbursement. Open it from **Menu → Corporate → Delivery → Travel Management**.

The module has no landing page. If you open `/trm`, the app redirects to **Travel Masters → Travel Types**. Choose a child page from the menu.

Employees can also raise a travel request from [Self Service](/modules/people/self-service).

## Menu sections

| Section | Pages |
| --- | --- |
| Insight Hub | Seeded menu |
| Travel Masters | Travel Types, Trip Purposes, Travel Service Types, Travel Allowance Types, Destination Tiers, Mileage Rates |
| Travel Policies | Travel policies, per diem, allowances, and employee assignment |
| Travel Request | Raise and review travel requests |
| Travel Reimbursement | Pay approved travel requests through payroll |

You see only the pages your role grants. A user can receive Travel Request without seeing Travel Policies. Set access in [Users and roles](/modules/configuration/users-roles).

## Open a page

1. Select **Menu** in the header, or press **Ctrl+K** / **⌘K**.
2. Filter **Domain** to **Corporate**.
3. Filter **Capability** to **Delivery**.
4. Open **Travel Management**, then a page.

Create Travel Types, Trip Purposes, Travel Allowance Types, and Destination Tiers before you add a Travel Policy. Assign employees to an active policy before they can submit a Travel Request.

## Working in lists

Most Travel Management pages are lists. Use **Search**, **Filter**, **Sort**, **Column Selection**, and **Refresh**. Typical row actions are **View** and **Delete**. Open a row, then use **Edit** on the form. On a form, use **Save** and **Cancel**. Use **Active** / **Inactive** when the form shows that toggle. Use **History** when the header shows it.

Travel Request and Travel Policies use **Save as Draft** and **Submit** on the form header.

## Active menu pages

| Page | Route | What you do |
| --- | --- | --- |
| Insight Hub | `/trm/insight-hub` | Listed in the menu |
| Travel Types | `/trm/travel-masters/travel-types` | Select **Add Travel Type**, then **Save** |
| Trip Purposes | `/trm/travel-masters/trip-purposes` | Select **Add Trip Purpose**, then **Save** |
| Travel Service Types | `/trm/travel-masters/travel-service-types` | Select **Add Travel Service Type**, then **Save** |
| Travel Allowance Types | `/trm/travel-masters/travel-allowance-types` | Select **Add Travel Allowance Type**, then **Save** |
| Destination Tiers | `/trm/travel-masters/destination-tiers` | Select **Add Destination Tiers**, then **Save** |
| Mileage Rates | `/trm/travel-masters/mileage-rates` | Listed in the menu |
| Travel Policies | `/trm/travel-policies` | Select **Add Travel Policy**, then **Submit** |
| Travel Request | `/trm/travel-request` | Select **Add Travel Requests**, then **Submit** |
| Travel Reimbursement | `/trm/travel-reimbursement` | Select pending requests, then process payment |

**Insight Hub** and **Mileage Rates** are listed in the menu and have no screens in this version.

## Insight Hub

**Insight Hub** is listed in the Travel Management menu. That page has no screen in this version. Build dashboards in Dashboard Configuration. See [Dashboards](/modules/dashboard/overview).

## Travel Types

Open **Travel Masters → Travel Types** at `/trm/travel-masters/travel-types`. The breadcrumb is **Travel Types**. The list shows Travel Type Code, Travel Type Name, Category, Requestors, Description, and Status.

### Add a travel type

1. Select **Add Travel Type**.
2. On **Basic information**, fill **Basic Information**: Travel Type Code, Travel Type Name, Travel Category, Travel Icon, Salary Component, and Description.
3. Travel Category can be **Business**, **Training**, or **Other**.
4. On **Applicability**, set **Allowed Requestors**: **Employee**, **Manager on behalf of employee**, and **HR Officer on behalf of employee**. At least one requestor type must be selected.
5. A new travel type starts **Inactive**. Set **Active** when the type should be used.
6. Select **Save**.

Open a row to view the type. Use **Edit**, then **Save**. Use **History** when the header shows it.

Salary Component is required. The hint is **Payroll salary component that this travel type's amounts are posted against.**

## Trip Purposes

Open **Travel Masters → Trip Purposes** at `/trm/travel-masters/trip-purposes`. The breadcrumb is **Trip Purposes**. The list shows Trip Purpose Code, Trip Purpose Name, Linked Travel Types, Required Information, and Status.

### Add a trip purpose

1. Select **Add Trip Purpose**.
2. On **Basic Information**, enter Trip Purpose Code, Trip Purpose Name, and Description.
3. On **Applicability**, select Travel Types. Use **Search all types**, or turn on **All Travel Types**. At least one travel type must be selected.
4. On **Required Information**, select **Add Field** when employees must complete extra fields for this purpose. Field Type can be **Text**, **Dropdown**, or **Date**. Set **Mandatory** when the field is required. Select **Save** on the field dialog.
5. Select **Save**.

If no travel types exist, the Applicability tab says **No travel types available**.

Open a row to view the purpose. Use **Edit**, then **Save**. Required Information fields use **Edit** and **Delete** on the field list.

## Travel Service Types

Open **Travel Masters → Travel Service Types** at `/trm/travel-masters/travel-service-types`. The breadcrumb is **Travel Service Types**. The list shows Travel Service Type Code, Travel Service Type, Description, and Status.

1. Select **Add Travel Service Type**.
2. Fill **Basic Information**: Travel Service Type Code, Travel Service Type, and Description.
3. Select **Save**.

Open a row to view the service type. Use **Edit**, then **Save**.

## Travel Allowance Types

Open **Travel Masters → Travel Allowance Types** at `/trm/travel-masters/travel-allowance-types`. The breadcrumb is **Travel Allowance Types**. The list shows Travel Allowance Code, Allowance Name, Category, Default Calculation Method, Default Frequency, and Status.

### Add an allowance type

1. Select **Add Travel Allowance Type**.
2. Fill **Basic Information**: Travel Allowance Code, Allowance Name, Category, Salary Component, and Description.
3. Category can be **Per Diem**, **Accommodation**, **Meals**, **Transportation**, **Mileage**, or **Other**.
4. Fill **Calculation Configuration**: Default Calculation Method (**Fixed Amount** or **Daily Rate**) and Default Frequency.
5. Default Frequency can be **Per Trip**, **Per Calendar Day**, **Per Working Day**, or **Per Night**. When Default Calculation Method is **Daily Rate**, Default Frequency is **Per Calendar Day**, **Per Working Day**, or **Per Night**.
6. Select **Save**.

Open a row to view the allowance type. Use **Edit**, then **Save**.

## Destination Tiers

Open **Travel Masters → Destination Tiers** at `/trm/travel-masters/destination-tiers`. The breadcrumb is **Destination Tiers**. The list shows Tier Code, Tier Name, Classification, Countries, and Status.

### Add a destination tier

1. Select **Add Destination Tiers**.
2. Fill **Basic Information**: Tier Code, Tier Name, Classification, and Description.
3. Classification can be **Domestic**, **GCC**, **International**, **High Cost International**, **Regional**, or **Custom**.
4. Under **Assigned countries**, select **Assign Countries**. Search, select countries, then **Save**.
5. A new destination tier starts **Inactive**. Set **Active** when the tier should be used.
6. Select **Save**.

Open a row to view the tier. Use **Edit**, then **Save**. Use **History** when the header shows it.

## Mileage Rates

**Mileage Rates** is listed under Travel Masters. That page has no screen in this version.

## Travel Policies

Open **Travel Policies** at `/trm/travel-policies`. The list shows Policy Code, Policy Name, Description, and Status.

Travel Policies use these tabs: **Policy Details**, **Per Diem Rules**, **Allowances Rules**, **Assign Employees**, and **Finalize & Review**. Save the policy before you add Per Diem Rules, Allowances Rules, and employees. Opening another tab from a new policy saves the draft when Policy Details is complete.

### Add a travel policy

1. Select **Add Travel Policy**.
2. On **Policy Details**, fill **Basic Information**: Policy Code, Policy Name, and Description.
3. Select **Save as Draft**. Enter the policy code and name to save the policy as a draft. If you open another tab before the required basic information is complete, the app shows **Please add the required basic information details first.**
4. On **Per Diem Rules**, select **Add Per Diem Rule**. Set Destination Tier(s), Per Diem, Rate (OMR), Travel Type(s), Calculation Method, and Frequency. Select **Save**. Per Diem can be **Daily Allowance**, **Weekly Allowance**, or **Monthly Allowance**. Frequency can be **Per Day**, **Per Week**, **Per Month**, or **Per Year**.
5. On **Allowances Rules**, select **Add Allowance Rule**. Set Destination Tier(s), Allowance Type, Rate (OMR), Travel Type(s), Calculation Method, and Frequency. Select **Save**.
6. On **Assign Employees**, select **Add Employees**. Filter by Department and Position, search by employee code or name, select employees, then save the drawer. The page says **Manually assign specific employees to this policy, in addition to anyone who already qualifies via Destination Tier and Travel Type.**
7. On **Finalize & Review**, review Policy Name, Policy Code, Description, Assigned Employees, Per Diem Rules, and Allowances Rules.
8. Select **Submit**.

If no employees are assigned, the page says **No employees assigned** and **Add employees to define who is covered by this policy**.

Submit needs Policy Details, at least one Per Diem Rule, and at least one Allowance Rule. If those are missing, the app shows **Complete the required details before submitting:** followed by the incomplete tabs.

The review warning is **Review all details carefully. Activating this policy makes it immediately available for travel requests.**

Open a row to view the policy. Use **Edit**, then **Save as Draft** or **Submit**. Use **History** when the header shows it.

## Travel Request

Open **Travel Request** at `/trm/travel-request`. The breadcrumb is **Travel Requests**. The list shows Request Code, Employee, Trip / Purpose, Travel Type, Created Date, Created By, and Status.

Travel Request uses these steps: **Employee**, **Details**, **Itinerary**, and **Allowances**. Use **Next** and **Back** to move between steps. **Submit** stays unavailable until the Allowances step.

### Add a travel request

1. Select **Add Travel Requests**.
2. On **Employee**, use **Select Employee**. Review Employee No., Legal Entity, Department, Manager, and Work Location.
3. If the employee has no active travel policy, the page shows **Employee is not eligible for travel** and **This employee is not assigned to an active travel policy.**
4. Select **Next**.
5. On **Details**, set Travel Type and Trip Purpose. Complete any **Required Information** fields from the Trip Purpose master.
6. Select **Next**.
7. On **Itinerary**, set Destination, Transportation Mode (**Air** or **Land**), Departure Date, and Return Date. Review Total Duration and Total Nights.
8. Select **Next**.
9. On **Allowances**, review Estimated Travel Entitlements, Per Diem, Other Allowances, Total Estimated, Allowance Breakdown, and Applicable Policy.
10. Select **Save as Draft**, or select **Submit**.

**Save as Draft** needs an employee. If you save a draft without an employee, the app shows **Please select an employee before saving as draft.**

**Submit** needs Employee, Details, Itinerary, and Allowances. If those are missing, the app shows **Please complete employee, details, itinerary, and allowances before saving.** If you submit before the last step, the app shows **Please complete all steps before submitting.**

Allowances are estimates. The page says **These amounts are estimates and may change if the trip information, itinerary, or approval conditions change before submission.** If no matching entitlements are found, the page shows **No matching travel policy entitlements were found for this employee, travel type, and destination.**

Open a row to view the request. Use **Edit** while the request is **Draft**. **Delete** is available on a **Draft** request. Use workflow actions when they appear.

## Travel Reimbursement

Open **Travel Reimbursement** at `/trm/travel-reimbursement`. The page shows **Pending Payment**, **Selected Total**, **Reimbursed (MTD)**, and **Requests**.

Use **Pending Reimbursement** and **Process Claims**.

**Pending Reimbursement** shows Request No, Employee, Department, Trip Type, Trip / Purpose, Approved Date, and Amount. Select requests, then use **Process Payment**. Payment Method is **Process through Payroll**. Select the **Pay** button that shows the selected amount in OMR, then **Confirm**. The confirmation title is **Process payment**.

Select Request No to open **Travel Request Details**. The dialog shows Request Details and Travel Lines. Select **Cancel** to close.

**Process Claims** shows Request No, Employee, Department, Trip / Purpose, Approved Date, Process Date, Process By, Amount, Payment Method, Reference, and Status.

After payment, the app shows **Travel reimbursement sent to payroll**. If payment fails, the app shows **Travel reimbursement could not be processed**.

This page has no list **Search** header in this version. Open Request No to review a request.

## Related pages

- [Corporate](/modules/corporate/overview)
- [Full menu](/guide/full-menu)
- [Users and roles](/modules/configuration/users-roles)
- [Enterprise Data Management](/modules/edm/overview)
- [Self Service](/modules/people/self-service)
- [Dashboards](/modules/dashboard/overview)
