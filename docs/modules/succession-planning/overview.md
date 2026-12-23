# Succession Planning

**Succession Planning** is where HR names critical roles, builds a success profile for each role, nominates successors, and records the selected successor. Open it from **Menu → Corporate → Service → Succession Planning**.

[People](/modules/people/overview) notes that this module is listed under **Corporate → Service**, not under People.

The module has no landing page. If you open `/sup`, the app redirects to **Succession Plan Prerequisites → Critical Position**. Choose a child page from the menu.

## Menu sections

| Section | Pages |
| --- | --- |
| Succession Plan Prerequisites | Critical Position, Success Profile |
| Successors Pathway | Nominate successors and compare them |
| Successors Profile | Review proceeded successors and select the successor |
| Dashboard Preview | Seeded menu |

You see only the pages your role grants. A user can receive Success Profile without seeing Successors Pathway. Set access in [Users and roles](/modules/configuration/users-roles).

## Open a page

1. Select **Menu** in the header, or press **Ctrl+K** / **⌘K**.
2. Filter **Domain** to **Corporate**.
3. Filter **Capability** to **Service**.
4. Open **Succession Planning**, then a page.

Create a Critical Position and mark positions with **Select As Critical** before you add a Success Profile. Complete the Success Profile before you add a Successors Pathway. Positions stay in [Employee Management Center](/modules/people/employee-management). Competency Category, Competency Library, and Proficiency Level stay in [Competency](/modules/people/competency).

## Working in lists

Most Succession Planning pages are lists. Use **Search**, **Filter**, **Sort**, **Column Selection**, and **Refresh**. Typical row actions are **View**, **Favorite**, **Unfavorite**, and **Delete**. Open a row, then use **Edit** on the form. On a form, use **Save** and **Cancel**. Use **Active** / **Inactive** when the form shows that toggle. Use **History** when the header shows it.

**Successors Profile** has no add button. Proceed a Successors Pathway to create those records.

## Active menu pages

| Page | Route | What you do |
| --- | --- | --- |
| Critical Position | `/sup/prerequisites/critical-position` | Select **Add Critical Position**, then **Save** |
| Success Profile | `/sup/prerequisites/success-profile` | Select **Add Success Profile**, then **Save** |
| Successors Pathway | `/sup/successors-pathway` | Select **Add Talent Nomination**, then **Save** |
| Successors Profile | `/sup/successors-profile` | Open a record, review nominees, then **Select as Successor** |
| Dashboard Preview | `/sup/dashboard-preview` | Listed in the menu |

**Dashboard Preview** is listed in the menu and has no screen in this version.

## Critical Position

Open **Succession Plan Prerequisites → Critical Position** at `/sup/prerequisites/critical-position`. The list shows Code, Title, Description, Created Date, Created By, Updated Date, Updated By, and Status.

### Add a critical position

1. Select **Add Critical Position**.
2. On **General**, enter Code, Title, and Description.
3. A new critical position starts **Active**. Set **Inactive** when the group should not be used.
4. Select **Save**.

After save, **Critical Position Selection** appears on the same form. Save the group before you add positions.

### Select positions

1. Open the critical position. Use **Edit**.
2. Select **Add Position**. The dialog title is **Add Position**.
3. Fill **Critical Position Selection**: Position, Vulnerability, Criticality, and Justification.
4. Vulnerability and Criticality can be **High**, **Moderate**, or **Low**.
5. Select **Save**.
6. Turn on **Select As Critical** for each position that should be used on a Success Profile.

The selection list shows Position, Vulnerability, Criticality, Justification, Status, and **Select As Critical**. Status can be **High Risk**, **Moderate Risk**, or **Low Risk**.

Select **Succession Matrix** to review the matrix. Vulnerability is described as **No successor position identified for this position**. Criticality is described as **A vacancy would immediately impact business**. Select **Close**.

Open a selection row to edit it. Use **Edit** and **Delete** on the selection list. If the group code or title already exists, the app shows **This entry already exists**.

Open a row to view the group. The breadcrumb is **View Critical Position**. Use **Edit**, then **Save**. Use **History** when the header shows it. Code cannot be changed after save.

## Success Profile

Open **Succession Plan Prerequisites → Success Profile** at `/sup/prerequisites/success-profile`. The list shows Code, Title, Critical Position, Current Occupied, Department, Vulnerability, Criticality, Succession Duration, Created Date, Created By, Updated Date, Updated By, and Status.

### Add a success profile

1. Select **Add Success Profile**.
2. On **General**, enter Code and Title.
3. Select Critical Position, then Critical Position Selection.
4. Select Current Occupied. Department, Vulnerability, and Criticality fill from that employee and position.
5. Set Succession Duration when needed. Succession Duration can be **Short Term (ST)** or **Long Term (LT)**.
6. A new success profile starts **Active**.
7. Select **Save**.

After save, these sections appear: **General Information**, **Job Description & Responsibilities**, **Education**, **Certificate**, **Experience**, **Competencies**, and **Weightage & Readiness Configuration**.

### Job Description & Responsibilities

1. Open **Job Description & Responsibilities**.
2. Select **Edit**.
3. Enter Job Description and Job Responsibilities.
4. Select **Save**.

### Education, Certificate, and Experience

On **Education**, select **Edit**, then **Add Education**. Fill Degree, Field Of Study, GPA, and Description, then **Save**. Degree can be **High School Or Equivalent**, **Diploma**, **Higher Diploma**, **Bachelor**, **Master**, or **Doctorate**.

On **Certificate**, select **Edit**, then **Add Certificate**. Fill Certificate and Description, then **Save**.

On **Experience**, select **Edit**, then **Add Experience**. Fill Job Title and Years Of Experience, then **Save**.

Use **Edit** and **Delete** on those lists while the form is in edit mode. Select **Close** to leave a dialog.

### Competencies

Open **Competencies**. **Existed Competency** lists competencies from the framework for the current occupant’s position. **Additional Competency** holds extra competencies for this profile.

1. Select **Edit**.
2. Select **Add Competencies**.
3. Select Competency Library Name, Proficiency Level Group, and Proficiency Level.
4. Review Competency Category, Scale(Start With), and Scale(End With).
5. Enter Rating.
6. Select **Save**.

Maintain the library and proficiency levels in [Competency](/modules/people/competency).

### Weightage & Readiness Configuration

Open **Weightage & Readiness Configuration**. Select **Edit**.

**Success Criteria Weightage** lists Success Criteria and Weightage out of 100%. Criteria are **Personal Information**, **Experience**, **Certification**, **Education**, and **Competency**. Use **Edit** on a row to open **Edit Succession Criteria**. Enter Weightage out of 100%, then **Save**.

**Readiness Configuration** lists Readiness Status, Percentage Range, and Preview. Select **Add Readiness Status**. The dialog title is **Add Readiness Configuration**. Enter Preview, Start Range, End Range, and Weightage Color Code, then **Save**. If the range already reaches 100, the app shows **Max percentage already added**.

Open a row to view the profile. The breadcrumb is **View Success Profile**. Use **Edit**, then **Save** on General Information. Use **History** when the header shows it. Code cannot be changed after save.

## Successors Pathway

Open **Successors Pathway** at `/sup/successors-pathway`. The parent route breadcrumb is **Success Profile**. The list shows Document Code, Title, Critical Position, Success Profile, Created Date, Created By, Updated Date, Updated By, and Status.

### Add a talent nomination

1. Select **Add Talent Nomination**.
2. On **Basic Information**, enter Document Code and Title.
3. Select Critical Position Title, Critical Position, and Success Profile.
4. Select **Save**.

After save, these sections appear: **Basic Information**, **Success Profile & Configuration**, **Nominate Successor**, and **Successor Comparison**.

**Success Profile & Configuration** is read-only. Review Job Description/Responsibilities, Education, Experience, Certificate, Competencies, and Weightage & Readiness Configuration.

### Nominate successors

1. Open **Nominate Successor**.
2. Select **Edit**.
3. Select **Add Nominee**.
4. On **Add Nominee**, select employees. The current occupant is not listed. Use **Select All** when needed, then **Save**.
5. Use **Delete** on a nominee to remove that employee.

The nominate list shows Employee, Position, and Department. If the employee is already the selected successor, the app shows **Successor can not remove from the list**.

### Compare and proceed

1. Open **Successor Comparison**.
2. Review **Employment Details**, **Education**, **Certificate**, **Experience**, and **Competencies**.
3. Select **Edit**. Use the edit icon on an employee card. On Employment Details the dialog is **Edit Actual Weightage of Employment Details**. Set Actual Weightage, Impact of Loss, and Risk of Loss, then **Save**. Impact of Loss and Risk of Loss can be **High**, **Medium**, or **Low**. On the other comparison tabs the dialog is **Edit Actual Weightage of** plus the criterion name.
4. Select **Select Potential Successor**.
5. On **Select Potential Successor**, select nominees under **Select Potential Successor**. The list also shows Nominate Successor, Justification, and Readiness Status.
6. Use **Edit** on a nominee to open **Edit Justification**. The dialog shows Nominated Successors and Readiness Status. Readiness Status shows **Successors Ready Now**. Enter Justification, then **Save**.
7. Select **Proceed**.
8. On **Proceed Confirmation**, review **Are you sure you want to proceed?** and **Are you sure you want to confirm this potential successors? This action cannot be undone.** Select **Confirm**.

If you proceed with no nominee selected, the app shows **Select at least one record to continue**. A successful proceed shows **Successors proceeded successfully**. If the pathway already proceeded, the app shows **This has already proceeded**.

Open a row to view the pathway. The breadcrumb is **View Talent Nomination**. Use **Edit**, then **Save** on Basic Information. Use **History** when the header shows it. Document Code, Critical Position Title, Critical Position, and Success Profile cannot be changed after save.

## Successors Profile

Open **Successors Profile** at `/sup/successors-profile`. The list shows Document Code, Critical Position, Department, Success Profile, Created Date, Created By, Updated Date, Updated By, Successor Status, and Status. Successor Status can be **Selected** or **Not Selected**.

This list has no **Add** button. Records appear after you proceed a Successors Pathway.

### Review a successor profile

1. Open a row to view the successor profile.
2. Select a nominee on the left.
3. Review **Personal Information**, **Education**, **Certificate**, **Experience**, and **Development Area**. Each section shows Allocated Weightage and Actual Weightage.
4. Select **Edit** to change Impact of Loss, Risk of Loss, Actual Weightage, and Development Area.

On **Personal Information**, review Full Name, Current Position, Department, Reporting Manager, Date of Birth, Email, Contact Number, Location, Date of joined, Service Period, Impact of Loss, Risk of Loss, and Succession Duration.

### Add a development area

1. Select **Edit**.
2. On **Development Area**, select **Add Development Area**.
3. Fill Competency Category, Competency Name, Status, Action, Priority, Development Area, and Comments. Rating Gap fills from the selected competency.
4. Status can be **Done**, **In Progress**, or **To Be Done**. Priority can be **High**, **Medium**, or **Low**.
5. Select **Save**.

Use the search icon on Development Area to filter by Competency Category, Competency Name, and Rating Gap.

### Select the successor

1. Select **Edit**.
2. Select **Select as Successor**.
3. On **Select Successor**, choose one nominee, then **Save**.

The list **Successor Status** then shows **Selected**. Use **Cancel** to leave the form.

## Dashboard Preview

**Dashboard Preview** is listed in the Succession Planning menu. That page has no screen in this version. Build dashboards in Dashboard Configuration. See [Dashboards](/modules/dashboard/overview).

## Related pages

- [Corporate](/modules/corporate/overview)
- [People](/modules/people/overview)
- [Competency](/modules/people/competency)
- [Employee Management Center](/modules/people/employee-management)
- [Full menu](/guide/full-menu)
- [Users and roles](/modules/configuration/users-roles)
- [Dashboards](/modules/dashboard/overview)
