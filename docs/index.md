---
layout: home
hero:
  name: OSOS ERP
  text: User Guide
  tagline: Sign in, find your way around the workspace, and use People, Corporate, and Platform modules.
  image:
    src: /osos_full_logo.png
    alt: OSOS ERP
  actions:
    - theme: brand
      text: Getting started
      link: /guide/getting-started
    - theme: alt
      text: People
      link: /modules/people/overview
    - theme: alt
      text: Corporate
      link: /modules/corporate/overview
    - theme: alt
      text: Platform
      link: /modules/platform/overview
features:
  - title: First visit
    details: Open the app, sign in, and finish setup if your tenant is new.
    link: /guide/getting-started
  - title: Find a page
    details: Use the header, full menu, bookmarks, and recents to move around.
    link: /guide/full-menu
  - title: People
    details: Work in workforce and talent modules, from employees to appraisal.
    link: /modules/people/overview
  - title: Platform admin
    details: Configure the tenant, maintain master data, work with dashboards, and open extra Administration modules.
    link: /modules/platform/overview
---

<script setup>
import { withBase } from 'vitepress'
</script>

## What this guide covers

This guide explains the **OSOS ERP 3.0 core shell**, the **People** modules, the **Corporate** modules, and the **Platform** modules.

Corporate pages cover General Ledger, Expense Management, Event Management System, Procurement Management, Project Management, Resource Planning, Fleet Management, Travel Management, Document Management System, Contract Management, CRM, Service Desk Management, Succession Planning, and Sourcing Management. Platform pages cover Configuration, Enterprise Data Management, Dashboard, and the extra Administration modules: Email, Accounts Payable, Accounts Receivable, Inventory Management, Tax Management, Order Fulfillment, Budget Control, Treasury, Fixed Asset, Landed Cost Management, Asset Management, and Cash Management.

<div class="guide-cards">
  <a class="guide-card" :href="withBase('/guide/getting-started')">
    <strong>Getting started</strong>
    <span>The path from opening OSOS ERP to the home page.</span>
  </a>
  <a class="guide-card" :href="withBase('/guide/header')">
    <strong>Header</strong>
    <span>Menu, Home, company, language, tasks, theme, notifications, and profile.</span>
  </a>
  <a class="guide-card" :href="withBase('/modules/people/overview')">
    <strong>People</strong>
    <span>Open workforce and talent modules, from employee records to appraisal.</span>
  </a>
  <a class="guide-card" :href="withBase('/modules/platform/overview')">
    <strong>Platform</strong>
    <span>Open Configuration, Enterprise Data Management, Dashboard, and extra Administration modules.</span>
  </a>
  <a class="guide-card" :href="withBase('/modules/configuration/users-roles')">
    <strong>Users and roles</strong>
    <span>Add users, create roles, and grant module access.</span>
  </a>
  <a class="guide-card" :href="withBase('/modules/edm/enterprise-structure')">
    <strong>Companies</strong>
    <span>Maintain companies, departments, and enterprise structure.</span>
  </a>
  <a class="guide-card" :href="withBase('/guide/help-support')">
    <strong>Help and support</strong>
    <span>Use Need help? for workplace IT or OSOS Product Support.</span>
  </a>
</div>
