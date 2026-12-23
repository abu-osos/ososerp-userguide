# Recruitment

**Recruitment** is where hiring teams post jobs, track applications, and run interviews and assessments. Employees use internal jobs and interviews in [Self Service](/modules/people/self-service).

Open it from **Menu → People → Talent → Recruitment**. The module has no landing page.

## Insight Hub

Open **Insight Hub** at `/recruitment/insightHub` to review published recruitment dashboards.

## Hiring flow

### Recruitment Request

Open **Recruitment Request** at `/recruitment/request`. Select **Add Recruitment Request**, fill the request, then **Save**.

### Post Job

Open **Post Job** at `/recruitment/post-job`.

1. Select **Add Job Post**.
2. Complete job details, screening questions, and hiring process panels. Use **Add Question** and **Add Interview Panel** when those sections appear.
3. Select **Save**.

### Job Opening Template

Open **Job Opening Template** at `/recruitment/job-opening-template`. Select **Add Template**, then **Save**.

### Manage Candidates

Open **Manage Candidates** at `/recruitment/manage-candidates`.

1. Select **Add Candidate** to add a candidate manually.
2. Use import when you need to load candidates from a file. Download the template if asked, upload, validate, then create the selected candidates.

In this environment `enableDynamicManageCandidates` is **on**, so Manage Candidates uses the dynamic candidate screens.

### Application Tracking

Open **Application Tracking** at `/recruitment/application-tracking`. Review applications for a job post, move candidates through the hiring process, and schedule interviews or assessments.

In this environment `enableDynamicApplicationTracking` is **off**, so Application Tracking uses the standard screens.

## Interviews and assessments

**Interviews Configuration** at `/recruitment/interview-configuration` opens **Interviewer Category List**. Use the inner pages for Interviewer List, Interview Location Details, and Interview Form Master. Add with **Add Interviewer Category**, **Add Interviewer**, **Add Interview Location**, and **Add Interview Form**. The Interviewer Categories menu is hidden; open it from Interviews Configuration.

Open **Manage Interviews** at `/recruitment/manage-interviews` to schedule and review interviews.

| Page | Route | Add button |
| --- | --- | --- |
| Assessment Master | `/recruitment/assessment-master` | **Add Assessment**. Use **Add Section** and **Add New Question** |
| Assessments Marking Sheet | `/recruitment/marking-sheet` | Open a sheet and enter marks |
| Manage Assessments | `/recruitment/manage-assessments` | Review scheduled assessments |

## Job Post Master

Recruitment keeps its own copies of some HR masters:

| Page | Route | Add button |
| --- | --- | --- |
| Experience Level | `/recruitment/experience-level` | **Add Experience Level** |
| Sites | `/recruitment/site` | **Add Site** |
| Compensation | `/recruitment/compensation` | **Add Compensation** |
| Employee Benefit | `/recruitment/employee-benefit` | **Add Employee Benefit** |

**Department** and **Location** under Job Post Master are hidden. Maintain those records in [Enterprise Data Management](/modules/edm/overview).

## Administration and reports

| Page | Route | Add button or notes |
| --- | --- | --- |
| Manage Hiring Process | `/recruitment/manage-hiring-process` | **Add Hiring Process**. Use **Add Hiring Process Step** |
| Candidate Tags | `/recruitment/candidate-tags` | **Add Tag** |
| Job Portal Setting | `/recruitment/job-portal-setting` | **Add Appearance Design** |
| Application Status | `/recruitment/application-status` | **Add Application Status** |
| Setting | `/recruitment/setting` | **Add Integration** |
| Reports | `/recruitment/reports` | Run recruitment reports |

**Dashboard Preview** is listed in the menu and has no screen in this version.

## Related pages

- [People](/modules/people/overview)
- [Self Service](/modules/people/self-service)
- [Employee Management Center](/modules/people/employee-management)
