import type { ReactNode } from 'react';

interface OnboardingSplitLayoutProps {
  onBack: () => void;
  imageSrc: string;
  imageAlt: string;
  maxFormWidthClass?: string;
  children: ReactNode;
}

export function OnboardingSplitLayout({
  onBack,
  imageSrc,
  imageAlt,
  maxFormWidthClass = 'max-w-[500px]',
  children,
}: OnboardingSplitLayoutProps) {
  return (
    <div className="grid min-h-screen w-full grid-cols-1 bg-white lg:grid-cols-2">
      {/* Left Column: Form Area */}
      <div className="flex flex-col justify-center px-6 py-10 sm:px-12 lg:px-16 xl:pl-[120px] xl:pr-12">
        <div className={`mx-auto w-full ${maxFormWidthClass} lg:mx-0`}>
          {/* Back Button */}
          <button
            type="button"
            onClick={onBack}
            className="-ml-2 inline-flex min-h-[44px] cursor-pointer items-center gap-3 rounded-lg px-2 text-[16px] font-medium leading-[24px] text-black transition-opacity hover:opacity-70"
          >
            <img src="/assets/c5d14.svg" alt="" className="size-6 rotate-90" />
            <span>Back</span>
          </button>

          <div className="mt-8">{children}</div>
        </div>
      </div>

      {/* Right Column: Full-Height Rounded Editorial Photo */}
      <div className="hidden p-6 lg:block">
        <div className="sticky top-6 h-[calc(100vh-48px)] w-full overflow-hidden rounded-[25px] bg-[#e3e3e3]">
          <img
            src={imageSrc}
            alt={imageAlt}
            className="h-full w-full object-cover object-center"
          />
        </div>
      </div>
    </div>
  );
}
