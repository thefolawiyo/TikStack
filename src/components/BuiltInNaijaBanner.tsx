import { useState } from 'react';

interface BannerTab {
  id: string;
  label: string;
  caption: string;
  command: string;
}

const BANNER_TABS: BannerTab[] = [
  {
    id: 'gateway',
    label: 'Gateway',
    caption: 'Secure Payment Gateway — Bank-grade checkout in NGN, USD & GBP',
    command: 'tikstack checkout init --methods card,transfer,ussd,applepay',
  },
  {
    id: 'qr',
    label: '0.4s QR',
    caption: 'Offline-Ready QR Check-in — Scan guests in under half a second',
    command: 'tikstack door scan --offline-sync --latency-target 400ms',
  },
  {
    id: 'promo',
    label: 'Promo Tools',
    caption: 'Built-in Promo Tools — Launch discount codes & affiliate links',
    command: 'tikstack promo create --code DETTYDEC --discount 15% --track',
  },
  {
    id: 'payouts',
    label: '48h Payouts',
    caption: 'Fast & Easy Payouts — Schedule automatic 48h bank settlement',
    command: 'tikstack payout schedule --currency NGN --window 48h --auto-settle',
  },
];

export function BuiltInNaijaBanner() {
  const [activeTabId, setActiveTabId] = useState<string>('payouts');

  const activeTab = BANNER_TABS.find((t) => t.id === activeTabId) ?? BANNER_TABS[3];

  return (
    <section
      id="built-in-naija-banner"
      className="relative overflow-hidden border-b border-white/[0.16]"
      style={{
        backgroundImage:
          'linear-gradient(14.633830971566155deg, rgb(255, 122, 51) 14.644%, rgb(255, 82, 0) 85.356%), linear-gradient(90deg, rgb(255, 82, 0) 0%, rgb(255, 82, 0) 100%)',
      }}
    >
      {/* Exact Figma architectural grid + crosshairs (429:4611) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <img
          src="/assets/naija-grid-lines.svg"
          alt=""
          className="absolute left-1/2 top-1/2 h-[538.456px] w-[1184.604px] max-w-none -translate-x-1/2 -translate-y-1/2"
        />
        <img
          src="/assets/naija-grid-crosses.svg"
          alt=""
          className="absolute left-1/2 top-1/2 h-[554.61px] w-[1200.758px] max-w-none -translate-x-1/2 -translate-y-1/2"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 py-16 lg:px-[120px] lg:py-[100px]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,486px)_minmax(0,588px)] lg:justify-between lg:gap-12">
          {/* Left Copy (428:4471) */}
          <div className="flex flex-col gap-[8px]">
            <h2 className="font-display text-[36px] font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-[44px] sm:leading-[47.52px] sm:tracking-[-1.32px]">
              <span className="block">Built in Naija.</span>
              <span className="block">Tuned for the culture.</span>
            </h2>
            <p className="text-[16px] font-normal leading-[24px] text-white/80">
              Every detail, from the checkout to the payout into your bank was obsessed over by a
              team that stood in your queue, ran your door and counted your float.
            </p>
          </div>

          {/* Right Interactive Tab Switcher + CLI Command Card (428:4474) */}
          <div className="flex w-full flex-col gap-[16px]">
            {/* 4-Tab Pill Bar (428:4475) */}
            <div
              role="tablist"
              aria-label="Built in Naija capabilities"
              className="grid grid-cols-2 gap-1.5 rounded-[15px] border border-white/[0.24] bg-white/[0.16] p-[5px] sm:flex sm:items-center sm:justify-between sm:gap-1"
            >
              {BANNER_TABS.map((tab) => {
                const isActive = tab.id === activeTab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTabId(tab.id)}
                    className={`flex cursor-pointer items-center justify-center rounded-[11px] px-[14px] py-[8px] text-center text-[13px] font-semibold leading-[normal] whitespace-nowrap transition-all sm:min-w-[96px] ${
                      isActive
                        ? 'bg-white text-[#ff5200]'
                        : 'text-white/90 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Translucent Dark CLI Container (428:4484) */}
            <div
              role="tabpanel"
              className="flex w-full flex-col gap-[8px] rounded-[16px] border border-white/[0.28] bg-[#181716]/[0.28] px-[16px] py-[12px]"
            >
              <p className="text-[12px] font-normal leading-[20px] text-white/80">
                {activeTab.caption}
              </p>

              <div className="flex h-[44px] w-full items-center overflow-x-auto rounded-[10px] bg-black/40 px-[12px]">
                <code className="whitespace-nowrap font-mono text-[12px] leading-[18px] tracking-[-0.12px] text-white">
                  <span className="mr-2 select-none text-white/50">$</span>
                  {activeTab.command}
                </code>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
