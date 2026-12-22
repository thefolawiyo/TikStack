interface SellOutRoomsSectionProps {
  onOpenCreateModal: () => void;
}

const AUDIENCE_CARDS = [
  {
    id: 'promoters',
    image: '/assets/sellout-promoters.png',
    alt: 'Creator promoting an event live on camera to their audience',
    description: 'Sell to your audience with trackable promoter links and promo codes.',
    ctaLabel: 'TikStack for Promoters',
  },
  {
    id: 'communities',
    image: '/assets/sellout-communities.png',
    alt: 'Community members gathered around a table at a meetup',
    description: 'Run workshops, book clubs, and recurring meetups, 100% free for free events.',
    ctaLabel: 'TikStack for Communities',
  },
] as const;

export function SellOutRoomsSection({ onOpenCreateModal }: SellOutRoomsSectionProps) {
  return (
    <section id="sell-out-rooms" className="bg-white py-20">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[120px]">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,486px)_minmax(0,588px)] lg:justify-between">
          {/* Left Column: Editorial Headline + Subtitle + CTA (Figma 516:7697) */}
          <div className="flex flex-col items-start gap-6">
            <div className="flex flex-col gap-2">
              <h2 className="font-display text-[36px] font-semibold leading-[1.2] tracking-[-0.01em] text-[#2e2e2e] sm:text-[48px] sm:leading-[64px]">
                Sell out every room, wherever your audience is.
              </h2>
              <p className="text-[16px] font-normal leading-[24px] text-[#807e7e]">
                Drop a TikStack link in your bio, issue promoter affiliate codes, and watch tickets
                land in attendee inboxes in seconds.
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenCreateModal}
              className="btn-jambo-primary flex h-[46px] cursor-pointer items-center justify-center gap-2 rounded-[15px] px-[18px] text-[14px] font-semibold leading-[24px] text-white"
            >
              <span>Create event</span>
              <img src="/assets/b9518.svg" alt="" className="size-4" />
            </button>
          </div>

          {/* Right Column: Two Audience Cards (Figma 516:7815) */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {AUDIENCE_CARDS.map((card) => (
              <article key={card.id} className="group flex flex-col items-start gap-4">
                <div className="h-[360px] w-full overflow-hidden rounded-[20px] bg-[#e7e5e5]">
                  <img
                    src={card.image}
                    alt={card.alt}
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex w-full flex-col items-start gap-6">
                  <p className="text-[15px] font-normal leading-[24px] text-[#2e2e2e]">
                    {card.description}
                  </p>

                  <button
                    type="button"
                    onClick={onOpenCreateModal}
                    className="inline-flex cursor-pointer items-center gap-2 text-[16px] font-medium leading-[24px] text-[#ff5200] transition-opacity hover:opacity-85"
                  >
                    <span>{card.ctaLabel}</span>
                    <img
                      src="/assets/arrow-right-orange.svg"
                      alt=""
                      className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
