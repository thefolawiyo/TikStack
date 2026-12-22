interface VerificationSubmittedModalProps {
  variant?: 'submitted' | 'account-created';
  businessName?: string;
  onGoToDashboard: () => void;
}

const MODAL_CONTENT = {
  submitted: {
    title: "You’re all set! 🎉",
    body: "Your verification details are now in review, and we'll send you an update once it's complete. Go to your dashboard to start exploring the platform.",
  },
  'account-created': {
    title: 'Account Created',
    body: "Welcome aboard! You can explore your dashboard and start setting things up now. When you're ready, submit your verification documents from Settings to unlock full features.",
  },
} as const;

export function VerificationSubmittedModal({
  variant = 'submitted',
  onGoToDashboard,
}: VerificationSubmittedModalProps) {
  const copy = MODAL_CONTENT[variant];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="verification-submitted-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
    >
      <div className="flex w-full max-w-[528px] flex-col items-center gap-[32px] overflow-hidden rounded-[24px] bg-white px-[32px] py-[40px]">
        <div className="flex w-full flex-col items-center gap-[24px]">
          <div className="flex size-[148px] items-center justify-center">
            <img
              src="/assets/verification-submitted-glow.svg"
              alt=""
              className="animate-upload-check size-[148px]"
            />
          </div>

          <div className="flex w-full max-w-[440px] flex-col items-center gap-[10px] text-center">
            <h2
              id="verification-submitted-title"
              className="font-display text-[26px] font-semibold leading-[34px] tracking-[-0.02em] text-[#2e2e2e]"
            >
              {copy.title}
            </h2>
            <p className="text-[16px] font-normal leading-[24px] text-[#807e7e]">
              {copy.body}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onGoToDashboard}
          className="btn-jambo-primary flex h-[46px] w-full cursor-pointer items-center justify-center rounded-[15px] px-[18px] text-[15px] font-semibold leading-[20px] text-white"
        >
          <span>Go to Dashboard</span>
        </button>
      </div>
    </div>
  );
}
