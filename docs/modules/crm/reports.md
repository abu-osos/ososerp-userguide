# Reports

**Reports** holds CRM lists you can search, filter, sort, and export. Open **Menu → Corporate → Service → CRM → Reports**. **Reports** is a group. It has no landing page.

Hidden group menus **Inquiry Reports**, **Lead Report**, **Account and Contact Report**, **Deal Report**, **Campaign Reports**, and **Email Reports** stay out of the menu. The report pages below are listed under **Reports**.

Each report is a list. Use **Search**, **Filter**, **Sort**, **Column Selection**, and export when the header shows export. These lists have no add button.

## Inquiry reports

| Page | Route | Main columns |
| --- | --- | --- |
| Inquiry By Status | `/crm/reports/inquiry-reports/inquiry-status` | Inquiry Status, Full Name, First Name, Last Name, Inquiry Source, Street, City, State, Country, Zip Code |
| Today Inquiry | `/crm/reports/inquiry-reports/today-inquiry` | Full Name, First Name, Last Name, Inquiry Source, Email, Phone |
| Inquiry By Source | `/crm/reports/inquiry-reports/inquiry-source` | Inquiry Source, Full Name, First Name, Last Name, Email, Created Time |
| Inquiry By Industry | `/crm/reports/inquiry-reports/inquiry-industry` | Industry, Full Name, First Name, Last Name, Created Time, Email, Phone |
| Converted Inquiry | `/crm/reports/inquiry-reports/inquiry-converted` | Full Name, First Name, Last Name, Lead Source, Lead Owner, Street, City, State, Country, Zip Code, Annual Revenue |

## Lead reports

| Page | Route | Main columns |
| --- | --- | --- |
| Lead By Status | `/crm/reports/lead-reports/lead-status` | Lead Status, Full Name, First Name, Last Name, Lead Source, Lead Owner, Street, City, State, Country, Zip Code, Annual Revenue |
| Today Leads | `/crm/reports/lead-reports/today-leads` | Full Name, First Name, Last Name, Lead Source, Email, Phone |
| Leads By Source | `/crm/reports/lead-reports/lead-source` | Lead Source, Full Name, First Name, Last Name, Lead Owner, Email, Created Date |
| Leads By Ownership | `/crm/reports/lead-reports/lead-ownership` | Lead Owner, Full Name, First Name, Last Name, Created Date, Email, Phone |
| Leads By Industry | `/crm/reports/lead-reports/leadindustry` | Industry, Full Name, First Name, Last Name, Created Date, Email, Phone |
| Converted Leads | `/crm/reports/lead-reports/converted-leads` | Full Name, First Name, Last Name, Lead Source, Lead Owner, Street, City, State, Country, Zip Code, Annual Revenue |

The menu title is **Converted Leads** with a trailing space. The page title is **Converted Leads**. Some lead report page titles use **Lead By Source**, **Lead By Ownership**, and **Lead By Industry**.

## Account and contact reports

| Page | Route | What you review |
| --- | --- | --- |
| Key Accounts | `/crm/reports/account-andContact-reports/key-accounts-list-reports` | Account Name, Deal Name, Stage, Amount, Closing Date |
| Account By Industry | `/crm/reports/account-andContact-reports/accounts-by-industry-reports` | Industry, Account Name, Annual Revenue, Rating |
| Contact Mailing List | `/crm/reports/account-andContact-reports/contact-mailing-list-reports` | Full Name, Phone, Email, Mailing Street, Mailing City, Mailing State, Mailing Country, Mailing Zip |

The menu title is **Account By Industry**. The page title is **Accounts By Industry**.

## Deal reports

| Page | Route | Main columns |
| --- | --- | --- |
| Open Deal | `/crm/reports/deal-reports/open-deals` | Deal Name, Account Name, Deal Owner, Closing Date, Stage, Amount |
| Today's Sales | `/crm/reports/deal-reports/todays-sales` | Deal Name, Account Name, Deal Owner, Lead Source, Sum of Amount |
| Stage Vs Deal Type | `/crm/reports/deal-reports/stag-vs-deal-type` | Stage, Existing Business Row Count, Existing Business Sum of Amount, New Business Row Count, New Business Sum of Amount, Grand Total Row Count, Grand Total Sum of Amount |
| Sales Person's Performance | `/crm/reports/deal-reports/salespersons-performance` | Deal Owner, Deal Name, Account Name, Annual Revenue, Amount |
| Sales By Lead Source | `/crm/reports/deal-reports/sales-by-leadSource` | Lead Source, Deal Name, Account Name, Closing Date, Stage, Sum of Amount |
| Sales This Month | `/crm/reports/deal-reports/sales-this-month` | Deal Name, Account Name, Deal Owner, Closing Date, Created Time, Sum of Amount |
| Pipeline By Stage | `/crm/reports/deal-reports/pipeline-by-stage` | Stage, Account Name, Deal Name, Closing Date, Probability (%), Sum of Amount |
| Pipeline By Probability | `/crm/reports/deal-reports/pipeline-by-probability` | Probability (%), Account Name, Deal Name, Closing Date, Stage, Lead Source |
| Lost Deals | `/crm/reports/deal-reports/lost-deals` | Deal Name, Account Name, Deal Owner, Lead Source, Created Time |
| Deals By Type | `/crm/reports/deal-reports/deals-by-type` | Type, Deal Name, Account Name, Deal Owner, Closing Date, Stage, Probability (%), Lead Source |
| Deals Closing This Month | `/crm/reports/deal-reports/deals-closing-this-month` | Deal Name, Account Name, Deal Owner, Stage, Probability (%), Closing Date |

Some deal report page titles use **Open Deals**, **Stage vs Deal Type**, **Salespersons Performance**, **Sales by Lead Source**, **Pipeline by Stage**, **Pipeline by Probability**, and **Deals by Type**.

## Campaign reports

| Page | Route | What you review |
| --- | --- | --- |
| Campaign Leads | `/crm/reports/campaign-reports/campaign-leads-reports` | Campaign Name, Status, Start Date, End Date, Full Name, First Name, Last Name |
| Campaign Revenue | `/crm/reports/campaign-reports/campaign-revenue-reports` | Campaign Name, Status, Start Date, End Date, Deal Name, Stage |

## Email reports

| Page | Route | Main columns |
| --- | --- | --- |
| Top 10 Users | `/crm/reports/email-reports/top-ten-users-report` | User, Sent, Scheduled, Canceled, Failed, Draft |
| Sent Email Status | `/crm/reports/email-reports/sent-email-status` | Sent To, Subject, Sent On, Module |

## Run a report

1. Open the report from **Reports**.
2. Use **Search** or **Filter**.
3. Use **Sort** and **Column Selection** if you need a different layout.
4. Export when the list header offers export.

Day-to-day records stay on [Pipeline](/modules/crm/pipeline) and [Activities](/modules/crm/activities).

## Custom Data Sources

**Configurations** is a menu group. In this environment the only active Configurations page is **Custom Data Sources**.

Open **Custom Data Sources** at `/crm/configurations/custom-data-sources`. The list shows Name, Secondary Name, and Status.

### Add a custom data source

1. Select **Add Custom Data Source**.
2. Fill **Basic Information**: Name and Secondary Name.
3. Select **Save**.
4. Open the row with **View**. The dialog is **Custom Data Source Hierarchy**.
5. Select **Edit**, then **Data Categories**.
6. Add categories, sub categories, and classifications with **Add Data Categories**, **Add Sub Data Categories**, and **Add Data Classifications**.
7. Select **View** to leave edit mode, then close the dialog.

Use **Active** / **Inactive** on the record when the form shows that toggle. Custom Field Master uses these lists when Data Type is **List**. See [Master and administration](/modules/crm/masters-admin).

## Hidden Configurations menus

These Configurations menus are hidden. Some still have screens if you open the address and your role grants the page.

| Menu | Route |
| --- | --- |
| Notification Configuration | Group menu, hidden |
| Notification Configuration List | `/crm/configurations/notification-template/list` |
| Manage Liquid Variables List | `/crm/configurations/liquid-viable-configuration` |
| System Configurations | `/crm/configurations/system-configurations` |

**External Configurations** at `/crm/configurations/external-configurations` has a screen and is not in the CRM menu.

## Related pages

- [CRM](/modules/crm/overview)
- [Pipeline](/modules/crm/pipeline)
- [Activities](/modules/crm/activities)
- [Master and administration](/modules/crm/masters-admin)
- [Corporate](/modules/corporate/overview)
- [Users and roles](/modules/configuration/users-roles)
