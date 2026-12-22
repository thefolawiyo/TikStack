# ADR 0002: TikStack Contact Support Page (`#/contact`)

- **Status:** `IMPLEMENTED`
- **Date:** 2026-12-22
- **Feature:** Public Contact Support & Self-Service Help Page (`#/contact`)
- **Benchmark References Analyzed:**
  1. GoPaddi Contact Us (`https://www.gopaddi.com/en/contact-us`) — welcoming hero, self-service category links, structured inquiry routing form.
  2. Eventbrite Help Center (`https://support.eventbrite.com/hc/en-us`) — top search bar, dual-track triage (*Attending* vs *Organizing*), topic-based self-service before escalating to an agent.
  3. Tika Africa FAQ (`https://www.usetika.africa/faq`) — Nigeria/Africa ticketing context, clear Attendee vs Organizer FAQ split, direct email + Nigerian phone support.
  4. EventPorte Contact Us (`https://www.eventporte.com/contact-us`) — clean, low-friction subject/email/message support form with direct email fallback.

---

## 1. Context
TikStack currently links users to `mailto:support@tikstack.events` (in `FaqsSection` and `Terms of Service`) or `#footer` (for the `Contact` link in `FooterSection`), and has no dedicated **Contact Support** page. As both ticket buyers (attendees) and event organizers use TikStack, a dedicated `#/contact` page should combine self-service ticket/organizer troubleshooting with a structured support request form — built strictly with TikStack's design system (`Vend Sans`, `Instrument Serif` italic accents, `#ff5200` orange primary, `#2e2e2e` ink, `#807e7e` muted copy, `#e7e5e5` hairlines, zero drop shadows, `h-[46px] rounded-[15px]` primary CTAs, custom `JamboSelect` dropdowns, and our cascading `SuccessSheetModal`).

---

## 2. Open Questions (Zero Assumptions Policy)
Before writing implementation code, please confirm:

1. **Direct Support Channels (Phone / WhatsApp / Office Address):**
   - Should we display a Nigerian support phone number and/or WhatsApp support link (like Tika Africa), or keep **Email (`support@tikstack.events`) + Web Support Form** only for now?
   - Should we show a Lagos office address (e.g., Yaba / Victoria Island, Lagos) or keep location as `Lagos, Nigeria`?
2. **Support Hours & Response SLA Copy:**
   - Currently `FaqsSection` states *"Our team replies to every email within the hour on working days."* Should the Contact Support page display **`Mon–Fri, 8:00 AM – 6:00 PM WAT · Typical reply under 1 hour`** (plus an *"Event-Day Priority Ops"* note for active shows), or different hours?
3. **File Attachment on the Support Form:**
   - Should the support form include an optional **Screenshot / Receipt upload** dropzone (reusing our animated upload progress bar from onboarding, PDF/JPG/PNG max 10 MB) so users can attach payment receipts or QR errors, or keep the form text-only?
4. **Routing Existing Links:**
   - Should clicking **Contact** in the Footer, **Contact Support** in the Navbar `Help Center` dropdown, and **Support team** in `FaqsSection` all navigate to `#/contact` (keeping `mailto:` links on the Legal pages or routing those to `#/contact` as well)?

---

## 3. Options Considered

### Option A — Unified Self-Service + Guided Support Page (`ContactSupportPage.tsx` at `#/contact`) (Recommended)
Combine the strongest patterns from all 4 benchmarks into one cohesive TikStack page:
1. **Editorial Hero + Live FAQ Search:** `TIKSTACK SUPPORT` pill, headline (`How can we help you today?` with italic orange serif accent), and instant search bar filtering FAQs in real time.
2. **Role-Based Triage (`Attendee` vs `Organizer`):** Segmented toggle that filters quick-help topic cards and pre-selects the matching topic set in the contact form below.
3. **2-Column Contact Workspace:**
   - *Left column:* Direct support channel cards (`support@tikstack.events`, `privacy@tikstack.events`, `security@tikstack.events`, optional Phone/WhatsApp), support hours, and legal policy shortcuts.
   - *Right column:* Structured support form (Role, Full Name, Email, Topic via custom `JamboSelect`, optional Ticket/Order ID `#TKS-...` or Event Name, Message, optional screenshot/receipt upload) that validates loudly and opens our cascading `SuccessSheetModal` with a generated reference ID (`#SUP-XXXXX`) on submit.
4. **Filterable Attendee / Organizer FAQ Accordion:** Smooth expand/collapse accordion linked to the hero search bar so common questions resolve immediately without waiting for an agent.

### Option B — Minimal Contact Form Only (EventPorte-only style)
A single-column name/email/subject/message form with no search, no role triage, and no self-service FAQs.
- **Rejected:** Misses Eventbrite's and Tika Africa's highest-leverage ticketing support pattern — deflecting routine attendee/organizer questions (*missing QR pass*, *48h payout status*, *refund policy*) before they become support tickets.

### Option C — Separate Multi-Page Knowledge Base + Contact Wizard
Build a full multi-route `/help-center/articles/:slug` CMS plus a separate `/contact` page.
- **Rejected for now:** Over-engineered for the current frontend UI phase where there is no backend CMS yet; Option A delivers immediate self-service value on one fast, scannable page and cleanly extends into a full Help Center later.

---

## 4. Trade-offs
| Dimension | Option A (Unified Triage + Form + FAQ) | Option B (Minimal Form Only) | Option C (Full Help Center CMS) |
| --- | --- | --- | --- |
| Ticket Deflection | High — instant search + role FAQs answer common issues | Low — every question becomes a support email | High, but requires CMS/backend |
| UX Polish & Fit | Matches TikStack editorial design system & zero-shadow aesthetic | Sparse for a live-events ticketing platform | Heavy navigation overhead |
| Prototype Scope | Clean client-side data module + Vitest tests, ready for backend hookup | Minimal code | Excessive boilerplate for frontend phase |

---

## 5. Decision
Adopt **Option A**: create `src/data/supportData.ts` and `src/components/ContactSupportPage.tsx` at route `#/contact`, reusing `Navbar`, `FooterSection`, `JamboSelect`, and `SuccessSheetModal`, with full Vitest regression coverage in `src/components/__tests__/ContactSupportPage.test.tsx`.

---

## 6. Consequences
- **Positive:** Gives both attendees and organizers a single, high-trust support hub tailored to Nigerian/African ticketing realities (QR pass recovery, bank transfer/USSD issues, 48h payouts, manual KYB verification).
- **Positive:** 100% consistent with TikStack's design tokens (`Vend Sans`, `#ff5200`, `h-[46px] rounded-[15px]` buttons, zero drop shadows, cascading `SuccessSheetModal`).
- **Trade-off:** Submissions operate in frontend prototype mode (validating inputs and showing a reference ticket ID in `SuccessSheetModal`) until the backend support/ticketing endpoint is connected.
