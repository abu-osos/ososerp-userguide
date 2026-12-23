# Customizations

**Configuration → Customizations** holds navigators, appearance, document types, datasets, reports, rules, and related builders.

Most screens follow list → add → view → edit, with **Save** and **Cancel**.

## Navigator

Open **Navigator** at `/configurations/navigators`. Select **Add Navigator**. Enter Navigation Name, Module, Document Type, Navigation URL, Icon Selection, and whether the link is internal or external. Save.

## Appearance Designer

Open **Appearance Designer** at `/configurations/appearence-designer`. Select **Add Design**. Set Name, Type, Header Bar Text, header colors and logo, Welcome Logo, and Welcome Message. Save.

Personal theme colors stay on [Language and theme](/guide/language-theme). Appearance Designer changes branding for the tenant.

## Document Type

Open **Document Type** at `/configurations/document-types`. Select **Add Document Type**. Enter Name, ID, Ref No, and Module. Use the editor tabs for structure, behavior, document codes, process, output, and field logic. Save.

## Document Category

Open **Document Category** at `/configurations/document-category`. Select **Add Document Category**. Enter Module, Document Type, Document Category Code, Document Category Title, and Description. Mark **Is Default** when needed. Save.

## Dataset

Open **Dataset** at `/configurations/data-source`. Select **Add Dataset**, then **Create New Dataset**. Choose **Custom Dataset** or **System Dataset**. Enter Dataset Code, Dataset Name, Access, Modules, and Description. Save.

Dashboard datasets are a separate list under [Dashboard Configuration](/modules/configuration/dashboard-configuration).

## Report Builder

Open **Report Builder** at `/configurations/customization/report-builder`. Select **Add Report**. Enter Report Code, Title, Description, Category, and Report Type. Save.

## Report Scheduler

Open **Report Scheduler** at `/configurations/customization/report-scheduler`. Select **Create Report Schedule**. Enter Code, Name, Module, Reports, Status, Export File Name, and Recurrence. Save.

## Rule Sets

Open **Rule Sets** at `/configurations/customization/rule-sets`. Select **New Rule Set**. Enter Name, Code, Module, Context Entity, Document Type, and Evaluation Mode. Use **Add Rule** and **Test Rule Set**, then Save.

## Attachment Library

Open **Attachment Library** at `/configurations/customization/attachment-master`. Select **Add Attachment**. Enter Attachment Code, Attachment Title, Document Category, Document Types, and Modules. Save.

## Named Conditions

Open **Named Conditions** at `/configurations/customization/named-conditions`. Select **Add Condition**. Enter Expression Name, Label, Business Object, and Description. Use **Run** to test. Save.

## Business Object

Open **Business Object** at `/configurations/business-objects`. Select **Add Business Object**. Enter Name, Physical Name, Display Name, Schema, and Access Category. Save.

## Formula Builder

**Formula Builder** appears when the `lcncMVP` flag is on. In this environment that flag is off, so the menu is hidden.

When it is on, open `/configurations/customization/formula-builder`. Use **Add Calculated Field** or **Add Document Code**, then **Save draft** or **Publish**.

## Template Builder

**Template Builder** appears when the `templateBuilder` flag is on. In this environment that flag is off.

When it is on:

| Page | Route | Day-to-day action |
| --- | --- | --- |
| Templates | `/configurations/template-builder` | **Add Template** |
| Generated Documents | `/configurations/generated-documents` | **Generate Document** |
| Template User Groups | `/configurations/document-user-groups` | **Add User Group** |

## Related pages

- [Dashboard Configuration](/modules/configuration/dashboard-configuration)
- [Configuration](/modules/configuration/overview)
