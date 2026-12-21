# ADR 0001 (For Dummies): Company & Agency Sign-Up Flow

- **Status:** `IMPLEMENTED`
- **Date:** 2026-12-19

---

## What Are We Building?
We're building the **5-screen sign-up flow** for event companies and agencies on Jambo:
1. **Pick Account Type** — Choose *Solo Planner* or *Company or Agency*.
2. **Create Account** — Enter business name, first & last name, email, phone number (`+234`), and password.
3. **Tell Us About Your Events** — Pick event type, typical crowd size, and how often you host.
4. **Verify Email** — Enter a 6-digit code sent to your email (with paste support & resend button).
5. **Verify Company Details** — Enter your CAC RC number, upload your CAC Status Report, pick your personal ID type, and upload your ID.

---

## Why Does This Matter?
- Right now, clicking **"Create event"** stops at the Account Type screen and doesn't go anywhere for agencies.
- Building these 5 screens cleanly sets up the foundation for the **Organizer Dashboard** and matches the exact compliance info we'll later send to **Bachs Connect** for payouts.

---

## Our Approach (Plain English)
Instead of stuffing all 5 screens into one giant file, we'll build:
- **1 shared split-screen frame** (form on the left, big rounded photo on the right — clean and flat with no shadows).
- **4 focused step screens** connected to the existing Account Type screen.
- **Smart form UX** — typing in the 6-digit code jumps to the next box automatically, pasting a 6-digit code fills all 6 boxes at once, Step 5 automatically shows the organizer's real name from Step 2, and file uploads check file type (`PDF/JPG/PNG`) and size (max `10 MB`).

---

## Quick Decisions Needed Before We Code
1. **After Step 5 ("Continue"):** Should we show a clean *"Verification submitted / under review"* confirmation screen for now, or open a starter Organizer Dashboard?
2. **6-Digit Email Code (Demo Mode):** Should any 6 digits work for now while there's no backend, or a specific demo code like `123456`?
3. **Email Placeholder on Step 2:** Figma has `e.g. Ajanlekoko Dopemu` in the email box — switch to a real-looking email like `e.g. jimmy@apaulsonlive.com`?
4. **Automated Tests:** Okay to add **Vitest + Testing Library** so we can test the whole 5-step flow automatically?
