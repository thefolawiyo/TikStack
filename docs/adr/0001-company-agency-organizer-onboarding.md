# ADR 0001: Company or Agency Event Organizer Onboarding Flow

- **Status:** `IMPLEMENTED`
- **Date:** 2026-12-19
- **Feature:** Event Organizer App — Company or Agency 5-Step Onboarding Flow
- **Figma References:**
  1. Select Account Type (`355:2175`)
  2. Create Company or Agency Account (`290:2001`)
  3. Tell us about your events (`419:649`)
  4. Verify Email (`419:926`)
  5. Verify Company Details (`427:5222`)

---

## 1. Context
Jambo currently renders a public marketing/event-discovery web app with a standalone `SelectAccountTypePage` (`#/get-started`) that displays two options (*Solo Planner* and *Company or Agency*) but does not yet transition into a dedicated organizer onboarding experience.

We are now beginning the **Event Organizer (Company or Agency)** application flow, starting with the 5-step onboarding funnel designed in Figma:
1. **Select Account Type** (`355:2175`) — Choose *Solo Planner* or *Company or Agency*.
2. **Create Company or Agency Account** (`290:2001`) — Collect business name, first/last name, email, phone number (with country dial code), and password.
3. **Tell us about your events** (`419:649`) — Collect event type, typical audience size, and hosting frequency.
4. **Verify Email** (`419:926`) — 6-digit OTP verification bound to the email entered in Step 2, with a resend-code action.
5. **Verify Company Details** (`427:5222`) — Collect Business Registration (RC) number, CAC Status Report upload (`PDF/JPG/PNG`, max 10 MB), personal ID type selection, and personal ID document upload (`PDF/JPG/PNG`, max 10 MB), dynamically referencing the organizer's personal name from Step 2.

---

## 2. Open Questions (Zero Assumptions Policy)
Before writing implementation code, please confirm:
1. **Post-Step 5 Destination:** What should happen when the user clicks **Continue** on Step 5 (*Verify Company Details*)?
   - Option A: Show a clean *"Verification submitted — we're reviewing your workspace"* confirmation state with a summary & button back to Home (until the Organizer Dashboard Figma screens are ready).
   - Option B: Route directly into a stub Organizer Dashboard shell.
2. **Email OTP Behavior (Frontend-Only Phase):** Since no backend auth/email service is connected yet, should Step 4 (*Verify Email*) accept **any 6-digit numeric code** for prototype testing (with a subtle helper note or clean validation), or require a fixed demo code (e.g., `123456`)?
3. **Email Placeholder Copy (Step 2):** Figma (`290:2001`) currently shows `e.g. Ajanlekoko Dopemu` inside the *Email address* field. Should we replace it with a realistic email placeholder (e.g., `e.g. jimmy@apaulsonlive.com`) or keep the Figma placeholder verbatim?
4. **Automated Test Runner:** The repo does not currently have a test runner installed. Confirm that we should install **Vitest + React Testing Library + jsdom** to write unit/flow regression tests for this feature and future organizer modules.

---

## 3. Options Considered

### Option A — Modular Multi-Step Organizer Flow Container (`CompanyOnboardingFlow`) + Hash Sub-Routes (Recommended)
- Introduce a dedicated `src/components/organizer/` directory containing:
  - `OnboardingSplitLayout.tsx` — Shared two-column split layout (left scrollable form column with `Back` control, right rounded `25px` full-height editorial photo panel, mobile-first responsive stacking, zero drop shadows).
  - `CompanyOnboardingFlow.tsx` — State orchestrator holding typed `CompanyOnboardingState` (persisted in `sessionStorage` so refreshing mid-flow doesn't wipe entered fields, while excluding raw `File` objects gracefully).
  - Step components: `AccountDetailsStep.tsx`, `EventProfileStep.tsx`, `VerifyEmailStep.tsx`, `VerifyCompanyStep.tsx`.
- Wire hash routes (`#/get-started`, `#/onboarding/agency/account`, `#/onboarding/agency/events`, `#/onboarding/agency/verify-email`, `#/onboarding/agency/verify-company`) in `src/App.tsx` while keeping `Back` navigation seamless across steps and browser history.

### Option B — Single Monolithic Component Inside `SelectAccountTypePage.tsx`
- Embed all 5 steps inside `SelectAccountTypePage.tsx` with a local `step` integer.
- **Rejected:** Harder to maintain, test, and extend when *Solo Planner* onboarding and the *Organizer Dashboard* are added next; also breaks deep-linking and browser Back button ergonomics.

---

## 4. Trade-offs
| Dimension | Option A (Modular Flow + Hash Routes) | Option B (Single Monolith) |
| --- | --- | --- |
| Maintainability | High — each Figma screen maps 1:1 to a focused component | Low — grows quickly into a 1,000+ line file |
| URL & Back Button UX | Native browser Back/Forward works cleanly between steps | Back button exits onboarding entirely |
| Testability | Each step & validation rule can be unit-tested independently | Harder to isolate step transitions |
| Initial Effort | Slightly more files up front | Faster initially, higher refactor cost later |

---

## 5. Decision
Adopt **Option A**: create a modular `src/components/organizer/` architecture with a shared `OnboardingSplitLayout`, typed multi-step state, hash-based step routing, real client-side validation (email, min-8-char password, 6-digit OTP UX with auto-advance & paste, file type/10 MB size checks), and Vitest + Testing Library coverage.

---

## 6. Consequences
- **Positive:** Clean foundation for the upcoming Organizer Dashboard, Solo Planner flow, and future backend/Bachs Connect KYB API integration (Step 5's RC number, CAC Status Report, and personal ID map cleanly onto Bachs Connect verification inputs).
- **Positive:** Consistent Jambo design tokens (`Vend Sans`, `h-[46px] rounded-[15px]` primary buttons, zero drop shadows outside Hero, responsive desktop + mobile layout).
- **Trade-off:** File uploads (`CAC Status Report`, `Personal ID`) are held in client memory during this frontend phase until a backend storage endpoint is connected.

---

## 7. Addendum — Manual Admin Verification Workflow (Recorded 2026-12-19)
- **Manual Verification Model:** Organizer KYB/KYC verification is handled **manually** for now (not automated via a third-party identity vendor).
- **Document Storage & Retrieval:** Both documents uploaded in Step 5 (*CAC Status Report* and *Personal ID document*) must be persisted to private storage and linked to the organizer's application record (alongside RC number, legal business name, personal full name, and selected ID type) so admins can inspect/preview them securely.
- **Admin Console Review Flow:** The Admin Console must provide a verification queue where an admin can:
  1. View pending Company/Agency applications and all submitted metadata.
  2. Preview/download both uploaded verification documents (`CAC Status Report` and `Personal ID`).
  3. Mark the user/account as **Verified** (recording `verificationStatus = 'VERIFIED'`, `verifiedBy`, and `verifiedAt` for auditability).
- **Status Lifecycle:** New agency accounts start as `PENDING_VERIFICATION` upon Step 5 submission and transition to `VERIFIED` once approved by an admin in the Admin Console.

