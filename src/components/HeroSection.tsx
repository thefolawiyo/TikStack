import { useState } from 'react';
import { Navbar } from './Navbar';

interface HeroSectionProps {
  searchQuery: string;
  onSearchQueryChange: (val: string) => void;
  selectedScope: string;
  onSelectedScopeChange: (val: string) => void;
  onSearchSubmit: () => void;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateExplore: () => void;
  onNavigateAbout?: () => void;
  onOpenCreateModal: () => void;
  onOpenSignInModal: () => void;
}

const SEARCH_SCOPES = [
  'All events',
  'Concerts',
  'Conferences',
  'Festivals',
  'Workshops',
  'Free events',
];

function HeroWaveCanvas() {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[170px] overflow-hidden sm:h-[220px] lg:h-[260px]"
      aria-hidden="true"
    >
      {/* Layer 1: Wide soft warm peach back ribbon */}
      <div className="animate-hero-wave-3 absolute inset-y-0 left-0 flex w-[200%]">
        <svg
          viewBox="0 0 1440 260"
          preserveAspectRatio="none"
          className="h-full w-1/2 shrink-0"
          fill="none"
        >
          <defs>
            <linearGradient id="jamboWaveGrad1" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ff9b6a" stopOpacity="0.34" />
              <stop offset="55%" stopColor="#ffbfa0" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,128 C240,210 480,210 720,128 C960,46 1200,46 1440,128 L1440,260 L0,260 Z"
            fill="url(#jamboWaveGrad1)"
          />
        </svg>
        <svg
          viewBox="0 0 1440 260"
          preserveAspectRatio="none"
          className="h-full w-1/2 shrink-0"
          fill="none"
        >
          <path
            d="M0,128 C240,210 480,210 720,128 C960,46 1200,46 1440,128 L1440,260 L0,260 Z"
            fill="url(#jamboWaveGrad1)"
          />
        </svg>
      </div>

      {/* Layer 2: Counter-drifting translucent coral silk ribbon */}
      <div className="animate-hero-wave-2 absolute inset-y-0 left-0 flex w-[200%]">
        <svg
          viewBox="0 0 1440 260"
          preserveAspectRatio="none"
          className="h-full w-1/2 shrink-0"
          fill="none"
        >
          <defs>
            <linearGradient id="jamboWaveGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ff7a33" stopOpacity="0.24" />
              <stop offset="65%" stopColor="#ffb38a" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,154 C260,72 520,72 720,154 C920,236 1180,236 1440,154 L1440,260 L0,260 Z"
            fill="url(#jamboWaveGrad2)"
          />
        </svg>
        <svg
          viewBox="0 0 1440 260"
          preserveAspectRatio="none"
          className="h-full w-1/2 shrink-0"
          fill="none"
        >
          <path
            d="M0,154 C260,72 520,72 720,154 C920,236 1180,236 1440,154 L1440,260 L0,260 Z"
            fill="url(#jamboWaveGrad2)"
          />
        </svg>
      </div>

      {/* Layer 3: Crisp foreground luminous wave crest */}
      <div className="animate-hero-wave-1 absolute inset-y-0 left-0 flex w-[200%]">
        <svg
          viewBox="0 0 1440 260"
          preserveAspectRatio="none"
          className="h-full w-1/2 shrink-0"
          fill="none"
        >
          <defs>
            <linearGradient id="jamboWaveGrad3" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f03e2e" stopOpacity="0.14" />
              <stop offset="50%" stopColor="#ff9b6a" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,178 C220,234 500,118 720,178 C940,238 1220,122 1440,178 L1440,260 L0,260 Z"
            fill="url(#jamboWaveGrad3)"
          />
        </svg>
        <svg
          viewBox="0 0 1440 260"
          preserveAspectRatio="none"
          className="h-full w-1/2 shrink-0"
          fill="none"
        >
          <path
            d="M0,178 C220,234 500,118 720,178 C940,238 1220,122 1440,178 L1440,260 L0,260 Z"
            fill="url(#jamboWaveGrad3)"
          />
        </svg>
      </div>

      {/* Soft bottom fade into white so the transition to Featured Events is seamless */}
      <div
        className="absolute inset-x-0 bottom-0 h-12"
        style={{
          background: 'linear-gradient(to top, #ffffff 0%, rgba(255,255,255,0) 100%)',
        }}
      />
    </div>
  );
}

export function HeroSection({
  searchQuery,
  onSearchQueryChange,
  selectedScope,
  onSelectedScopeChange,
  onSearchSubmit,
  onNavigateHome,
  onNavigateExplore,
  onNavigateAbout,
  onOpenCreateModal,
  onOpenSignInModal,
}: HeroSectionProps) {
  const [scopeOpen, setScopeOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  return (
    <section className="relative overflow-hidden bg-white pb-40 sm:pb-52 lg:min-h-[960px] lg:pb-64">
      {/* Ambient Radial Blur Orbs matching Figma 402:4264 */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {/* Left warm peach orb */}
        <div
          className="absolute -left-[220px] -top-[72px] h-[604px] w-[640px] rounded-full blur-[22px]"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(255,217,194,1) 0%, rgba(255,217,194,0) 62%)',
          }}
        />
        {/* Right soft sage green orb */}
        <div
          className="absolute -right-[138px] top-[144px] h-[460px] w-[460px] rounded-full blur-[18px]"
          style={{
            background:
              'radial-gradient(circle at center, rgba(207,231,214,1) 0%, rgba(207,231,214,0) 62%)',
          }}
        />
      </div>

      {/* Top Navigation Bar */}
      <Navbar
        activePage="home"
        onNavigateHome={onNavigateHome}
        onNavigateExplore={onNavigateExplore}
        onNavigateAbout={onNavigateAbout}
        onOpenCreateModal={onOpenCreateModal}
        onOpenSignInModal={onOpenSignInModal}
      />

      {/* Asymmetric 2-Column Hero Stage (Figma 402:4263) */}
      <div className="relative z-10 mx-auto mt-10 grid max-w-[1440px] grid-cols-1 items-center gap-14 px-6 sm:mt-16 lg:mt-[96px] lg:grid-cols-[minmax(0,588px)_1fr] lg:gap-10 lg:px-[120px]">
        {/* Left Column: Live Pill, Editorial Headline, Subtitle, Search Bar */}
        <div className="flex flex-col items-start text-left">
          {/* Live Pill with inline Explore events link (Figma 402:4452) */}
          <div className="inline-flex flex-wrap items-center gap-2.5 rounded-[20px] border-[0.5px] border-[#e7e5e5] bg-white/90 px-4 py-2 backdrop-blur-[8px]">
            <span className="relative flex size-[7px] shrink-0">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#ff5200] opacity-60" />
              <span className="relative inline-flex size-[7px] rounded-full bg-[#ff5200] shadow-[0_0_0_3px_rgba(255,82,0,0.16)]" />
            </span>
            <span className="text-[11px] font-medium uppercase leading-[20px] tracking-[0.6px] text-[#807e7e] sm:text-[12px]">
              NOW LIVE IN 20+ CITIES WORLDWIDE
            </span>
            <span className="h-3 w-px bg-[#e7e5e5]" aria-hidden="true" />
            <button
              type="button"
              onClick={() =>
                document.getElementById('featured-events')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="cursor-pointer text-[12px] font-semibold leading-[20px] text-[#ff5200] transition-opacity hover:underline hover:opacity-85"
            >
              Explore events
            </button>
          </div>

          {/* Display Headline (Figma 402:4459) */}
          <h1 className="mt-6 font-display text-[42px] font-semibold leading-[1.12] tracking-[-0.035em] text-[#2e2e2e] sm:text-[56px] sm:leading-[1.1] lg:text-[64px] lg:leading-[1.14] xl:text-[72px] xl:leading-[88px] xl:tracking-[-2.88px]">
            The event operating system where{' '}
            <em className="font-serif-brand font-normal italic tracking-[-0.72px] text-[#ff5200]">
              great
            </em>{' '}
            events come to life.
          </h1>

          {/* Subtitle (Figma 402:4471) */}
          <p className="mt-4 max-w-[588px] text-[16px] font-normal leading-[26px] text-[#807e7e] sm:text-[18px] sm:leading-[32px]">
            Jambo is the all-in-one ticketing and event platform built for the moments people
            remember. Discover what&apos;s on, book in seconds, and run shows your audience will
            rave about.
          </p>

          {/* Search Bar (Figma 402:4475) */}
          <form
            onSubmit={handleSubmit}
            className="relative mt-10 flex w-full max-w-[588px] flex-col gap-2 rounded-[16px] border-[0.5px] border-[#e7e5e5] bg-white p-2 shadow-[0px_8px_24px_0px_rgba(120,120,120,0.1)] sm:h-[60px] sm:flex-row sm:items-center sm:gap-0 sm:p-0 sm:pl-4 sm:pr-[7px]"
          >
            {/* Category Scope Dropdown */}
            <div className="relative shrink-0">
              <button
                type="button"
                onClick={() => setScopeOpen((prev) => !prev)}
                className="flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-2 px-2 py-2 text-left sm:min-h-0 sm:w-auto sm:justify-start sm:px-0 sm:py-0"
              >
                <span className="flex items-center gap-2">
                  <img src="/assets/eedfb.svg" alt="" className="size-5 shrink-0" />
                  <span className="whitespace-nowrap text-[14px] font-semibold leading-[20px] text-[#2e2e2e]">
                    {selectedScope}
                  </span>
                </span>
                <img
                  src="/assets/ce1e2.svg"
                  alt=""
                  className={`size-4 shrink-0 transition-transform ${scopeOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {scopeOpen && (
                <div className="absolute left-0 top-12 z-30 w-44 rounded-xl border border-[#e7e5e5] bg-white p-1.5 text-left shadow-lg sm:top-11">
                  {SEARCH_SCOPES.map((scope) => (
                    <button
                      key={scope}
                      type="button"
                      onClick={() => {
                        onSelectedScopeChange(scope);
                        setScopeOpen(false);
                      }}
                      className={`block min-h-[40px] w-full cursor-pointer rounded-lg px-3 py-2 text-left text-[13px] transition-colors ${
                        selectedScope === scope
                          ? 'bg-[#fff2eb] font-medium text-[#ff5200]'
                          : 'text-[#2e2e2e] hover:bg-[#f4f3f3]'
                      }`}
                    >
                      {scope}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Vertical Divider */}
            <div className="mx-4 hidden h-6 w-px shrink-0 sm:block">
              <img src="/assets/83d43.svg" alt="" className="h-full w-full" />
            </div>

            {/* Search Input */}
            <div className="flex min-h-[44px] flex-1 items-center gap-2.5 px-2 sm:min-h-0 sm:px-0 sm:pr-2">
              <img src="/assets/bc567.svg" alt="" className="size-5 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchQueryChange(e.target.value)}
                placeholder="Search by event name, venues, artists…"
                className="w-full bg-transparent text-[14px] leading-[20px] text-[#2e2e2e] placeholder:text-[#807e7e] focus:outline-none"
              />
            </div>

            {/* Search Submit Button */}
            <button
              type="submit"
              className="btn-jambo-primary flex h-[46px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[15px] px-[18px] text-[14px] font-semibold leading-[20px] text-white"
            >
              <span>Search</span>
              <img src="/assets/b9518.svg" alt="" className="size-4" />
            </button>
          </form>
        </div>

        {/* Right Column: Animated Floating Cards Cluster (Figma 402:4696) */}
        <div className="relative mx-auto w-full max-w-[520px] lg:ml-auto lg:mr-0 lg:h-[470px]">
          {/* Mobile & Tablet (< lg): Clean staggered stack with gentle float */}
          <div className="flex flex-col items-center gap-6 lg:hidden">
            {/* Card 1: Group Therapy Ticket */}
            <div
              className="animate-hero-card-enter"
              style={{ animationDelay: '80ms' }}
            >
              <div className="animate-hero-card-ticket">
                <div className="flex w-[280px] flex-col gap-3 rounded-[20px] bg-white p-4 shadow-[0px_0px_0px_1px_#e7e5e5,0px_12px_28px_-10px_rgba(46,46,46,0.14)]">
                  <div className="flex items-start justify-between">
                    <div className="text-left">
                      <p className="text-[14px] leading-[20px] text-[#807e7e]">Rave · LAGOS</p>
                      <p className="font-display text-[18px] font-medium leading-[24px] text-[#2e2e2e]">
                        Group Therapy
                      </p>
                      <p className="text-[12px] leading-[16px] text-[#807e7e]">
                        Sat, Jul 18th · 08:00 PM
                      </p>
                    </div>
                    <span className="rounded-[12px] bg-[#fff2eb] px-2 py-1 text-[14px] font-medium leading-[20px] text-[#ff5200]">
                      ₦25K
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="size-2 shrink-0 rounded-full bg-[#0fb5a0]" />
                    <span className="h-px flex-1 border-t border-dashed border-[#807e7e]" />
                    <span className="size-2 shrink-0 rounded-full bg-[#0fb5a0]" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] leading-[16px] text-[#807e7e]">
                      Woodland Forest Park · Lagos
                    </span>
                    <span className="text-[12px] leading-[16px] text-[#2e2e2e]">#JMB-04812</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Middle Row: Tickets sold + Verified Check-in */}
            <div className="flex flex-wrap items-center justify-center gap-4">
              <div
                className="animate-hero-card-enter"
                style={{ animationDelay: '180ms' }}
              >
                <div className="animate-hero-card-sold">
                  <div className="flex w-[174px] items-center gap-3 rounded-[20px] bg-white px-4 py-3 shadow-[0px_0px_0px_1px_#e7e5e5,0px_8px_24px_-8px_rgba(46,46,46,0.12)]">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-[12px] bg-[#fff2eb]">
                      <img src="/assets/add3f.svg" alt="" className="size-6" />
                    </div>
                    <div className="text-left">
                      <p className="text-[14px] leading-[20px] text-[#807e7e]">Tickets sold</p>
                      <p className="font-display text-[18px] font-medium leading-[24px] text-[#2e2e2e]">
                        250K+
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="animate-hero-card-enter"
                style={{ animationDelay: '280ms' }}
              >
                <div className="animate-hero-card-verify">
                  <div className="flex items-center gap-3 rounded-[20px] bg-white px-4 py-3 shadow-[0px_0px_0px_1px_#e7e5e5,0px_8px_24px_-8px_rgba(46,46,46,0.12)]">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-[10px] bg-[#2e2e2e]">
                      <img src="/assets/bf0f9.svg" alt="" className="size-11" />
                    </div>
                    <div className="text-left">
                      <p className="text-[14px] leading-[20px] text-[#807e7e]">Verified</p>
                      <p className="whitespace-nowrap text-[14px] font-medium leading-[20px] text-[#2e2e2e]">
                        Check-in · 0.4s
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Pill: +372 just booked */}
            <div
              className="animate-hero-card-enter"
              style={{ animationDelay: '380ms' }}
            >
              <div className="animate-hero-card-booked">
                <div className="flex items-center gap-3 rounded-full bg-white py-2 pl-2 pr-4 shadow-[0px_0px_0px_1px_#e7e5e5,0px_8px_24px_-8px_rgba(46,46,46,0.12)]">
                  <div className="flex items-center">
                    <span className="relative -mr-1.5 flex size-7 items-end justify-center overflow-hidden rounded-full border border-white bg-[#fceeeb]">
                      <img src="/assets/369f0.png" alt="" className="size-[22px] object-cover" />
                    </span>
                    <span className="relative -mr-1.5 flex size-7 items-end justify-center overflow-hidden rounded-full border border-white bg-[#eaf0fd]">
                      <img src="/assets/fab70.png" alt="" className="size-[20px] object-cover" />
                    </span>
                    <span className="relative -mr-1.5 flex size-7 items-end justify-center overflow-hidden rounded-full border border-white bg-[#eaf5f0]">
                      <img src="/assets/fd2f4.png" alt="" className="size-[20px] object-cover" />
                    </span>
                    <span className="relative flex size-7 items-end justify-center overflow-hidden rounded-full border border-white bg-[#f6eefe]">
                      <img src="/assets/c0ab7.png" alt="" className="size-[22px] object-cover" />
                    </span>
                  </div>
                  <p className="whitespace-nowrap text-[14px] leading-[20px]">
                    <span className="font-medium text-[#2e2e2e]">+372 just booked</span>{' '}
                    <span className="font-normal text-[#807e7e]">in your city</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Desktop (lg+): Exact Figma 402:4696 staggered art-directed cluster */}
          <div className="relative hidden h-full w-full lg:block">
            {/* Top Card: Group Therapy Ticket (-5deg, floating) */}
            <div
              className="animate-hero-card-enter absolute right-[44px] top-[0px] z-20"
              style={{ animationDelay: '100ms' }}
            >
              <div className="animate-hero-card-ticket">
                <div className="flex w-[280px] flex-col gap-3 rounded-[20px] bg-white p-4 shadow-[0px_0px_0px_1px_#e7e5e5,0px_12px_28px_-10px_rgba(46,46,46,0.16)] transition-shadow duration-300 hover:shadow-[0px_0px_0px_1px_#ffd6c2,0px_20px_40px_-14px_rgba(255,82,0,0.2)]">
                  <div className="flex items-start justify-between">
                    <div className="text-left">
                      <p className="text-[14px] leading-[20px] text-[#807e7e]">Rave · LAGOS</p>
                      <p className="font-display text-[18px] font-medium leading-[24px] text-[#2e2e2e]">
                        Group Therapy
                      </p>
                      <p className="text-[12px] leading-[16px] text-[#807e7e]">
                        Sat, Jul 18th · 08:00 PM
                      </p>
                    </div>
                    <span className="rounded-[12px] bg-[#fff2eb] px-2 py-1 text-[14px] font-medium leading-[20px] text-[#ff5200]">
                      ₦25K
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="size-2 shrink-0 rounded-full bg-[#0fb5a0]" />
                    <span className="h-px flex-1 border-t border-dashed border-[#807e7e]" />
                    <span className="size-2 shrink-0 rounded-full bg-[#0fb5a0]" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] leading-[16px] text-[#807e7e]">
                      Woodland Forest Park · Lagos
                    </span>
                    <span className="text-[12px] leading-[16px] text-[#2e2e2e]">#JMB-04812</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Mid-Left Card: Tickets sold 250K+ (-4deg, floating) */}
            <div
              className="animate-hero-card-enter absolute left-[18px] top-[214px] z-20"
              style={{ animationDelay: '220ms' }}
            >
              <div className="animate-hero-card-sold" style={{ animationDelay: '0.8s' }}>
                <div className="flex w-[176px] items-center gap-3 rounded-[20px] bg-white px-4 py-3 shadow-[0px_0px_0px_1px_#e7e5e5,0px_10px_24px_-8px_rgba(46,46,46,0.14)] transition-shadow duration-300 hover:shadow-[0px_0px_0px_1px_#ffd6c2,0px_18px_36px_-12px_rgba(255,82,0,0.18)]">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-[12px] bg-[#fff2eb]">
                    <img src="/assets/add3f.svg" alt="" className="size-6" />
                  </div>
                  <div className="text-left">
                    <p className="text-[14px] leading-[20px] text-[#807e7e]">Tickets sold</p>
                    <p className="font-display text-[18px] font-medium leading-[24px] text-[#2e2e2e]">
                      250K+
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Mid-Right Card: Verified Check-in · 0.4s (+4deg, floating) */}
            <div
              className="animate-hero-card-enter absolute right-[0px] top-[242px] z-20"
              style={{ animationDelay: '340ms' }}
            >
              <div className="animate-hero-card-verify" style={{ animationDelay: '1.5s' }}>
                <div className="flex w-[196px] items-center gap-3 rounded-[20px] bg-white px-4 py-3 shadow-[0px_0px_0px_1px_#e7e5e5,0px_10px_24px_-8px_rgba(46,46,46,0.14)] transition-shadow duration-300 hover:shadow-[0px_0px_0px_1px_#ffd6c2,0px_18px_36px_-12px_rgba(255,82,0,0.18)]">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-[10px] bg-[#2e2e2e]">
                    <img src="/assets/bf0f9.svg" alt="" className="size-11" />
                  </div>
                  <div className="text-left">
                    <p className="text-[14px] leading-[20px] text-[#807e7e]">Verified</p>
                    <p className="whitespace-nowrap text-[14px] font-medium leading-[20px] text-[#2e2e2e]">
                      Check-in · 0.4s
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Pill: +372 just booked in your city (+2deg, floating) */}
            <div
              className="animate-hero-card-enter absolute left-[64px] top-[386px] z-20"
              style={{ animationDelay: '460ms' }}
            >
              <div className="animate-hero-card-booked" style={{ animationDelay: '0.4s' }}>
                <div className="flex items-center gap-3 rounded-full bg-white py-2 pl-2 pr-4 shadow-[0px_0px_0px_1px_#e7e5e5,0px_10px_24px_-8px_rgba(46,46,46,0.14)] transition-shadow duration-300 hover:shadow-[0px_0px_0px_1px_#ffd6c2,0px_18px_36px_-12px_rgba(255,82,0,0.18)]">
                  <div className="flex items-center">
                    <span className="relative -mr-1.5 flex size-7 items-end justify-center overflow-hidden rounded-full border border-white bg-[#fceeeb]">
                      <img src="/assets/369f0.png" alt="" className="size-[22px] object-cover" />
                    </span>
                    <span className="relative -mr-1.5 flex size-7 items-end justify-center overflow-hidden rounded-full border border-white bg-[#eaf0fd]">
                      <img src="/assets/fab70.png" alt="" className="size-[20px] object-cover" />
                    </span>
                    <span className="relative -mr-1.5 flex size-7 items-end justify-center overflow-hidden rounded-full border border-white bg-[#eaf5f0]">
                      <img src="/assets/fd2f4.png" alt="" className="size-[20px] object-cover" />
                    </span>
                    <span className="relative flex size-7 items-end justify-center overflow-hidden rounded-full border border-white bg-[#f6eefe]">
                      <img src="/assets/c0ab7.png" alt="" className="size-[22px] object-cover" />
                    </span>
                  </div>
                  <p className="whitespace-nowrap text-[14px] leading-[20px]">
                    <span className="font-medium text-[#2e2e2e]">+372 just booked</span>{' '}
                    <span className="font-normal text-[#807e7e]">in your city</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Moving Multi-Layered Silk Wave Canvas at Bottom (Figma 402:4450) */}
      <HeroWaveCanvas />
    </section>
  );
}
