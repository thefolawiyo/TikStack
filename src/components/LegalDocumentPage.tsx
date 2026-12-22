import { useEffect, useState } from 'react';
import { Navbar } from './Navbar';
import { FooterSection } from './FooterSection';
import type { LegalDocument } from '../data/legalData';

interface LegalDocumentPageProps {
  document: LegalDocument;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateExplore: () => void;
  onNavigateAbout: () => void;
  onOpenCreateModal: () => void;
  onOpenSignInModal: () => void;
}

export function LegalDocumentPage({
  document: legalDoc,
  onNavigateHome,
  onNavigateExplore,
  onNavigateAbout,
  onOpenCreateModal,
  onOpenSignInModal,
}: LegalDocumentPageProps) {
  const [activeId, setActiveId] = useState<string>(legalDoc.sections[0]?.id ?? '');

  useEffect(() => {
    setActiveId(legalDoc.sections[0]?.id ?? '');
  }, [legalDoc.id, legalDoc.sections]);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const sectionElements = legalDoc.sections
      .map((section) => document.getElementById(section.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-110px 0px -65% 0px',
        threshold: 0,
      },
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [legalDoc.sections]);

  const handleJumpToSection = (sectionId: string) => {
    setActiveId(sectionId);
    const target = document.getElementById(sectionId);
    if (!target) return;

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    target.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <div className="min-h-screen bg-white text-[#2e2e2e]">
      <Navbar
        activePage="home"
        onNavigateHome={onNavigateHome}
        onNavigateExplore={onNavigateExplore}
        onNavigateAbout={onNavigateAbout}
        onOpenCreateModal={onOpenCreateModal}
        onOpenSignInModal={onOpenSignInModal}
      />

      {/* Editorial Legal Layout (adapted from Figma 919:13577 to TikStack design system) */}
      <main className="mx-auto max-w-[1440px] px-6 pb-28 pt-12 sm:pb-32 sm:pt-16 lg:px-[120px] lg:pb-36 lg:pt-[80px]">
        {/* Page Header */}
        <header className="flex max-w-[892px] flex-col gap-2">
          <h1 className="font-display text-[32px] font-bold leading-[1.2] tracking-[-0.02em] text-[#2e2e2e] sm:text-[40px] sm:leading-[64px]">
            {legalDoc.title}
          </h1>
          <p className="text-[15px] font-normal leading-[26px] text-[#807e7e] sm:text-[16px] sm:leading-[29.25px]">
            {legalDoc.lastUpdated}
          </p>
        </header>

        {/* Two-Column Body: Sticky "ON THIS PAGE" Rail + Numbered Sections */}
        <div className="mt-10 flex flex-col gap-10 lg:mt-[42px] lg:flex-row lg:items-start lg:gap-6">
          <aside
            aria-label="On this page"
            className="w-full shrink-0 lg:sticky lg:top-[116px] lg:w-[282px]"
          >
            <p className="text-[12px] font-semibold uppercase leading-[20px] tracking-[0.04em] text-[#807e7e]">
              On this page
            </p>
            <nav className="mt-4" aria-label={`${legalDoc.title} sections`}>
              <ol className="flex flex-col gap-2 lg:gap-3.5">
                {legalDoc.sections.map((section, idx) => {
                  const isActive = activeId === section.id;
                  const showGroupLabel =
                    section.group && section.group !== legalDoc.sections[idx - 1]?.group;
                  return (
                    <li key={section.id} className={showGroupLabel && idx > 0 ? 'mt-3' : undefined}>
                      {showGroupLabel && (
                        <span className="mb-2 block text-[11px] font-semibold uppercase leading-[16px] tracking-[0.06em] text-[#2e2e2e]">
                          {section.group}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => handleJumpToSection(section.id)}
                        aria-current={isActive ? 'location' : undefined}
                        className={`flex w-full cursor-pointer items-center border-l px-2 py-1 text-left text-[13px] leading-[24px] transition-colors duration-200 lg:py-0 lg:text-[12px] ${
                          isActive
                            ? 'border-[#ff5200] font-medium text-[#ff5200]'
                            : 'border-[#f7f7f7] font-normal text-[#807e7e] hover:border-[#d4d2d2] hover:text-[#2e2e2e]'
                        }`}
                      >
                        <span>
                          {section.number}. {section.title}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </nav>
          </aside>

          <article className="flex min-w-0 flex-1 flex-col gap-8 lg:max-w-[894px] lg:gap-6">
            {legalDoc.sections.map((section, idx) => {
              const showGroupHeader =
                section.group && section.group !== legalDoc.sections[idx - 1]?.group;
              return (
                <section
                  key={section.id}
                  id={section.id}
                  className={`flex scroll-mt-[116px] flex-col gap-2 ${
                    showGroupHeader && idx > 0 ? 'border-t border-[#e7e5e5] pt-8 lg:pt-10' : ''
                  }`}
                >
                  {showGroupHeader && (
                    <span className="text-[12px] font-semibold uppercase leading-[20px] tracking-[0.06em] text-[#ff5200]">
                      {section.group}
                    </span>
                  )}
                  <h2 className="font-display text-[20px] font-semibold leading-[30px] text-[#2e2e2e] sm:text-[24px] sm:leading-[40px]">
                    {section.number}.&nbsp;{section.title}
                  </h2>
                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-[15px] font-normal leading-[28px] text-[#807e7e] sm:text-[16px] sm:leading-[32px]"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {section.linkAfter && (
                    <p className="text-[15px] font-normal leading-[28px] sm:text-[16px] sm:leading-[32px]">
                      <a
                        href={section.linkAfter.href}
                        className="font-semibold text-[#ff5200] transition-opacity hover:underline"
                      >
                        {section.linkAfter.label}
                      </a>
                    </p>
                  )}
                </section>
              );
            })}

            <p className="pt-2 text-[15px] font-normal leading-[28px] text-[#807e7e] sm:text-[16px] sm:leading-[32px]">
              Questions?{' '}
              <a
                href={`mailto:${legalDoc.contactEmail}`}
                className="font-semibold text-[#ff5200] transition-opacity hover:underline"
              >
                Contact us
              </a>
            </p>
          </article>
        </div>
      </main>

      <FooterSection onNavigateAbout={onNavigateAbout} />
    </div>
  );
}
