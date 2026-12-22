# ADR 0002 (Plain English): TikStack Contact Support Page

- **Status:** `IMPLEMENTED`
- **Date:** 2026-12-22

---

## What we're building
A dedicated **Contact Support** page (`#/contact`) for TikStack that blends the best ideas from **GoPaddi**, **Eventbrite Help Center**, **Tika Africa**, and **EventPorte** — styled 100% in TikStack's clean orange-and-charcoal design system.

## Why it matters
Right now, clicking "Contact" just jumps to the footer or opens an email app. Event ticketing has urgent questions on both sides (*"Where is my QR ticket?"* for buyers, and *"Where is my 48-hour payout?"* for organizers). A great support page helps people solve common issues in 10 seconds, and routes real requests cleanly to the right team.

## What will be on the page
1. **Top Search Hero:** *"How can we help you today?"* with a live search bar that instantly filters helpful answers.
2. **Attendee vs. Organizer Switch:** One click switches the quick-help topics and support form options between ticket buyers and event organizers.
3. **2-Column Contact Area:**
   - **Left:** Direct support email(s), support hours, and quick links to legal/security pages.
   - **Right:** A clean support form (name, email, topic dropdown, optional ticket/order code, message, and optional receipt/screenshot upload) that pops up our cascading **Success Sheet** with a ticket reference number when submitted.
4. **Searchable FAQ List:** Expandable answers for both attendees and organizers right on the page.

## Simple Pros & Cons
- **Pros:** Cuts down repetitive support emails, feels polished and trustworthy, reuses our existing dropdowns and cascading success sheet, and works cleanly on desktop and mobile.
- **Cons:** Until we build the backend, submitting the form shows a realistic prototype confirmation instead of sending a real email.

## Recommendation
Go with **Option A (Unified Search + Role Triage + Contact Form + FAQs)** — once you confirm the 4 quick questions in chat (phone/WhatsApp, support hours, optional attachment, and link routing), we'll build and test it right away.
