interface VerificationSubmittedModalProps {
  businessName?: string;
  onGoToDashboard: () => void;
}

export function VerificationSubmittedModal({
  onGoToDashboard,
}: VerificationSubmittedModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="verification-submitted-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
    >
      <div className="flex w-full max-w-[440px] flex-col items-center gap-[40px] overflow-hidden rounded-[24px] bg-white p-[24px]">
        <div className="flex w-full flex-col items-center gap-[24px]">
          <div className="flex size-[160px] items-center justify-center">
            <img
              src="/assets/verification-submitted-glow.svg"
              alt=""
              className="animate-upload-check size-[160px]"
            />
          </div>

          <div className="flex w-full flex-col items-center gap-[8px] text-center">
            <h2
              id="verification-submitted-title"
              className="font-display text-[24px] font-semibold leading-[32px] text-[#101604]"
            >
              Verification Submitted
            </h2>
            <p className="text-[16px] font-normal leading-[24px] text-[#807e7e]">
              We&apos;re reviewing your workspace ...
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onGoToDashboard}
          className="btn-jambo-primary flex h-[46px] w-full cursor-pointer items-center justify-center rounded-[15px] px-[18px] text-[16px] font-semibold leading-[20px] text-white"
        >
          <span>Go to Dashboard</span>
        </button>
      </div>
    </div>
  );
}
