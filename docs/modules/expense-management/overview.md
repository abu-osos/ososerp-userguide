# Expense Management

**Expense Management** is where teams keep expense categories, types, and policies, raise expense claim requests, and process reimbursement. Open it from **Menu → Corporate → Finance → Expense Management**.

The module has no landing page. If you open `/exp`, the app redirects to **Expense Setup → Expense Policies**. Choose a child page from the menu.

Employees can also submit an expense claim from [Self Service](/modules/people/self-service).

## Menu sections

| Section | Pages |
| --- | --- |
| Dashboard | Seeded menu |
| Expense Claim Request | Raise and review expense requests |
| Reimbursement | Pay approved expense requests |
| Expense Setup | Expense Categories, Expense Types, Expense Policies |

You see only the pages your role grants. A user can receive Expense Claim Request without seeing Expense Policies. Set access in [Users and roles](/modules/configuration/users-roles).

## Open a page

1. Select **Menu** in the header, or press **Ctrl+K** / **⌘K**.
2. Filter **Domain** to **Corporate**.
3. Filter **Capability** to **Finance**.
4. Open **Expense Management**, then a page.

Create Expense Categories before Expense Types. Create Expense Types before Expense Policies. Assign employees to an active policy before they can claim the covered types.

Salary components used on reimbursable expense types stay in [Payroll Management](/modules/people/payroll). Eligibility rules that assign Expense Policy stay in [Compensation & Benefits](/modules/people/compensation-benefits). Company users and departments stay in [Users and roles](/modules/configuration/users-roles) and [Enterprise Data Management](/modules/edm/overview).

## Working in lists

Most Expense Management pages are lists. Use **Search**, **Filter**, **Sort**, **Column Selection**, and **Refresh**. Typical row actions are **View**, **Favorite**, **Unfavorite**, and **Delete**. Open a row, then use **Edit** on the form. On a form, use **Save** and **Cancel**. Use **Active** / **Inactive** when the form shows that toggle. Use the history icon when the header shows it.

Expense Claim Request uses **Action**, then **Save as Draft** or **Submit**.

## Active menu pages

| Page | Route | What you do |
| --- | --- | --- |
| Dashboard | `/exp/dashboard` | Listed in the menu |
| Expense Claim Request | `/exp/expense-claim-request` | Select **Add Expense Request**, then **Submit** |
| Reimbursement | `/exp/reimbursement` | Select pending requests, then process payment |
| Expense Categories | `/exp/expense-setup/expense-categories` | Select **Add Expense Category**, then **Save** |
| Expense Types | `/exp/expense-setup/expense-types` | Select **Add Expense Type**, then **Save** |
| Expense Policies | `/exp/expense-setup/expense-policies` | Select **Add Expense Policy**, then **Save** |

**Dashboard** is listed in the menu and has no screen in this version.

## Dashboard

**Dashboard** is listed in the Expense Management menu. That page has no screen in this version. Build dashboards in Dashboard Configuration. See [Dashboards](/modules/dashboard/overview).

In this environment the `dashboard` flag is **off**.

## Expense Categories

Open **Expense Setup → Expense Categories** at `/exp/expense-setup/expense-categories`. The breadcrumb is **Expense Categories**. The list shows Category Code, Category Name, Description, Created Date, Created By, Updated Date, Updated By, and Status.

### Add an expense category

1. Select **Add Expense Category**.
2. Fill **Basic Information**: Category Code, Category Name, Category Icon, Color Picker, and Description.
3. For Category Icon, open **Select Symbol**. Search with **Search by keyword**, then choose a symbol.
4. Select **Save**.

Open a row to view the category. Use **Edit**, then **Save**. Category Code cannot be changed after save. Use the history icon when the header shows it.

## Expense Types

Open **Expense Setup → Expense Types** at `/exp/expense-setup/expense-types`. The list shows Expense Type Code, Expense Type Name, Category, Receipt Requirement, Reimbursable, Created Date, Created By, Updated Date, Updated By, and Status.

### Add an expense type

1. Select **Add Expense Type**.
2. Fill **Basic Information**: Expense Type Code, Expense Type Name, Select Category, and Description.
3. On **Classification**, set Reimbursable. The hint is **Yes - Employee can claim reimbursement**. When Reimbursable is on, set **Link to Salary Component**. The hint is **Select the salary component that will be used to reimburse this expense type**.
4. Set **Expense Scope**: **Non Travel**, **Travel**, or **Both**.
5. Set **Allow Multiple Lines per Claim**, **Allow HR to Create on Behalf**, and **Employee Visible**. The hints are **Employee can add multiple lines of same type**, **HR can create this expense for employees**, and **Employees can see and select this expense type**.
6. On **Receipt Behavior**, set **Receipt Requirement**: **Always Required**, **Required Above Amount**, or **Optional**. When Receipt Requirement is **Required Above Amount**, enter **Amount Threshold**.
7. Set **Allow Multiple Attachments**. Select **Allowed File Types**: **PDF**, **JPG**, and **PNG**.
8. Under **Additional Receipt Fields**, set **Receipt Date**, **Merchant Name**, and **Receipt Number** when those values should be captured.
9. Select **Save**.

Expense Claim Request can add a type only when **Allow HR to Create on Behalf** is on.

Open a row to view the type. Use **Edit**, then **Save**. Expense Type Code cannot be changed after save. Use the history icon when the header shows it.

## Expense Policies

Open **Expense Setup → Expense Policies** at `/exp/expense-setup/expense-policies`. The breadcrumb is **Expense Policies**. The list shows Policy Code, Policy Name, Description, Claim Frequency, Expense Types, Created Date, Created By, Updated Date, Updated By, and Status.

Expense Policies use these tabs: **Basic Information**, **Expense Type**, and **Assign Employees**. Save the policy before you add expense types and employees. If you add an expense type or employee before the policy is saved, the app shows **Save the expense policy before adding expense types.**

### Add an expense policy

1. Select **Add Expense Policy**.
2. On **Basic Information**, fill Policy Code, Policy Name, and Description.
3. Set **Claim Frequency Control**: **No Limit**, **Policy-wise**, or **Expense Type-wise**.
   - **No Limit**: **No claim frequency limits applied**
   - **Policy-wise**: **Claim frequency limits are shared across all expense types in this policy**
   - **Expense Type-wise**: **Each expense type has its own separate claim frequency limits**
4. When Claim Frequency Control is **Policy-wise** or **Expense Type-wise**, set Limit Period, Default Limit (OMR), and Validation Mode.
5. Limit Period can be **Per Claim**, **Per Day**, **Per Week**, **Per Month**, or **Per Year**. Validation Mode can be **Hard Stop**, **Warning**, or **Allow with justification**.
6. Select **Save**. Policy Code cannot be changed after save.
7. On **Expense Type**, select **Add Expense Type**. Choose Expense Type, then **Save**. When Claim Frequency Control is **Expense Type-wise**, also set Limit Period, Default Limit (OMR), and Validation Mode. The table shows Code, Expense Type, Category, Limit Period, Default Limit, Validation Mode, Receipt Required, and Reimbursable. Use **Edit** and **Delete** on a type row.
8. On **Assign Employees**, select **Add Employee**. Filter by Department and Position. Search with **Search by employee code or name**, select employees, then save the drawer. The assigned list shows Employee Code, Employee Name, Position, Department, and Assignment Source. Assignment Source can be **Manual** or **Eligibility Rule**.

If no expense types are added, the page says **No expense types added** and **Add expense types to define which categories are covered by this policy**.

If no employees are assigned, the page says **No employees assigned** and **Add employees to define who is covered by this expense policy**.

Open a row to view the policy. Use **Edit**, then **Save**.

## Expense Claim Request

Open **Expense Claim Request** at `/exp/expense-claim-request`. The breadcrumb is **Expense Requests**. The list shows Expense No, Employee, Position, Department, Request Date, Description, Amount, Items, Created By, Created Date, Updated Date, Updated By, and Status.

**Delete** is available on a **Draft** request.

Expense lines appear after the request is saved. Save the header as a draft, then open the draft to add lines.

### Add an expense request

1. Select **Add Expense Request**.
2. On **Employee Information**, use **Select Employee**. Review Employee Code, Position, and Department.
3. On **Request Details**, enter Expense Title and Description.
4. Select **Action**, then **Save as Draft**. Open the draft from the list.
5. On **Expense Lines**, select **Add Line Item**. The dialog title is **Add Expense Line**.
6. Set Date, Expense Type, Merchant, Receipt Number, Description, Currency, and Amount. Currency is filled on the line and stays disabled.
7. Upload a receipt with **Upload a Document**. Use **Click here** or drag and drop. The page says **Supported formats: JPG, JPEG, PNG, PDF (max 10MB)**.
8. Select **Save** on the line dialog.
9. Review Total Expenses and Total Items.
10. If the request exceeds a policy limit, review **Policy Warnings**. Warning types are **Expense Type-Wise** and **Policy-Wise**. A warning can show **(blocks submission)**. Enter **Justification** when it is **Required**. The hint is **Please provide a detailed explanation for why these expenses exceed the defined policy limits. Your justification will be reviewed during the approval process.**
11. Select **Action**, then **Submit**.

If no lines are added, the page says **No expense lines yet** and **Add individual expense items with receipts**.

**Submit** needs Expense Title and at least one expense line. If no line is added, the app shows **Please add at least one expense line before submitting.** If a hard policy limit is exceeded, the app shows **Submission is blocked: one or more expenses exceed a hard policy limit.** If justification is missing, the app shows **Please provide a justification for the policy warnings before submitting.** If a receipt is required, the app shows **A receipt attachment is required for the selected expense type.**

If workflow is configured and the document is incomplete, the app shows **Invalid document. Complete the basic information and add at least one expense line before moving to Under Review.**

Open a row to view the request. Use **Edit** while the request is **Draft**. Use workflow actions when they appear. Approvers act from [Pending tasks](/guide/pending-tasks). Workflow setup stays in [Workflow and automation](/modules/configuration/workflows).

## Reimbursement

Open **Reimbursement** at `/exp/reimbursement`. The breadcrumb is **Reimbursement Processing**. The page shows **Pending Payment**, **Selected Total**, **Reimbursed (MTD)**, and **Requests**.

Use **Pending Reimbursement** and **Process Claims**.

**Pending Reimbursement** shows Expense No, Employee, Department, Expense Title, Approved Date, and Amount. Select requests. The **Process Payment** card shows the selected count and **Total** amount in OMR. Set **Payment Method**: **Process through Payroll** or **Process through Bank**. Select the **Process** button that shows the selected amount, then **Confirm**. The confirmation title is **Are you sure want to Process Payment?**

Select Expense No to open **Expense Request Details**. The dialog shows Request Details, Expense Lines, Total Amount, Policy Warnings, and Justification. A line can show **Policy Warning** or **Not Reimbursable**. Select **Cancel** to close.

**Process Claims** shows Expense No, Employee, Department, Expense Title, Approved Date, Process Date, Process By, Amount, Payment Method, Reference, and Status. Status can be **Pending**, **Processed**, or **Approved**. Select Expense No to open **Expense Request Details**.

After payment, the app shows **Payment processed successfully**. If payment fails, the app shows **Failed to process payment**.

## Related pages

- [Corporate](/modules/corporate/overview)
- [Full menu](/guide/full-menu)
- [Users and roles](/modules/configuration/users-roles)
- [Enterprise Data Management](/modules/edm/overview)
- [Self Service](/modules/people/self-service)
- [Dashboards](/modules/dashboard/overview)
- [Dashboard Configuration](/modules/configuration/dashboard-configuration)
- [Pending tasks](/guide/pending-tasks)
- [Workflow and automation](/modules/configuration/workflows)
- [Payroll Management](/modules/people/payroll)
- [Compensation & Benefits](/modules/people/compensation-benefits)
