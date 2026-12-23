# Approval and Transactions

Use **Approval** and **Transactions** for day-to-day sourcing work. Open **Menu → Corporate → Service → Sourcing Management**, then choose a page. Lists use **Search**, **Filter**, **Sort**, **Column Selection**, and **Refresh**.

## Approval

**Tender Approval** and **RFX Approval** are listed in the menu and have no screens in this version. Confirm and publish tenders and RFX from the transaction pages below.

### Tender Payment Document Review

Open **Tender Payment Document Review** at `/srm/tender-payment-document-review`. The list shows Tender Code, Tender Title, Description, Selection, Envelope, Currency, and Status. Open a row to **Review**.

On the review page, use **Pending Approvals**, **Approved**, and **Rejected**. Use **Search supplier**, switch **List view** or **Card view**, then **Preview document** or **Download document**. Select a proof, then use workflow **Action** when it appears. A successful approval shows **Payment proof approved. The supplier can now access the tender.** A rejection shows **Payment proof rejected.** If a rejection needs a reason, use **Add rejection reason**.

## Tender

Open **Tender** at `/srm/transaction/tender`. The list shows Code, Tender Title, Description, Sourcing Method, Estimated Value, Envelope, Bid Submission Closing Date, Tender Status, and Approval Status. Row actions include **View**, **Publish**, **Clone**, and **Delete**. **Delete** is available while Tender Status is Draft. **Publish** is available after the tender is confirmed and approved.

### Add a tender

1. Select **Add Tender**.
2. On **General Information**, leave Tender Code as Auto-generated. Enter Tender Title. Set Sourcing Method (**Open**, **Closed**, or **Single Sourcing**), Envelope (**One Envelope** or **Two Envelope**), Stage (**Single Stage** or **Two Stage**), Evaluation (**Item Wise** or **Schedule Wise**), Estimated Value, Currency, and Description.
3. Select **Save**.
4. Select **Edit** while the tender is still Draft. Select **Confirm** when it appears. The dialog is **Confirm Tender**. Confirm with **Yes, Confirm**.

Open a saved tender with **View**. The record opens **Tender Strategy**. **Go/No Go** appears only when Go/No Go Enable is on. **Assign Suppliers** appears when Sourcing Method is **Closed** or **Single Sourcing**.

| Section | Use it to |
| --- | --- |
| Tender Strategy | Set Sourcing Method, Envelope, Evaluation, Stage, Go/No Go Enable, approval minimums, and weightage. Use **Manage Members** and **Add Employee** for Bid Minimum Approvers, Bid Opening Members, Commercial Bid Opening Members, Supplier Ranking Members, and Awarding Members |
| General Information | Complete Tender General Information, Secondary Language, Tender Document Fee, and Tender Calendar Days. Set Procurement Category, Procurement Sub-Category, Procurement Activity, Department, and Pre-bid Clarification Method (**Online**, **Offline**, or **Both**). Use **Add Schedule** and **Edit Calendar Days** |
| Pricing Schedule | Select **Add Pricing Schedule**. Set Scheduler Name and Price Bid Format. Use **BOQ Items** and **Internal Pricing** |
| Go/No Go | Select **Add Criterion**. Enter Criteria Description, then **Save** |
| Technical Evaluations | Select **Add Technical Evaluation** or **Pull from Master** |
| Tender Document | Use **Add Document Types** and **Add Document** |
| Assign Suppliers | Select **Assign Supplier**. Use **Suppliers** and **Non Registered Suppliers** |
| Tender Edit and Amend | Open **Tender Edit** or **Tender Amend** |
| Tender Circular | Select **Add Circular**. Enter Circular Name, Amendments Document, and Description |

On **Tender Edit**, select **Add Edit**, enter Comment, then **Send Request**. After the request is approved, use **Send for Approval** when that button appears.

On **Tender Amend**, select **Add Amendment**, then **Send for Approval**.

On the list, use **Publish**. The dialog is **Publish Tender**. Confirm with **Yes, Publish**. Use **Clone** to copy configuration into a new draft. The dialog is **Clone Tender**.

After **Confirm**, use workflow **Action** when a workflow is configured. See [Workflows](/modules/configuration/workflows).

## RFX

Open **RFX** at `/srm/transaction/rfx`. The list shows Code, RFX Title, Type, Description, Sourcing Method, Estimated Value, Envelope, Bid Submission Closing Date, Status, and Approval Status. Row actions include **View**, **Publish**, **Clone**, and **Delete**.

### Add an RFX

1. Select **Add RFX**.
2. Leave RFX Code as Auto-generated. Enter RFX Title. Set RFX Type: **Request for Proposal (RFP)**, **Request for Quotation (RFQ)**, or **Request for Information (RFI)**. Set Sourcing Method, Envelope, Stage, Evaluation, Estimated Value, Currency, and Description.
3. Select **Save**.
4. Select **Edit** while the RFX is still Draft. Select **Confirm** when it appears. The dialog title is **Confirm Tender**.

Open a saved RFX with **View**. Inner titles follow the RFX Type, for example **RFP Strategy**, **RFP Document**, **RFQ Edit**, or **RFI Circular**. The inner menu otherwise follows the same pattern as Tender: strategy, **General Information**, **Pricing Schedule**, **Go/No Go**, **Technical Evaluations**, document, **Assign Suppliers**, edit and amend, and circular.

Use **Publish** and **Clone** on the list when those actions appear. The publish dialog is **Publish RFX**.

## FAQ

Open **FAQ** at `/srm/transaction/faq`. Switch **List view** or **Card view**. The list shows Code, Question, Answer, Tender, Created By, Created Date, and Updated Date.

1. Select **Add FAQ**.
2. On **General Information**, review Question ID. Choose Tender. Enter Question and Answer.
3. Select **Save**.

Open a row with **View**, then **Edit** when you need to change the FAQ. Tender lists approved tenders and RFX records.

## Pre-bid Clarifications

**Pre-bid Clarifications** is listed in the menu and has no screen in this version. Set **Pre-bid Clarification Method** on Tender or RFX General Information.

## Bid Opening

Open **Bid Opening** at `/srm/transaction/bid-opening`. Use **Tender Bids** and **Negotiation Bids**. The list shows Code, Title, Description, Selection, Currency, Envelope Type, Stage, Bid Opening Date, Bid Opening Status, and Status. Open a row to continue.

Work through **Edit Bid Opening** (**Approve and Reject Openers**), **Document Verification**, **Go/ No Go Verifications**, and **Technical Evaluation** when those steps appear. Go/No-Go verification opens from Document Verification. It is not a separate menu page.

On Edit Bid Opening, Bid Minimum Approvers use **Change Status**, choose **Approve** or **Reject**, enter Comment, then turn on **Confirm Approval** or **Confirm Rejection**. Use **Open Bid** when the Bid Opening Date is reached and the required approvals are in. Use **Minutes of Bid Opening** when shown.

On Document Verification, verify documents, set Submission Type (**Physical**, **Online**, or **Both**), then **Save**. Approve or reject each supplier, enter Summary Comment, then **Submit**. Complete Go/No-Go before **Technical Evaluation**. On Technical Evaluation, open a bid, enter User Value, then use **Confirm Technical Evaluation**.

## Commercial Bid Opening

Open **Commercial Bid Opening** at `/srm/transaction/commercial-bid-opening`. Use **Tender Bids** and **Negotiation Bids**. The list shows Code, Title, Description, Selection, Currency, Envelope Type, Stage, Bid Opening Date, Bid Opening Status, and Status. Open a row when you are a Bid Minimum Approver or Commercial Bid Opening Member and the Commercial Bid Opening Date is reached.

Use **Change Status**, then **Approve** or **Reject** for commercial bid opening. After the required approvals, select **Commercial Bid Opening**. After the bid is opened, use **View Commercial Bids**. Review documents with **View commercial documents** and **Confirm Review**. Open **Commercial Evaluation** with **Open commercial evaluation**, enter Quoted Unit Price and Remarks, then **Save**. Use **Confirm Review** when the evaluation is complete.

## Supplier Ranking

Open **Supplier Ranking** at `/srm/transaction/supplier-ranking`. Use **Tender Bid Ranking** and **Negotiation Bid Ranking**. The list shows Code, Title, Description, Selection, Currency, Envelope, Stage, Bid Opening Date, and Status. Open a row.

| Tab | What you do |
| --- | --- |
| Technical Ranking | Review suppliers ranked by technical score |
| Commercial Ranking | Confirm **Bid Line Item Selection**, then review commercial ranking. Turn on **Confirm : Commercial Ranking**, then **Confirm** |
| Combined Ranking | Review combined score. Choose Awarding when the form shows it. Add attachments with **+ Upload Attachment**. Turn on **Confirm : Combined Ranking**, then **Confirm** |

Combined ranking is available once technical ranking and commercial ranking are complete.

On Combined Ranking, use **Start Tender Negotiation** or **Open Tender Negotiation** when that callout appears. After a negotiation round, use **Start Next Round** or **Close Negotiation**. Closing the negotiation sends that round's ranking and awarded supplier to Tender Awarding.

## Tender Negotiation

Open **Tender Negotiation** at `/srm/transaction/tender-negotiation`. The list shows Code, Title, Description, Round, Negotiation Areas, Currency, Envelope, Stage, Bid Opening Date, and Status. Use **Start Negotiation** while the request is Not Started. Use **View** after the request has started. **Send Notifications** appears on started records and stays disabled in this version.

1. **Select Suppliers**. Select **Next**.
2. Choose **Tender Negotiation Area**: **Pricing Schedule**, **Technical Evaluation**, and **Tender Document**.
3. Enter Comment, turn on **Confirm Negotiation Request**, then **Confirm**.
4. Committee members **Approve** or **Reject**.
5. Select **Start Negotiation**.

Start a negotiation from Combined Ranking when the callout appears, or from **Start Negotiation** on this list.

## Tender Awarding

Open **Tender Awarding** at `/srm/transaction/tender-awarding`. The list shows Code, Title, Description, Selection, Currency, Awarded, and Committee Member Approval Status. Open a row. Use **Award Tender** or **View**.

On the record, review **Tender Awarding**, **Tender Details** or **RFX Details**, and **Supplier Ranking**. Enter the awarding Comment, upload documents with **Upload a document**, then turn on **Confirm Awarding Details**. Awarding Committee Members then **Approve** or **Reject**.

For Schedule Wise evaluation, the toolbar can show **Award** or **Enable KYC**. For Item Wise evaluation, those actions appear on each line. In this version those buttons stay disabled. The tooltips are **Awarding will be available in a later release.** and **The supplier's KYC is not approved. Enabling KYC will be available in a later release.**

## Related pages

- [Sourcing Management](/modules/sourcing-management/overview)
- [Master, Admin, and Supplier KYC](/modules/sourcing-management/masters-admin)
- [Corporate](/modules/corporate/overview)
- [Users and roles](/modules/configuration/users-roles)
- [Workflows](/modules/configuration/workflows)
