# Employee Management Center

**Employee Management Center** holds employee records, HR masters, organization structure, and offboarding. Open it from **Menu → People → Workforce → Employee Management Center**.

The module has no landing page. Choose a child page. Department, Location, and Bank Master stay in [Enterprise Data Management](/modules/edm/overview). Those Employee Management Center menus are hidden.

## Insight Hub

Open **Insight Hub** at `/emc/insightHub`. Use dashboard tabs to review published dashboards. Authors add tabs with **Add New Tab** when granted. Building dashboards is done in [Dashboard Configuration](/modules/configuration/dashboard-configuration).

## Employee Management

Open **Employee Management** at `/emc/employee-management`.

### Add an employee

1. Select **Add Employee**.
2. Fill **Basic Information**: Employee Code, First Name, Last Name, Email, Gender, Date of Join, and the other required fields.
3. Fill **More Information** if needed.
4. Turn on **Create User** if the employee also needs a sign-in account. Enter User Name and User Type.
5. Select **Save**.

### Open and maintain a record

Open a row to view the employee. Use these sections:

| Section | Use it to |
| --- | --- |
| Basic Information | Identity, contact, and personal details |
| Employment Details | Job, department, position, grade, and reporting manager |
| Compensation & Benefits | Salary, bank, statutory deduction, and gratuity. Use **Add Bank**, **Add Statutory Deduction**, and **Add Gratuity** |
| Profession/Experience | Education and experience. Use **Add Document** on related files |
| Time & Attendance | Time recording policy, locations, and devices |
| Document | Employee files. Use **Add Document** |

Use **Add Job Details** on employment history when the form shows it.

## Organization Structure

Open **Organization Structure** at `/emc/organization-structure`. Review **Department Structure** and **Hierarchy Structure**.

## Master

These lists use the same add, view, edit, and save pattern. Maintain companies and departments in Enterprise Data Management.

| Page | Route | Add button | Main fields |
| --- | --- | --- | --- |
| Experience Level | `/emc/master/experience-level` | **Add Experience Level** | Experience Level Code, Experience Level Name |
| Position | `/emc/master/position` | **Add Position** | Position Code, Position Name |
| Grade | `/emc/master/grade` | **Add Grade** | Grade Code, Grade Name |
| Religion | `/emc/master/religion` | **Add Religion** | Religion Code, Religion Name |
| Sites | `/emc/master/site` | **Add Site** | Site Code, Site Name, Location, Country, Description |
| Compensation | `/emc/master/compensation` | **Add Compensation** | Compensation details |
| Employee Benefits | `/emc/master/employee-benefits` | **Add Employee Benefit** | Benefit details |
| Employment Type | `/emc/master/employment-type` | **Add Employment Type** | Employment Type Code, Employment Type Name |
| Job Level | `/emc/master/job-level` | **Add Job Level** | Job Level Code, Job Level Name |
| Field of Study | `/emc/master/field-of-study` | **Add Field of Study** | Field of Study Code, Field of Study Name |
| Employee File Types | `/emc/master/employee-file-types` | **Add Employee File Type** | Employee File Type Code, Employee File Type Name, and **Add Employee File Type Field** |
| End Of Employment Type | `/emc/master/end-of-employment-type` | **Add End Of Employment Type** | End Of Employment Type Code, End Of Employment Type Name, and **Add Reason** |

The seeded **Sites** menu address is `/emc/master/sites`. The working page is `/emc/master/site`.

**Job Skill** is listed in the menu and has no screen in this version.

## Off Boarding

| Page | Route | What you do |
| --- | --- | --- |
| End of Employment | `/emc/off-boarding/end-of-employment` | Select **Add End Of Employment**, then **Save** |
| Final Settlement | `/emc/off-boarding/final-settlement` | Open a settlement. Use **Add Additions** and **Add Deductions** |
| Clearance Form | `/emc/off-boarding/clearance-form` | Select **Add Clearance Form**. Use **Add Department** and **Add Item** |
| Offboarding Configuration | `/emc/off-boarding/configuration` | Maintain Offboarding Setup, Clearance Form Template, and Final Settlement Config |

Offboarding Configuration opens **Offboarding Setup** first. Hidden child menus still open from that page: **Clearance Form Template**, **Offboarding Setup**, and **Final Settlement Config**. Use **Add Offboarding Setup** and **Add Clearance Form Template**.

**Exit Interview** is listed in the menu and has no screen in this version.

## HR Letters and reports

**Document Request** and **Signature Setup** are listed in the menu and have no screens in this version.

**Template Builder**, **Generated Documents**, and **Template User Groups** appear when the `templateBuilder` flag is on. In this environment that flag is **off**.

Open **Employee Reports** at `/emc/reports` to run HR reports.

**Dashboard Preview** is listed in the menu and has no screen in this version.

## Related pages

- [People](/modules/people/overview)
- [Self Service](/modules/people/self-service)
- [Enterprise Data Management](/modules/edm/overview)
