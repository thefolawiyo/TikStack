# TikStack

**The event operating system where great events come to life.**

TikStack is an all-in-one event ticketing, discovery, and management platform built in Lagos and tuned for Africa — enabling organizers to launch event pages, accept local and international payments, run 0.4s offline-ready QR check-ins, and settle payouts within 48 hours.

> **Project Status:** Active frontend UI build. All current screens run as an interactive client-side prototype; backend APIs, persistent storage, manual Admin Console KYB/KYC verification, and payment processing (Bachs Connect) are planned for the backend phase.

---

## Features Implemented

### Public Web & Event Discovery
- **Landing Page (`#/`)**
  - Architectural grid Hero section with animated floating event/ticket cards and instant search bar.
  - Featured Events with city/category filtering and unified empty state.
  - Organizer Toolkit Bento grid, interactive Attendee/Organizer 3-step showcase, and interactive `tikstack` CLI banner.
  - Producers showcase, dual-row Testimonials marquee, collapsible FAQs, Pre-footer CTA, and parallax cascade Footer.
- **Explore Events (`#/explore`)** — Full catalog search with category, location, price, and date filters.
- **Event Details (`#/event/:id`)** — Ticket tiers, venue map embed, organizer profile, and ticket purchase flow.
- **About (`#/about`)** — Brand story, origin timeline, culture marquee, filmstrip gallery, and team section.
- **Cookie Consent & Policy (`#/cookies`)** — Delayed cookie banner and interactive preference controls.
- **Sticky Navigation** — Scroll-aware header with Platform dropdown (*Organizers*, *Vendors*, *Pricing*) and responsive mobile drawer.

### Organizer Onboarding (Company / Agency)
- **5-Step Split-Layout Onboarding Flow**:
  1. **Select Account Type** (`#/get-started`) — *Solo Planner* vs. *Company or Agency*.
  2. **Account Details** (`#/onboarding/agency/account`) — Personal, company, email, phone, and password fields with validation.
  3. **Event Profile** (`#/onboarding/agency/events`) — Custom dropdowns for event type, audience size, and hosting frequency.
  4. **Verify Email** (`#/onboarding/agency/verify-email`) — 6-digit OTP verification with paste support and resend cooldown *(accepts any 6 digits in prototype mode)*.
  5. **Verify Company Details** (`#/onboarding/agency/verify-company`) — RC number, CAC Status Report upload, and Personal ID upload with animated progress bars, followed by the **Verification Submitted** confirmation modal (`#/onboarding/agency/submitted`).

---

## Tech Stack

- **Framework:** React 19 + TypeScript 5.8
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS v4 + custom `Vend Sans` & `Instrument Serif` typography
- **Testing:** Vitest 5 + Testing Library (`@testing-library/react`, `@testing-library/user-event`, `jsdom`)
- **Deployment:** Vercel (auto-deployed from `main`)

---

## Getting Started

### Prerequisites
- Node.js 20+
- npm 10+

### Installation & Local Development

```bash
git clone git@github.com:thefolawiyo/TixStack.git
cd TixStack
npm install
npm run dev
```

The dev server starts at `http://localhost:5173`.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start local Vite development server |
| `npm run build` | Type-check (`tsc -b`) and build production bundle to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm test` | Run automated Vitest unit & flow tests |

---

## Project Structure

```text
├── docs/
│   ├── adr/                 # Architecture Decision Records (+ plain-English companions)
│   └── plans/               # Step-by-step implementation plans
├── public/
│   ├── assets/              # SVGs, event imagery, and static media
│   └── fonts/               # Local Vend Sans font files
├── src/
│   ├── components/
│   │   ├── organizer/       # 5-step Company/Agency onboarding flow & tests
│   │   └── *.tsx            # Landing page sections, Explore, Details, About, Legal
│   ├── data/                # Mock events, testimonials, FAQs, and platform data
│   ├── test/                # Vitest setup
│   ├── types/               # TypeScript interfaces & validation helpers
│   ├── App.tsx              # Hash-based router and top-level state
│   ├── index.css            # Design tokens, typography, and micro-interaction animations
│   └── main.tsx             # React entry point
├── index.html
├── package.json
└── vitest.config.ts
```

---

## Architecture & Engineering Docs

- [ADR 0001 — Company / Agency Organizer Onboarding](docs/adr/0001-company-agency-organizer-onboarding.md) ([Plain-English Summary](docs/adr/0001-company-agency-organizer-onboarding.dummies.md))
- [Implementation Plan 0001 — Organizer Onboarding](docs/plans/0001-company-agency-organizer-onboarding.md)

---

## License

Private repository — © 2026 TikStack Technologies Ltd., Lagos, Nigeria.
