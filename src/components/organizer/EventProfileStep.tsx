import type { FormEvent } from 'react';
import {
  AUDIENCE_SIZES,
  EVENT_TYPES,
  HOSTING_FREQUENCIES,
  type CompanyOnboardingData,
} from '../../types/organizerOnboarding';
import { OnboardingSplitLayout } from './OnboardingSplitLayout';
import { JamboSelect } from './JamboSelect';

interface EventProfileStepProps {
  data: CompanyOnboardingData;
  onChange: (patch: Partial<CompanyOnboardingData>) => void;
  onBack: () => void;
  onContinue: () => void;
}

export function EventProfileStep({
  data,
  onChange,
  onBack,
  onContinue,
}: EventProfileStepProps) {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onContinue();
  };

  return (
    <OnboardingSplitLayout
      onBack={onBack}
      imageSrc="/assets/97a51.png"
      imageAlt="Crowd enjoying a live concert under stage lights"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-10">
        {/* Heading */}
        <div className="flex flex-col gap-2">
          <h1 className="font-display text-[28px] font-semibold leading-[36px] tracking-[-0.02em] text-[#2e2e2e] sm:text-[32px] sm:leading-[40px]">
            Tell us about your events
          </h1>
          <p className="text-[16px] font-normal leading-[24px] text-[#807e7e]">
            Share a little about what you organize so we can configure your agency workspace and
            payout review.
          </p>
        </div>

        {/* 3 Custom Jambo Dropdown Fields */}
        <div className="flex flex-col gap-4">
          <JamboSelect
            id="agency-event-type"
            label="Event type"
            value={data.eventType}
            options={EVENT_TYPES}
            onChange={(eventType) => onChange({ eventType })}
            leadingIcon={
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M8 2V5M16 2V5M3.5 9.09H20.5M21 8.5V17C21 20 19.5 22 16 22H8C4.5 22 3 20 3 17V8.5C3 5.5 4.5 3.5 8 3.5H16C19.5 3.5 21 5.5 21 8.5Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeMiterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            }
          />

          <JamboSelect
            id="agency-typical-audience"
            label="Typical audience"
            value={data.typicalAudience}
            options={AUDIENCE_SIZES}
            onChange={(typicalAudience) => onChange({ typicalAudience })}
            leadingIcon={
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M9.16 10.87C9.06 10.86 8.94 10.86 8.83 10.87C6.45 10.79 4.56 8.84 4.56 6.44C4.56 3.99 6.54 2 9 2C11.45 2 13.44 3.99 13.44 6.44C13.43 8.84 11.54 10.79 9.16 10.87Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M16.41 4C18.35 4 19.91 5.57 19.91 7.5C19.91 9.39 18.41 10.93 16.54 11C16.46 10.99 16.37 10.99 16.28 11"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M4.16 14.56C1.74 16.18 1.74 18.82 4.16 20.43C6.91 22.27 11.42 22.27 14.17 20.43C16.59 18.81 16.59 16.17 14.17 14.56C11.43 12.73 6.92 12.73 4.16 14.56Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M18.34 20C19.06 19.85 19.74 19.56 20.3 19.13C21.86 17.96 21.86 16.03 20.3 14.86C19.75 14.44 19.08 14.16 18.37 14"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            }
          />

          <JamboSelect
            id="agency-hosting-frequency"
            label="Hosting frequency"
            value={data.hostingFrequency}
            options={HOSTING_FREQUENCIES}
            onChange={(hostingFrequency) => onChange({ hostingFrequency })}
            leadingIcon={
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.5" />
                <path
                  d="M12 7V12L15.5 14"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            }
          />
        </div>

        {/* Continue CTA */}
        <button
          type="submit"
          className="btn-jambo-primary flex h-[46px] w-full cursor-pointer items-center justify-center gap-3 rounded-[15px] px-[18px] text-[15px] font-semibold leading-[20px] text-white"
        >
          <span>Continue</span>
          <img src="/assets/b9518.svg" alt="" className="size-4" />
        </button>
      </form>
    </OnboardingSplitLayout>
  );
}
