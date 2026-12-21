# Implementation Plan 0001: Company or Agency Event Organizer Onboarding Flow

- **Status:** `IMPLEMENTED`
- **Date:** 2026-12-19
- **Linked ADR:** [0001-company-agency-organizer-onboarding.md](../adr/0001-company-agency-organizer-onboarding.md)

---

## 1. Visual Assets to Download & Localize
Download from Figma MCP (never keep temporary `figma.com/api/mcp/asset/...` URLs in code):
- `public/assets/onboarding-agency-crowd.png` — Right-side festival crowd photo for Step 2 (`290:2001`, *Group Therapy night festival crowd in Lagos*).
- Reuse existing local onboarding photo for Steps 1, 3, 4, and 5 (`pexels-fotios-photos-13230616 1`, already saved in `public/assets/`).
- Use crisp inline SVGs (or existing local icon assets) for field icons (`buildings`, `profile`, `letter`, `lock`, `eye`/`eye-slash`, `calendar`, `profile-2user`, `clock`, `card`, `document-upload`, `chevron-down`, `arrow-left`, `arrow-right`).

---

## 2. Planned File Changes

### New Files
1. `src/types/organizerOnboarding.ts`
   - Typed interfaces for `CompanyOnboardingData`, `OnboardingStepId`, dropdown option constants (`COUNTRY_DIAL_CODES`, `EVENT_TYPES`, `AUDIENCE_SIZES`, `HOSTING_FREQUENCIES`, `PERSONAL_ID_TYPES`), and pure validation helpers (email format, password length >= 8, 6-digit OTP, RC number, file type/size <= 10 MB).
2. `src/components/organizer/OnboardingSplitLayout.tsx`
   - Shared responsive 2-column split layout matching Figma (`1440px` desktop: left form column at `max-w-[500px]` / `580px` with `← Back` control; right `rounded-[25px]` full-height photo panel; mobile: clean single-column layout without horizontal overflow and zero drop shadows).
3. `src/components/organizer/AccountDetailsStep.tsx` (`290:2001`)
   - Fields: `Business name`, `First name` + `Last name` (2-col row), `Email address`, `Phone number` (dial code dropdown `+234` + hairline divider + number input), `Password` (show/hide toggle + min 8 chars validation).
   - Full-width `btn-jambo-primary h-[46px] rounded-[15px]` `Continue →` CTA.
4. `src/components/organizer/EventProfileStep.tsx` (`419:649`)
   - 3 styled dropdown fields with leading icons & chevrons: `Event type` (default `Concerts & Festivals`), `Typical audience` (default `100 - 500 guests`), `Hosting frequency` (default `Monthly`).
   - Full-width `Continue →` CTA.
5. `src/components/organizer/VerifyEmailStep.tsx` (`419:926`)
   - Dynamic subtitle showing the user's entered email address.
   - 6 accessible single-character OTP input boxes (`inputMode="numeric"`) with auto-advance, Backspace-to-previous, arrow-key navigation, and 6-digit paste handling.
   - Full-width `Verify →` CTA + *"Didn’t receive a code? **Resend code**"* interactive link with cooldown feedback.
6. `src/components/organizer/VerifyCompanyStep.tsx` (`427:5222`)
   - **1. Business verification**: `Business Registration (RC) number` input (`e.g. RC-1849201`) + `Status Report` drag-and-drop / click-to-upload dropzone (`CAC Status Report · PDF, JPG, or PNG · Max 10 MB`).
   - **2. Personal verification**: Dynamic caption *"For **[First Last]** — matches the personal name entered during account creation."* + `Means of verification` dropdown (`Select ID type`) + `Upload personal ID document` dropzone (`Clear copy showing full name · PDF, JPG, or PNG · Max 10 MB`).
   - File validation feedback (rejects unsupported extensions or files > 10 MB loudly with inline error messages; displays selected filename, size, and remove button).
   - Full-width `Continue →` CTA.
7. `src/components/organizer/CompanyOnboardingFlow.tsx`
   - Orchestrates Steps 2–5, persists non-file draft fields in `sessionStorage`, handles Back/Forward transitions, and renders the approved post-Step-5 destination.

### Updated Files
8. `src/components/SelectAccountTypePage.tsx` (`355:2175`)
   - Align styling with Figma `355:2175` (clean zero-shadow cards, `Vend Sans` weights, `h-[46px] rounded-[15px]` primary button) and wire selecting `Company or Agency` + `Continue` to launch `CompanyOnboardingFlow`.
9. `src/App.tsx`
   - Add hash routes `#/onboarding/agency/account`, `#/onboarding/agency/events`, `#/onboarding/agency/verify-email`, `#/onboarding/agency/verify-company` (and post-submit route) so browser Back/Forward and direct step links work smoothly.

---

## 3. Test Strategy (Vitest + React Testing Library)
Once approved:
1. Install `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`, and `jsdom` as dev dependencies and add `"test": "vitest run"` to `package.json`.
2. Add `src/components/organizer/__tests__/CompanyOnboardingFlow.test.tsx` covering:
   - Selecting *Company or Agency* on `SelectAccountTypePage` navigates to Step 2.
   - Validation errors surface loudly on empty/invalid Step 2 fields (short password, invalid email, missing business/personal name).
   - Step 3 dropdown selections persist across Back/Next navigation.
   - Step 4 OTP supports typing, Backspace navigation, pasting a 6-digit code, and Resend feedback.
   - Step 5 interpolates the organizer's entered full name from Step 2, rejects invalid file types or >10 MB files loudly, accepts valid PDF/PNG/JPG uploads, and completes submission.

---

## 4. Risks & Edge Cases
- **Mobile layout on long forms (Steps 2 & 5):** Hide the right editorial photo panel below `lg` (`hidden lg:block`) so mobile users get an uncluttered, fast form with 0px horizontal overflow.
- **OTP paste edge cases:** Strip non-digits on paste and focus the last filled box cleanly.
- **Shadow rule compliance:** Ensure zero drop shadows on all onboarding cards, dropdowns, inputs, and dropzones (only Hero retains shadows).
- **Button consistency:** Keep all primary buttons at `h-[46px] rounded-[15px]` (`btn-jambo-primary`) with the `<span>` wrapper for the tilted text-roll hover animation.

---

## 5. Verification Steps
1. `npm test` — All new unit & flow tests pass.
2. `npm run build` (`tsc -b && vite build`) — 0 TypeScript or bundle errors.
3. Live browser verification at `http://127.0.0.1:5173/` across desktop (`1440×900`) and mobile (`390×844`): walk through all 5 screens end-to-end, test Back navigation, OTP entry/paste, file uploads, and verify 0 console errors, 0 failed network requests, and 0px horizontal overflow.
