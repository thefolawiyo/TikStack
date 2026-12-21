export type AgencyOnboardingStep =
  | 'account'
  | 'events'
  | 'verify-email'
  | 'verify-company'
  | 'submitted';

export interface UploadedDocumentMeta {
  name: string;
  size: number;
  type: string;
}

export interface CompanyOnboardingData {
  businessName: string;
  firstName: string;
  lastName: string;
  email: string;
  dialCode: string;
  phoneNumber: string;
  password: string;
  eventType: string;
  typicalAudience: string;
  hostingFrequency: string;
  otpCode: string;
  rcNumber: string;
  cacStatusReport: UploadedDocumentMeta | null;
  personalIdType: string;
  personalIdDocument: UploadedDocumentMeta | null;
}

export const INITIAL_COMPANY_ONBOARDING_DATA: CompanyOnboardingData = {
  businessName: '',
  firstName: '',
  lastName: '',
  email: '',
  dialCode: '+234',
  phoneNumber: '',
  password: '',
  eventType: 'Concerts & Festivals',
  typicalAudience: '100 - 500 guests',
  hostingFrequency: 'Monthly',
  otpCode: '',
  rcNumber: '',
  cacStatusReport: null,
  personalIdType: '',
  personalIdDocument: null,
};

export const COUNTRY_DIAL_CODES = [
  { code: '+234', label: 'NG (+234)' },
  { code: '+233', label: 'GH (+233)' },
  { code: '+254', label: 'KE (+254)' },
  { code: '+27', label: 'ZA (+27)' },
  { code: '+44', label: 'UK (+44)' },
  { code: '+1', label: 'US (+1)' },
];

export const EVENT_TYPES = [
  'All',
  'Concerts & Festivals',
  'Conferences & Summits',
  'Nightlife & Parties',
  'Workshops & Masterclasses',
  'Arts, Culture & Fashion',
  'Sports & Wellness',
  'Corporate & Brand Activations',
];

export const AUDIENCE_SIZES = [
  'Under 100 guests',
  '100 - 500 guests',
  '500 - 2,000 guests',
  '2,000 - 10,000 guests',
  '10,000+ guests',
];

export const HOSTING_FREQUENCIES = [
  'Weekly',
  'Bi-weekly',
  'Monthly',
  'Quarterly',
  'Annual flagship events',
  'One-off / Occasional',
];

export const PERSONAL_ID_TYPES = [
  'National Identification Number (NIN) Slip',
  'International Passport',
  "Driver's License",
  "Permanent Voter's Card (PVC)",
];

export const ACCEPTED_DOCUMENT_TYPES = ['application/pdf', 'image/jpeg', 'image/png'];
export const ACCEPTED_DOCUMENT_EXTENSIONS = ['.pdf', '.jpg', '.jpeg', '.png'];
export const MAX_DOCUMENT_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function validateDocumentFile(file: File): string | null {
  const lowerName = file.name.toLowerCase();
  const hasAllowedExtension = ACCEPTED_DOCUMENT_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
  const hasAllowedMime = ACCEPTED_DOCUMENT_TYPES.includes(file.type);

  if (!hasAllowedExtension && !hasAllowedMime) {
    return 'Unsupported file format. Please upload a PDF, JPG, or PNG file.';
  }

  if (file.size > MAX_DOCUMENT_SIZE_BYTES) {
    return 'File exceeds the 10 MB limit. Please choose a smaller file.';
  }

  return null;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
