import { useEffect, useRef, useState } from 'react';

interface FooterLinkItem {
  label: string;
  href: string;
  isAbout?: boolean;
}

interface FooterColumn {
  heading: string;
  links: FooterLinkItem[];
}

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: 'Platform',
    links: [
      { label: 'Explore Events', href: '#/explore' },
      { label: 'Create Event', href: '#/get-started' },
      { label: 'Find my ticket', href: '#/contact' },
      { label: 'TikStack Pass', href: '#toolkit' },
      { label: 'Vendor Directory', href: '#/explore' },
    ],
  },
  {
    heading: 'Organizers',
    links: [
      { label: 'Create Event', href: '#/get-started' },
      { label: 'Live Analytics', href: '#toolkit' },
      { label: 'For Producers', href: '#producers' },
      { label: 'For Promoters', href: '#sell-out-rooms' },
      { label: 'For Communities', href: '#sell-out-rooms' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', href: '#/about', isAbout: true },
      { label: 'FAQs', href: '#faqs' },
      { label: 'Contact Support', href: '#/contact' },
      { label: 'Find my ticket', href: '#/contact' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '#/privacy' },
      { label: 'Terms of Service', href: '#/terms' },
      { label: 'Refunds', href: '#/terms' },
      { label: 'Security', href: '#/security' },
    ],
  },
];

function FooterWaveCanvas() {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[240px] overflow-hidden sm:h-[280px] lg:h-[310px]"
      aria-hidden="true"
    >
      {/* Subtle atmospheric ember glow rising into the #141414 charcoal */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to top, rgba(255, 111, 39, 0.56) 0%, rgba(158, 50, 11, 0.36) 42%, rgba(40, 25, 20, 0.2) 72%, rgba(20, 20, 20, 0) 100%)',
        }}
      />

      {/* Layer 1: Deep burnt ember back wave ribbon */}
      <div className="animate-hero-wave-3 absolute inset-y-0 left-0 flex w-[200%] blur-[18px]">
        <svg
          viewBox="0 0 1440 310"
          preserveAspectRatio="none"
          className="h-full w-1/2 shrink-0"
          fill="none"
        >
          <defs>
            <linearGradient id="footerWaveGrad1" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#3d1e14" stopOpacity="0.85" />
              <stop offset="38%" stopColor="#9e320b" stopOpacity="0.94" />
              <stop offset="72%" stopColor="#ff5200" stopOpacity="1" />
              <stop offset="100%" stopColor="#ff8b4d" stopOpacity="1" />
            </linearGradient>
          </defs>
          <path
            d="M0,122 C240,192 480,192 720,122 C960,52 1200,52 1440,122 L1440,310 L0,310 Z"
            fill="url(#footerWaveGrad1)"
          />
        </svg>
        <svg
          viewBox="0 0 1440 310"
          preserveAspectRatio="none"
          className="h-full w-1/2 shrink-0"
          fill="none"
        >
          <path
            d="M0,122 C240,192 480,192 720,122 C960,52 1200,52 1440,122 L1440,310 L0,310 Z"
            fill="url(#footerWaveGrad1)"
          />
        </svg>
      </div>

      {/* Layer 2: Counter-drifting vibrant TikStack orange ribbon */}
      <div className="animate-hero-wave-2 absolute inset-y-0 left-0 flex w-[200%] blur-[12px]">
        <svg
          viewBox="0 0 1440 310"
          preserveAspectRatio="none"
          className="h-full w-1/2 shrink-0"
          fill="none"
        >
          <defs>
            <linearGradient id="footerWaveGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ff5200" stopOpacity="0.92" />
              <stop offset="52%" stopColor="#ff8b4d" stopOpacity="0.96" />
              <stop offset="100%" stopColor="#ffb288" stopOpacity="1" />
            </linearGradient>
          </defs>
          <path
            d="M0,178 C260,114 520,114 720,178 C920,242 1180,242 1440,178 L1440,310 L0,310 Z"
            fill="url(#footerWaveGrad2)"
          />
        </svg>
        <svg
          viewBox="0 0 1440 310"
          preserveAspectRatio="none"
          className="h-full w-1/2 shrink-0"
          fill="none"
        >
          <path
            d="M0,178 C260,114 520,114 720,178 C920,242 1180,242 1440,178 L1440,310 L0,310 Z"
            fill="url(#footerWaveGrad2)"
          />
        </svg>
      </div>

      {/* Layer 3: Foreground luminous peach-horizon crest */}
      <div className="animate-hero-wave-1 absolute inset-y-0 left-0 flex w-[200%] blur-[8px]">
        <svg
          viewBox="0 0 1440 310"
          preserveAspectRatio="none"
          className="h-full w-1/2 shrink-0"
          fill="none"
        >
          <defs>
            <linearGradient id="footerWaveGrad3" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ff9f6a" stopOpacity="0.9" />
              <stop offset="48%" stopColor="#ffd9c2" stopOpacity="0.97" />
              <stop offset="100%" stopColor="#ffe5d6" stopOpacity="1" />
            </linearGradient>
          </defs>
          <path
            d="M0,226 C220,268 500,184 720,226 C940,268 1220,184 1440,226 L1440,310 L0,310 Z"
            fill="url(#footerWaveGrad3)"
          />
        </svg>
        <svg
          viewBox="0 0 1440 310"
          preserveAspectRatio="none"
          className="h-full w-1/2 shrink-0"
          fill="none"
        >
          <path
            d="M0,226 C220,268 500,184 720,226 C940,268 1220,184 1440,226 L1440,310 L0,310 Z"
            fill="url(#footerWaveGrad3)"
          />
        </svg>
      </div>
    </div>
  );
}

interface FooterSectionProps {
  onNavigateAbout?: () => void;
}

export function FooterSection({ onNavigateAbout }: FooterSectionProps = {}) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [inView, setInView] = useState(false);

  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  const handleBackToTop = () => {
    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <div ref={wrapperRef} className="relative z-20 -mt-8 bg-[#141414]">
      <footer
        id="footer"
        className="relative min-h-[768px] overflow-hidden bg-[#141414] text-white"
      >
        <FooterWaveCanvas />

        <div className="relative z-10 mx-auto max-w-[1440px] px-6 pb-[260px] pt-[76px] sm:px-10 sm:pb-[290px] lg:px-[96px] lg:pb-[320px]">
          {/* Top 5-Column Grid (Figma 526:8389) */}
          <div
            className={`grid grid-cols-1 gap-10 transition-all duration-700 ease-out sm:grid-cols-2 lg:grid-cols-[295px_repeat(4,minmax(0,1fr))] lg:gap-[36px] ${
              inView ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            {/* Column 1: Brand Wordmark, Description, Newsletter & Socials */}
            <div className="flex flex-col items-start sm:col-span-2 lg:col-span-1">
              <a href="#/" className="inline-flex items-center gap-[10px]">
                <span className="relative flex size-[32px] items-center justify-center rounded-[12px] bg-[#ff5200] font-serif-brand text-[19px] leading-[19px] text-white shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.25)]">
                  T
                </span>
                <span className="font-serif-brand text-[22px] leading-[28px] tracking-[-0.44px] text-white">
                  TikStack
                </span>
              </a>

              <p className="mt-[14px] max-w-[306px] text-[14px] font-normal leading-[22.4px] text-[#a8a6a6]">
                Built in Lagos. Tuned for Africa. The ticketing and event operating system for the
                moments the continent never forgets.
              </p>

              {/* Inline Glass Newsletter Form */}
              <form
                onSubmit={handleSubscribe}
                className="mt-[20px] flex w-full max-w-[340px] items-center gap-[6px] rounded-[16px] border border-white/[0.16] bg-white/[0.08] p-[5px] transition-colors focus-within:border-white/35 lg:max-w-[295px]"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder="Your email address"
                  aria-label="Your email address"
                  className="h-[36px] min-w-0 flex-1 bg-transparent px-[10px] text-[13.5px] font-normal text-white placeholder:text-white/55 focus:outline-none"
                />
                <button
                  type="submit"
                  className="btn-jambo-primary flex h-[38px] shrink-0 cursor-pointer items-center justify-center gap-[8px] rounded-[15px] px-[15px] text-[14px] font-medium tracking-[-0.14px] text-white"
                >
                  <span>{subscribed ? 'Subscribed' : 'Subscribe'}</span>
                  <img src="/assets/b9518.svg" alt="" className="size-[13px]" />
                </button>
              </form>

              {subscribed && (
                <p role="status" className="mt-2 text-[12px] text-[#ffaa80]">
                  You&apos;re on the list for upcoming drops and event updates.
                </p>
              )}

              {/* Social Links: Instagram, X, YouTube (Figma 526:8408) */}
              <div className="mt-[18px] flex items-center gap-[10px]">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="TikStack on Instagram"
                  className="flex size-[38px] items-center justify-center rounded-[12px] border border-[#4a4a4a] bg-[#383838] transition-colors hover:border-[#807e7e]"
                >
                  <img src="/assets/0f7a2.svg" alt="" className="size-5" />
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="TikStack on X"
                  className="flex size-[38px] items-center justify-center rounded-[12px] border border-[#4a4a4a] bg-[#383838] transition-colors hover:border-[#807e7e]"
                >
                  <img src="/assets/baeb6.svg" alt="" className="size-[18px]" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="TikStack on YouTube"
                  className="flex size-[38px] items-center justify-center rounded-[12px] border border-[#4a4a4a] bg-[#383838] transition-colors hover:border-[#807e7e]"
                >
                  <img src="/assets/9d03e.svg" alt="" className="size-5" />
                </a>
              </div>
            </div>

            {/* Columns 2–5: Platform, Organizers, Company, Legal */}
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.heading} className="flex flex-col items-start">
                <h4 className="text-[13px] font-semibold leading-[19.5px] text-white">
                  {column.heading}
                </h4>
                <ul className="mt-[14px] flex flex-col gap-[10px]">
                  {column.links.map((link) => (
                    <li key={`${column.heading}-${link.label}`}>
                      {link.isAbout && onNavigateAbout ? (
                        <button
                          type="button"
                          onClick={onNavigateAbout}
                          className="cursor-pointer text-[14px] font-normal leading-[24px] text-[#a8a6a6] transition-colors hover:text-white"
                        >
                          {link.label}
                        </button>
                      ) : (
                        <a
                          href={link.href}
                          className="text-[14px] font-normal leading-[24px] text-[#a8a6a6] transition-colors hover:text-white"
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom Divider, Copyright & Back to Top (Figma 526:8468) */}
          <div
            className={`mt-[72px] border-t border-white/[0.14] pt-[24px] transition-all duration-700 ease-out lg:mt-[88px] ${
              inView ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
            style={{ transitionDelay: '160ms' }}
          >
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <p className="text-[13px] font-normal leading-[19.5px] text-[#a8a6a6]">
                © 2026 TikStack Technologies Ltd. Lagos, Nigeria.
              </p>

              <button
                type="button"
                onClick={handleBackToTop}
                className="inline-flex cursor-pointer items-center gap-1 text-[13px] font-medium leading-[19.5px] text-white transition-opacity hover:opacity-80"
              >
                <span>Back to top ↑</span>
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
