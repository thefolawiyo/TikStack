import { SuccessSheetModal } from '../SuccessSheetModal';

interface VerificationSubmittedModalProps {
  variant?: 'submitted' | 'account-created';
  businessName?: string;
  onGoToDashboard: () => void;
}

const MODAL_CONTENT = {
  submitted: {
    title: 'You’re all set! 🎉',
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
    <SuccessSheetModal
      titleId="verification-submitted-title"
      title={copy.title}
      body={copy.body}
      ctaLabel="Go to Dashboard"
      onCtaClick={onGoToDashboard}
    />
  );
}
