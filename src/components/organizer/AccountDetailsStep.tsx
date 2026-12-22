import { useState, type FormEvent } from 'react';
import {
  COUNTRY_DIAL_CODES,
  validateEmail,
  type CompanyOnboardingData,
} from '../../types/organizerOnboarding';
import { OnboardingSplitLayout } from './OnboardingSplitLayout';
import { JamboSelect } from './JamboSelect';

interface AccountDetailsStepProps {
  data: CompanyOnboardingData;
  onChange: (patch: Partial<CompanyOnboardingData>) => void;
  onBack: () => void;
  onContinue: () => void;
}

interface FieldErrors {
  businessName?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phoneNumber?: string;
}

export function AccountDetailsStep({
  data,
  onChange,
  onBack,
  onContinue,
}: AccountDetailsStepProps) {
  const [errors, setErrors] = useState<FieldErrors>({});

  const clearError = (key: keyof FieldErrors) => {
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: FieldErrors = {};

    if (!data.businessName.trim()) {
      nextErrors.businessName = 'Please enter your business or agency name.';
    }
    if (!data.firstName.trim()) {
      nextErrors.firstName = 'Please enter your first name.';
    }
    if (!data.lastName.trim()) {
      nextErrors.lastName = 'Please enter your last name.';
    }
    if (!validateEmail(data.email)) {
      nextErrors.email = 'Please enter a valid work email address.';
    }
    const digitsOnly = data.phoneNumber.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      nextErrors.phoneNumber = 'Please enter a valid phone number.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    onContinue();
  };

  return (
    <OnboardingSplitLayout
      onBack={onBack}
      imageSrc="/assets/onboarding-agency-crowd.png"
      imageAlt="Group Therapy night festival crowd in Lagos"
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-8">
        {/* Heading */}
        <div className="flex flex-col gap-2">
          <h1 className="font-display text-[28px] font-semibold leading-[36px] tracking-[-0.02em] text-[#2e2e2e] sm:text-[32px] sm:leading-[40px]">
            <span className="block">Create Company</span>
            <span className="block">or Agency Account</span>
          </h1>
          <p className="text-[16px] font-normal leading-[24px] text-[#807e7e]">
            Host large-scale events, manage multi-member teams, and scale ticket sales.
          </p>
        </div>

        {/* Inputs */}
        <div className="flex flex-col gap-4">
          {/* Business name */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="agency-business-name"
              className="text-[14px] font-medium leading-[20px] text-[#2e2e2e]"
            >
              Business name
            </label>
            <div
              className={`flex h-[48px] items-center gap-2 rounded-[12px] border bg-white px-3 transition-colors focus-within:border-[#ff5200] ${
                errors.businessName ? 'border-[#d80027]' : 'border-[#d4d2d2]'
              }`}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="shrink-0 text-[#807e7e]"
              >
                <path
                  d="M13 22H5C3 22 2 21 2 19V11C2 9 3 8 5 8H10V19C10 21 11 22 13 22Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeMiterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M10.11 4C10.03 4.3 10 4.63 10 5V8H5V6C5 4.9 5.9 4 7 4H10.11Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeMiterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M14 8V13M18 8V13M17 17H15C14.45 17 14 17.45 14 18V22H18V18C18 17.45 17.55 17 17 17Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeMiterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M6 13V17M10 19V5C10 3 11 2 13 2H19C21 2 22 3 22 5V19C22 21 21 22 19 22H13C11 22 10 21 10 19Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeMiterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <input
                id="agency-business-name"
                type="text"
                value={data.businessName}
                onChange={(e) => {
                  onChange({ businessName: e.target.value });
                  clearError('businessName');
                }}
                placeholder="e.g. Apaulson Live Events"
                className="w-full min-w-0 bg-transparent text-[14px] text-[#2e2e2e] placeholder:text-[#807e7e] focus:outline-none"
              />
            </div>
            {errors.businessName && (
              <p role="alert" className="text-[12px] text-[#d80027]">
                {errors.businessName}
              </p>
            )}
          </div>

          {/* First name & Last name */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="agency-first-name"
                className="text-[14px] font-medium leading-[20px] text-[#2e2e2e]"
              >
                First name
              </label>
              <div
                className={`flex h-[48px] items-center gap-2 rounded-[12px] border bg-white px-3 transition-colors focus-within:border-[#ff5200] ${
                  errors.firstName ? 'border-[#d80027]' : 'border-[#d4d2d2]'
                }`}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="shrink-0 text-[#807e7e]"
                >
                  <path
                    d="M12.16 10.87C12.06 10.86 11.94 10.86 11.83 10.87C9.45 10.79 7.56 8.84 7.56 6.44C7.56 3.99 9.54 2 12 2C14.45 2 16.44 3.99 16.44 6.44C16.43 8.84 14.54 10.79 12.16 10.87Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M7.16 14.56C4.74 16.18 4.74 18.82 7.16 20.43C9.91 22.27 14.42 22.27 17.17 20.43C19.59 18.81 19.59 16.17 17.17 14.56C14.43 12.73 9.92 12.73 7.16 14.56Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <input
                  id="agency-first-name"
                  type="text"
                  value={data.firstName}
                  onChange={(e) => {
                    onChange({ firstName: e.target.value });
                    clearError('firstName');
                  }}
                  placeholder="e.g. Jimmy"
                  className="w-full min-w-0 bg-transparent text-[14px] text-[#2e2e2e] placeholder:text-[#807e7e] focus:outline-none"
                />
              </div>
              {errors.firstName && (
                <p role="alert" className="text-[12px] text-[#d80027]">
                  {errors.firstName}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="agency-last-name"
                className="text-[14px] font-medium leading-[20px] text-[#2e2e2e]"
              >
                Last name
              </label>
              <div
                className={`flex h-[48px] items-center gap-2 rounded-[12px] border bg-white px-3 transition-colors focus-within:border-[#ff5200] ${
                  errors.lastName ? 'border-[#d80027]' : 'border-[#d4d2d2]'
                }`}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="shrink-0 text-[#807e7e]"
                >
                  <path
                    d="M12.16 10.87C12.06 10.86 11.94 10.86 11.83 10.87C9.45 10.79 7.56 8.84 7.56 6.44C7.56 3.99 9.54 2 12 2C14.45 2 16.44 3.99 16.44 6.44C16.43 8.84 14.54 10.79 12.16 10.87Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M7.16 14.56C4.74 16.18 4.74 18.82 7.16 20.43C9.91 22.27 14.42 22.27 17.17 20.43C19.59 18.81 19.59 16.17 17.17 14.56C14.43 12.73 9.92 12.73 7.16 14.56Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <input
                  id="agency-last-name"
                  type="text"
                  value={data.lastName}
                  onChange={(e) => {
                    onChange({ lastName: e.target.value });
                    clearError('lastName');
                  }}
                  placeholder="e.g. Alex"
                  className="w-full min-w-0 bg-transparent text-[14px] text-[#2e2e2e] placeholder:text-[#807e7e] focus:outline-none"
                />
              </div>
              {errors.lastName && (
                <p role="alert" className="text-[12px] text-[#d80027]">
                  {errors.lastName}
                </p>
              )}
            </div>
          </div>

          {/* Email address */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="agency-email"
              className="text-[14px] font-medium leading-[20px] text-[#2e2e2e]"
            >
              Email address
            </label>
            <div
              className={`flex h-[48px] items-center gap-2 rounded-[12px] border bg-white px-3 transition-colors focus-within:border-[#ff5200] ${
                errors.email ? 'border-[#d80027]' : 'border-[#d4d2d2]'
              }`}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="shrink-0 text-[#807e7e]"
              >
                <rect
                  x="2"
                  y="4"
                  width="20"
                  height="16"
                  rx="4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M6 8.5L10.8 12.1C11.51 12.63 12.49 12.63 13.2 12.1L18 8.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              <input
                id="agency-email"
                type="email"
                value={data.email}
                onChange={(e) => {
                  onChange({ email: e.target.value });
                  clearError('email');
                }}
                placeholder="e.g. alex@tixstack.com"
                className="w-full min-w-0 bg-transparent text-[14px] text-[#2e2e2e] placeholder:text-[#807e7e] focus:outline-none"
              />
            </div>
            {errors.email && (
              <p role="alert" className="text-[12px] text-[#d80027]">
                {errors.email}
              </p>
            )}
          </div>

          {/* Phone number */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="agency-phone"
              className="text-[14px] font-medium leading-[20px] text-[#2e2e2e]"
            >
              Phone number
            </label>
            <div
              className={`flex h-[48px] items-center gap-2 rounded-[12px] border bg-white px-3 transition-colors focus-within:border-[#ff5200] ${
                errors.phoneNumber ? 'border-[#d80027]' : 'border-[#d4d2d2]'
              }`}
            >
              <JamboSelect
                id="agency-dial-code"
                ariaLabel="Country dial code"
                compact
                value={data.dialCode}
                options={COUNTRY_DIAL_CODES.map((c) => ({ value: c.code, label: c.label }))}
                onChange={(dialCode) => onChange({ dialCode })}
              />
              <span className="h-[18px] w-px shrink-0 bg-[#e7e5e5]" />
              <input
                id="agency-phone"
                type="tel"
                inputMode="numeric"
                value={data.phoneNumber}
                onChange={(e) => {
                  onChange({ phoneNumber: e.target.value });
                  clearError('phoneNumber');
                }}
                placeholder="8062419341"
                className="w-full min-w-0 bg-transparent text-[13px] text-[#2e2e2e] placeholder:text-[#807e7e] focus:outline-none"
              />
            </div>
            {errors.phoneNumber && (
              <p role="alert" className="text-[12px] text-[#d80027]">
                {errors.phoneNumber}
              </p>
            )}
          </div>
        </div>

        {/* Continue CTA & Legal */}
        <div className="flex flex-col gap-5">
          <button
            type="submit"
            className="btn-jambo-primary flex h-[46px] w-full cursor-pointer items-center justify-center gap-3 rounded-[15px] px-[18px] text-[15px] font-semibold leading-[20px] text-white"
          >
            <span>Continue</span>
            <img src="/assets/b9518.svg" alt="" className="size-4" />
          </button>

          <p className="text-center text-[13px] font-normal leading-[20px] text-[#807e7e]">
            By continuing, you agree to our{' '}
            <a
              href="#/terms"
              onClick={(e) => e.preventDefault()}
              className="font-medium text-[#ff5200] transition-opacity hover:underline"
            >
              Terms of Service
            </a>{' '}
            and acknowledge our{' '}
            <a
              href="#/cookie-policy"
              className="font-medium text-[#ff5200] transition-opacity hover:underline"
            >
              Privacy Policy
            </a>
            .
          </p>
        </div>
      </form>
    </OnboardingSplitLayout>
  );
}
