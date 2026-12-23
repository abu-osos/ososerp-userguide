# Calendars, terms, and segments

**Company Configuration** holds working calendars, default terms, and segments. Company records themselves are maintained in [Enterprise Data Management](/modules/edm/enterprise-structure).

## Calendar

Open **Configuration → Company Configuration → Calendar**. The route is `/configurations/calendars`.

### Add a calendar

1. Select **Add Calendar**.
2. Enter Calendar Name, Year, Company, First Day of Week, Weekend Start Date, and Weekend End Date.
3. Select **Save**.

You can open an existing calendar, **Clone** it, or switch to Calendar View.

### Add a holiday

1. Open the calendar.
2. Select **Add Holiday**.
3. Enter Date, Holiday Type, and Description.
4. Save the holiday.

## Default Terms

Open **Default Terms**. The route is `/configurations/default-terms`.

1. Select **Add Term**.
2. Enter Term Name and Description.
3. Select **Save**. Success: **Default Term created successfully**.

If Term Name is empty, the app shows **Please enter term name.**

## Segment

Open **Segment**. The route is `/configurations/segment`.

1. Select **Add Segment**.
2. Enter Segment Code and Description.
3. Mark **Set this as a Master Segment** or **Set this as a Final Segment** when those rules apply. A child segment can point at a Master Segment.
4. Select **Save**. Success: **Segment added successfully.**

If the code is already used, the app shows **Segment code already exists.** Only one master segment is allowed: **Master segment already exists.**

**View Segment Structure** is available at `/configurations/segment/view-segment-structure`.

## Related pages

- [Company and enterprise structure](/modules/edm/enterprise-structure)
- [Configuration](/modules/configuration/overview)
