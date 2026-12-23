# Sourcing Management

**Sourcing Management** is where purchasing teams run tenders and RFX, review supplier documents, open bids, rank suppliers, negotiate, and award. Open it from **Menu → Corporate → Service → Sourcing Management**.

The module has no landing page. `/srm` does not open a home screen. Choose a child page from the menu. App routes use `/srm`. The menu id is `sms`.

## Open a page

1. Select **Menu** in the header, or press **Ctrl+K** / **⌘K**.
2. Filter **Domain** to **Corporate**.
3. Filter **Capability** to **Service**.
4. Open **Sourcing Management**, then a page.

You see only the pages your role grants.

## Menu sections

| Section | Pages |
| --- | --- |
| Approval | Tender Approval, RFX Approval, Tender Payment Document Review |
| Transactions | Tender, RFX, FAQ, Pre-bid Clarifications, Bid Opening, Commercial Bid Opening, Supplier Ranking, Tender Negotiation, Tender Awarding |
| Master | Procurement Categories, Document Types, Calendar Dates, Price Bid Format, Technical Criteria, Tender Committee, Department Master, Document Master, Email Master |
| Admin | User Management |
| Supplier Management | Supplier KYC |

## What each area is for

| Area | Use it to |
| --- | --- |
| [Approval and Transactions](/modules/sourcing-management/transactions) | Review tender payment proofs, create Tender and RFX, open bids, rank suppliers, negotiate, and award |
| [Master, Admin, and Supplier KYC](/modules/sourcing-management/masters-admin) | Keep sourcing masters, review module users, and invite suppliers for KYC |

## Typical path

1. Maintain [masters](/modules/sourcing-management/masters-admin) such as Document Types, Calendar Dates, Price Bid Format, Technical Criteria, Tender Committee, and Document Master.
2. Invite suppliers and review [Supplier KYC](/modules/sourcing-management/masters-admin).
3. Create a [Tender or RFX](/modules/sourcing-management/transactions), then complete strategy, general information, pricing, documents, and assigned suppliers when those sections appear.
4. Review tender payment documents when a document fee applies.
5. Open bids, rank suppliers, negotiate if needed, and complete Tender Awarding.

Company users and roles stay in [Users and roles](/modules/configuration/users-roles). Shared company, department, bank, and supplier masters stay in [Enterprise Data Management](/modules/edm/overview).

## Working in lists

Most Sourcing Management pages are lists. Use **Search**, **Filter**, **Sort**, **Column Selection**, and **Refresh**. Typical row actions are **View** and **Delete**. Open a row, then use **Edit** when the record can still change. On a form, use **Save** and **Cancel**. Use **Active** / **Inactive** when the form shows that toggle.

## Active menu pages

| Page | Route | What you do |
| --- | --- | --- |
| Tender Approval | `/srm/tender-approval` | Listed in the menu |
| RFX Approval | `/srm/rfx-approval` | Listed in the menu |
| Tender Payment Document Review | `/srm/tender-payment-document-review` | Open a row to **Review** payment proofs |
| Tender | `/srm/transaction/tender` | Select **Add Tender**, then **Save** |
| RFX | `/srm/transaction/rfx` | Select **Add RFX**, then **Save** |
| FAQ | `/srm/transaction/faq` | Select **Add FAQ**, then **Save** |
| Pre-bid Clarifications | `/srm/transaction/pre-bid-clarifications` | Listed in the menu |
| Bid Opening | `/srm/transaction/bid-opening` | Open a row, then approve openers and open the bid |
| Commercial Bid Opening | `/srm/transaction/commercial-bid-opening` | Open a row, then approve and review commercial bids |
| Supplier Ranking | `/srm/transaction/supplier-ranking` | Open a row, then confirm ranking |
| Tender Negotiation | `/srm/transaction/tender-negotiation` | Use **Start Negotiation** or **View** |
| Tender Awarding | `/srm/transaction/tender-awarding` | Use **Award Tender** or **View** |
| Procurement Categories | `/srm/procurement-categories` | Listed in the menu |
| Document Types | `/srm/document-types` | Select **Add Document Type**, then **Save** |
| Calendar Dates | `/srm/calendar-dates` | Select **Add Calendar Date**, then **Save** |
| Price Bid Format | `/srm/price-bid-format` | Select **Add Price Bid Format**, then **Save** |
| Technical Criteria | `/srm/technical-criteria` | Select **Add Technical Criteria**, then **Save** |
| Tender Committee | `/srm/tender-committee` | Open a committee, then assign users |
| Department Master | `/srm/department-master` | Listed in the menu |
| Document Master | `/srm/document-master` | Select **Add Document**, then **Save** |
| Email Master | `/srm/email-master` | Listed in the menu |
| User Management | `/srm/users-management` | Review users. Select **View** |
| Supplier KYC | `/srm/supplier-management/supplier-kyc` | Select **Generate Link**, then review KYC |

## Menus with no screen

These menus are listed and have no screens in this version:

- **Tender Approval** (`/srm/tender-approval`)
- **RFX Approval** (`/srm/rfx-approval`)
- **Pre-bid Clarifications** (`/srm/transaction/pre-bid-clarifications`)
- **Procurement Categories** (`/srm/procurement-categories`)
- **Department Master** (`/srm/department-master`)
- **Email Master** (`/srm/email-master`)

Tender and RFX records still use **Confirm** on the draft form, workflow **Action** when a workflow is configured, and **Publish** on the list after approval. Procurement Category and Department remain fields on Tender and RFX General Information.

No Sourcing Management menu is hidden in this version.

## Related pages

- [Approval and Transactions](/modules/sourcing-management/transactions)
- [Master, Admin, and Supplier KYC](/modules/sourcing-management/masters-admin)
- [Corporate](/modules/corporate/overview)
- [Event Management System](/modules/event-management/overview)
- [Full menu](/guide/full-menu)
- [Users and roles](/modules/configuration/users-roles)
- [Enterprise Data Management](/modules/edm/overview)
