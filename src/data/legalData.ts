export interface LegalSectionLink {
  label: string;
  href: string;
}

export interface LegalSection {
  id: string;
  number: number;
  title: string;
  group?: string;
  paragraphs: string[];
  linkAfter?: LegalSectionLink;
}

export interface LegalDocument {
  id: 'terms' | 'privacy' | 'security';
  title: string;
  lastUpdated: string;
  contactEmail: string;
  sections: LegalSection[];
}

export const TERMS_OF_SERVICE_DOC: LegalDocument = {
  id: 'terms',
  title: 'Terms of Service',
  lastUpdated: 'Last updated Dec 22, 2026',
  contactEmail: 'support@tikstack.events',
  sections: [
    // Part A: Platform Terms
    {
      id: 'using-tikstack-and-our-role',
      number: 1,
      group: 'Platform Terms',
      title: 'Using TikStack and our role',
      paragraphs: [
        'By accessing TikStack, creating an account, listing an event, or buying a ticket, you agree to these Terms of Service. You must be at least 18 years old and legally able to enter a binding contract.',
        'TikStack Technologies Ltd. operates an event discovery, ticketing, and management software platform. Unless explicitly stated, TikStack is not the organizer, venue operator, or seller of events listed on the platform. Contracts for event attendance are formed between the ticket buyer and the event organizer.',
      ],
    },
    {
      id: 'accounts-and-access',
      number: 2,
      group: 'Platform Terms',
      title: 'Accounts, sign-in, and access',
      paragraphs: [
        'TikStack uses passwordless email sign-in powered by single-use, 6-digit verification codes (OTP). You are responsible for maintaining the accuracy of your contact information and keeping access to your email inbox secure.',
        'All activity carried out through a verified session is treated as authorized by you. Notify support@tikstack.events immediately if you suspect unauthorized access to your account or event workspace.',
      ],
    },
    {
      id: 'acceptable-use',
      number: 3,
      group: 'Platform Terms',
      title: 'Acceptable use and prohibited conduct',
      paragraphs: [
        'You may not use TikStack to host, promote, or transact illegal, fraudulent, counterfeit, unlicensed, or unsafe events. Automated ticket-buying bots, scraping, bypassing rate limits, reverse engineering our QR signing system, money laundering, and impersonating another person or brand are strictly prohibited.',
        'We reserve the right to investigate suspicious activity, remove violating listings, pause payouts during review, and suspend or permanently close accounts that breach these terms.',
      ],
    },
    {
      id: 'content-and-intellectual-property',
      number: 4,
      group: 'Platform Terms',
      title: 'Content and intellectual property',
      paragraphs: [
        'The TikStack name, interface, software, QR verification systems, and editorial assets belong to TikStack Technologies Ltd. You retain ownership of any logos, event descriptions, photos, and videos you upload, and grant TikStack a non-exclusive, royalty-free license to display, adapt, and promote that content across our platform and discovery channels.',
        'You confirm that you hold all necessary rights, artist permissions, and licenses for any material you publish on TikStack.',
      ],
    },
    {
      id: 'closing-account-and-termination',
      number: 5,
      group: 'Platform Terms',
      title: 'Closing your account and termination',
      paragraphs: [
        'You may close your TikStack account at any time once active events have concluded and all pending orders, refunds, disputes, and payouts are settled. Closing an account does not erase obligations owed prior to closure.',
        'We retain records required by Nigerian law—including transaction receipts, invoices, and payout histories—for up to six years for tax, accounting, and audit compliance.',
      ],
    },
    {
      id: 'liability-indemnity-and-law',
      number: 6,
      group: 'Platform Terms',
      title: 'Disclaimers, liability, and governing law',
      paragraphs: [
        'TikStack is provided on an “as is” and “as available” basis. To the fullest extent permitted by law, TikStack is not liable for event cancellations, venue safety, crowd incidents, organizer conduct, attendee losses, or third-party payment and telecommunications outages.',
        'You agree to indemnify TikStack against claims arising from your breach of these terms, your events, or content you publish. These terms are governed by the laws of the Federal Republic of Nigeria, and any unresolved disputes are subject to the courts of Lagos State. We may update these terms periodically and will revise the “Last updated” date accordingly.',
      ],
    },

    // Part B: Organizer Terms
    {
      id: 'organizer-verification-and-listings',
      number: 7,
      group: 'Organizer Terms',
      title: 'Hosting events and verification',
      paragraphs: [
        'Organizers are solely responsible for planning, permitting, staging, staffing, and safely delivering their events, as well as ensuring all event titles, dates, venues, lineups, ticket tiers, and refund policies displayed on TikStack are accurate and not misleading.',
        'Companies and agencies must complete manual business and identity verification—providing a valid Business Registration (RC) number, CAC Status Report, and government-issued personal ID—before unlocking payouts and full workspace features. We may request additional compliance documents where needed.',
      ],
    },
    {
      id: 'organizer-fees-and-payouts',
      number: 8,
      group: 'Organizer Terms',
      title: 'Fees, taxes, and payouts',
      paragraphs: [
        'Free events are 100% free to host on TikStack. For paid tickets, TikStack charges a flat platform fee of 2.5% + ₦100 per ticket. Organizers may choose to absorb this fee or pass it to the buyer during checkout. Organizers are responsible for determining, collecting, and remitting any applicable taxes (such as VAT or entertainment levies) on their ticket sales.',
        'Net ticket proceeds are settled directly to the organizer’s verified local bank account within 48 hours after event doors close. TikStack may temporarily hold or reserve funds if an event is flagged for fraud, excessive refund requests, chargebacks, or verification review.',
      ],
    },
    {
      id: 'organizer-refunds-and-cancellations',
      number: 9,
      group: 'Organizer Terms',
      title: 'Cancellations, reschedules, and chargebacks',
      paragraphs: [
        'Each organizer sets its own refund policy for buyer-initiated cancellations and must publish it clearly before checkout. If an organizer cancels or materially reschedules an event, the organizer must notify attendees promptly and fund full refunds; TikStack may deduct refund amounts, payment processor reversals, and chargeback fees from pending or future payouts.',
      ],
    },
    {
      id: 'organizer-promoters-and-data',
      number: 10,
      group: 'Organizer Terms',
      title: 'Promoters, promo codes, and attendee data',
      paragraphs: [
        'Organizers may issue discount codes and trackable affiliate links to authorized promoters and are responsible for ensuring promotional communications comply with anti-spam rules and accurately represent ticket pricing.',
        'Attendee information shared with an organizer (such as names, emails, ticket tiers, and check-in logs) may only be used to operate admission, provide essential event updates, and honor communications the attendee opted into. Organizers must protect attendee data in compliance with the Nigeria Data Protection Act (NDPA) and must not sell or unlawfully redistribute attendee lists.',
      ],
    },

    // Part C: Buyer Terms
    {
      id: 'buyer-purchases-and-tickets',
      number: 11,
      group: 'Buyer Terms',
      title: 'Buying tickets and QR pass delivery',
      paragraphs: [
        'Ticket availability and prices—including any organizer-passed platform or payment fees—are shown clearly before you complete checkout. An order is binding and confirmed only once our payment partner confirms successful payment.',
        'Upon confirmation, your digital ticket with a unique, cryptographically signed QR code is delivered to your email address and can be added to supported mobile wallets. You are responsible for providing an accurate delivery email and keeping your QR pass confidential.',
      ],
    },
    {
      id: 'buyer-entry-and-resale',
      number: 12,
      group: 'Buyer Terms',
      title: 'Venue admission and resale rules',
      paragraphs: [
        'Each QR pass grants entry for the number of admissions stated on the ticket and is validated at the door via TikStack’s check-in scanner. Once scanned, a ticket cannot be reused; duplicate, shared, altered, or forged passes will be rejected.',
        'Attendees must follow applicable venue rules, age restrictions, and organizer entry policies. Unauthorized commercial resale, scalping, or transferring tickets in violation of an organizer’s event rules may result in cancellation without refund.',
      ],
    },
    {
      id: 'buyer-refunds-and-disputes',
      number: 13,
      group: 'Buyer Terms',
      title: 'Buyer refunds and event disputes',
      paragraphs: [
        'Except where an event is cancelled or rescheduled—in which case TikStack automatically processes refunds to your original payment method—all refund eligibility is governed by the organizer’s stated policy on the event page.',
        'If you encounter a billing error, duplicate charge, or admission issue, contact the organizer first or reach out to TikStack support within 48 hours of the event ending so our team can assist in reviewing the dispute. Filing unjustified chargebacks after valid ticket delivery or event entry may result in account suspension.',
      ],
    },
  ],
};

export const PRIVACY_POLICY_DOC: LegalDocument = {
  id: 'privacy',
  title: 'Privacy Policy',
  lastUpdated: 'Last updated Dec 22, 2026',
  contactEmail: 'privacy@tikstack.events',
  sections: [
    {
      id: 'who-we-are',
      number: 1,
      title: 'Who we are',
      paragraphs: [
        'This Privacy Policy explains how TikStack Technologies Ltd. (“TikStack”), based in Lagos, Nigeria, collects, uses, stores, and protects personal data when you visit our website, purchase tickets, or manage events on our platform. We process personal data in accordance with the Nigeria Data Protection Act (NDPA) and applicable privacy regulations.',
      ],
    },
    {
      id: 'information-we-collect',
      number: 2,
      title: 'Information we collect',
      paragraphs: [
        'We collect information you provide directly, including your name, email address, phone number, business or agency name, event profile preferences, and support messages. When you buy a ticket, we record order details and ticket status. When you apply as a verified organizer, we collect your Business Registration (RC) number, CAC Status Report, selected ID type, and personal ID document. We also collect basic technical and usage data such as browser type, IP address, and city search filters.',
      ],
    },
    {
      id: 'how-we-use-information',
      number: 3,
      title: 'How we use your information',
      paragraphs: [
        'We use your information to send one-time sign-in codes, issue QR event passes, process orders and 48-hour organizer payouts, complete manual verification reviews, prevent fraud and duplicate ticketing, respond to support inquiries, and improve event discovery across cities like Lagos, Abuja, Accra, and Nairobi.',
      ],
    },
    {
      id: 'payments-and-financial-data',
      number: 4,
      title: 'Payments and financial data',
      paragraphs: [
        'Payments made via debit/credit cards, bank transfer, USSD, Apple Pay, and Google Pay are processed securely through PCI-DSS-compliant payment partners such as Paystack and Flutterwave. TikStack does not store your full card number or CVV code. We only keep transaction references, amounts, payment status, and verified payout bank details required to settle organizer earnings.',
      ],
    },
    {
      id: 'verification-documents',
      number: 5,
      title: 'Verification documents',
      paragraphs: [
        'Business registration filings (CAC Status Reports) and government-issued ID documents submitted during organizer onboarding are reviewed manually solely to confirm business legitimacy and prevent fraud. These files are stored privately and accessed only by authorized verification personnel through controlled, time-limited links.',
      ],
    },
    {
      id: 'how-we-share-information',
      number: 6,
      title: 'How we share information',
      paragraphs: [
        'We never sell your personal data. When you purchase a ticket, we share necessary attendee details (such as your name, email, ticket tier, and check-in status) with that event’s organizer so they can run admission and share important event updates. We also share limited data with vetted infrastructure, email delivery, and payment partners under confidentiality obligations, or with regulators and law enforcement when legally required.',
      ],
    },
    {
      id: 'cookies-and-local-storage',
      number: 7,
      title: 'Cookies and local storage',
      paragraphs: [
        'We use essential cookies and browser local storage to keep checkout sessions secure, remember your cookie consent choice, and retain onboarding drafts where needed. Optional analytics and personalization preferences help surface relevant local events and measure platform reliability.',
      ],
      linkAfter: {
        label: 'Manage your preferences in our Cookie Policy',
        href: '#/cookie-policy',
      },
    },
    {
      id: 'data-retention',
      number: 8,
      title: 'Data retention',
      paragraphs: [
        'We keep your account information for as long as your account remains active or necessary to provide our services. Transaction receipts, payout logs, and accounting records are retained for up to six years to satisfy Nigerian tax and audit laws. Verification documents are retained only as long as required for ongoing compliance, dispute resolution, and fraud prevention.',
      ],
    },
    {
      id: 'your-privacy-rights',
      number: 9,
      title: 'Your privacy rights',
      paragraphs: [
        'Under the NDPA, you have the right to request access to the personal data we hold about you, ask us to correct inaccurate details, request deletion of data we no longer need, object to or restrict certain processing, withdraw consent for optional marketing or cookies, and request a portable copy of your account data. We respond to verified requests within the timeframes required by law.',
      ],
    },
    {
      id: 'updates-to-this-policy',
      number: 10,
      title: 'Updates to this policy',
      paragraphs: [
        'TikStack is not directed to individuals under 18 years of age. As our platform evolves, we may update this Privacy Policy to reflect new features, payment partners, or legal obligations. When we make changes, we update the “Last updated” date at the top of this page and notify users of material changes where required.',
      ],
    },
  ],
};

export const SECURITY_DOC: LegalDocument = {
  id: 'security',
  title: 'Security',
  lastUpdated: 'Last updated Dec 22, 2026',
  contactEmail: 'security@tikstack.events',
  sections: [
    {
      id: 'our-security-approach',
      number: 1,
      title: 'Our security approach',
      paragraphs: [
        'Live events move fast—and attendees, organizers, and venues trust TikStack with their money, identity documents, and entry passes. Security is built into every layer of the platform, combining least-privilege access, encrypted data handling, cryptographic ticketing, and manual business verification.',
      ],
    },
    {
      id: 'passwordless-authentication',
      number: 2,
      title: 'Passwordless authentication',
      paragraphs: [
        'TikStack eliminates password reuse and credential-stuffing risks by using email-based 6-digit one-time passcodes (OTP) for account sign-in and email verification. Verification codes are time-limited, single-use, and protected by resend cooldowns and rate controls to deter automated abuse.',
      ],
    },
    {
      id: 'encryption-in-transit-and-at-rest',
      number: 3,
      title: 'Encryption in transit and at rest',
      paragraphs: [
        'All traffic between your browser, door-scanner devices, and TikStack servers is encrypted using HTTPS/TLS. Stored account records, transaction metadata, and uploaded verification documents are encrypted at rest, keeping sensitive data protected even outside active sessions.',
      ],
    },
    {
      id: 'cryptographic-qr-ticketing',
      number: 4,
      title: 'Cryptographic QR ticketing',
      paragraphs: [
        'Every ticket issued through TikStack includes a unique, cryptographically signed QR code that cannot be forged or guessed. Our door check-in scanners validate codes in approximately 0.4 seconds with offline-ready caching, blocking duplicate scans and preventing counterfeit passes from slowing down your gate—even when venue Wi-Fi drops.',
      ],
    },
    {
      id: 'payment-and-payout-protection',
      number: 5,
      title: 'Payment and payout protection',
      paragraphs: [
        'Online ticket payments are processed directly by PCI-DSS-compliant payment partners supporting cards, bank transfer, USSD, Apple Pay, and Google Pay. TikStack never touches raw card numbers or CVVs. Organizer payouts are released only to verified local bank accounts matched to accounts that have completed compliance checks.',
      ],
    },
    {
      id: 'verification-document-handling',
      number: 6,
      title: 'Verification document handling',
      paragraphs: [
        'Documents uploaded during organizer KYB/KYC onboarding—including CAC Status Reports and personal IDs—are strictly validated for accepted file formats (PDF, JPG, PNG) and a 10 MB size ceiling. Files are stored in private, non-public storage and reviewed manually only by authorized compliance personnel with audit logging.',
      ],
    },
    {
      id: 'infrastructure-and-monitoring',
      number: 7,
      title: 'Infrastructure and monitoring',
      paragraphs: [
        'We enforce role-based access controls across internal tools, isolate staging and production environments, apply routine security patches, and monitor uptime and traffic spikes continuously—so high-demand ticket drops remain stable and resilient against denial-of-service or bot activity.',
      ],
    },
    {
      id: 'keeping-your-account-safe',
      number: 8,
      title: 'Keeping your account safe',
      paragraphs: [
        'Help us protect your account and tickets by securing your email inbox with two-factor authentication, checking that checkout links belong to TikStack, avoiding public screenshots of your ticket QR code, and locking door-staff scanner devices between shifts.',
      ],
    },
    {
      id: 'reporting-a-vulnerability',
      number: 9,
      title: 'Reporting a vulnerability',
      paragraphs: [
        'If you discover a potential security issue or vulnerability affecting TikStack, please report it responsibly to security@tikstack.events with a clear description and steps to reproduce. Please do not access, alter, or disclose other users’ data during testing. Our engineering team reviews all valid reports promptly and coordinates fixes before public disclosure.',
      ],
    },
  ],
};

export const LEGAL_DOCUMENTS: Record<LegalDocument['id'], LegalDocument> = {
  terms: TERMS_OF_SERVICE_DOC,
  privacy: PRIVACY_POLICY_DOC,
  security: SECURITY_DOC,
};
