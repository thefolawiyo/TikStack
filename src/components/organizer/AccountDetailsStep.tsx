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
  password?: string;
}

export function AccountDetailsStep({
  data,
  onChange,
  onBack,
  onContinue,
}: AccountDetailsStepProps) {
  const [showPassword, setShowPassword] = useState(false);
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
    if (data.password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters.';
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
                  placeholder="e.g. Lawanson"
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
                placeholder="e.g. jimmy@apaulsonlive.com"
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

          {/* Password */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="agency-password"
              className="text-[14px] font-medium leading-[20px] text-[#2e2e2e]"
            >
              Password
            </label>
            <div
              className={`flex h-[48px] items-center gap-2 rounded-[12px] border bg-white px-3 transition-colors focus-within:border-[#ff5200] ${
                errors.password ? 'border-[#d80027]' : 'border-[#d4d2d2]'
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
                  d="M6 10V8C6 4.69 7 2 12 2C17 2 18 4.69 18 8V10"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <rect
                  x="3"
                  y="10"
                  width="18"
                  height="12"
                  rx="4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <circle cx="12" cy="16" r="1.5" fill="currentColor" />
              </svg>
              <input
                id="agency-password"
                type={showPassword ? 'text' : 'password'}
                value={data.password}
                onChange={(e) => {
                  onChange({ password: e.target.value });
                  clearError('password');
                }}
                placeholder="Minimum 8 characters"
                className="w-full min-w-0 bg-transparent text-[14px] text-[#2e2e2e] placeholder:text-[#807e7e] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-md text-[#807e7e] transition-colors hover:text-[#2e2e2e]"
              >
                {showPassword ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M15.58 12C15.58 13.98 13.98 15.58 12 15.58C10.02 15.58 8.42 13.98 8.42 12C8.42 10.02 10.02 8.42 12 8.42C13.98 8.42 15.58 10.02 15.58 12Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 20.27C15.53 20.27 18.82 18.19 21.11 14.59C22.01 13.18 22.01 10.81 21.11 9.4C18.82 5.8 15.53 3.72 12 3.72C8.47 3.72 5.18 5.8 2.89 9.4C1.99 10.81 1.99 13.18 2.89 14.59C5.18 18.19 8.47 20.27 12 20.27Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M14.53 9.47L9.47 14.53C8.82 13.88 8.42 12.99 8.42 12C8.42 10.02 10.02 8.42 12 8.42C12.99 8.42 13.88 8.82 14.53 9.47Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M17.82 5.77C16.07 4.45 14.07 3.73 12 3.73C8.47 3.73 5.18 5.81 2.89 9.41C1.99 10.82 1.99 13.19 2.89 14.6C3.68 15.84 4.6 16.91 5.6 17.77"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M8.42 19.53C9.56 20.01 10.77 20.27 12 20.27C15.53 20.27 18.82 18.19 21.11 14.59C22.01 13.18 22.01 10.81 21.11 9.4C20.78 8.88 20.42 8.39 20.05 7.93"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M22 2L2 22"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>
            </div>
            {errors.password && (
              <p role="alert" className="text-[12px] text-[#d80027]">
                {errors.password}
              </p>
            )}
          </div>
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
