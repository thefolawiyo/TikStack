import { describe, expect, it, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { SelectAccountTypePage } from '../../SelectAccountTypePage';
import { CompanyOnboardingFlow } from '../CompanyOnboardingFlow';
import { SignInFlow, type SignInStep } from '../SignInFlow';
import type { AgencyOnboardingStep } from '../../../types/organizerOnboarding';

function FullOnboardingHarness({ onComplete }: { onComplete: () => void }) {
  const [view, setView] = useState<'select' | AgencyOnboardingStep>('select');

  if (view === 'select') {
    return (
      <SelectAccountTypePage
        onBack={() => undefined}
        onSignIn={() => undefined}
        onContinue={(type) => {
          if (type === 'company-agency') {
            setView('account');
          }
        }}
      />
    );
  }

  return (
    <CompanyOnboardingFlow
      step={view}
      onNavigateStep={(next) => setView(next)}
      onExitToAccountType={() => setView('select')}
      onComplete={onComplete}
    />
  );
}

function SignInHarness({ onComplete }: { onComplete: (email: string) => void }) {
  const [step, setStep] = useState<SignInStep>('email');
  return (
    <SignInFlow
      step={step}
      onNavigateStep={setStep}
      onBack={() => undefined}
      onSignUp={() => undefined}
      onSignInComplete={onComplete}
    />
  );
}

describe('Company or Agency Organizer Onboarding & Passwordless Sign In', () => {
  beforeEach(() => {
    window.sessionStorage.clear();
  });

  it('walks through all 5 passwordless onboarding steps and shows You’re all set modal', async () => {
    const user = userEvent.setup();
    const onComplete = vi.fn();
    render(<FullOnboardingHarness onComplete={onComplete} />);

    // Step 1: Select Account Type (492:952 / 355:2175)
    expect(screen.getByRole('heading', { name: /Select Account Type/i })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Company or Agency/i }));
    await user.click(screen.getByRole('button', { name: /Continue/i }));

    // Step 2: Create Company or Agency Account (290:2001 — passwordless)
    expect(screen.getByRole('heading', { name: /Create Company/i })).toBeInTheDocument();
    expect(screen.queryByLabelText(/^Password$/i)).not.toBeInTheDocument();
    await user.type(screen.getByLabelText(/Business name/i), 'Apaulson Live Events');
    await user.type(screen.getByLabelText(/First name/i), 'Jimmy');
    await user.type(screen.getByLabelText(/Last name/i), 'Alex');
    await user.type(screen.getByLabelText(/Email address/i), 'alex@tikstack.com');
    await user.type(screen.getByLabelText(/Phone number/i), '8062419341');
    await user.click(screen.getByRole('button', { name: /Continue/i }));

    // Step 3: Tell us about your events (419:649) — custom JamboSelect dropdowns (no native <select>)
    expect(screen.getByRole('heading', { name: /Tell us about your events/i })).toBeInTheDocument();
    expect(document.querySelectorAll('select')).toHaveLength(0);
    await user.click(screen.getByLabelText(/Event type/i));
    await user.click(screen.getByRole('option', { name: 'Conferences & Summits' }));
    await user.click(screen.getByLabelText(/Typical audience/i));
    await user.click(screen.getByRole('option', { name: '500 - 2,000 guests' }));
    await user.click(screen.getByLabelText(/Hosting frequency/i));
    await user.click(screen.getByRole('option', { name: 'Quarterly' }));
    await user.click(screen.getByRole('button', { name: /Continue/i }));

    // Step 4: Verify Email (419:926) — paste 6-digit code
    expect(screen.getByRole('heading', { name: /Verify Email/i })).toBeInTheDocument();
    expect(
      screen.getByText(
        /Enter the 6-digit code we sent to your email to activate your account\. If you don't find the email in your inbox, please check your spam folder\./i,
      ),
    ).toBeInTheDocument();
    const digit1 = screen.getByLabelText('Verification code digit 1');
    fireEvent.paste(digit1, {
      clipboardData: { getData: () => '482910' },
    });
    await user.click(screen.getByRole('button', { name: /^Verify$/i }));

    // Step 5: Verify Company Details (427:5222) — dynamic name interpolation + uploads
    expect(screen.getByRole('heading', { name: /Verify Company Details/i })).toBeInTheDocument();
    expect(screen.getByText('Jimmy Alex')).toBeInTheDocument();

    await user.type(screen.getByLabelText(/Business Registration \(RC\) number/i), 'RC-1849201');
    const cacFile = new File(['cac-report-bytes'], 'cac-status-report.pdf', {
      type: 'application/pdf',
    });
    await user.upload(screen.getByLabelText(/^Status Report$/i), cacFile);
    expect(screen.getByRole('progressbar', { name: /Uploading Status Report/i })).toBeInTheDocument();
    expect(await screen.findByText('cac-status-report.pdf')).toBeInTheDocument();
    await screen.findByText(/Uploaded · 16 B/i);

    await user.click(screen.getByLabelText(/Means of verification/i));
    await user.click(screen.getByRole('option', { name: 'International Passport' }));
    const idFile = new File(['passport-bytes'], 'jimmy-passport.png', {
      type: 'image/png',
    });
    await user.upload(screen.getByLabelText(/Upload personal ID document/i), idFile);
    expect(
      screen.getByRole('progressbar', { name: /Uploading Upload personal ID document/i }),
    ).toBeInTheDocument();
    expect(await screen.findByText('jimmy-passport.png')).toBeInTheDocument();
    await screen.findByText(/Uploaded · 14 B/i);

    await user.click(screen.getByRole('button', { name: /Continue/i }));

    // Confirmation Modal (439:5246 — You're all set!)
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /You’re all set!/i })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Go to Dashboard/i }));
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it('allows skipping company verification and shows Account Created modal (481:4163)', async () => {
    const user = userEvent.setup();
    const onComplete = vi.fn();
    function SkipHarness() {
      const [step, setStep] = useState<AgencyOnboardingStep>('verify-company');
      return (
        <CompanyOnboardingFlow
          step={step}
          onNavigateStep={setStep}
          onExitToAccountType={vi.fn()}
          onComplete={onComplete}
        />
      );
    }

    render(<SkipHarness />);
    await user.click(screen.getByRole('button', { name: /Skip for now/i }));

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Account Created/i })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Go to Dashboard/i }));
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it('completes passwordless Sign In with email -> Check your Email OTP (490:850 & 492:905)', async () => {
    const user = userEvent.setup();
    const onComplete = vi.fn();
    render(<SignInHarness onComplete={onComplete} />);

    expect(screen.getByRole('heading', { name: /Sign in with email/i })).toBeInTheDocument();
    await user.type(screen.getByLabelText(/Email address/i), 'alex@tikstack.com');
    await user.click(screen.getByRole('button', { name: /^Sign in$/i }));

    expect(screen.getByRole('heading', { name: /Check your Email/i })).toBeInTheDocument();
    const digit1 = screen.getByLabelText('Sign-in code digit 1');
    fireEvent.paste(digit1, {
      clipboardData: { getData: () => '123456' },
    });
    await user.click(screen.getByRole('button', { name: /^Sign in$/i }));
    expect(onComplete).toHaveBeenCalledWith('alex@tikstack.com');
  });

  it('surfaces validation errors loudly on Step 2 when required fields are invalid', async () => {
    const user = userEvent.setup();
    render(
      <CompanyOnboardingFlow
        step="account"
        onNavigateStep={vi.fn()}
        onExitToAccountType={vi.fn()}
        onComplete={vi.fn()}
      />,
    );

    await user.type(screen.getByLabelText(/Email address/i), 'not-an-email');
    await user.click(screen.getByRole('button', { name: /Continue/i }));

    expect(screen.getByText(/Please enter your business or agency name/i)).toBeInTheDocument();
    expect(screen.getByText(/Please enter a valid work email address/i)).toBeInTheDocument();
    expect(screen.getByText(/Please enter a valid phone number/i)).toBeInTheDocument();
  });

  it('rejects unsupported file formats loudly on Step 5', async () => {
    const user = userEvent.setup();
    render(
      <CompanyOnboardingFlow
        step="verify-company"
        onNavigateStep={vi.fn()}
        onExitToAccountType={vi.fn()}
        onComplete={vi.fn()}
      />,
    );

    const badFile = new File(['hello'], 'malware.exe', { type: 'application/x-msdownload' });
    const cacInput = screen.getByLabelText(/^Status Report$/i) as HTMLInputElement;
    fireEvent.change(cacInput, { target: { files: [badFile] } });

    expect(
      screen.getByText(/Unsupported file format\. Please upload a PDF, JPG, or PNG file\./i),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Continue/i }));
    expect(screen.getByText(/Please enter your Business Registration \(RC\) number/i)).toBeInTheDocument();
  });
});
