import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { CLINIC_INFO, NAV_LINKS } from '../data/clinicData';
import { useActiveSection } from '../hooks/useReveal';

interface HeaderProps {
  onBookClick: () => void;
}

const SECTION_IDS = NAV_LINKS.map((l) => l.id);

export function Header({ onBookClick }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeId = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-white/95 backdrop-blur-md text-[#0E1F36] border-b border-[#DCE3EC] shadow-[0_6px_28px_rgba(14,31,54,0.06)]'
          : 'bg-gradient-to-b from-[#091525]/70 via-[#091525]/35 to-transparent text-white border-b border-white/10'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[76px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-line typographic brand wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          className="font-display text-lg sm:text-xl font-extrabold tracking-[0.14em] whitespace-nowrap shrink-0 transition-opacity hover:opacity-85"
          aria-label="Jivantika Diagnostic Clinic — Home"
        >
          {CLINIC_INFO.shortWordmark}
        </a>

        {/* Zone 2: Single-line desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-7"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                data-active={isActive ? 'true' : 'false'}
                className={`nav-link-line font-display text-[12px] xl:text-[13px] font-semibold tracking-[0.07em] whitespace-nowrap shrink-0 transition-colors ${
                  scrolled
                    ? isActive
                      ? 'text-[#0B6B8A]'
                      : 'text-[#152233]/80 hover:text-[#0B6B8A]'
                    : isActive
                      ? 'text-white'
                      : 'text-white/80 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action (desktop) + menu trigger (mobile) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookClick();
            }}
            className={`btn-classic hidden lg:inline-flex items-center justify-center px-5 py-2.5 text-[12px] font-display font-bold tracking-[0.06em] whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              scrolled
                ? 'bg-[#0B6B8A] text-white hover:bg-[#08526B]'
                : 'bg-white text-[#0E1F36] hover:bg-[#E2F1F6]'
            }`}
          >
            BOOK AN APPOINTMENT
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm cursor-pointer transition-colors ${
              scrolled || mobileOpen
                ? 'text-[#0E1F36] hover:bg-[#F4F6F9]'
                : 'text-white hover:bg-white/15'
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Smooth Mobile Navigation Drawer */}
      <div
        id="mobile-navigation"
        className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-out bg-white text-[#0E1F36] ${
          mobileOpen ? 'max-h-[540px] opacity-100 border-t border-[#DCE3EC]' : 'max-h-0 opacity-0'
        }`}
        aria-hidden={!mobileOpen}
      >
        <div className="px-5 pt-4 pb-6 space-y-4">
          <div className="pb-3 border-b border-[#EBF0F5]">
            <p className="font-display text-xs font-semibold tracking-[0.14em] text-[#0B6B8A]">
              DIAGNOSTIC CLINIC
            </p>
            <p className="font-bengali text-sm text-[#48586B] mt-0.5">{CLINIC_INFO.bengaliName}</p>
          </div>

          <nav aria-label="Mobile navigation" className="flex flex-col">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`py-3 text-sm font-display font-semibold tracking-[0.06em] border-b border-[#F4F6F9] transition-colors flex items-center justify-between ${
                    isActive ? 'text-[#0B6B8A]' : 'text-[#152233] hover:text-[#0B6B8A]'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && <span className="w-5 h-[2px] bg-[#0B6B8A]" aria-hidden="true" />}
                </a>
              );
            })}
          </nav>

          <div className="pt-2 flex flex-col gap-2.5">
            <button
              type="button"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={() => {
                setMobileOpen(false);
                onBookClick();
              }}
              className="btn-classic w-full py-3.5 px-5 bg-[#0B6B8A] text-white font-display text-xs font-bold tracking-[0.08em] cursor-pointer hover:bg-[#08526B]"
            >
              BOOK AN APPOINTMENT
            </button>
            <a
              href={CLINIC_INFO.phoneHref}
              tabIndex={mobileOpen ? 0 : -1}
              className="w-full py-3 px-5 border border-[#DCE3EC] text-[#0E1F36] font-display text-xs font-semibold tracking-[0.05em] flex items-center justify-center gap-2 hover:bg-[#F4F6F9] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#0B6B8A]" />
              <span>Call {CLINIC_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
