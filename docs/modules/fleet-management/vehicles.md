# Vehicles

**Vehicle** is where teams keep fleet vehicles and the day-to-day records that follow each vehicle. Open it from **Menu → Corporate → Delivery → Fleet Management → Vehicle**.

The group has no landing page. Lists use **Search**, **Filter**, **Sort**, **Column Selection**, and **Refresh**. Open a row to view it. Use **Edit**, then **Save**.

The menu title is **Vehicle List**. The breadcrumb is **Vehicles**. The menu title is **Fuel Card**. The breadcrumb is **Fuel Cards**. The menu title is **Vehicle Assignment**. The breadcrumb is **Vehicle Assignments**. The menu title is **Vehicle Accessories/Equipment**. The breadcrumb is **Vehicle Accessories**.

## Vehicle pages

| Page | Route | Add | Main fields |
| --- | --- | --- | --- |
| Vehicle List | `/fleet/vehicle/list` | **Add** when Manual Vehicle Addition is on | Vehicle Code, Vehicle Name, Type, Make, Model, Year, License Plate, Source, VIN / SN |
| Fuel Card | `/fleet/vehicle/fuel-card` | **Add** | Fuel Card No, Fuel Merchant, Max Volume Allowed, Volume Type, Max Amount Allowed |
| Vehicle Maintenance | `/fleet/vehicle/maintenance` | No add button | Vehicle, Maintenance ID, Description, Start Date, End Date, Status |
| Vehicle Unavailability | `/fleet/vehicle/unavailability` | No add button | Vehicle Code, Vehicle Name, From Date, To Date, Maintenance Code |
| Vehicle Assignment | `/fleet/vehicle/assignment` | **Add** | Assignment Code, Title, Department, From Date, To Date, Requested For |
| Meter History | `/fleet/vehicle/meter-history` | **Add** | Meter History Code, Vehicle, Assignment, Out Current Odometer, In Current Odometer |
| Traffic Violation | `/fleet/vehicle/traffic-violation` | **Add** | Traffic Violation Code, Vehicle, Offense Number, Offense Date, Amount |
| Expenses History | `/fleet/vehicle/expenses-history` | **Add** | Expense Code, Title, Vehicle Code - Name, Total Amount |
| Fuel History | `/fleet/vehicle/fuel-history` | **Add** | Fuel History Code, Vehicle, Refueled Date, Meter Entry, Refueled Volume |
| Vehicle Accessories/Equipment | `/fleet/vehicle/accessories-equipment` | **Add** | Accessory Code, Vehicle, Accessory Name, Secondary Name |

Fuel Card appears when **Fuel Card** is on in [System Settings](/modules/fleet-management/overview). Traffic Violation appears when **Traffic Violations** is on. If the feature is off, the app shows **This feature is not enabled.**

## Vehicle List

Open **Vehicle List** at `/fleet/vehicle/list`. The list shows Vehicle Code, Vehicle Name, IVMS No, Year, Make, Model, VIN, Type, License Plate, Source, Availability, and Active Status.

When **Manual Vehicle Addition** is off, this list has no add button. Opening a new vehicle then shows **This feature is not enabled.**

### Add a vehicle

1. Open **Vehicle List**.
2. Select **Add**. The breadcrumb is **New Vehicle**.
3. On **Details**, fill **Identification**: Vehicle Code, Vehicle Name, Type, Make, Model, Year, License Plate, Source, and VIN / SN.
4. Fill **Classification** and **Additional Details** when needed: Vehicle Category, Vehicle Class, Ownership, Color, Body Type, and Description.
5. Use **Vehicle Registration**, **Insurance**, **Specifications**, and **Settings** for Registration Number, Insurance Policy No, Brake System, Fuel Type, Primary Meter, and Fuel Unit.
6. Select **Save**.

On **Settings**, Primary Meter can be **Kilometers** or **Miles**. Fuel Unit can be **Liters**, **Gallons (US)**, or **Gallons (UK)**.

### Open a vehicle

Open a row, or use **View**. Use **Details**, **Vehicle Registration**, **Insurance**, **Specifications**, and **Settings**. Use **Edit**, then **Save**.

## Fuel Card

Open **Fuel Card** at `/fleet/vehicle/fuel-card`.

1. Select **Add**. The breadcrumb is **New Fuel Card**.
2. On **Details**, enter Fuel Card No. Choose Fuel Merchant. Set Max Volume Allowed, Volume Type (**Per Day** or **Monthly**), Max Amount Allowed, and Comments.
3. Choose Vehicle Code / Name when you assign the card. Turn on **Active** when the record should stay available. The hint is **Make this record available in the system**.
4. Select **Save**.

## Vehicle Maintenance

Open **Vehicle Maintenance** at `/fleet/vehicle/maintenance`. Use **Search**, **Date Range**, and **Vehicle**. **All Vehicles** shows every vehicle.

The list shows Vehicle, Maintenance ID, Description, Start Date, End Date, Odometer Reading, Main Type, Sub Type, Location, Priority, and Status. This list has no add button.

## Vehicle Unavailability

Open **Vehicle Unavailability** at `/fleet/vehicle/unavailability`. Switch **List** or **Calendar**.

The list shows Vehicle Code, Vehicle Name, From Date, To Date, Maintenance Code, and Status. This list has no add button. Open a row, or use **View**, then **Edit** and **Save** when the record allows it. Fields are Vehicle, Maintenance Code, From Date, To Date, and Description.

## Vehicle Assignment

Open **Vehicle Assignment** at `/fleet/vehicle/assignment`. Switch **List view** or **Calendar view**. Calendar categories are **Assignments**, **Vehicle Assignments**, and **Operator Assignments**.

### Add an assignment

1. Select **Add**. The breadcrumb is **New Vehicle Assignment**.
2. On **Assignment Details**, enter Title. Choose Department, Requested By, Requested For, Source, and Reservation Type (**Temporary** or **Permanent**).
3. Set Period Type (**Hour**, **Day**, **Week**, **Month**, or **Year**), Duration, From Date, From Time, To Date, and To Time. Enter From Location, To Location, and Additional Note. Turn on **Driver Required** when needed.
4. On **Vehicle Details**, select **Add Vehicle**. On **Operator Details**, select **Add Operator**.
5. Select **Save**.

Assignment Status can be **Draft**, **Pending**, **Refer Back**, **Approved**, **Rejected**, **Started**, **Cancelled**, **Completed**, or **Ended**. Use workflow actions when they appear. If plates are missing, the app shows **Plates are not available for the selected vehicle**.

## Meter History

Open **Meter History** at `/fleet/vehicle/meter-history`.

1. Select **Add**. The breadcrumb is **New Meter Entry**.
2. Choose Vehicle, Assignment, and Contact.
3. On **Out Entry**, enter Current Odometer, Odometer Date, Range, and Source (**Manual** or **Automated**). Fill **In Entry** the same way.
4. Select **Save**.

If the in reading is too low, the app shows **In odometer should be greater than out odometer**.

## Traffic Violation

Open **Traffic Violation** at `/fleet/vehicle/traffic-violation`.

1. Select **Add**. The breadcrumb is **New Traffic Violation**.
2. On **Details**, choose Vehicle and Vehicle Plate. Enter Offense Number, Offense Date, Offense Time, Offense Location, Amount (OMR), Offence ID, and Comment.
3. On **Culprit**, set Ignition Key and The Culprit. Turn on **Enter ignition key manually** to type those values.
4. Select **Save**.

## Expenses History

Open **Expenses History** at `/fleet/vehicle/expenses-history`.

1. Select **Add**. The breadcrumb is **New Expense Entry**.
2. On **Details**, enter Title. Choose Vehicle, Assignment, Contact, and Currency. The form shows Total Amount. Enter Description.
3. On **Expenses**, select **Add Values**. Set Expense Type and Amount. Attach Documents. Use **Remove** to drop a row.
4. Select **Save**.

## Fuel History

Open **Fuel History** at `/fleet/vehicle/fuel-history`.

1. Select **Add**. The breadcrumb is **New Fuel History**.
2. Choose Vehicle. Set Odometer Unit, Fuel Unit, Fuel Type, and Operator.
3. Enter Refueled Date, Refueled Time, Meter Entry, Refueled Volume, Amount (OMR), and Source (**Manual** or **Automated**). Choose Fuel Card No when Fuel Card is on.
4. Select **Save**.

## Vehicle Accessories/Equipment

Open **Vehicle Accessories/Equipment** at `/fleet/vehicle/accessories-equipment`.

1. Select **Add**. The breadcrumb is **New Vehicle Accessory**.
2. Choose Vehicle. Enter Accessory Name, Secondary Name, Category, Description, and Comments.
3. Select **Save**.

## Related pages

- [Fleet Management](/modules/fleet-management/overview)
- [Operations](/modules/fleet-management/operations)
- [Masters](/modules/fleet-management/masters)
- [Reports](/modules/fleet-management/reports)
