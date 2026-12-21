import { PRODUCER_HIGHLIGHTS } from '../data/jamboData';

interface ProducersSectionProps {
  onOpenCreateModal: () => void;
}

export function ProducersSection({ onOpenCreateModal }: ProducersSectionProps) {
  const highlights = PRODUCER_HIGHLIGHTS.slice(0, 3);

  return (
    <section id="producers" className="bg-white py-20">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[120px]">
        {/* Top 2-Column Split (Figma 52:903) */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,486px)_minmax(0,588px)] lg:justify-between lg:gap-12">
          {/* Left Column: Pill + Description + Primary CTA */}
          <div className="flex flex-col items-start">
            <div className="inline-flex items-center gap-2 rounded-[20px] border-[0.5px] border-[#e7e5e5] bg-white/90 px-3.5 py-1.5">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff5200] opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-[#ff5200]" />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#575555]">
                TixStack for Producers
              </span>
            </div>

            <p className="mt-5 text-[16px] leading-[24px] text-[#807e7e]">
              From your first 50 tickets to your 50,000th, TixStack grows with the show. Built with
              input from independent promoters and the venues that host them.
            </p>

            <button
              type="button"
              onClick={onOpenCreateModal}
              className="btn-jambo-primary mt-8 flex h-[46px] cursor-pointer items-center justify-center gap-2 rounded-[15px] px-[20px] text-[14px] font-semibold leading-[20px] text-white"
            >
              <span>Create events for free</span>
              <img src="/assets/b9518.svg" alt="" className="size-4" />
            </button>
          </div>

          {/* Right Column: Editorial Headline + 3 Verified Bullets */}
          <div className="flex flex-col items-start">
            <h2 className="font-display text-[36px] font-semibold leading-[1.15] tracking-[-0.03em] text-[#2e2e2e] sm:text-[48px] sm:leading-[58px] sm:tracking-[-0.035em]">
              The platform your{' '}
              <em className="font-serif-brand font-normal italic text-[#ff5200]">producers</em> have
              been asking for.
            </h2>

            <ul className="mt-8 flex w-full flex-col gap-5">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <img src="/assets/70c04.svg" alt="" className="size-6 shrink-0" />
                  <span className="text-[16px] font-medium leading-[24px] text-[#2e2e2e]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Full-Width Media Showcase (Figma 52:903) */}
        <div className="mt-12 h-[340px] w-full overflow-hidden rounded-[25px] bg-[#f4f3f3] sm:h-[440px] lg:h-[544px]">
          <video
            src="/assets/producer_video.mp4"
            poster="/assets/producer_photo.png"
            autoPlay
            loop
            muted
            playsInline
            aria-label="Event producer reviewing live event metrics on a tablet"
            className="h-full w-full object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
