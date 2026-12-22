export type SupportRole = 'attendee' | 'organizer' | 'partner';

export interface QuickHelpTopic {
  id: string;
  role: 'attendee' | 'organizer';
  title: string;
  description: string;
  formTopic: string;
  badge: string;
}

export interface SupportFaqItem {
  id: string;
  role: 'attendee' | 'organizer';
  question: string;
  answer: string;
}

export interface SupportChannel {
  id: string;
  label: string;
  value: string;
  href: string;
  description: string;
}

export const SUPPORT_ROLE_OPTIONS: Array<{ value: SupportRole; label: string }> = [
  { value: 'attendee', label: 'Attendee / Ticket Buyer' },
  { value: 'organizer', label: 'Event Organizer / Agency' },
  { value: 'partner', label: 'Vendor, Venue or Partner' },
];

export const SUPPORT_TOPICS_BY_ROLE: Record<SupportRole, string[]> = {
  attendee: [
    'Missing ticket or QR pass',
    'Refund or cancelled event',
    'Payment failed or double charge',
    'Sign-in / 6-digit OTP code issue',
    'Transfer or update attendee name',
    'Report an event or suspicious listing',
    'Other attendee inquiry',
  ],
  organizer: [
    '48-hour payout or bank settlement',
    'Business / KYB verification status',
    '0.4s QR door check-in & scanner help',
    'Platform fees (2.5% + ₦100) & billing',
    'Promoter links & discount codes',
    'Event page setup or team access',
    'Other organizer inquiry',
  ],
  partner: [
    'Venue & enterprise partnership',
    'API, webhooks & integrations',
    'Press & media inquiries',
    'Security & compliance review',
    'Other partnership inquiry',
  ],
};

export const QUICK_HELP_TOPICS: QuickHelpTopic[] = [
  // Attendee quick-help cards
  {
    id: 'find-qr-pass',
    role: 'attendee',
    badge: 'TICKETS',
    title: 'Missing ticket or QR pass',
    description: 'Didn’t receive your confirmation email or need your QR pass resent before doors open.',
    formTopic: 'Missing ticket or QR pass',
  },
  {
    id: 'attendee-refunds',
    role: 'attendee',
    badge: 'REFUNDS',
    title: 'Refunds & cancelled events',
    description: 'Check refund eligibility, track an automatic cancellation refund, or report an issue.',
    formTopic: 'Refund or cancelled event',
  },
  {
    id: 'payment-issues',
    role: 'attendee',
    badge: 'CHECKOUT',
    title: 'Payment failed or debited twice',
    description: 'Help with card, bank transfer, USSD, Apple Pay, or Google Pay checkout hiccups.',
    formTopic: 'Payment failed or double charge',
  },
  {
    id: 'otp-signin',
    role: 'attendee',
    badge: 'ACCOUNT',
    title: 'Sign-in & 6-digit OTP help',
    description: 'Troubleshoot passwordless email sign-in codes or update your account email address.',
    formTopic: 'Sign-in / 6-digit OTP code issue',
  },

  // Organizer quick-help cards
  {
    id: 'payout-settlement',
    role: 'organizer',
    badge: 'PAYOUTS',
    title: '48-hour bank payouts',
    description: 'Track post-event settlement to your local bank account or update payout details.',
    formTopic: '48-hour payout or bank settlement',
  },
  {
    id: 'kyb-verification',
    role: 'organizer',
    badge: 'VERIFICATION',
    title: 'CAC & identity verification',
    description: 'Check the status of your manual business review (RC number, CAC Status Report, ID).',
    formTopic: 'Business / KYB verification status',
  },
  {
    id: 'door-checkin',
    role: 'organizer',
    badge: 'DOOR OPS',
    title: '0.4s QR check-in & offline mode',
    description: 'Set up door-staff scanners, offline sync, and high-volume gate entry for show night.',
    formTopic: '0.4s QR door check-in & scanner help',
  },
  {
    id: 'promoters-fees',
    role: 'organizer',
    badge: 'GROWTH',
    title: 'Promoter codes & pricing',
    description: 'Configure affiliate links, promo discounts, or choose whether to absorb the 2.5% + ₦100 fee.',
    formTopic: 'Promoter links & discount codes',
  },
];

export const SUPPORT_CHANNELS: SupportChannel[] = [
  {
    id: 'general-support',
    label: 'General & Event Support',
    value: 'support@tikstack.events',
    href: 'mailto:support@tikstack.events',
    description: 'Tickets, refunds, payouts, verification, and event-day operations.',
  },
  {
    id: 'privacy-support',
    label: 'Privacy & NDPA Requests',
    value: 'privacy@tikstack.events',
    href: 'mailto:privacy@tikstack.events',
    description: 'Data access, account deletion, and Nigeria Data Protection Act requests.',
  },
  {
    id: 'security-support',
    label: 'Security & Vulnerability Reports',
    value: 'security@tikstack.events',
    href: 'mailto:security@tikstack.events',
    description: 'Responsible disclosure of security issues or suspicious activity.',
  },
];

export const SUPPORT_FAQS: SupportFaqItem[] = [
  // Attendee FAQs
  {
    id: 'faq-missing-ticket',
    role: 'attendee',
    question: 'I paid for my ticket but haven’t received my QR pass — what should I do?',
    answer:
      'First check your spam or promotions folder for an email from TikStack. If it still hasn’t arrived after 5 minutes—or if you mistyped your email at checkout—send us your payment receipt and transaction reference using the form above and we’ll reissue your pass immediately.',
  },
  {
    id: 'faq-double-debit',
    role: 'attendee',
    question: 'My bank transfer or card was debited twice. How do I get a reversal?',
    answer:
      'Duplicate debits from failed or timed-out checkout attempts are normally reversed automatically by your bank within 24–72 hours. If the charge remains settled, attach your bank debit alert or receipt in the form above and our payments team will reconcile it with our payment partner.',
  },
  {
    id: 'faq-refund-policy',
    role: 'attendee',
    question: 'How do refunds work if an event is cancelled or I can no longer attend?',
    answer:
      'If an organizer cancels or materially reschedules an event, TikStack automatically initiates a refund to your original payment method. For buyer-initiated cancellations, refund eligibility follows the organizer’s stated policy displayed on the event page before checkout.',
  },
  {
    id: 'faq-otp-missing',
    role: 'attendee',
    question: 'I’m not receiving my 6-digit sign-in verification code.',
    answer:
      'Check your spam folder and wait 30 seconds before clicking “Resend code”. Make sure you entered the exact email address used when you created your account. If corporate email filters block automated codes, reach out to support@tikstack.events for assistance.',
  },

  // Organizer FAQs
  {
    id: 'faq-payout-timing',
    role: 'organizer',
    question: 'When will my ticket sales payout arrive in my bank account?',
    answer:
      'Net ticket proceeds are settled directly to your verified local bank account within 48 hours after your event doors close. Ensure your company verification (CAC Status Report and personal ID) is approved prior to your event date to avoid settlement delays.',
  },
  {
    id: 'faq-verification-time',
    role: 'organizer',
    question: 'How long does manual Company or Agency verification take?',
    answer:
      'Our compliance team manually reviews every Business Registration (RC) number, CAC Status Report, and personal ID submission. Reviews typically complete within 1 business day on working days, and you’ll receive an email update the moment your workspace is verified.',
  },
  {
    id: 'faq-pricing-fees',
    role: 'organizer',
    question: 'What does TikStack charge for free vs. paid events?',
    answer:
      'Free events are 100% free to host with no hidden costs. For paid tickets, TikStack charges a flat 2.5% + ₦100 per paid ticket—and you can choose in your event settings whether to absorb the fee or pass it to the buyer at checkout.',
  },
  {
    id: 'faq-offline-checkin',
    role: 'organizer',
    question: 'Will QR check-in still work if our venue Wi-Fi goes down?',
    answer:
      'Yes. Every TikStack QR pass is cryptographically signed and validated in ~0.4 seconds. Our door-staff scanner supports offline-ready caching so your team can continue admitting guests and blocking duplicate tickets even without stable internet, syncing automatically once reconnected.',
  },
];
