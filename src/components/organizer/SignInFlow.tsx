import {
  useEffect,
  useRef,
  useState,
  type ClipboardEvent,
  type FormEvent,
  type KeyboardEvent,
} from 'react';
import { validateEmail } from '../../types/organizerOnboarding';
import { OnboardingSplitLayout } from './OnboardingSplitLayout';

export type SignInStep = 'email' | 'otp';

interface SignInFlowProps {
  step: SignInStep;
  onNavigateStep: (step: SignInStep) => void;
  onBack: () => void;
  onSignUp: () => void;
  onSignInComplete: (email: string) => void;
}

const OTP_LENGTH = 6;

export function SignInFlow({
  step,
  onNavigateStep,
  onBack,
  onSignUp,
  onSignInComplete,
}: SignInFlowProps) {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);

  const [digits, setDigits] = useState<string[]>(() => Array(OTP_LENGTH).fill(''));
  const [otpError, setOtpError] = useState<string | null>(null);
  const [resendMessage, setResendMessage] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setInterval(() => {
      setCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldown]);

  useEffect(() => {
    if (step === 'otp') {
      inputRefs.current[0]?.focus();
    }
  }, [step]);

  const handleEmailSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address.');
      return;
    }
    setEmailError(null);
    setOtpError(null);
    setResendMessage(null);
    onNavigateStep('otp');
  };

  const updateDigits = (next: string[]) => {
    setDigits(next);
    if (otpError) setOtpError(null);
  };

  const handleDigitChange = (index: number, raw: string) => {
    const cleaned = raw.replace(/\D/g, '');
    if (!cleaned) {
      const next = [...digits];
      next[index] = '';
      updateDigits(next);
      return;
    }

    if (cleaned.length > 1) {
      const next = [...digits];
      for (let i = 0; i < cleaned.length && index + i < OTP_LENGTH; i += 1) {
        next[index + i] = cleaned[i];
      }
      updateDigits(next);
      const focusIdx = Math.min(index + cleaned.length, OTP_LENGTH - 1);
      inputRefs.current[focusIdx]?.focus();
      return;
    }

    const next = [...digits];
    next[index] = cleaned[0];
    updateDigits(next);
    if (index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleDigitKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      if (digits[index]) {
        const next = [...digits];
        next[index] = '';
        updateDigits(next);
      } else if (index > 0) {
        inputRefs.current[index - 1]?.focus();
        const next = [...digits];
        next[index - 1] = '';
        updateDigits(next);
      }
      e.preventDefault();
    } else if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleDigitPaste = (e: ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, OTP_LENGTH);
    if (!pasted) return;
    e.preventDefault();
    const next = Array.from({ length: OTP_LENGTH }, (_, i) => pasted[i] ?? '');
    updateDigits(next);
    const focusIdx = Math.min(pasted.length, OTP_LENGTH - 1);
    inputRefs.current[focusIdx]?.focus();
  };

  const handleResend = () => {
    if (cooldown > 0) return;
    setCooldown(30);
    setResendMessage(`A new 6-digit sign-in code was sent to ${email || 'your email'}.`);
  };

  const handleOtpSubmit = (e: FormEvent) => {
    e.preventDefault();
    const joined = digits.join('');
    if (!/^\d{6}$/.test(joined)) {
      setOtpError('Please enter all 6 digits of your sign-in code.');
      return;
    }
    setOtpError(null);
    onSignInComplete(email.trim());
  };

  if (step === 'otp') {
    return (
      <OnboardingSplitLayout
        onBack={() => onNavigateStep('email')}
        imageSrc="/assets/97a51.png"
        imageAlt="Live concert stage lights and audience"
      >
        <form onSubmit={handleOtpSubmit} noValidate className="flex flex-col gap-8">
          {/* Heading (Figma 492:905) */}
          <div className="flex flex-col gap-2">
            <h1 className="font-display text-[28px] font-semibold leading-[36px] tracking-[-0.02em] text-[#2e2e2e] sm:text-[32px] sm:leading-[40px]">
              Check your Email
            </h1>
            <p className="text-[16px] font-normal leading-[24px] text-[#807e7e]">
              We&apos;ve sent a code to your email. If you don&apos;t find the email in your inbox,
              please check your spam folder.
            </p>
          </div>

          {/* 6-Digit OTP Inputs */}
          <div className="flex flex-col gap-2">
            <div
              className="grid grid-cols-6 gap-2.5 sm:gap-4"
              role="group"
              aria-label="6-digit sign-in verification code"
            >
              {digits.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => {
                    inputRefs.current[index] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  autoComplete={index === 0 ? 'one-time-code' : 'off'}
                  maxLength={6}
                  aria-label={`Sign-in code digit ${index + 1}`}
                  value={digit}
                  onChange={(e) => handleDigitChange(index, e.target.value)}
                  onKeyDown={(e) => handleDigitKeyDown(index, e)}
                  onPaste={handleDigitPaste}
                  className={`h-[56px] w-full rounded-[12px] border bg-white text-center font-display text-[22px] font-semibold text-[#2e2e2e] transition-all focus:border-[#ff5200] focus:outline-none sm:h-[68px] sm:text-[24px] ${
                    otpError
                      ? 'border-[#d80027]'
                      : digit
                        ? 'border-[#ff5200]/60 bg-[#fffaf7]'
                        : 'border-[#d4d2d2]'
                  }`}
                />
              ))}
            </div>

            {otpError && (
              <p role="alert" className="text-[12px] text-[#d80027]">
                {otpError}
              </p>
            )}
            {resendMessage && (
              <p role="status" className="text-[12px] text-[#16a571]">
                {resendMessage}
              </p>
            )}
          </div>

          {/* Sign in CTA + Resend */}
          <div className="flex flex-col items-center gap-6">
            <button
              type="submit"
              className="btn-jambo-primary flex h-[46px] w-full cursor-pointer items-center justify-center gap-3 rounded-[15px] px-[18px] text-[15px] font-semibold leading-[20px] text-white"
            >
              <span>Sign in</span>
              <img src="/assets/b9518.svg" alt="" className="size-4" />
            </button>

            <p className="text-center text-[14px] font-normal leading-[20px] text-[#807e7e]">
              Didn&apos;t receive a code?{' '}
              <button
                type="button"
                onClick={handleResend}
                disabled={cooldown > 0}
                className="cursor-pointer font-semibold text-[#ff5200] transition-opacity hover:underline disabled:cursor-not-allowed disabled:opacity-50"
              >
                {cooldown > 0 ? `Resend code (${cooldown}s)` : 'Resend code'}
              </button>
            </p>
          </div>
        </form>
      </OnboardingSplitLayout>
    );
  }

  const legalFooter = (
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
  );

  return (
    <OnboardingSplitLayout
      onBack={onBack}
      imageSrc="/assets/97a51.png"
      imageAlt="Live concert stage lights and audience"
      footer={legalFooter}
    >
      <form onSubmit={handleEmailSubmit} noValidate className="flex flex-col gap-8">
          {/* Heading (Figma 490:850) */}
          <div className="flex flex-col gap-2">
            <h1 className="font-display text-[28px] font-semibold leading-[36px] tracking-[-0.02em] text-[#2e2e2e] sm:text-[32px] sm:leading-[40px]">
              Sign in with email
            </h1>
            <p className="text-[16px] font-normal leading-[24px] text-[#807e7e]">
              Enter your email address to get the best of TikStack
            </p>
          </div>

          {/* Email input */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="signin-email"
              className="text-[14px] font-medium leading-[20px] text-[#2e2e2e]"
            >
              Email address
            </label>
            <div
              className={`flex h-[48px] items-center gap-2 rounded-[12px] border bg-white px-3 transition-colors focus-within:border-[#ff5200] ${
                emailError ? 'border-[#d80027]' : 'border-[#d4d2d2]'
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
                id="signin-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) setEmailError(null);
                }}
                placeholder="e.g. alex@tikstack.com"
                className="w-full min-w-0 bg-transparent text-[14px] text-[#2e2e2e] placeholder:text-[#807e7e] focus:outline-none"
              />
            </div>
            {emailError && (
              <p role="alert" className="text-[12px] text-[#d80027]">
                {emailError}
              </p>
            )}
          </div>

          {/* CTA & Sign up link */}
          <div className="flex flex-col items-center gap-5">
            <button
              type="submit"
              className="btn-jambo-primary flex h-[46px] w-full cursor-pointer items-center justify-center gap-3 rounded-[15px] px-[18px] text-[15px] font-semibold leading-[20px] text-white"
            >
              <span>Sign in</span>
              <img src="/assets/b9518.svg" alt="" className="size-4" />
            </button>

            <p className="text-center text-[14px] font-normal leading-[20px] text-[#807e7e]">
              Not on TikStack yet?{' '}
              <button
                type="button"
                onClick={onSignUp}
                className="cursor-pointer font-semibold text-[#ff5200] transition-opacity hover:underline"
              >
                Sign up
              </button>
            </p>
          </div>
      </form>
    </OnboardingSplitLayout>
  );
}
