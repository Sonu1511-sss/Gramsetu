# Gram Panchayat Jivnara — Digital Gram Panchayat

> **One Village. One Digital Platform. Connected Governance.**  
> *Powered by TAVQEN Technologies*

An interactive, frontend-only Digital Gram Panchayat demonstration platform built with **React, TypeScript, Vite, Tailwind CSS, React Router, and Recharts**.

---

## Important Demo Notice

- **Frontend-only demonstration**: No backend, database, real authentication, or live external APIs (WhatsApp, SMS, AI) are connected.
- All citizen, household, member, project, financial, professional, business, and complaint datasets are realistic fictional sample data persisted in browser `localStorage`.
- Use the **Reset Demo Data** button in the top navbar or Settings page anytime to restore factory sample data.

---

## Key Features Included

1. **Centralized Village Configuration** (`src/config/villageConfig.ts` + editable via Settings):
   - Change village name, tagline, logo monogram, district, state, contact info, hero banner, and Panchayat branding dynamically.
2. **Public Village Website (`/`, `/about`, `/public/*`)**:
   - Full 11-link public navbar (`Home`, `About Village`, `Panchayat Members`, `Notices`, `Government Schemes`, `Development Works`, `Gram Sabha`, `Village Directory`, `Gallery`, `Contact`, `Login`).
   - Hero banner, Sarpanch welcome message, village statistics, public financial summary, schemes, gallery, and emergency contacts.
3. **15-Role Demo Login (`/login`) & Role-Based Dashboards (`/dashboard`)**:
   - Instant 1-click demo login cards + navbar role switcher for: `Super Admin`, `Sarpanch`, `Up-Sarpanch`, `Panch / Ward Member`, `Panchayat Secretary`, `Sahayak Secretary`, `Gram Rojgar Sahayak`, `Kotwar`, `Mate / Field Worker`, `Citizen`, `Student`, `Farmer`, `Professional`, `Business Owner`, and `Block / District Officer`.
4. **Full Governance, Development & Ecosystem Modules**:
   - **Sarpanch / Admin Dashboard**: 12 KPI cards, 6 Recharts visualizations, pending approvals queue, recent activity.
   - **Citizens & Households**: 100 fictional citizens + 40 households, full CRUD, ward/occupation filters, verification toggle, CSV export.
   - **Wards & Panchayat Members**: 10 wards + 15 members/staff with add/edit/view/filter.
   - **Gram Informer – Digital Kotwar**: 10 announcement categories, channels, `Draft → Review → Approved → Published → Delivered → Acknowledged` workflow & simulated delivery stats.
   - **Complaint Management System**: 30 complaints, 10 categories, 9-stage tracking timeline, photo upload preview, escalation, department referral, citizen feedback, reopen.
   - **Gram Sabha Management**: 5 meetings, list & calendar views, schedule, attendance marking, resolutions, action items, document preview.
   - **Government Schemes**: 10 sample schemes with category filters and details modal.
   - **Development Works & Financial Transparency**: 12 projects with separate Estimated, Sanctioned, Released, and Spent figures, charts, and CSV export.
   - **Field Workers, Directory, Professionals, Career Guidance, Farmer Portal, Local Businesses, Documents, Gallery, Reports, Demo AI Assistant, Notification Center, Roles & Audit Logs**.

---

## Running Locally & Deploying to Vercel

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Includes `vercel.json` SPA rewrites for seamless Vercel deployment.
