# ClassVerse

This is a Next.js project for ClassVerse, a secure, production-ready Admin Panel for a multi-academy class booking system.

## Getting Started

First, install the dependencies:

```bash
npm install
```

Next, set up your environment variables. Copy the `.env.example` file to a new file named `.env.local`:

```bash
cp .env.example .env.local
```

Now, fill in the values in `.env.local` with your Firebase and Stripe credentials.

Finally, run the development server:

```bash
npm run dev
```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Language**: TypeScript
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/)
- **Backend**: Firebase (Authentication, Firestore, Functions, Storage)
- **Payments**: Stripe

## Core Features

- **Dashboard**: KPIs (active students, MRR, etc.), recent orders/enrolments, and tasks.
- **Calendar**: Manage class sessions with month/week/day views and drag-drop rescheduling.
- **Class Management**: Create and manage class templates and sessions.
- **Enrolments**: View and manage enrolments with status tracking and bulk actions.
- **Students & Families**: Manage student and guardian information.
- **Staff Management**: Manage coach and staff profiles, availability, and assignments.
- **E-commerce**: A simple shop for products, inventory, and orders.
- **Payments**: Track Stripe charges, refunds, and payouts.
- **Messaging**: Send announcements and reminders via Email, SMS, or Push Notifications.
- **Reporting**: In-depth reports on revenue, attendance, and more.
- **Settings**: Configure academy details, locations, roles, and integrations.
- **Audit Log**: Track all data modifications for accountability.

## User Roles

The application supports multiple user roles with specific permissions:

- **Owner**: Full access within their academy.
- **Manager**: Full access within their academy.
- **Coach**: Limited to assigned classes and attendance.
- **Registrar**: Manages enrolments and payments.
- **Support**: Read-only access plus the ability to issue refunds.
- **ReadOnly**: Dashboard and reports access only.

Role-based access control is enforced both on the client-side (UI gating) and server-side (Firestore Security Rules).
