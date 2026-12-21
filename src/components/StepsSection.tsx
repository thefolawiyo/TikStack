import { useState } from 'react';
import { ATTENDEE_STEPS, ORGANIZER_STEPS } from '../data/jamboData';

export function StepsSection() {
  const [audience, setAudience] = useState<'attendees' | 'organizers'>('attendees');
  const steps = audience === 'attendees' ? ATTENDEE_STEPS : ORGANIZER_STEPS;

  return (
    <section id="steps" className="bg-white py-20">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[120px]">
        {/* Header */}
        <div className="mx-auto max-w-[588px] text-center">
          <h2 className="font-display text-[34px] font-bold leading-[1.12] tracking-[-0.03em] text-[#2e2e2e] sm:text-[48px] sm:leading-[1.08] sm:tracking-[-0.035em]">
            Three Steps. <span className="text-[#ff5200]">Zero Friction.</span>
          </h2>
          <p className="mt-2 text-[16px] leading-[24px] text-[#807e7e]">
            See how our all-in-one platform simplifies event planning, ticketing, and management in
            three easy steps.
          </p>

          {/* Toggle Pills */}
          <div className="mt-10 inline-flex items-center gap-3">
            <button
              type="button"
              onClick={() => setAudience('attendees')}
              className={`flex h-[46px] cursor-pointer items-center justify-center rounded-[15px] px-5 text-[14px] font-medium leading-[20px] transition-all ${
                audience === 'attendees'
                  ? 'btn-jambo-primary text-white'
                  : 'btn-jambo-interactive border-[0.5px] border-[#d4d2d2] bg-white text-[#2e2e2e] hover:bg-[#fafafa]'
              }`}
            >
              <span>For Attendees</span>
            </button>
            <button
              type="button"
              onClick={() => setAudience('organizers')}
              className={`flex h-[46px] cursor-pointer items-center justify-center rounded-[15px] px-5 text-[14px] font-medium leading-[20px] transition-all ${
                audience === 'organizers'
                  ? 'btn-jambo-primary text-white'
                  : 'btn-jambo-interactive border-[0.5px] border-[#d4d2d2] bg-white text-[#2e2e2e] hover:bg-[#fafafa]'
              }`}
            >
              <span>For Organizers</span>
            </button>
          </div>
        </div>

        {/* Connected 3-Step Bordered Grid (Figma 428:4335 / 436:5188) */}
        <div className="mt-10 overflow-hidden rounded-[24px] border-[0.5px] border-[#e7e5e5] bg-white">
          <div className="grid grid-cols-1 divide-y divide-[#e7e5e5] md:grid-cols-3 md:divide-x md:divide-y-0">
            {steps.map((step) => (
              <div
                key={`${audience}-${step.number}`}
                className="flex min-h-[214px] flex-col justify-between bg-white p-6 transition-colors duration-200 hover:bg-[#fff2eb]"
              >
                <span className="font-serif-brand text-[64px] font-normal leading-[72px] tracking-[-0.02em] text-[#ff5200]">
                  {step.number}
                </span>
                <div className="mt-6 flex flex-col gap-2">
                  <h3 className="font-display text-[20px] font-semibold leading-[28px] tracking-[-0.015em] text-[#2e2e2e]">
                    {step.title}
                  </h3>
                  <p className="text-[14px] leading-[20px] text-[#807e7e]">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
