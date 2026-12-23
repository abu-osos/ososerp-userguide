# Payroll Management

**Payroll Management** is where payroll staff set salary components, run payroll, and handle salary advance. Open it from **Menu → People → Workforce → Payroll Management**.

The module has no landing page. Choose a child page.

## Payroll Calculation

| Page | Route | Add button | Main fields or notes |
| --- | --- | --- | --- |
| Salary Component | `/pay/payroll-calculation/salary-component` | **Add Salary Component** | Code, Name, classification, GL Account, Is Proration |
| Salary Structure | `/pay/payroll-calculation/salary-structure` | **Add Salary Structure** | Salary Structure Code, Salary Structure Name. Use **Add Component**, **Add Bulk Component**, and **Add Employee** |
| One-Time Addition/Deduction | `/pay/payroll-calculation/one-time-addition-deduction` | **Add One-Time Addition/Deduction** | Use **Add Employee** for the people who receive it |
| Salary Component Grouping | `/pay/payroll-calculation/salary-component-grouping` | **Add Salary Component Grouping** | Group components used in payroll |

**Salary Holding** and **Split Salary** are listed in the menu. Those pages have no screens in this version.

## Setup & Configuration

Open **Settings** at `/pay/setup-and-configuration/settings`. The inner menu has **Payroll Period** and **Settings & Calculations**. Those two items are hidden in the main menu and open from Settings.

1. On **Payroll Period**, select **Add Payroll Period**.
2. On **Settings & Calculations**, set payroll calculation options, then **Save**.

| Page | Route | Add button |
| --- | --- | --- |
| Statutory Deduction Config | `/pay/setup-and-configuration/statutory-deduction-config` | **Add Statutory Deduction**. Use **Add Contribution Range** |
| Gratuity | `/pay/setup-and-configuration/gratuity` | **Add Gratuity** |
| Paysheet Template | `/pay/setup-and-configuration/paysheet-template` | **Add Paysheet Template** |

Employee bank details live on the employee record. See [Employee Management Center](/modules/people/employee-management).

## Payroll Flow

### Payroll Process

Open **Payroll Process** at `/pay/payroll-flow/payroll-process`.

1. Select **Add Payroll Process**.
2. Enter Payroll Code and Payroll Name.
3. Set Payroll Period, Payroll Type, and Paysheet Template.
4. Use **Add Employees**. Filter by Department, Grade, Employment Type, and related fields.
5. Save and continue the process.

If employees use Bank Transfer and have no bank account, the app warns that those employees will not be included.

### Bank Transfer

Open **Bank Transfer** at `/pay/payroll-flow/bank-transfer`. Open a payroll, then process pending transfers and review processed transfers.

**Employee Without Bank Details** is listed in the menu and has no screen in this version. **Quick Pay** is also listed and has no screen in this version.

## Salary Advance

| Page | Route | Add button |
| --- | --- | --- |
| Salary Advance Policies | `/pay/salary-advance/salary-advance-policies` | **Add Policy**. Use **Add Employees** |
| Salary Advance Requests | `/pay/salary-advance/salary-advance-requests` | **Add Salary Advance Request** or **Add Request** |

**Salary Advance Settings** is listed in the menu and has no screen in this version.

## Reports

Open **Payroll Reports** at `/pay/reports`.

**Dashboard Preview** is listed in the menu and has no screen in this version.

## Related pages

- [People](/modules/people/overview)
- [Employee Management Center](/modules/people/employee-management)
- [Loan Management](/modules/people/loans)
