# System settings

**Configuration → System Settings** controls tenant-wide language, security, jobs, translations, layouts, and configuration profiles.

Footer **System settings** on the full menu is a personal account page. See [My account](/guide/my-account).

## General

Open **General**. The route is `/configurations/general` and opens the **Languages** tab.

Tabs:

- **Languages**
- **Date & Time**
- **Login & Security**
- **Password**
- **Brute Force Security**
- **Notifications**

### Languages

Set System Language, Primary Language, and Secondary Languages. Use **Add Language** to add a language, then **Save**. Success: **Language updated successfully**.

### Date & Time

Set Date Format and Time Format, then **Save**.

### Login & Security

Set Session Expiry (Idle Timeout - In Hours) and **Allow only one session per user**. A note says multiple sessions are allowed on a mobile device. Select **Save**.

### Password

Set length, character, and reset rules, including Force User to Reset Password (in days) and Reset Forget Password Link Expiry Duration (In Seconds). Select **Save**. Success: **Password Policy updated successfully**.

### Brute Force Security

Set Allow Consecutive Login Attempts and Re-Login After a Failed Attempt (Seconds). Select **Save**.

### Notifications

Turn Emails, In-App, Mobile, and SMS channels on or off for the tenant. Select **Save**.

## Schedule Jobs

Open **Schedule Jobs**. The route is `/configurations/schedule-jobs`.

1. Select **Add Scheduler**.
2. Choose Select Module and Select Job.
3. Enter Message, Type, Start Date, End Date, and Notification Method.
4. Set timing: With Intervals, Custom Schedule, Start Time, End Time, Repeat Interval (In Minutes) as needed.
5. Select **Save**.

## Localization

Open **Localization**. The route is `/configurations/localization`.

1. Filter by Module, Document Type, Element Type, or Keywords.
2. Select **Download Template** if you need a file to fill.
3. Select **Upload Localization**, then **Browse**.
4. Review with **Next**, then **Save**.

Success messages include **Localization file uploaded successfully** and **Your translation changes have been saved.**

## Layout Builder

Open **Layout Builder**. The route is `/configurations/layout-builder`.

The page is **Template Settings**: **Manage Standard & Quick Templates**. Choose **Standard Template** or **Quick Template**, adjust the layout, and **Save**.

This feature appears when Layout Builder is enabled for the environment.

## Configuration Management

Open **Configuration Management**. The route is `/configurations/config-management`.

1. Select **Add Configuration**.
2. Enter Name, Code, Module, Document Type, Description, and Category. Code uses an uppercase dotted value such as `FIN.AP.TOLERANCE`.
3. Select **Save**.

Child pages Feature Flags, Setting Definitions, Typed Tables, Promotion Pipeline, and Drift Detection currently show **Coming soon**.

**Platform Calendar** is listed under System Settings in the menu seed and has no screen in this version.

## Related pages

- [Emails and notifications](/modules/configuration/emails-notifications)
- [Language and theme](/guide/language-theme)
- [Configuration](/modules/configuration/overview)
