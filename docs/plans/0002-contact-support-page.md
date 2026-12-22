# Implementation Plan 0002: TikStack Contact Support Page (`#/contact`)

- **Status:** `IMPLEMENTED`
- **Linked ADR:** [0002-contact-support-page.md](../adr/0002-contact-support-page.md)
- **Date:** 2026-12-22

---

## 1. Step-by-Step File Changes

1. **Create `src/data/supportData.ts`**
   - Define typed `SupportRole` (`'attendee' | 'organizer' | 'partner'`), `QuickHelpTopic`, `SupportFaqItem`, and `SupportChannel`.
   - Author TikStack-specific quick-help topics and FAQs for both **Attendees** (missing QR pass, refunds/cancellations, failed bank transfer/card payment, OTP sign-in) and **Organizers** (48h payouts, manual CAC/ID verification, `2.5% + ₦100` fees, 0.4s offline QR check-in, promoter codes).
   - Define role-specific topic dropdown options for `JamboSelect`.

2. **Create `src/components/ContactSupportPage.tsx`**
   - Use TikStack's sticky `Navbar` and parallax `FooterSection`.
   - **Hero + Search:** `TIKSTACK SUPPORT` pill, editorial headline with italic `#ff5200` Instrument Serif accent, live search input filtering FAQs and quick-help topics.
   - **Role Switcher & Quick-Help Grid:** `I'm an Attendee` / `I'm an Organizer` segmented tabs with 4 flat bordered quick-help cards (hover border highlight + clicking a card pre-fills the form's Topic and smoothly scrolls to the form).
   - **2-Column Contact Workspace:**
     - Left: Direct channel cards (`support@tikstack.events`, `privacy@tikstack.events`, `security@tikstack.events`, plus phone/WhatsApp/office details per developer confirmation), support hours badge, and links to `#/terms`, `#/privacy`, `#/security`, `#/cookie-policy`.
     - Right: Support request form with `JamboSelect` role/topic dropdowns, full name, email, optional order/ticket code (`#TKS-...`) or event name, message textarea, optional attachment upload (if approved), inline loud validation (`role="alert"`), and `btn-jambo-primary h-[46px] rounded-[15px]` submit CTA.
   - **Confirmation:** Trigger our cascading `SuccessSheetModal` (`Message received! 🎉`) displaying a generated reference ID (`#SUP-XXXXX`) and expected reply time.
   - **Searchable FAQ Accordion:** Smooth accordion filtered by hero search query + active role tab, with clean empty-search fallback button that jumps directly to the support form.

3. **Wire Routes & Navigation Links**
   - `src/App.tsx`: Add `'contact'` to `PageRoute` and `previousPage`, parse `#/contact` in `getInitialRoute()`, add `navigateToContact()`, and render `<ContactSupportPage />`.
   - `src/components/FooterSection.tsx`: Point `Contact` link to `#/contact`.
   - `src/components/Navbar.tsx`: Wire `Help Center` dropdown's `Contact Support` item to `#/contact` (or `onNavigateContact`).
   - `src/components/FaqsSection.tsx`: Update `Support team` link per developer preference (`#/contact` vs `mailto:`).

4. **Add Automated Regression Tests**
   - Create `src/components/__tests__/ContactSupportPage.test.tsx`:
     - Verify hero, search filtering of FAQs, Attendee/Organizer role toggle, and quick-help card pre-filling the form topic.
     - Verify loud validation errors when submitting empty/invalid form fields.
     - Verify valid submission opens the cascading `SuccessSheetModal` with a `#SUP-` ticket reference.
     - Verify Footer `Contact` link points to `#/contact`.

---

## 2. Risks & Edge Cases
- **Navbar Fixed Height Clearance:** Ensure `<main>` uses clean top padding (`Navbar` already includes an `86px` spacer) and `scroll-mt-[116px]` on the `#support-form` anchor so jumping from a quick-help card never hides the form heading under the sticky header.
- **Footer Parallax Overlap (`-mt-8`):** Give `<main>` generous bottom padding (`pb-28 sm:pb-32 lg:pb-36`) so the footer never clips the last FAQ item.
- **Zero Shadows Rule:** Keep all cards, inputs, and containers completely flat (`border-[0.5px] border-[#e7e5e5]`, 0 drop shadows).
- **Mobile Ergonomics:** Stack the 2-column contact workspace cleanly on `< lg`, ensure all buttons/toggles meet `>= 44px` tap targets, and avoid horizontal overflow on `375px` viewports.

---

## 3. Verification Steps
1. Run `npm run build` (`tsc -b && vite build`) — confirm `0` errors.
2. Run `CI=true npx vitest run` — confirm all existing + new `ContactSupportPage` tests pass.
3. Verify `#/contact` live at `http://127.0.0.1:5173/#/contact` on desktop and mobile with `0` console/runtime errors.
4. Update ADR 0002 & Plan 0002 status from `PENDING` → `APPROVED` → `IMPLEMENTED`.
