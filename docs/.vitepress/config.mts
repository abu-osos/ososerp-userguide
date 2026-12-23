import { defineConfig } from 'vitepress';

const base = process.env.GITHUB_PAGES === 'true' ? '/ososerp-userguide/' : '/';

export default defineConfig({
  title: 'OSOS ERP User Guide',
  description:
    'How to sign in, use the OSOS ERP 3.0 workspace, and work in People, Corporate, and Platform modules.',
  lang: 'en-US',
  base,
  cleanUrls: true,
  lastUpdated: false,
  head: [
    ['link', { rel: 'icon', href: `${base}favicon.ico` }],
    ['meta', { name: 'theme-color', content: '#003366' }],
  ],
  themeConfig: {
    logo: '/osos_logo.png',
    siteTitle: 'OSOS ERP User Guide',
    search: {
      provider: 'local',
    },
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Getting started', link: '/guide/getting-started' },
      { text: 'Workspace', link: '/guide/header' },
      { text: 'People', link: '/modules/people/overview' },
      { text: 'Corporate', link: '/modules/corporate/overview' },
      { text: 'Platform', link: '/modules/platform/overview' },
      { text: 'Help', link: '/guide/help-support' },
    ],
    sidebar: [
      {
        text: 'Getting started',
        items: [
          { text: 'Overview', link: '/guide/getting-started' },
          { text: 'Sign in', link: '/guide/sign-in' },
          { text: 'First-time setup', link: '/guide/first-time-setup' },
          { text: 'Home page', link: '/guide/home' },
        ],
      },
      {
        text: 'Using the workspace',
        items: [
          { text: 'Header', link: '/guide/header' },
          { text: 'Full menu', link: '/guide/full-menu' },
          { text: 'Bookmarks and recents', link: '/guide/bookmarks-recents' },
          { text: 'Switch company', link: '/guide/switch-company' },
          { text: 'Language and theme', link: '/guide/language-theme' },
        ],
      },
      {
        text: 'Account and help',
        items: [
          { text: 'Notifications', link: '/guide/notifications' },
          { text: 'Pending tasks', link: '/guide/pending-tasks' },
          { text: 'My account', link: '/guide/my-account' },
          { text: 'Help and support', link: '/guide/help-support' },
          { text: 'Sign out', link: '/guide/sign-out' },
          { text: 'Common messages', link: '/guide/common-messages' },
        ],
      },
      {
        text: 'People',
        items: [
          { text: 'Overview', link: '/modules/people/overview' },
          { text: 'Employee Management Center', link: '/modules/people/employee-management' },
          { text: 'Attendance Management', link: '/modules/people/attendance' },
          { text: 'Leave Management', link: '/modules/people/leave' },
          { text: 'Payroll Management', link: '/modules/people/payroll' },
          { text: 'Compensation & Benefits', link: '/modules/people/compensation-benefits' },
          { text: 'Loan Management', link: '/modules/people/loans' },
          { text: 'Self Service', link: '/modules/people/self-service' },
          { text: 'Recruitment', link: '/modules/people/recruitment' },
          { text: 'Learning & Development', link: '/modules/people/learning-development' },
          { text: 'Appraisal', link: '/modules/people/appraisal' },
          { text: 'Competency', link: '/modules/people/competency' },
        ],
      },
      {
        text: 'Corporate',
        items: [
          { text: 'Overview', link: '/modules/corporate/overview' },
        ],
      },
      {
        text: 'Event Management System',
        items: [
          { text: 'Overview', link: '/modules/event-management/overview' },
          { text: 'Events', link: '/modules/event-management/events' },
          { text: 'Masters', link: '/modules/event-management/masters' },
          { text: 'Resources and administration', link: '/modules/event-management/resources-admin' },
        ],
      },
      {
        text: 'Project Management',
        items: [
          { text: 'Overview', link: '/modules/project-management/overview' },
          { text: 'Projects', link: '/modules/project-management/projects' },
          { text: 'Settings and Project Setup', link: '/modules/project-management/setup' },
          { text: 'Admin', link: '/modules/project-management/admin' },
        ],
      },
      {
        text: 'Fleet Management',
        items: [
          { text: 'Overview', link: '/modules/fleet-management/overview' },
          { text: 'Vehicles', link: '/modules/fleet-management/vehicles' },
          { text: 'Operations', link: '/modules/fleet-management/operations' },
          { text: 'Masters', link: '/modules/fleet-management/masters' },
          { text: 'Reports', link: '/modules/fleet-management/reports' },
        ],
      },
      {
        text: 'CRM',
        items: [
          { text: 'Overview', link: '/modules/crm/overview' },
          { text: 'Pipeline', link: '/modules/crm/pipeline' },
          { text: 'Activities', link: '/modules/crm/activities' },
          { text: 'Master and administration', link: '/modules/crm/masters-admin' },
          { text: 'Reports', link: '/modules/crm/reports' },
        ],
      },
      {
        text: 'Sourcing Management',
        items: [
          { text: 'Overview', link: '/modules/sourcing-management/overview' },
          { text: 'Approval and Transactions', link: '/modules/sourcing-management/transactions' },
          { text: 'Master, Admin, and Supplier KYC', link: '/modules/sourcing-management/masters-admin' },
        ],
      },
      {
        text: 'Document Management System',
        items: [
          { text: 'Overview', link: '/modules/document-management/overview' },
          { text: 'Workspace', link: '/modules/document-management/workspace' },
          { text: 'Admin', link: '/modules/document-management/admin' },
        ],
      },
      {
        text: 'Contract Management',
        items: [
          { text: 'Overview', link: '/modules/contract-management/overview' },
        ],
      },
      {
        text: 'Service Desk Management',
        items: [
          { text: 'Overview', link: '/modules/service-desk/overview' },
          { text: 'Requests and tasks', link: '/modules/service-desk/requests' },
          { text: 'Admin and masters', link: '/modules/service-desk/admin-masters' },
        ],
      },
      {
        text: 'Resource Planning',
        items: [
          { text: 'Overview', link: '/modules/resource-planning/overview' },
        ],
      },
      {
        text: 'Travel Management',
        items: [
          { text: 'Overview', link: '/modules/travel-management/overview' },
        ],
      },
      {
        text: 'General Ledger',
        items: [
          { text: 'Overview', link: '/modules/general-ledger/overview' },
        ],
      },
      {
        text: 'Expense Management',
        items: [
          { text: 'Overview', link: '/modules/expense-management/overview' },
        ],
      },
      {
        text: 'Procurement Management',
        items: [
          { text: 'Overview', link: '/modules/procurement/overview' },
        ],
      },
      {
        text: 'Succession Planning',
        items: [
          { text: 'Overview', link: '/modules/succession-planning/overview' },
        ],
      },
      {
        text: 'Platform',
        items: [
          { text: 'Overview', link: '/modules/platform/overview' },
        ],
      },
      {
        text: 'Email',
        items: [
          { text: 'Overview', link: '/modules/email/overview' },
        ],
      },
      {
        text: 'Accounts Payable',
        items: [
          { text: 'Overview', link: '/modules/accounts-payable/overview' },
        ],
      },
      {
        text: 'Accounts Receivable',
        items: [
          { text: 'Overview', link: '/modules/accounts-receivable/overview' },
        ],
      },
      {
        text: 'Inventory Management',
        items: [
          { text: 'Overview', link: '/modules/inventory-management/overview' },
        ],
      },
      {
        text: 'Tax Management',
        items: [
          { text: 'Overview', link: '/modules/tax-management/overview' },
        ],
      },
      {
        text: 'Order Fulfillment',
        items: [
          { text: 'Overview', link: '/modules/order-fulfillment/overview' },
        ],
      },
      {
        text: 'Budget Control',
        items: [
          { text: 'Overview', link: '/modules/budget-control/overview' },
        ],
      },
      {
        text: 'Treasury',
        items: [
          { text: 'Overview', link: '/modules/treasury/overview' },
        ],
      },
      {
        text: 'Fixed Asset',
        items: [
          { text: 'Overview', link: '/modules/fixed-asset/overview' },
        ],
      },
      {
        text: 'Landed Cost Management',
        items: [
          { text: 'Overview', link: '/modules/landed-cost/overview' },
        ],
      },
      {
        text: 'Asset Management',
        items: [
          { text: 'Overview', link: '/modules/asset-management/overview' },
        ],
      },
      {
        text: 'Cash Management',
        items: [
          { text: 'Overview', link: '/modules/cash-management/overview' },
        ],
      },
      {
        text: 'Configuration',
        items: [
          { text: 'Overview', link: '/modules/configuration/overview' },
          { text: 'Tenant and subscription', link: '/modules/configuration/tenant-subscription' },
          { text: 'Users and roles', link: '/modules/configuration/users-roles' },
          { text: 'Calendars, terms, and segments', link: '/modules/configuration/company-setup' },
          { text: 'System settings', link: '/modules/configuration/system-settings' },
          { text: 'Emails and notifications', link: '/modules/configuration/emails-notifications' },
          { text: 'Customizations', link: '/modules/configuration/customizations' },
          { text: 'Workflow and automation', link: '/modules/configuration/workflows' },
          { text: 'Logs, integration, and survey', link: '/modules/configuration/logs' },
          { text: 'Dashboard Configuration', link: '/modules/configuration/dashboard-configuration' },
        ],
      },
      {
        text: 'Enterprise Data Management',
        items: [
          { text: 'Overview', link: '/modules/edm/overview' },
          { text: 'Working with masters', link: '/modules/edm/working-with-masters' },
          { text: 'Reference data and masters', link: '/modules/edm/reference-and-masters' },
          { text: 'Company and enterprise structure', link: '/modules/edm/enterprise-structure' },
          { text: 'Address and finance setup', link: '/modules/edm/address-and-finance' },
        ],
      },
      {
        text: 'Dashboard',
        items: [
          { text: 'View and build dashboards', link: '/modules/dashboard/overview' },
        ],
      },
    ],
    footer: {
      message: 'OSOS ERP 3.0 user guide',
      copyright: 'For product support, use Need help? in the ERP.',
    },
    outline: {
      label: 'On this page',
      level: [2, 3],
    },
    docFooter: {
      prev: 'Previous',
      next: 'Next',
    },
  },
});
