import { useEffect, useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { FeaturedEventsSection } from './components/FeaturedEventsSection';
import { StepsSection } from './components/StepsSection';
import { BuiltInNaijaBanner } from './components/BuiltInNaijaBanner';
import { BuiltInNaijaSection } from './components/BuiltInNaijaSection';
import { ProducersSection } from './components/ProducersSection';
import { SellOutRoomsSection } from './components/SellOutRoomsSection';
import { ToolkitBentoSection } from './components/ToolkitBentoSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqsSection } from './components/FaqsSection';
import { PreFooterCtaSection } from './components/PreFooterCtaSection';
import { FooterSection } from './components/FooterSection';
import { ExploreEventsPage } from './components/ExploreEventsPage';
import { EventDetailsPage } from './components/EventDetailsPage';
import { SelectAccountTypePage, type AccountTypeId } from './components/SelectAccountTypePage';
import { CompanyOnboardingFlow } from './components/organizer/CompanyOnboardingFlow';
import { SignInFlow, type SignInStep } from './components/organizer/SignInFlow';
import type { AgencyOnboardingStep } from './types/organizerOnboarding';
import { AboutPage } from './components/AboutPage';
import { CookiePolicyPage } from './components/CookiePolicyPage';
import { LegalDocumentPage } from './components/LegalDocumentPage';
import { ContactSupportPage } from './components/ContactSupportPage';
import { LEGAL_DOCUMENTS } from './data/legalData';
import { CookieConsentBanner } from './components/CookieConsentBanner';
import { ActionModal, TicketModal } from './components/Modals';
import {
  EXPLORE_ALL_EVENTS,
  SPOTLIGHT_EVENTS,
  getRandomEventDetailsVariant,
  type EventDetailsVariantId,
  type EventItem,
} from './data/jamboData';

type PageRoute =
  | 'home'
  | 'explore'
  | 'event-details'
  | 'get-started'
  | 'agency-onboarding'
  | 'sign-in'
  | 'about'
  | 'cookie-policy'
  | 'terms'
  | 'privacy'
  | 'security'
  | 'contact';

const AGENCY_STEP_HASHES: Record<AgencyOnboardingStep, string> = {
  account: '#/onboarding/agency/account',
  events: '#/onboarding/agency/events',
  'verify-email': '#/onboarding/agency/verify-email',
  'verify-company': '#/onboarding/agency/verify-company',
  submitted: '#/onboarding/agency/submitted',
  'account-created': '#/onboarding/agency/account-created',
};

function parseAgencyStepFromHash(hash: string): AgencyOnboardingStep | null {
  for (const [step, stepHash] of Object.entries(AGENCY_STEP_HASHES) as Array<
    [AgencyOnboardingStep, string]
  >) {
    if (hash === stepHash) return step;
  }
  return null;
}

const ALL_CATALOG_EVENTS: EventItem[] = [...SPOTLIGHT_EVENTS, ...EXPLORE_ALL_EVENTS];

function findEventById(id: string): EventItem | null {
  return ALL_CATALOG_EVENTS.find((e) => e.id === id) ?? null;
}

function getInitialRoute(): {
  page: PageRoute;
  event: EventItem | null;
  agencyStep: AgencyOnboardingStep;
  signInStep: SignInStep;
} {
  const hash = window.location.hash;
  const agencyStep = parseAgencyStepFromHash(hash);
  if (agencyStep) {
    return { page: 'agency-onboarding', event: null, agencyStep, signInStep: 'email' };
  }
  if (hash === '#/sign-in/verify') {
    return { page: 'sign-in', event: null, agencyStep: 'account', signInStep: 'otp' };
  }
  if (hash === '#/sign-in') {
    return { page: 'sign-in', event: null, agencyStep: 'account', signInStep: 'email' };
  }
  if (hash === '#/get-started') {
    return { page: 'get-started', event: null, agencyStep: 'account', signInStep: 'email' };
  }
  if (hash === '#/about') {
    return { page: 'about', event: null, agencyStep: 'account', signInStep: 'email' };
  }
  if (hash === '#/cookie-policy') {
    return { page: 'cookie-policy', event: null, agencyStep: 'account', signInStep: 'email' };
  }
  if (hash === '#/terms') {
    return { page: 'terms', event: null, agencyStep: 'account', signInStep: 'email' };
  }
  if (hash === '#/privacy') {
    return { page: 'privacy', event: null, agencyStep: 'account', signInStep: 'email' };
  }
  if (hash === '#/security') {
    return { page: 'security', event: null, agencyStep: 'account', signInStep: 'email' };
  }
  if (hash === '#/contact') {
    return { page: 'contact', event: null, agencyStep: 'account', signInStep: 'email' };
  }
  if (hash.startsWith('#/event/')) {
    const id = hash.slice('#/event/'.length);
    const found = findEventById(id);
    if (found) return { page: 'event-details', event: found, agencyStep: 'account', signInStep: 'email' };
  }
  if (hash === '#/explore') {
    return { page: 'explore', event: null, agencyStep: 'account', signInStep: 'email' };
  }
  return { page: 'home', event: null, agencyStep: 'account', signInStep: 'email' };
}

export default function App() {
  const initial = getInitialRoute();
  const [page, setPage] = useState<PageRoute>(initial.page);
  const [agencyStep, setAgencyStep] = useState<AgencyOnboardingStep>(initial.agencyStep);
  const [signInStep, setSignInStep] = useState<SignInStep>(initial.signInStep);
  const [previousPage, setPreviousPage] = useState<
    | 'home'
    | 'explore'
    | 'event-details'
    | 'about'
    | 'cookie-policy'
    | 'terms'
    | 'privacy'
    | 'security'
    | 'contact'
  >('home');
  const [activeEvent, setActiveEvent] = useState<EventItem | null>(initial.event);
  const [activeDetailsVariant, setActiveDetailsVariant] = useState<EventDetailsVariantId>(() =>
    initial.event?.detailsVariant ?? getRandomEventDetailsVariant(),
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedScope, setSelectedScope] = useState('All events');
  const [ticketModalEvent, setTicketModalEvent] = useState<EventItem | null>(null);
  const [actionModal, setActionModal] = useState<'create' | 'signin' | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      const next = getInitialRoute();
      setTicketModalEvent(null);
      setActionModal(null);
      setPage(next.page);
      if (next.page === 'agency-onboarding') {
        setAgencyStep(next.agencyStep);
      }
      if (next.page === 'sign-in') {
        setSignInStep(next.signInStep);
      }
      if (next.event) {
        setActiveEvent(next.event);
        setActiveDetailsVariant(next.event.detailsVariant ?? getRandomEventDetailsVariant());
      }
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateToExplore = () => {
    if (window.location.hash !== '#/explore') {
      window.location.hash = '#/explore';
    }
    setPage('explore');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHome = (sectionId?: string) => {
    if (window.location.hash !== '#/') {
      window.location.hash = '#/';
    }
    setPage('home');
    if (sectionId) {
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navigateToAbout = () => {
    if (window.location.hash !== '#/about') {
      window.location.hash = '#/about';
    }
    setPage('about');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToCookiePolicy = () => {
    if (
      page !== 'cookie-policy' &&
      page !== 'terms' &&
      page !== 'privacy' &&
      page !== 'security' &&
      page !== 'contact' &&
      page !== 'get-started' &&
      page !== 'agency-onboarding' &&
      page !== 'sign-in'
    ) {
      setPreviousPage(page);
    }
    if (window.location.hash !== '#/cookie-policy') {
      window.location.hash = '#/cookie-policy';
    }
    setPage('cookie-policy');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToGetStarted = () => {
    if (page !== 'get-started' && page !== 'agency-onboarding' && page !== 'sign-in') {
      setPreviousPage(page);
    }
    if (window.location.hash !== '#/get-started') {
      window.location.hash = '#/get-started';
    }
    setPage('get-started');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToSignIn = (step: SignInStep = 'email') => {
    if (page !== 'sign-in' && page !== 'get-started' && page !== 'agency-onboarding') {
      setPreviousPage(page);
    }
    const targetHash = step === 'otp' ? '#/sign-in/verify' : '#/sign-in';
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setSignInStep(step);
    setPage('sign-in');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToAgencyStep = (step: AgencyOnboardingStep) => {
    const targetHash = AGENCY_STEP_HASHES[step];
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setAgencyStep(step);
    setPage('agency-onboarding');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectAccountTypeContinue = (accountType: AccountTypeId) => {
    if (accountType === 'company-agency') {
      navigateToAgencyStep('account');
    }
  };

  const openEventDetails = (evt: EventItem) => {
    if (page === 'home' || page === 'explore') {
      setPreviousPage(page);
    }
    setActiveEvent(evt);
    // Use organizer-selected variant if set, otherwise pick randomly for now
    setActiveDetailsVariant(evt.detailsVariant ?? getRandomEventDetailsVariant());
    window.location.hash = `#/event/${evt.id}`;
    setPage('event-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackFromEvent = () => {
    if (previousPage === 'explore') {
      navigateToExplore();
    } else {
      navigateToHome();
    }
  };

  const handleBackFromGetStarted = () => {
    if (previousPage === 'explore') {
      navigateToExplore();
    } else if (previousPage === 'about') {
      navigateToAbout();
    } else if (
      previousPage === 'terms' ||
      previousPage === 'privacy' ||
      previousPage === 'security' ||
      previousPage === 'contact'
    ) {
      window.location.hash = `#/${previousPage}`;
      setPage(previousPage);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (previousPage === 'event-details' && activeEvent) {
      window.location.hash = `#/event/${activeEvent.id}`;
      setPage('event-details');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigateToHome();
    }
  };

  const handleSearchSubmit = () => {
    navigateToExplore();
  };

  return (
    <div className="min-h-screen bg-white text-[#2e2e2e]">
      {page === 'sign-in' ? (
        <SignInFlow
          step={signInStep}
          onNavigateStep={(next) => navigateToSignIn(next)}
          onBack={handleBackFromGetStarted}
          onSignUp={navigateToGetStarted}
          onSignInComplete={() => navigateToHome()}
        />
      ) : page === 'agency-onboarding' ? (
        <CompanyOnboardingFlow
          step={agencyStep}
          onNavigateStep={navigateToAgencyStep}
          onExitToAccountType={navigateToGetStarted}
          onComplete={() => navigateToHome()}
        />
      ) : page === 'get-started' ? (
        <SelectAccountTypePage
          onBack={handleBackFromGetStarted}
          onSignIn={() => navigateToSignIn('email')}
          onContinue={handleSelectAccountTypeContinue}
        />
      ) : page === 'contact' ? (
        <ContactSupportPage
          onNavigateHome={navigateToHome}
          onNavigateExplore={navigateToExplore}
          onNavigateAbout={navigateToAbout}
          onOpenCreateModal={navigateToGetStarted}
          onOpenSignInModal={() => navigateToSignIn('email')}
        />
      ) : page === 'terms' || page === 'privacy' || page === 'security' ? (
        <LegalDocumentPage
          document={LEGAL_DOCUMENTS[page]}
          onNavigateHome={navigateToHome}
          onNavigateExplore={navigateToExplore}
          onNavigateAbout={navigateToAbout}
          onOpenCreateModal={navigateToGetStarted}
          onOpenSignInModal={() => navigateToSignIn('email')}
        />
      ) : page === 'cookie-policy' ? (
        <CookiePolicyPage
          onBack={handleBackFromGetStarted}
          onNavigateHome={navigateToHome}
          onNavigateExplore={navigateToExplore}
          onNavigateAbout={navigateToAbout}
          onOpenCreateModal={navigateToGetStarted}
          onOpenSignInModal={() => navigateToSignIn('email')}
        />
      ) : page === 'about' ? (
        <AboutPage
          onNavigateHome={navigateToHome}
          onNavigateExplore={navigateToExplore}
          onNavigateAbout={navigateToAbout}
          onOpenCreateModal={navigateToGetStarted}
          onOpenSignInModal={() => navigateToSignIn('email')}
        />
      ) : page === 'event-details' && activeEvent ? (
        <EventDetailsPage
          event={activeEvent}
          variant={activeDetailsVariant}
          onBack={handleBackFromEvent}
          onNavigateHome={navigateToHome}
          onNavigateExplore={navigateToExplore}
          onNavigateAbout={navigateToAbout}
          onOpenCreateModal={navigateToGetStarted}
          onOpenSignInModal={() => navigateToSignIn('email')}
          onGetTicket={(evt) => setTicketModalEvent(evt)}
        />
      ) : page === 'explore' ? (
        <ExploreEventsPage
          initialSearchQuery={searchQuery}
          initialScope={selectedScope}
          onNavigateHome={navigateToHome}
          onNavigateExplore={navigateToExplore}
          onNavigateAbout={navigateToAbout}
          onOpenCreateModal={navigateToGetStarted}
          onOpenSignInModal={() => navigateToSignIn('email')}
          onSelectEvent={openEventDetails}
        />
      ) : (
        <>
          <HeroSection
            searchQuery={searchQuery}
            onSearchQueryChange={setSearchQuery}
            selectedScope={selectedScope}
            onSelectedScopeChange={setSelectedScope}
            onSearchSubmit={handleSearchSubmit}
            onNavigateHome={navigateToHome}
            onNavigateExplore={navigateToExplore}
            onNavigateAbout={navigateToAbout}
            onOpenCreateModal={navigateToGetStarted}
            onOpenSignInModal={() => navigateToSignIn('email')}
          />

          <main>
            <FeaturedEventsSection
              searchQuery={searchQuery}
              selectedScope={selectedScope}
              onClearSearch={() => {
                setSearchQuery('');
                setSelectedScope('All events');
              }}
              onSelectEvent={openEventDetails}
              onBrowseAllEvents={navigateToExplore}
            />

            <ToolkitBentoSection />

            <StepsSection />

            <BuiltInNaijaBanner />

            <BuiltInNaijaSection />

            <ProducersSection onOpenCreateModal={navigateToGetStarted} />

            <SellOutRoomsSection onOpenCreateModal={navigateToGetStarted} />

            <TestimonialsSection />

            <FaqsSection />

            <PreFooterCtaSection
              onOpenCreateModal={navigateToGetStarted}
              onNavigateExplore={navigateToExplore}
            />
          </main>

          <FooterSection onNavigateAbout={navigateToAbout} />
        </>
      )}

      <TicketModal
        key={ticketModalEvent?.id ?? 'none'}
        event={ticketModalEvent}
        onClose={() => setTicketModalEvent(null)}
      />

      <ActionModal
        key={actionModal ?? 'closed'}
        mode={actionModal}
        onClose={() => setActionModal(null)}
      />

      <CookieConsentBanner
        onOpenCookiePolicy={navigateToCookiePolicy}
        hideOnCookiePolicyPage={page === 'cookie-policy'}
      />
    </div>
  );
}
