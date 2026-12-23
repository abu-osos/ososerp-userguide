# Operations

This page covers Route Management, Request, Contacts, Inspections, Incidents, and Watch. Open Fleet Management from **Menu → Corporate → Delivery → Fleet Management**. Lists use **Search**, **Filter**, **Sort**, **Column Selection**, and **Refresh**. Open a row to view it. Use **Edit**, then **Save**.

## Route Management

**Route Management** is a menu group. It has no landing page. These pages appear when **Route Management** is on in [System Settings](/modules/fleet-management/overview). If the feature is off, the app shows **This feature is not enabled.**

| Page | Route | Add | Main fields |
| --- | --- | --- | --- |
| Check Point Master | `/fleet/route-management/check-point-master` | **Add** | Name, Secondary Name, Latitude, Longitude, Address |
| Route Master | `/fleet/route-management/route-master` | **Add** | Route Code, Name, Secondary Name, Description |
| Ride Master | `/fleet/route-management/ride-master` | **Add** | Ride Code, Title, Route, From Date, To Date, Department |

The menu title is **Check Point Master**. The breadcrumb is **Checkpoint Master**. Create checkpoints before you add a route.

### Add a checkpoint

1. Open **Check Point Master**.
2. Select **Add**. The breadcrumb is **New Checkpoint**.
3. On **Details**, enter Name, Secondary Name, Latitude, Longitude, and Address.
4. If Google Maps is available, double-click the map or drag the marker. If the map is unavailable, the form shows **Google Maps is not configured. Enter the latitude and longitude manually.**
5. Select **Save**.

### Add a route

1. Open **Route Master**.
2. Select **Add**. The breadcrumb is **New Route**.
3. On **Details**, enter Name, Secondary Name, and Description. Route Code is filled by the system after save.
4. On **Checkpoints**, select **Add Checkpoint** or **Add Predefined Check Points**. Set Checkpoint, Arrival Time, and Departure Time. Use **Remove** to drop a stop.
5. Select **Save**.

If the route has no stop, the app shows **No checkpoints added. Add at least one checkpoint to build the route.**

### Add a ride

1. Open **Ride Master**.
2. Select **Add**. The breadcrumb is **New Ride**.
3. On **Ride Details**, enter Title. Choose Route Selection. Set Period, Duration, From Date, From Time, To Date, To Time, Request Department, Requested By, Requested For, and Reservation Type (**Temporary** or **Permanent**).
4. Turn on **Is Recurring** when needed, then select **Add Recurring Ride**. On **Recurring Ride**, set Start, End, Repeat Every (**Day** or **Week**), then **Save**.
5. On **Vehicle Details**, select **Add Vehicle**. On **Operator Details**, select **Add Operator**.
6. Select **Save as Draft**, or **Save for Approval**.

## Request

Open **Request** at `/fleet/request`. The list shows Request Code, Title, Policy Type, Request Reference Number, Period, Duration, From Date, To Date, Request Date, Department, Requested For, Requested By, Source, Is Converted, Vehicle Code / Name, and Status.

### Add a request

1. Select **Add**. The breadcrumb is **New Request**.
2. On **Request Details**, enter Title and Request Reference Number. Choose Request Department, Request By, Request For, Source, Reservation Type (**Temporary** or **Permanent**), and Policy Type.
3. Set Period (**Hour**, **Day**, **Week**, **Month**, or **Year**), Duration, From Date, From Time, To Date, To Time, and Comments.
4. Turn on **Is Recurring** when needed, then select **Add Recurring Request**.
5. On **Vehicle**, select **Add Vehicle**. On **Operator**, select **Add Operator**.
6. Select **Save as Draft**, or **Submit**.

Status can be **Draft**, **Pending**, **Approved**, **Rejected**, **Refer Back**, **Started**, **Completed**, or **Cancelled**. On the list, use **Map to Assignment** when that action appears. The dialog is **Map to Assignment**: **Are you sure you want to map this request to an assignment?** A successful map shows **Request mapped to assignment successfully**.

## Contacts

**Contacts** is a menu group. It has no landing page.

| Page | Route | Add | Main fields |
| --- | --- | --- | --- |
| Contacts | `/fleet/contacts` | **Add** when Manual Contact Addition is on | Driver Code, First Name, Last Name, Email, Mobile Phone Number, Classification |
| Operator Unavailability | `/fleet/contacts/operator-unavailability` | **Add** | Name, Department, Start Date, End Date, Comment |

### Add a contact

1. Open **Contacts** at `/fleet/contacts`.
2. Select **Add**. The breadcrumb is **New Contact**.
3. On **Basic Details**, enter First Name, Middle Name, Last Name, Secondary Name, Driver Code, Driver Reference ID, Job Title, Department, ID Number, ID Issue Date, ID Expiry Date, Start Date, Leave Date, and Date of Birth.
4. Turn on **Operator** and **Employee** as needed. Select at least one classification.
5. On **Contact Information**, enter Mobile Phone Number and Email. Fill **Address**.
6. On **Personal Details**, fill **License Details** for operators: License Number, License Issue Date, License Expiry Date, License Class, License State / Province / Region, Driver Type, and Driver Category.
7. Select **Save**.

When **Manual Contact Addition** is off, this list has no add button. The app can show **Contacts are managed through ERP.** If status is locked, the app shows **Status is managed through ERP and cannot be changed.**

### Add operator unavailability

1. Open **Operator Unavailability** at `/fleet/contacts/operator-unavailability`.
2. Select **Add**. The breadcrumb is **New Operator Unavailability**.
3. On **Operator Unavailability Details**, choose Operator. Set Start Date, End Date, and Comment.
4. Select **Save**.

## Inspections

Open **Inspections** at `/fleet/inspections`. This page appears when **Inspections** is on in [System Settings](/modules/fleet-management/overview). If the feature is off, the app shows **This feature is not enabled.**

Create an [Inspection Checklist](/modules/fleet-management/masters) before you complete a checklist on an inspection.

1. Select **Add**. The breadcrumb is **New Inspection**.
2. On **Details**, set Inspection Category: **Vehicle**, **Operator**, or **Assignment**. Choose Vehicle, Assignment, or Operator for that category. Choose Inspection Checklist.
3. Enter Duration, Location, Comment, and Recommendation.
4. Open **Inspection Checklist** when the form shows it, complete the questions, then **Save**.
5. Select **Save**.

The list shows Inspection Code, Category, Category Name, Location, Comment, Inspection Date, and Status.

## Incidents

**Incidents** is a menu group. If you open `/fleet/incidents`, the app redirects to **Incident List**.

| Page | Route | Add | Main fields |
| --- | --- | --- | --- |
| Incident List | `/fleet/incidents/list` | **Add** | Incident Code, Type, Subject, Vehicle, Assignment, Operator, Status |
| Corrective Tasks | `/fleet/incidents/corrective-tasks` | No add button | Incident Code, Action Title, Target Date, Action, Priority |

### Add an incident

1. Open **Incident List**.
2. Select **Add**. The breadcrumb is **New Incident**.
3. On **Incident Details**, set Type: **General** or **Maintenance**. Enter Subject. Choose Vehicle, Assignment, and Operator. Enter Incident Details.
4. Select **Save As Draft**, or **Submit**.
5. After the incident is open, use workflow actions **Open**, **In Progress**, **Hold**, **Close**, and **Cancel** when they appear.
6. On **Corrective Actions**, select **Add Corrective Action**. Enter Employee, Action Title, Target Date, Action Required, Action, Priority (**High**, **Medium**, or **Low**), and Attachments.

Status can be **Draft**, **Approved**, **Open**, **In Progress**, **Hold**, **Closed**, or **Cancelled**. Use **Add Attachment** when the form shows it.

### Corrective Tasks

Open **Corrective Tasks** at `/fleet/incidents/corrective-tasks`. This list has no add button. Open a row, or use **View**. The dialog is **Corrective Task**. Review Action Title, Target Date, Action, Priority, and Employee Attachments. Add corrective actions from the incident.

## Watch

Open **Watch** at `/fleet/watch`. This list has no add button. The list shows Document Code, Document Type, and Watched On.

Document Type can be **Vehicle Assignment**, **Request**, **Ride**, **Vehicle**, **Contact**, or **Maintenance**.

1. Use **Search**, **Filter**, **Sort**, **Column Selection**, and **Refresh**.
2. Select **View** to open a watched Contact or Vehicle Assignment. **View** for Vehicle uses `/fleet/vehicles/:id`. The vehicle screen is `/fleet/vehicle/:id`.
3. Select **Remove from Watch** to drop the row.

If **View** cannot open the document, the app shows **This document type can't be opened from Watch yet**. That message appears for Request, Ride, and Maintenance. Open a Vehicle from [Vehicle List](/modules/fleet-management/vehicles) when Watch View does not open it.

## Related pages

- [Fleet Management](/modules/fleet-management/overview)
- [Vehicles](/modules/fleet-management/vehicles)
- [Masters](/modules/fleet-management/masters)
- [Reports](/modules/fleet-management/reports)
