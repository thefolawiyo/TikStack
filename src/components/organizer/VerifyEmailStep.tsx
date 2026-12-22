import { useEffect, useRef, useState, type ClipboardEvent, type FormEvent, type KeyboardEvent } from 'react';
import { OnboardingSplitLayout } from './OnboardingSplitLayout';

interface VerifyEmailStepProps {
  email: string;
  otpCode: string;
  onOtpChange: (code: string) => void;
  onBack: () => void;
  onVerify: () => void;
}

const OTP_LENGTH = 6;

export function VerifyEmailStep({
  email,
  otpCode,
  onOtpChange,
  onBack,
  onVerify,
}: VerifyEmailStepProps) {
  const [digits, setDigits] = useState<string[]>(() => {
    const clean = otpCode.replace(/\D/g, '').slice(0, OTP_LENGTH);
    return Array.from({ length: OTP_LENGTH }, (_, i) => clean[i] ?? '');
  });
  const [error, setError] = useState<string | null>(null);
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

  const updateDigits = (next: string[]) => {
    setDigits(next);
    onOtpChange(next.join(''));
    if (error) setError(null);
  };

  const handleChange = (index: number, raw: string) => {
    const cleaned = raw.replace(/\D/g, '');
    if (!cleaned) {
      const next = [...digits];
      next[index] = '';
      updateDigits(next);
      return;
    }

    // Handle multi-digit paste or autocomplete into a single input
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

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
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

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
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
    setResendMessage(`A new 6-digit verification code was sent to ${email || 'your email'}.`);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const joined = digits.join('');
    if (!/^\d{6}$/.test(joined)) {
      setError('Please enter all 6 digits of your verification code.');
      return;
    }
    setError(null);
    onVerify();
  };

  return (
    <OnboardingSplitLayout
      onBack={onBack}
      imageSrc="/assets/97a51.png"
      imageAlt="Crowd enjoying a live concert under stage lights"
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-8">
        {/* Heading */}
        <div className="flex flex-col gap-2">
          <h1 className="font-display text-[28px] font-semibold leading-[36px] tracking-[-0.02em] text-[#2e2e2e] sm:text-[32px] sm:leading-[40px]">
            Verify Email
          </h1>
          <p className="text-[16px] font-normal leading-[24px] text-[#807e7e]">
            Enter the 6-digit code we sent to your email to activate your account. If you
            don&apos;t find the email in your inbox, please check your spam folder.
          </p>
        </div>

        {/* 6-Digit OTP Input Boxes (Figma 419:1038) */}
        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-6 gap-2.5 sm:gap-4">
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
                aria-label={`Verification code digit ${index + 1}`}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={handlePaste}
                className={`h-[56px] w-full rounded-[12px] border bg-white text-center font-display text-[22px] font-semibold text-[#2e2e2e] transition-colors focus:border-[#ff5200] focus:outline-none sm:h-[68px] sm:text-[24px] ${error
                  ? 'border-[#d80027]'
                  : digit
                    ? 'border-[#ff5200]/60 bg-[#fffaf7]'
                    : 'border-[#d4d2d2]'
                  }`}
              />
            ))}
          </div>

          {error && (
            <p role="alert" className="text-[13px] font-medium text-[#d80027]">
              {error}
            </p>
          )}

          {resendMessage && (
            <p className="text-[13px] text-[#0c5c54]">{resendMessage}</p>
          )}
        </div>

        {/* Verify CTA + Resend Link */}
        <div className="flex flex-col items-center gap-6">
          <button
            type="submit"
            className="btn-jambo-primary flex h-[46px] w-full cursor-pointer items-center justify-center gap-3 rounded-[15px] px-[18px] text-[15px] font-semibold leading-[20px] text-white"
          >
            <span>Verify</span>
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
