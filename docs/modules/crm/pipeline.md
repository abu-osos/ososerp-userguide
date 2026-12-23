# Pipeline

This page covers Inquiry, Leads, Contacts, Accounts, and Deals. Open CRM from **Menu → Corporate → Service → CRM**. Lists use **Search**, **Filter**, **Sort**, **Column Selection**, and **Refresh**.

Keep Inquiry Source, Inquiry Status, Lead Source, Lead Status, Deal Stage, and related lookups in [Master and administration](/modules/crm/masters-admin) before you add records.

## Inquiry

**Inquiry** is a menu group. It has no landing page.

### Internal Inquiry List

Open **Internal Inquiry List** at `/crm/inquiry`. The list shows Inquiry Number, First Name, Last Name, Phone, Email, Inquiry Status, Inquiry Source, Created Date, and Approval Status.

#### Add an inquiry

1. Select **Add Inquiry**.
2. Fill **Inquiry Information**: First Name, Middle Name, Last Name, Inquiry Title, Inquiry Name, Inquiry Source, Inquiry Status, Industry, Number Of Employees, Rating, and Inquiry Description. Inquiry No and Company are filled for you.
3. Fill **Contact Information**: Phone, Email, Mobile, and Fax.
4. Fill **Address Information**: Street, City, State, Zip Code, and Country.
5. On **Attachment Details**, attach files when needed.
6. Select **Save**, or **Save as Draft**.

If the email already exists, the form shows **Email already exist**.

#### Import inquiries

1. Select **Import Excel**.
2. The dialog is **Import Inquiry**.
3. Choose **Add as new Inquiries**, **Update existing Inquiries only**, or **Both**.
4. Use the sample file, then import.

#### Open an inquiry

Open a row to view the inquiry. Use **Edit** to change it, then **Save**. Use **Clone** to copy the record. When the inquiry can convert, select **Convert To Lead**. Use **History** when the header shows it.

### External Inquiry List

Open External Inquiry List. The seeded menu address is `/crm/inquiry/external`. The working page is `/crm/inquiry/inquiryExternalList`.

Public inquiries arrive from `/crm/external/portal/request/` plus the company code. See [CRM](/modules/crm/overview).

1. Select one or more rows.
2. Select **Migrate Data**.
3. In **Migrate External Inquiry Data**, choose **Migrate to my self** or **Migrate to another user**.
4. If you migrate to another user, choose User.
5. Select **Migrate**. The message is **All selected external inquiries will be moved to the internal inquiry list of the user you selected.**

### Convert To Leads List

Open **Convert To Leads List** at `/crm/inquiry/pending-leads`. The list shows Inquiry Number, Inquiry Name, First Name, Last Name, Email, Lead Status, Created Date, and Approval Status. This list has no add button.

1. Open a row.
2. Review the inquiry summary.
3. Fill lead fields: Lead Owner, Company, Account, First Name, Middle Name, Last Name, Title, Website, Lead Source, Lead Status, Industry, Number Of Employees, Annual Revenue, Rating, Skype ID, and Twitter ID.
4. Select **convert**.

The convert form also collects contact and address details from the inquiry.

## Leads

**Leads** is a menu group. It has no landing page.

### Leads List

Open **Leads List** at `/crm/leads`. The list shows Lead Number, First Name, Last Name, Phone, Email, Lead Status, Created Date, and Approval Status.

#### Add a lead

1. Select **Add**.
2. Fill **Lead Information**: Lead Owner, Lead Name, First Name, Middle Name, Last Name, Account, Title, Website, Lead Source, Lead Status, Industry, Number Of Employees, Annual Revenue, Rating, Skype ID, Twitter ID, and Description Information. Lead No is filled for you.
3. Fill **Contact Information**: Email, Phone, Fax, and Mobile.
4. Fill **Address Information**: Street, City, State, Zip Code, and Country.
5. Assign campaigns when that section appears. Attach files when the form shows attachments.
6. Select **Save**, or **Save as Draft**.

Select **Import Excel** on the list. The dialog is **Import Lead**. Choose **Add as new Leads** or **Update existing Leads only**.

#### Open a lead

Open a row. The view includes the lead form, **Notes**, attachments, **Open Activities**, **Closed Activities**, emails, and campaigns.

Use **Edit** to change the lead. Use **Clone** to copy it. Select **Convert To Deal** when Lead Status is **Qualified**.

### Convert Leads List

Open **Convert Leads List** at `/crm/leads/pending-deals`. The list shows Lead Number, Account Name, Contact Name, Deal Name, Closing Date, Deal Stage, Contact Role, Campaign Source, and Approval Status. This list has no add button.

#### Convert a lead

1. Open a qualified lead and select **Convert To Deal**, or open the pending conversion.
2. Review **Summary**. The page shows **Account Details** and **Contact Details**. Messages include **Account already exist.**, **Account does not exist. New account will be created**, **Contact already exist.**, and **Contact does not exist. New contact will be created**.
3. Choose Account when accounts already exist.
4. Turn on **Create a new Deal for this Account** when you need a deal.
5. If you create a deal, enter Amount, Deal Name, Closing Date, Stage, Campaign Source, Contact Role, and Civil ID.
6. Select **Convert To Deal**, or **convert** when you convert without a new deal.

## Contacts

Open **Contacts** at `/crm/contacts`. The list shows Contact Number, First Name, Last Name, Phone, Email, Account Name, Assistant, Contact Owner, and Approval Status.

### Add a contact

1. Select **Add**.
2. Fill **Basic Information**: Contact Owner, First Name, Last Name, Account Name, Vendor Name, Assistant, Lead Source, Title, Department, Skype ID, Twitter, Date of Birth, Reporting To, and Description. Contact Number is filled for you.
3. Fill **Contact Information**: Email, Secondary Email, Phone, Mobile, Other Mobile, Home Phone, Asst Phone, Fax, and **Email Opt Out**.
4. Fill **Address Information**: Mailing Street, Mailing City, Mailing State, Mailing Zip, Mailing Country, Other Street, Other City, Other State, Other Zip, and Other Country.
5. Attach files on **Attachment Details** when needed.
6. Select **Save**.

Open a row to view the contact. Use **Edit**, then **Save**. Select **Import Excel**. The dialog is **Import Contact**. Choose **Add as new Contacts** or **Update existing Contacts only**.

## Accounts

Open **Accounts** at `/crm/accounts`. The list shows Account Code, Account Name, Phone, Website, Account Owner, and Approval Status.

### Add an account

1. Select **Add**.
2. Fill **Basic Information**: Account Code, Account Name, Account Owner, Account Site, Parent Account, Account Number, Account Type, Industry, Rating, Ownership, Annual Revenue, Employees, SIC Code, Phone, Fax, Website, Ticker Symbol, and Description.
3. Fill **Billing Address**: Street, City, State, Code, and Country.
4. Fill **Shipping Address**: Street, City, State, Code, and Country.
5. Select **Save**.

Open a row to view the account. On contacts, select **Add Contacts**, then **Add New Contact** or **Add Existing Contacts**. The dialog title is **Add Contacts To Account**. Select **Import Excel**. The dialog is **Import Account**. Choose **Add as new Accounts** or **Update existing Accounts only**.

## Deals

Open **Deals** at `/crm/deals`. The list shows Deal Number, Deal Name, Amount, Lead Source, Stage, Email, Closing Date, Account Name, Deal Owner, and Approval Status.

### Add a deal

1. Select **Add**.
2. Fill **Deal Information**: Deal Owner, Deal Name, Amount, Closing Date, Email, Stage, Account Name, Type, Probability, Next Step, Expected Revenue, Lead Source, Campaign Source, Contact Name, Civil ID, and Description. Deal Number is filled for you.
3. Attach files on **Attachment Details** when needed.
4. Select **Save**.

Closing Date cannot be earlier than today.

### Import deals

1. Open **Actions**, then select **Import Excel**.
2. The dialog is **Import Deal**.
3. Drop or **Browse** an `.xlsx` or `.xls` file. The hint is **Possible file types are xlsx, xls. Maximum file size is 10MB.**
4. Use **Download Empty Template** or **Download Template With Existing Data** when those actions appear.

Success shows **Deals uploaded successfully.** A template mismatch shows **The file does not match the deal import template.**

Open a row to view the deal. Use **Edit**, change Stage or the other fields, then **Save**. The view can show **Clone**, **Sync Deal**, and **Resync Deal**.

## Related pages

- [CRM](/modules/crm/overview)
- [Activities](/modules/crm/activities)
- [Master and administration](/modules/crm/masters-admin)
- [Reports](/modules/crm/reports)
- [Users and roles](/modules/configuration/users-roles)
