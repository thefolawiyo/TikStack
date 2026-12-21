interface PreFooterCtaSectionProps {
  onOpenCreateModal: () => void;
  onNavigateExplore: () => void;
}

export function PreFooterCtaSection({
  onOpenCreateModal,
  onNavigateExplore,
}: PreFooterCtaSectionProps) {
  return (
    <section id="pre-footer-cta" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-6 text-center lg:px-[120px]">
        <div className="mx-auto max-w-[540px]">
          <h2 className="font-display text-[36px] font-bold leading-[1.12] tracking-[-0.03em] text-[#2e2e2e] sm:text-[48px] sm:leading-[56px] sm:tracking-[-0.035em]">
            Start hosting{' '}
            <em className="font-serif-brand font-normal italic text-[#ff5200]">unforgettable</em>{' '}
            events with TixStack.
          </h2>
          <p className="mt-4 text-[16px] leading-[24px] text-[#807e7e]">
            Free events are 100% free. Paid tickets are a flat 2.5% + ₦100 with 48-hour local bank
            payouts.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <button
              type="button"
              onClick={onOpenCreateModal}
              className="btn-jambo-primary flex h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-[15px] px-[22px] text-[14px] font-semibold leading-[20px] text-white sm:w-auto"
            >
              <span>Create events for free</span>
              <img src="/assets/b9518.svg" alt="" className="size-4" />
            </button>

            <button
              type="button"
              onClick={onNavigateExplore}
              className="btn-jambo-interactive flex h-[46px] w-full cursor-pointer items-center justify-center rounded-[15px] bg-white px-[20px] text-[14px] font-semibold leading-[20px] text-[#2e2e2e] transition-colors hover:bg-[#f4f3f3] sm:w-auto"
            >
              <span>Explore events</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
