import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LegalDocumentPage } from '../LegalDocumentPage';
import { FooterSection } from '../FooterSection';
import { AccountDetailsStep } from '../organizer/AccountDetailsStep';
import { SignInFlow } from '../organizer/SignInFlow';
import { INITIAL_COMPANY_ONBOARDING_DATA } from '../../types/organizerOnboarding';
import {
  PRIVACY_POLICY_DOC,
  SECURITY_DOC,
  TERMS_OF_SERVICE_DOC,
} from '../../data/legalData';

describe('LegalDocumentPage (Terms of Service, Privacy Policy, Security)', () => {
  const defaultProps = {
    onNavigateHome: vi.fn(),
    onNavigateExplore: vi.fn(),
    onNavigateAbout: vi.fn(),
    onOpenCreateModal: vi.fn(),
    onOpenSignInModal: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
    window.HTMLElement.prototype.scrollIntoView = vi.fn();

    class MockIntersectionObserver implements IntersectionObserver {
      readonly root: Element | Document | null = null;
      readonly rootMargin: string = '';
      readonly thresholds: ReadonlyArray<number> = [];
      observe = vi.fn();
      unobserve = vi.fn();
      disconnect = vi.fn();
      takeRecords = vi.fn(() => []);
    }
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);

    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });
  });

  it('renders Terms of Service covering Platform, Organizer, and Buyer terms', () => {
    render(<LegalDocumentPage document={TERMS_OF_SERVICE_DOC} {...defaultProps} />);

    expect(screen.getByRole('heading', { level: 1, name: 'Terms of Service' })).toBeInTheDocument();
    expect(screen.getByText('Last updated Dec 22, 2026')).toBeInTheDocument();
    expect(screen.getByText(/On this page/i)).toBeInTheDocument();
    expect(screen.getAllByText('Platform Terms').length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText('Organizer Terms').length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText('Buyer Terms').length).toBeGreaterThanOrEqual(2);
    expect(screen.getByRole('heading', { level: 2, name: /1\.\s+Using TikStack and our role/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /8\.\s+Fees, taxes, and payouts/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /13\.\s+Buyer refunds and event disputes/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Contact us' })).toHaveAttribute(
      'href',
      'mailto:support@tikstack.events',
    );
  });

  it('renders Privacy Policy with Cookie Policy cross-link and NDPA rights', () => {
    render(<LegalDocumentPage document={PRIVACY_POLICY_DOC} {...defaultProps} />);

    expect(screen.getByRole('heading', { level: 1, name: 'Privacy Policy' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Manage your preferences in our Cookie Policy/i })).toHaveAttribute(
      'href',
      '#/cookie-policy',
    );
    expect(screen.getByRole('link', { name: 'Contact us' })).toHaveAttribute(
      'href',
      'mailto:privacy@tikstack.events',
    );
  });

  it('renders Security page with responsible disclosure email', () => {
    render(<LegalDocumentPage document={SECURITY_DOC} {...defaultProps} />);

    expect(screen.getByRole('heading', { level: 1, name: 'Security' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /4\.\s+Cryptographic QR ticketing/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Contact us' })).toHaveAttribute(
      'href',
      'mailto:security@tikstack.events',
    );
  });

  it('updates active TOC item and scrolls to the selected section', async () => {
    const user = userEvent.setup();
    render(<LegalDocumentPage document={TERMS_OF_SERVICE_DOC} {...defaultProps} />);

    const firstToc = screen.getByRole('button', { name: '1. Using TikStack and our role' });
    const eighthToc = screen.getByRole('button', { name: '8. Fees, taxes, and payouts' });

    expect(firstToc).toHaveAttribute('aria-current', 'location');
    expect(eighthToc).not.toHaveAttribute('aria-current');

    await user.click(eighthToc);

    expect(eighthToc).toHaveAttribute('aria-current', 'location');
    expect(firstToc).not.toHaveAttribute('aria-current');
    expect(window.HTMLElement.prototype.scrollIntoView).toHaveBeenCalledTimes(1);
  });

  it('wires footer legal links to #/privacy, #/terms, and #/security', () => {
    render(<FooterSection />);

    expect(screen.getByRole('link', { name: 'Privacy Policy' })).toHaveAttribute('href', '#/privacy');
    expect(screen.getByRole('link', { name: 'Terms of Service' })).toHaveAttribute('href', '#/terms');
    expect(screen.getByRole('link', { name: 'Security' })).toHaveAttribute('href', '#/security');
  });

  it('wires AccountDetailsStep and SignInFlow legal links to #/terms and #/privacy', () => {
    const { unmount } = render(
      <AccountDetailsStep
        data={INITIAL_COMPANY_ONBOARDING_DATA}
        onChange={vi.fn()}
        onBack={vi.fn()}
        onContinue={vi.fn()}
      />,
    );

    expect(screen.getByRole('link', { name: 'Terms of Service' })).toHaveAttribute('href', '#/terms');
    expect(screen.getByRole('link', { name: 'Privacy Policy' })).toHaveAttribute('href', '#/privacy');
    unmount();

    render(
      <SignInFlow
        step="email"
        onNavigateStep={vi.fn()}
        onBack={vi.fn()}
        onSignUp={vi.fn()}
        onSignInComplete={vi.fn()}
      />,
    );

    expect(screen.getByRole('link', { name: 'Terms of Service' })).toHaveAttribute('href', '#/terms');
    expect(screen.getByRole('link', { name: 'Privacy Policy' })).toHaveAttribute('href', '#/privacy');
  });
});
