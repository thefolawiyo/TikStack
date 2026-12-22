import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ContactSupportPage } from '../ContactSupportPage';
import { FooterSection } from '../FooterSection';
import { FaqsSection } from '../FaqsSection';

describe('ContactSupportPage (#/contact)', () => {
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

  it('renders support hero, hours SLA, Lagos location, and email channels', () => {
    render(<ContactSupportPage {...defaultProps} />);

    expect(
      screen.getByRole('heading', { level: 1, name: /How can we help you today\?/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Mon–Fri, 8:00 AM – 6:00 PM WAT/i)).toBeInTheDocument();
    expect(screen.getByText(/Typical reply under 1 hour on working days/i)).toBeInTheDocument();
    expect(screen.getByText(/Event-Day Priority Ops/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /support@tikstack\.events/i })).toHaveAttribute(
      'href',
      'mailto:support@tikstack.events',
    );
  });

  it('filters quick topics and FAQs via live search and switches between Attendee and Organizer tracks', async () => {
    const user = userEvent.setup();
    render(<ContactSupportPage {...defaultProps} />);

    await user.click(screen.getByRole('tab', { name: /I'm an Organizer/i }));
    expect(screen.getByText(/48-hour bank payouts/i)).toBeInTheDocument();

    const searchInput = screen.getByLabelText(/Search help topics and FAQs/i);
    await user.type(searchInput, 'Wi-Fi');

    expect(
      screen.getByText(/Will QR check-in still work if our venue Wi-Fi goes down\?/i),
    ).toBeInTheDocument();
  });

  it('surfaces validation errors loudly on invalid form submit and rejects unsupported attachments', async () => {
    const user = userEvent.setup();
    render(<ContactSupportPage {...defaultProps} />);

    await user.click(screen.getByRole('button', { name: /Send message/i }));

    expect(screen.getByText(/Please enter your full name\./i)).toBeInTheDocument();
    expect(screen.getByText(/Please enter a valid email address\./i)).toBeInTheDocument();
    expect(screen.getByText(/Please share a bit more detail/i)).toBeInTheDocument();

    const badFile = new File(['bad'], 'script.exe', { type: 'application/x-msdownload' });
    const fileInput = screen.getByLabelText(/Screenshot or payment receipt/i) as HTMLInputElement;
    fireEvent.change(fileInput, { target: { files: [badFile] } });

    expect(
      screen.getByText(/Unsupported file format\. Please upload a PDF, JPG, or PNG file\./i),
    ).toBeInTheDocument();
  });

  it('uploads an optional receipt and opens cascading SuccessSheetModal with a ticket reference', async () => {
    const user = userEvent.setup();
    render(<ContactSupportPage {...defaultProps} />);

    await user.type(screen.getByLabelText(/Full name/i), 'Tunde Bakare');
    await user.type(screen.getByLabelText(/^Email address$/i), 'tunde@tikstack.com');
    await user.type(screen.getByLabelText(/Ticket \/ Order ID/i), '#TKS-04812');
    await user.type(
      screen.getByLabelText(/How can we help\?/i),
      'My payment succeeded via bank transfer but my QR ticket has not arrived yet.',
    );

    const receipt = new File(['receipt-bytes'], 'transfer-receipt.pdf', {
      type: 'application/pdf',
    });
    await user.upload(screen.getByLabelText(/Screenshot or payment receipt/i), receipt);
    expect(screen.getByRole('progressbar', { name: /Uploading attachment/i })).toBeInTheDocument();
    expect(await screen.findByText('transfer-receipt.pdf')).toBeInTheDocument();
    await screen.findByText(/Attached · 13 B/i);

    await user.click(screen.getByRole('button', { name: /Send message/i }));

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Message received!/i })).toBeInTheDocument();
    expect(screen.getByText(/#SUP-\d{5}/)).toBeInTheDocument();
  });

  it('wires Footer Contact Support and FaqsSection Support team links to #/contact', () => {
    const { unmount } = render(<FooterSection />);
    expect(screen.getByRole('link', { name: 'Contact Support' })).toHaveAttribute('href', '#/contact');
    unmount();

    render(<FaqsSection />);
    expect(screen.getByRole('link', { name: /Support team/i })).toHaveAttribute('href', '#/contact');
  });
});
