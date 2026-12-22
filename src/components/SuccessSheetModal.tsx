import { useEffect, type ReactNode } from 'react';

interface SuccessSheetModalProps {
  title: string;
  body: ReactNode;
  ctaLabel: string;
  onCtaClick: () => void;
  titleId?: string;
}

export function SuccessSheetModal({
  title,
  body,
  ctaLabel,
  onCtaClick,
  titleId = 'success-sheet-title',
}: SuccessSheetModalProps) {
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="fixed inset-0 z-50 overflow-hidden"
    >
      {/* Dimmed backdrop over the underlying page (Figma 498:2266 — #27272780) */}
      <div
        aria-hidden="true"
        className="animate-sheet-backdrop fixed inset-0 bg-[#272727]/50"
      />

      {/* Full-width cascading stacked white sheet leaving 24px peek at top (Figma 498:2372) */}
      <div className="animate-sheet-cascade fixed inset-x-0 bottom-0 top-[24px] flex flex-col items-center justify-center overflow-y-auto rounded-tl-[25px] rounded-tr-[25px] bg-white px-4 py-10">
        <div className="animate-sheet-content flex w-full max-w-[528px] flex-col items-center gap-[40px] rounded-[24px] bg-white p-6 sm:p-[40px]">
          <div className="flex w-full flex-col items-center gap-[24px]">
            <div className="flex size-[160px] shrink-0 items-center justify-center">
              <img
                src="/assets/verification-submitted-glow.svg"
                alt=""
                className="animate-upload-check size-[160px]"
              />
            </div>

            <div className="flex w-full flex-col items-center gap-[8px] text-center">
              <h2
                id={titleId}
                className="font-display text-[24px] font-semibold leading-[32px] text-[#2e2e2e]"
              >
                {title}
              </h2>
              <p className="text-[16px] font-normal leading-[24px] text-[#807e7e]">
                {body}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCtaClick}
            className="btn-jambo-primary flex h-[46px] w-full cursor-pointer items-center justify-center rounded-[15px] px-[18px] text-[16px] font-semibold leading-[20px] text-white"
          >
            <span>{ctaLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
