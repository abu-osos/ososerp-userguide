# Company and enterprise structure

These pages define the organizations and units that the rest of OSOS ERP uses. **Company** and **Department Master** stay available when `edmNewMenus` is off. The other structure pages appear when that flag is on.

The first company of a new tenant is created during [First-time setup](/guide/first-time-setup). Later companies are added here.

## Company

Open **Enterprise Data Management → Company**. The route is `/edm/companies`.

1. Select **Add Company**.
2. Enter Company Code and Company Name, plus country and parent company when the company belongs to a group.
3. Set Group Of Companies, VAT, and sharing options if the form shows them.
4. Select **Save**.

List columns include Name, Parent Company, Country, Company Code, Email, Phone Number, Timezone, and Status.

The header company switcher uses these companies. See [Switch company](/guide/switch-company).

Data Translation for a company opens at `/configurations/data-translation` from the company screens. It is not a Configuration menu item.

## Department Master

Open **Department Master**. The route is `/edm/department-master`.

1. Select **Add Department**.
2. Enter Department Code, Department Name, Parent Department, Manager (HOD), and Description.
3. Select **Save**.

The list can show Department Hierarchy Structure.

## Business Unit

Route: `/edm/business-unit`. Select **Add Business Unit**. Enter Code, Name, and Email.

## Finance Centre

Route: `/edm/finance-centre`. Select **Add Finance Centre**. Enter Code, Name, Short Code, Type, and Description.

## Branch Master

Route: `/edm/branch-master`. Select **Add Branch**. Enter Branch Code, Branch Name, Short Code, Branch Manager/Contact Person, Location, Email, and Contact Number.

## Legal Entity

Route: `/edm/legal-entity`. Select **Add Legal Entity**. Enter Code, Name, and CR Number.

## Related pages

- [First-time setup](/guide/first-time-setup)
- [Switch company](/guide/switch-company)
- [Calendars, terms, and segments](/modules/configuration/company-setup)
- [Working with masters](/modules/edm/working-with-masters)
