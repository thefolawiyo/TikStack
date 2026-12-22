import { useEffect, useMemo, useRef, useState, type DragEvent, type FormEvent } from 'react';
import { Navbar } from './Navbar';
import { FooterSection } from './FooterSection';
import { JamboSelect } from './organizer/JamboSelect';
import { SuccessSheetModal } from './SuccessSheetModal';
import {
  QUICK_HELP_TOPICS,
  SUPPORT_CHANNELS,
  SUPPORT_FAQS,
  SUPPORT_ROLE_OPTIONS,
  SUPPORT_TOPICS_BY_ROLE,
  type SupportRole,
} from '../data/supportData';
import {
  formatFileSize,
  validateDocumentFile,
  validateEmail,
  type UploadedDocumentMeta,
} from '../types/organizerOnboarding';

interface ContactSupportPageProps {
  onNavigateHome: (sectionId?: string) => void;
  onNavigateExplore: () => void;
  onNavigateAbout: () => void;
  onOpenCreateModal: () => void;
  onOpenSignInModal: () => void;
}

interface SupportFormErrors {
  fullName?: string;
  email?: string;
  topic?: string;
  message?: string;
  attachment?: string;
}

const UPLOAD_DURATION_MS = 600;

function generateTicketReference(): string {
  const digits = Math.floor(10000 + Math.random() * 90000);
  return `#SUP-${digits}`;
}

export function ContactSupportPage({
  onNavigateHome,
  onNavigateExplore,
  onNavigateAbout,
  onOpenCreateModal,
  onOpenSignInModal,
}: ContactSupportPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTrack, setActiveTrack] = useState<'attendee' | 'organizer'>('attendee');
  const [openFaqId, setOpenFaqId] = useState<string | null>(SUPPORT_FAQS[0]?.id ?? null);

  // Form state
  const [role, setRole] = useState<SupportRole>('attendee');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(SUPPORT_TOPICS_BY_ROLE.attendee[0]);
  const [referenceCode, setReferenceCode] = useState('');
  const [message, setMessage] = useState('');
  const [attachment, setAttachment] = useState<UploadedDocumentMeta | null>(null);
  const [uploadState, setUploadState] = useState<{
    fileName: string;
    fileSize: number;
    progress: number;
  } | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [errors, setErrors] = useState<SupportFormErrors>({});
  const [formHighlighted, setFormHighlighted] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const uploadRafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (uploadRafRef.current !== null) {
        window.cancelAnimationFrame(uploadRafRef.current);
      }
    };
  }, []);

  const handleRoleChange = (nextRole: SupportRole) => {
    setRole(nextRole);
    setTopic(SUPPORT_TOPICS_BY_ROLE[nextRole][0]);
    if (nextRole === 'attendee' || nextRole === 'organizer') {
      setActiveTrack(nextRole);
    }
    if (errors.topic) {
      setErrors((prev) => ({ ...prev, topic: undefined }));
    }
  };

  const handleTrackSwitch = (nextTrack: 'attendee' | 'organizer') => {
    setActiveTrack(nextTrack);
    setRole(nextTrack);
    setTopic(SUPPORT_TOPICS_BY_ROLE[nextTrack][0]);
  };

  const handleQuickHelpSelect = (topicTitle: string, trackRole: 'attendee' | 'organizer') => {
    setRole(trackRole);
    setActiveTrack(trackRole);
    setTopic(topicTitle);
    setFormHighlighted(true);
    window.setTimeout(() => setFormHighlighted(false), 1200);

    const formEl = document.getElementById('support-form');
    if (formEl) {
      const prefersReducedMotion =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      formEl.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  const startAttachmentUpload = (file: File) => {
    const validationError = validateDocumentFile(file);
    if (validationError) {
      setErrors((prev) => ({ ...prev, attachment: validationError }));
      return;
    }

    setErrors((prev) => ({ ...prev, attachment: undefined }));
    if (uploadRafRef.current !== null) {
      window.cancelAnimationFrame(uploadRafRef.current);
    }

    const startTime = performance.now();
    setUploadState({ fileName: file.name, fileSize: file.size, progress: 10 });

    const tick = () => {
      const elapsed = Math.max(0, performance.now() - startTime);
      const ratio = Math.min(elapsed / UPLOAD_DURATION_MS, 1);
      const eased = 1 - Math.pow(1 - ratio, 3);
      const pct = Math.min(100, Math.max(10, Math.round(eased * 100)));

      if (ratio < 1) {
        setUploadState({ fileName: file.name, fileSize: file.size, progress: pct });
        uploadRafRef.current = window.requestAnimationFrame(tick);
      } else {
        uploadRafRef.current = null;
        setUploadState(null);
        setAttachment({ name: file.name, size: file.size, type: file.type });
      }
    };

    uploadRafRef.current = window.requestAnimationFrame(tick);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const dropped = e.dataTransfer.files?.[0];
    if (dropped) {
      startAttachmentUpload(dropped);
    }
  };

  const clearAttachment = () => {
    if (uploadRafRef.current !== null) {
      window.cancelAnimationFrame(uploadRafRef.current);
      uploadRafRef.current = null;
    }
    setUploadState(null);
    setAttachment(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleQuickTopics = useMemo(() => {
    const byRole = QUICK_HELP_TOPICS.filter((item) => item.role === activeTrack);
    if (!normalizedQuery) return byRole;
    return QUICK_HELP_TOPICS.filter(
      (item) =>
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.description.toLowerCase().includes(normalizedQuery) ||
        item.badge.toLowerCase().includes(normalizedQuery),
    );
  }, [activeTrack, normalizedQuery]);

  const visibleFaqs = useMemo(() => {
    if (normalizedQuery) {
      return SUPPORT_FAQS.filter(
        (faq) =>
          faq.question.toLowerCase().includes(normalizedQuery) ||
          faq.answer.toLowerCase().includes(normalizedQuery),
      );
    }
    return SUPPORT_FAQS.filter((faq) => faq.role === activeTrack);
  }, [activeTrack, normalizedQuery]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: SupportFormErrors = {};

    if (!fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!validateEmail(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!topic.trim()) {
      nextErrors.topic = 'Please select a support topic.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please share a bit more detail (at least 10 characters).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmittedRef(generateTicketReference());
  };

  const handleCloseSuccess = () => {
    setSubmittedRef(null);
    setFullName('');
    setEmail('');
    setReferenceCode('');
    setMessage('');
    clearAttachment();
  };

  const topicOptions = SUPPORT_TOPICS_BY_ROLE[role];

  return (
    <div className="min-h-screen bg-white text-[#2e2e2e]">
      <Navbar
        activePage="home"
        onNavigateHome={onNavigateHome}
        onNavigateExplore={onNavigateExplore}
        onNavigateAbout={onNavigateAbout}
        onOpenCreateModal={onOpenCreateModal}
        onOpenSignInModal={onOpenSignInModal}
      />

      <main className="mx-auto max-w-[1440px] px-6 pb-28 pt-10 sm:pb-32 sm:pt-14 lg:px-[120px] lg:pb-36 lg:pt-[72px]">
        {/* Section 1: Editorial Support Hero + Live Search */}
        <section className="mx-auto flex max-w-[760px] flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-[20px] border-[0.5px] border-[#e7e5e5] bg-white px-3.5 py-1.5">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff5200] opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-[#ff5200]" />
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#575555]">
              TikStack Support · Replies under 1 hour
            </span>
          </div>

          <h1 className="mt-5 font-display text-[36px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#2e2e2e] sm:text-[52px] sm:leading-[60px] sm:tracking-[-0.035em]">
            How can we help you{' '}
            <em className="font-serif-brand font-normal italic text-[#ff5200]">today?</em>
          </h1>

          <p className="mt-4 max-w-[600px] text-[16px] leading-[26px] text-[#807e7e]">
            Search quick answers for tickets, refunds, 48-hour payouts, and verification—or send a
            direct message to our Lagos support team.
          </p>

          {/* Live Help Search Bar (flat, zero shadow) */}
          <div className="mt-8 flex h-[56px] w-full max-w-[620px] items-center gap-3 rounded-[16px] border border-[#d4d2d2] bg-white px-4 transition-colors focus-within:border-[#ff5200]">
            <img src="/assets/bc567.svg" alt="" className="size-5 shrink-0 opacity-75" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search help topics and FAQs"
              placeholder="Search QR passes, refunds, 48h payouts, CAC verification…"
              className="w-full min-w-0 bg-transparent text-[14px] leading-[20px] text-[#2e2e2e] placeholder:text-[#807e7e] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="shrink-0 cursor-pointer rounded-lg px-2 py-1 text-[12px] font-medium text-[#807e7e] transition-colors hover:bg-[#f4f3f3] hover:text-[#2e2e2e]"
              >
                Clear
              </button>
            )}
          </div>
        </section>

        {/* Section 2: Role-Based Triage & Quick-Help Cards */}
        <section className="mt-14 lg:mt-16" aria-label="Quick help topics">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-[22px] font-semibold leading-[30px] tracking-[-0.02em] text-[#2e2e2e] sm:text-[26px]">
                {normalizedQuery ? `Matching topics (${visibleQuickTopics.length})` : 'Browse by role'}
              </h2>
              <p className="mt-1 text-[14px] leading-[20px] text-[#807e7e]">
                Select a topic to pre-fill the support form with the right routing.
              </p>
            </div>

            {!normalizedQuery && (
              <div
                role="tablist"
                aria-label="Support audience"
                className="inline-flex rounded-[15px] border-[0.5px] border-[#e7e5e5] bg-[#f9f9f9] p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTrack === 'attendee'}
                  onClick={() => handleTrackSwitch('attendee')}
                  className={`min-h-[40px] cursor-pointer rounded-[12px] px-4 text-[14px] font-semibold transition-colors ${
                    activeTrack === 'attendee'
                      ? 'bg-[#2e2e2e] text-white'
                      : 'text-[#807e7e] hover:text-[#2e2e2e]'
                  }`}
                >
                  I&apos;m an Attendee
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTrack === 'organizer'}
                  onClick={() => handleTrackSwitch('organizer')}
                  className={`min-h-[40px] cursor-pointer rounded-[12px] px-4 text-[14px] font-semibold transition-colors ${
                    activeTrack === 'organizer'
                      ? 'bg-[#2e2e2e] text-white'
                      : 'text-[#807e7e] hover:text-[#2e2e2e]'
                  }`}
                >
                  I&apos;m an Organizer
                </button>
              </div>
            )}
          </div>

          {visibleQuickTopics.length > 0 ? (
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {visibleQuickTopics.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleQuickHelpSelect(item.formTopic, item.role)}
                  className="group flex cursor-pointer flex-col items-start justify-between rounded-[20px] border-[0.5px] border-[#e7e5e5] bg-white p-5 text-left transition-colors duration-200 hover:border-[#ff5200] hover:bg-[#fffaf7]"
                >
                  <div>
                    <span className="inline-block rounded-full bg-[#fff2eb] px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.06em] text-[#ff5200]">
                      {item.badge}
                    </span>
                    <h3 className="mt-3.5 font-display text-[16px] font-semibold leading-[22px] text-[#2e2e2e]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-[20px] text-[#807e7e]">
                      {item.description}
                    </p>
                  </div>

                  <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#ff5200]">
                    <span>Get help</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-[20px] border-[0.5px] border-[#e7e5e5] bg-[#fafafa] px-6 py-8 text-center">
              <p className="text-[15px] font-medium text-[#2e2e2e]">
                No quick topics matched &ldquo;{searchQuery}&rdquo;.
              </p>
              <p className="mt-1 text-[14px] text-[#807e7e]">
                Send us a message below and our team will help you directly.
              </p>
            </div>
          )}
        </section>

        {/* Section 3: 2-Column Contact Workspace */}
        <section
          id="support-form"
          className="mt-16 grid scroll-mt-[116px] grid-cols-1 items-start gap-10 lg:mt-20 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] lg:gap-12"
        >
          {/* Left Column: Direct Channels, Support Hours, Location & Legal Shortcuts */}
          <div className="flex flex-col gap-6">
            <div>
              <h2 className="font-display text-[26px] font-semibold leading-[34px] tracking-[-0.02em] text-[#2e2e2e] sm:text-[32px] sm:leading-[40px]">
                Reach our team directly
              </h2>
              <p className="mt-2 text-[15px] leading-[24px] text-[#807e7e]">
                Prefer email? Write directly to the desk that best matches your question.
              </p>
            </div>

            {/* Support Hours & Priority Ops Card */}
            <div className="rounded-[20px] border-[0.5px] border-[#e7e5e5] bg-[#fafafa] p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#575555]">
                  Support Hours
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e6faf6] px-2.5 py-0.5 text-[11px] font-semibold text-[#0c5c54]">
                  <span className="size-1.5 rounded-full bg-[#16a571]" />
                  Lagos, Nigeria
                </span>
              </div>
              <p className="mt-2.5 text-[15px] font-semibold leading-[22px] text-[#2e2e2e]">
                Mon–Fri, 8:00 AM – 6:00 PM WAT
              </p>
              <p className="mt-1 text-[13px] leading-[20px] text-[#807e7e]">
                Typical reply under 1 hour on working days.
              </p>
              <div className="mt-4 border-t border-[#e7e5e5] pt-3.5">
                <p className="text-[12px] font-semibold uppercase tracking-[0.05em] text-[#ff5200]">
                  Event-Day Priority Ops
                </p>
                <p className="mt-1 text-[13px] leading-[20px] text-[#807e7e]">
                  Live show tonight? Include your event name or ticket code in the form for priority
                  gate and check-in triage.
                </p>
              </div>
            </div>

            {/* Direct Email Channels */}
            <div className="flex flex-col gap-3">
              {SUPPORT_CHANNELS.map((channel) => (
                <a
                  key={channel.id}
                  href={channel.href}
                  className="group flex flex-col gap-1 rounded-[18px] border-[0.5px] border-[#e7e5e5] bg-white p-4 transition-colors hover:border-[#ff5200]"
                >
                  <span className="text-[12px] font-medium text-[#807e7e]">{channel.label}</span>
                  <span className="text-[15px] font-semibold text-[#2e2e2e] transition-colors group-hover:text-[#ff5200]">
                    {channel.value}
                  </span>
                  <span className="text-[13px] leading-[19px] text-[#807e7e]">
                    {channel.description}
                  </span>
                </a>
              ))}
            </div>

            {/* Policy & Trust Links */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-[13px] font-medium text-[#807e7e]">
              <a href="#/terms" className="transition-colors hover:text-[#ff5200]">
                Terms of Service
              </a>
              <a href="#/privacy" className="transition-colors hover:text-[#ff5200]">
                Privacy Policy
              </a>
              <a href="#/security" className="transition-colors hover:text-[#ff5200]">
                Security
              </a>
              <a href="#/cookie-policy" className="transition-colors hover:text-[#ff5200]">
                Cookie Policy
              </a>
            </div>
          </div>

          {/* Right Column: Guided Support Request Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className={`rounded-[24px] border bg-white p-6 transition-colors duration-300 sm:p-8 ${
              formHighlighted ? 'border-[#ff5200]' : 'border-[#e7e5e5]'
            }`}
          >
            <div className="flex flex-col gap-1.5">
              <h2 className="font-display text-[22px] font-semibold leading-[30px] tracking-[-0.02em] text-[#2e2e2e]">
                Send us a message
              </h2>
              <p className="text-[14px] leading-[20px] text-[#807e7e]">
                Tell us what happened and we&apos;ll route your request to the right specialist.
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-4">
              {/* Role & Topic Row */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <JamboSelect
                  id="support-role"
                  label="I am a"
                  value={role}
                  options={SUPPORT_ROLE_OPTIONS}
                  onChange={(val) => handleRoleChange(val as SupportRole)}
                />

                <JamboSelect
                  id="support-topic"
                  label="Topic"
                  value={topic}
                  options={topicOptions}
                  error={errors.topic}
                  onChange={(val) => {
                    setTopic(val);
                    if (errors.topic) setErrors((prev) => ({ ...prev, topic: undefined }));
                  }}
                />
              </div>

              {/* Name & Email Row */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="support-full-name"
                    className="text-[14px] font-medium leading-[20px] text-[#2e2e2e]"
                  >
                    Full name
                  </label>
                  <input
                    id="support-full-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }}
                    placeholder="e.g. Tunde Bakare"
                    className={`h-[48px] w-full rounded-[12px] border bg-white px-3.5 text-[14px] text-[#2e2e2e] placeholder:text-[#807e7e] transition-colors focus:border-[#ff5200] focus:outline-none ${
                      errors.fullName ? 'border-[#d80027]' : 'border-[#d4d2d2]'
                    }`}
                  />
                  {errors.fullName && (
                    <p role="alert" className="text-[12px] text-[#d80027]">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="support-email"
                    className="text-[14px] font-medium leading-[20px] text-[#2e2e2e]"
                  >
                    Email address
                  </label>
                  <input
                    id="support-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="e.g. alex@tikstack.com"
                    className={`h-[48px] w-full rounded-[12px] border bg-white px-3.5 text-[14px] text-[#2e2e2e] placeholder:text-[#807e7e] transition-colors focus:border-[#ff5200] focus:outline-none ${
                      errors.email ? 'border-[#d80027]' : 'border-[#d4d2d2]'
                    }`}
                  />
                  {errors.email && (
                    <p role="alert" className="text-[12px] text-[#d80027]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Optional Ticket / Event Reference */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="support-reference"
                  className="text-[14px] font-medium leading-[20px] text-[#2e2e2e]"
                >
                  {role === 'organizer'
                    ? 'Event name or RC number (optional)'
                    : 'Ticket / Order ID or Event name (optional)'}
                </label>
                <input
                  id="support-reference"
                  type="text"
                  value={referenceCode}
                  onChange={(e) => setReferenceCode(e.target.value)}
                  placeholder={
                    role === 'organizer'
                      ? 'e.g. Group Therapy Lagos or RC-1849201'
                      : 'e.g. #TKS-04812 or Group Therapy'
                  }
                  className="h-[48px] w-full rounded-[12px] border border-[#d4d2d2] bg-white px-3.5 text-[14px] text-[#2e2e2e] placeholder:text-[#807e7e] transition-colors focus:border-[#ff5200] focus:outline-none"
                />
              </div>

              {/* Message Textarea */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="support-message"
                  className="text-[14px] font-medium leading-[20px] text-[#2e2e2e]"
                >
                  How can we help?
                </label>
                <textarea
                  id="support-message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Share any helpful details—like your event date, payment method, or error message…"
                  className={`w-full resize-y rounded-[12px] border bg-white p-3.5 text-[14px] leading-[22px] text-[#2e2e2e] placeholder:text-[#807e7e] transition-colors focus:border-[#ff5200] focus:outline-none ${
                    errors.message ? 'border-[#d80027]' : 'border-[#d4d2d2]'
                  }`}
                />
                {errors.message && (
                  <p role="alert" className="text-[12px] text-[#d80027]">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Optional Screenshot / Receipt Upload */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="support-attachment"
                  className="text-[14px] font-medium leading-[20px] text-[#2e2e2e]"
                >
                  Screenshot or payment receipt{' '}
                  <span className="font-normal text-[#807e7e]">(optional)</span>
                </label>

                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  onClick={() => {
                    if (!uploadState) fileInputRef.current?.click();
                  }}
                  className={`flex cursor-pointer flex-col gap-2.5 rounded-[12px] border border-dashed p-3.5 transition-colors ${
                    errors.attachment
                      ? 'border-[#d80027] bg-[#fff5f6]'
                      : isDragging || uploadState
                        ? 'border-[#ff5200] bg-[#fff8f5]'
                        : attachment
                          ? 'border-[#16a571] bg-[#f4fcf9]'
                          : 'border-[#d4d2d2] bg-[#f9f9f9]/90 hover:border-[#ff5200]/70 hover:bg-[#fffaf7]'
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    id="support-attachment"
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                    onChange={(e) => {
                      const picked = e.target.files?.[0];
                      if (picked) startAttachmentUpload(picked);
                    }}
                    className="sr-only"
                  />

                  <div className="flex items-center gap-3">
                    <div
                      className={`flex size-10 shrink-0 items-center justify-center rounded-[8px] border transition-colors ${
                        attachment
                          ? 'border-[#16a571]/25 bg-[#e6faf6] text-[#16a571]'
                          : uploadState
                            ? 'border-[#ff5200]/25 bg-[#fff2eb] text-[#ff5200]'
                            : 'border-[#f3f3f3] bg-white text-[#2e2e2e]'
                      }`}
                    >
                      {attachment ? (
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          aria-hidden="true"
                          className="animate-upload-check"
                        >
                          <path
                            d="M5 12.5L9.5 17L19 7.5"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      ) : (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                          <path
                            d="M9 17V11L7 13M9 11L11 13"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M22 10V15C22 20 20 22 15 22H9C4 22 2 20 2 15V9C2 4 4 2 9 2H14"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M22 10H18C15 10 14 9 14 6V2L22 10Z"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      {uploadState ? (
                        <>
                          <div className="flex items-center justify-between gap-2">
                            <p className="truncate text-[14px] font-medium text-[#2e2e2e]">
                              {uploadState.fileName}
                            </p>
                            <span className="shrink-0 font-mono text-[12px] font-semibold text-[#ff5200]">
                              {uploadState.progress}%
                            </span>
                          </div>
                          <p className="text-[12px] text-[#807e7e]">
                            Uploading · {formatFileSize(uploadState.fileSize)}
                          </p>
                        </>
                      ) : attachment ? (
                        <>
                          <p className="truncate text-[14px] font-medium text-[#2e2e2e]">
                            {attachment.name}
                          </p>
                          <p className="text-[12px] font-medium text-[#16a571]">
                            Attached · {formatFileSize(attachment.size)}
                          </p>
                        </>
                      ) : (
                        <>
                          <p className="text-[14px] font-medium text-[#2e2e2e]">
                            Click to upload or drag &amp; drop
                          </p>
                          <p className="text-[12px] text-[#807e7e]">
                            Payment receipt or screenshot · PDF, JPG, or PNG · Max 10 MB
                          </p>
                        </>
                      )}
                    </div>

                    {(attachment || uploadState) && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          clearAttachment();
                        }}
                        className="shrink-0 cursor-pointer rounded-lg px-2.5 py-1 text-[12px] font-medium text-[#807e7e] transition-colors hover:bg-white hover:text-[#d80027]"
                      >
                        Remove
                      </button>
                    )}
                  </div>

                  {uploadState && (
                    <div
                      role="progressbar"
                      aria-label="Uploading attachment"
                      aria-valuenow={uploadState.progress}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      className="relative h-1.5 w-full overflow-hidden rounded-full bg-[#ffe1d1]"
                    >
                      <div
                        className="relative h-full rounded-full bg-[#ff5200] transition-[width] duration-75 ease-out"
                        style={{ width: `${uploadState.progress}%` }}
                      >
                        <span className="animate-upload-shimmer absolute inset-0" />
                      </div>
                    </div>
                  )}
                </div>

                {errors.attachment && (
                  <p role="alert" className="text-[12px] text-[#d80027]">
                    {errors.attachment}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={Boolean(uploadState)}
                className="btn-jambo-primary mt-2 flex h-[46px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-[15px] px-[18px] text-[15px] font-semibold leading-[20px] text-white disabled:cursor-not-allowed disabled:opacity-65"
              >
                <span>Send message</span>
                <img src="/assets/b9518.svg" alt="" className="size-4" />
              </button>
            </div>
          </form>
        </section>

        {/* Section 4: Searchable FAQ Accordion */}
        <section className="mt-20 lg:mt-24" aria-label="Frequently asked support questions">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-[26px] font-semibold leading-[34px] tracking-[-0.02em] text-[#2e2e2e] sm:text-[32px] sm:leading-[40px]">
                Common support questions
              </h2>
              <p className="mt-1.5 text-[15px] leading-[24px] text-[#807e7e]">
                {normalizedQuery
                  ? `Showing ${visibleFaqs.length} result${visibleFaqs.length === 1 ? '' : 's'} for “${searchQuery}”.`
                  : activeTrack === 'attendee'
                    ? 'Quick answers for ticket buyers and event attendees.'
                    : 'Quick answers for event organizers, promoters, and venues.'}
              </p>
            </div>

            {!normalizedQuery && (
              <button
                type="button"
                onClick={() =>
                  handleTrackSwitch(activeTrack === 'attendee' ? 'organizer' : 'attendee')
                }
                className="cursor-pointer text-[14px] font-semibold text-[#ff5200] transition-opacity hover:underline"
              >
                Switch to {activeTrack === 'attendee' ? 'Organizer' : 'Attendee'} FAQs →
              </button>
            )}
          </div>

          {visibleFaqs.length > 0 ? (
            <div className="mt-6 overflow-hidden rounded-[24px] border-[0.5px] border-[#e7e5e5] bg-white">
              {visibleFaqs.map((faq, idx) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className={idx < visibleFaqs.length - 1 ? 'border-b-[0.5px] border-[#e7e5e5]' : ''}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#fafafa]"
                    >
                      <span className="text-[15px] font-medium leading-[24px] text-[#2e2e2e] sm:text-[16px]">
                        {faq.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`flex size-7 shrink-0 items-center justify-center rounded-full border border-[#e7e5e5] text-[18px] leading-none text-[#2e2e2e] transition-transform duration-300 ${
                          isOpen ? 'rotate-45 border-[#ff5200]/40 text-[#ff5200]' : ''
                        }`}
                      >
                        +
                      </span>
                    </button>
                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-6 pb-5 text-[14px] leading-[24px] text-[#807e7e] sm:text-[15px]">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="mt-6 rounded-[24px] border-[0.5px] border-[#e7e5e5] bg-[#fafafa] px-6 py-10 text-center">
              <p className="text-[16px] font-semibold text-[#2e2e2e]">
                No FAQ matched &ldquo;{searchQuery}&rdquo;
              </p>
              <p className="mt-1.5 text-[14px] text-[#807e7e]">
                Clear your search or send us your question directly in the form above.
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="btn-jambo-interactive mt-5 inline-flex h-[46px] cursor-pointer items-center justify-center rounded-[15px] border border-[#d4d2d2] bg-white px-5 text-[14px] font-semibold text-[#2e2e2e] hover:bg-[#f4f3f3]"
              >
                <span>Reset search</span>
              </button>
            </div>
          )}
        </section>
      </main>

      <FooterSection onNavigateAbout={onNavigateAbout} />

      {submittedRef && (
        <SuccessSheetModal
          titleId="support-submitted-title"
          title="Message received! 🎉"
          body={
            <>
              We&apos;ve logged your support request{' '}
              <strong className="font-semibold text-[#2e2e2e]">{submittedRef}</strong> and sent a
              copy to <strong className="font-semibold text-[#2e2e2e]">{email}</strong>. Our Lagos
              support team typically replies within 1 hour on working days.
            </>
          }
          ctaLabel="Back to Support"
          onCtaClick={handleCloseSuccess}
        />
      )}
    </div>
  );
}
