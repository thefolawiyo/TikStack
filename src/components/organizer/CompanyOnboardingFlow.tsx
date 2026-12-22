import { useEffect, useState } from 'react';
import {
  INITIAL_COMPANY_ONBOARDING_DATA,
  type AgencyOnboardingStep,
  type CompanyOnboardingData,
} from '../../types/organizerOnboarding';
import { AccountDetailsStep } from './AccountDetailsStep';
import { EventProfileStep } from './EventProfileStep';
import { VerifyEmailStep } from './VerifyEmailStep';
import { VerifyCompanyStep } from './VerifyCompanyStep';
import { VerificationSubmittedModal } from './VerificationSubmittedModal';

const STORAGE_KEY = 'jambo_agency_onboarding_draft_v1';

interface CompanyOnboardingFlowProps {
  step: AgencyOnboardingStep;
  onNavigateStep: (nextStep: AgencyOnboardingStep) => void;
  onExitToAccountType: () => void;
  onComplete: () => void;
}

function loadDraft(): CompanyOnboardingData {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_COMPANY_ONBOARDING_DATA;
    const parsed = JSON.parse(raw) as Partial<CompanyOnboardingData>;
    return {
      ...INITIAL_COMPANY_ONBOARDING_DATA,
      ...parsed,
      cacStatusReport: null,
      personalIdDocument: null,
    };
  } catch {
    return INITIAL_COMPANY_ONBOARDING_DATA;
  }
}

export function CompanyOnboardingFlow({
  step,
  onNavigateStep,
  onExitToAccountType,
  onComplete,
}: CompanyOnboardingFlowProps) {
  const [data, setData] = useState<CompanyOnboardingData>(loadDraft);

  const patchData = (patch: Partial<CompanyOnboardingData>) => {
    setData((prev) => ({ ...prev, ...patch }));
  };

  useEffect(() => {
    const {
      cacStatusReport: _cac,
      personalIdDocument: _idDoc,
      ...safeDraft
    } = data;
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(safeDraft));
  }, [data]);

  const handleComplete = () => {
    window.sessionStorage.removeItem(STORAGE_KEY);
    onComplete();
  };

  if (step === 'account') {
    return (
      <AccountDetailsStep
        data={data}
        onChange={patchData}
        onBack={onExitToAccountType}
        onContinue={() => onNavigateStep('events')}
      />
    );
  }

  if (step === 'events') {
    return (
      <EventProfileStep
        data={data}
        onChange={patchData}
        onBack={() => onNavigateStep('account')}
        onContinue={() => onNavigateStep('verify-email')}
      />
    );
  }

  if (step === 'verify-email') {
    return (
      <VerifyEmailStep
        email={data.email}
        otpCode={data.otpCode}
        onOtpChange={(otpCode) => patchData({ otpCode })}
        onBack={() => onNavigateStep('events')}
        onVerify={() => onNavigateStep('verify-company')}
      />
    );
  }

  const isSuccessSheetOpen = step === 'submitted' || step === 'account-created';

  return (
    <>
      <div
        className={`origin-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isSuccessSheetOpen ? 'scale-[0.985]' : 'scale-100'
        }`}
      >
        <VerifyCompanyStep
          data={data}
          onChange={patchData}
          onBack={() => onNavigateStep('verify-email')}
          onSubmit={() => onNavigateStep('submitted')}
          onSkip={() => onNavigateStep('account-created')}
        />
      </div>
      {isSuccessSheetOpen && (
        <VerificationSubmittedModal
          variant={step}
          businessName={data.businessName.trim() || undefined}
          onGoToDashboard={handleComplete}
        />
      )}
    </>
  );
}
