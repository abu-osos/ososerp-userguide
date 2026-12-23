# Workflow and automation

**Configuration → Workflow & Automation** defines how documents move through approval and automation.

End users act on waiting items from [Pending tasks](/guide/pending-tasks).

## Workflows

Open **Workflows** at `/configurations/workflows`.

1. Select **Add Workflow**.
2. In **Create New Workflow**, choose a standard workflow or **Condition-Based Workflow**, then continue to setup.
3. On **Workflow Basic Info**, set Company, Module, Document Type, Name, Default Approver, SLA - Reminder Settings, and Description.
4. Continue through **Workflow Status** and **Workflow Builder**.
5. Save or publish as the editor requires.

Success: **Workflow created successfully.**

## Workflow Action

Open **Workflow Action** at `/configurations/workflow-actions`. Select **Add Action**. Enter Action Code, Action Name, and Description. Save.

## Workflow Group

Open **Workflow Group** at `/configurations/workflow-groups`. Select **Add Workflow Group**. Enter Group Name, Company, and Description. Add users to the group. Save.

## Workflow Status

Open **Workflow Status** at `/configurations/workflow-statuses`. Select **Add Workflow Status**. Enter Status Code, Status Title, Colour, and Description. Save.

## Automation

**Automation** appears when workflow automation is enabled. Open `/configurations/automations`. Older addresses redirect here.

1. Select **Add Automation**.
2. Enter Automation Name and Description.
3. Turn on **Global** to apply the automation across modules and document types, or pick Module and Document Type.
4. Build the automation steps.
5. Select **Save As Draft** or **Save And Publish**.

## Related pages

- [Pending tasks](/guide/pending-tasks)
- [Document Type](/modules/configuration/customizations)
- [Configuration](/modules/configuration/overview)
