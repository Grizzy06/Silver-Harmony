import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { SilverHarmonyLogo } from './SilverHarmonyLogo';

export type PageView = 'home' | 'logbook' | 'blog';
export type NavSectionKey = 'home' | 'activities' | 'safety' | 'transport' | 'logbook';

interface NavbarProps {
  activeView: PageView;
  activeNavKey: NavSectionKey;
  onNavigate: (view: PageView, sectionId?: string) => void;
  largeText: boolean;
  onToggleLargeText: () => void;
  onBookVisit: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeView,
  activeNavKey,
  onNavigate,
  largeText,
  onToggleLargeText,
  onBookVisit,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isOverHero = activeView === 'home' && !scrolled && !mobileOpen;

  const navItems: {
    key: NavSectionKey;
    label: string;
    view: PageView;
    sectionId?: string;
  }[] = [
    { key: 'home', label: 'Home', view: 'home', sectionId: 'hero' },
    { key: 'activities', label: 'Activities & Calendar', view: 'home', sectionId: 'activities' },
    { key: 'safety', label: 'Safety & Standards', view: 'home', sectionId: 'safety' },
    { key: 'transport', label: 'Door-to-Door', view: 'home', sectionId: 'transport' },
    { key: 'logbook', label: 'Log Book & Blog', view: 'home', sectionId: 'logbook-preview' },
  ];

  const handleLinkClick = (item: { view: PageView; sectionId?: string }) => {
    setMobileOpen(false);
    onNavigate(item.view, item.sectionId);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-200 ${
        isOverHero
          ? 'bg-gradient-to-b from-[#2A1B0E]/75 via-[#2A1B0E]/35 to-transparent py-2.5 sm:py-4'
          : 'bg-[#F6F1E7]/95 backdrop-blur-md border-b border-[#E2C799]/80 py-2 sm:py-3 shadow-[0_2px_16px_rgba(88,58,33,0.06)]'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-3 sm:px-8 flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
        {/* Left: Circular Emblem + Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick({ view: 'home', sectionId: 'hero' })}
          className="flex items-center gap-1.5 sm:gap-3 text-left min-w-0 shrink whitespace-nowrap group focus-visible:rounded-full"
          aria-label="Silver Harmony Home"
        >
          <SilverHarmonyLogo
            className="w-7 h-7 sm:w-11 sm:h-11 shrink-0 transition-transform duration-200 group-hover:scale-105"
            variant={isOverHero ? 'ivory' : 'gold'}
          />
          <span
            className={`font-serif text-[14px] sm:text-2xl font-semibold tracking-[0.02em] sm:tracking-[0.06em] whitespace-nowrap truncate transition-colors ${
              isOverHero ? 'text-[#F6F1E7]' : 'text-[#583A21]'
            }`}
          >
            SILVER HARMONY
          </span>
        </button>

        {/* Center: Clean 5-item Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-7"
        >
          {navItems.map((item) => {
            const isCurrent = activeNavKey === item.key;
            return (
              <button
                key={item.key}
                type="button"
                aria-current={isCurrent ? 'location' : undefined}
                onClick={() => handleLinkClick(item)}
                className={`text-[15px] font-medium whitespace-nowrap shrink-0 py-1.5 relative transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:transition-all after:duration-200 ${
                  isOverHero
                    ? `after:bg-[#E2C799]/70 ${
                        isCurrent
                          ? 'text-[#F6F1E7]'
                          : 'text-[#F6F1E7]/85 hover:text-[#F6F1E7] hover:after:w-full'
                      }`
                    : `after:bg-[#C58E2B]/60 ${
                        isCurrent
                          ? 'text-[#583A21]'
                          : 'text-[#583A21]/80 hover:text-[#583A21] hover:after:w-full'
                      }`
                }`}
              >
                {item.label}
                {isCurrent && (
                  <motion.span
                    layoutId="navbar-active-underline"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.01 }
                        : { type: 'spring', stiffness: 380, damping: 32 }
                    }
                    className={`absolute left-0 right-0 bottom-0 h-[2px] rounded-full ${
                      isOverHero ? 'bg-[#E2C799]' : 'bg-[#C58E2B]'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Discreet Text Size Toggle + Prominent Pill CTA with Circular Arrow */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleLargeText}
            aria-pressed={largeText}
            title="Switch between Standard and Large reading text size"
            className={`hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-sm font-medium whitespace-nowrap shrink-0 border transition-colors min-h-[42px] ${
              isOverHero
                ? 'border-[#F6F1E7]/35 text-[#F6F1E7] bg-[#2A1B0E]/35 hover:bg-[#2A1B0E]/60'
                : 'border-[#E2C799] text-[#583A21] bg-[#EDE3D2]/60 hover:bg-[#E2C799]/60'
            }`}
          >
            <span className="text-xs opacity-80">Text Size:</span>
            <span className="font-semibold">
              {largeText ? 'Large' : 'Standard'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookVisit();
            }}
            className={`inline-flex items-center gap-1.5 sm:gap-3 pl-3 sm:pl-5 pr-1 sm:pr-1.5 py-1 sm:py-1.5 rounded-full text-[12px] sm:text-[15px] font-semibold whitespace-nowrap shrink-0 transition-all duration-200 min-h-[34px] sm:min-h-[46px] ${
              isOverHero
                ? 'bg-[#F6F1E7] text-[#583A21] hover:bg-[#EDE3D2] shadow-md'
                : 'bg-[#C58E2B] text-[#F6F1E7] hover:bg-[#B07B1E] shadow-sm'
            }`}
          >
            <span>Book a Visit</span>
            <span
              className={`w-6 h-6 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-transform duration-200 ${
                isOverHero
                  ? 'bg-[#583A21] text-[#F6F1E7]'
                  : 'bg-[#583A21] text-[#F6F1E7]'
              }`}
              aria-hidden="true"
            >
              <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`xl:hidden w-8 h-8 sm:w-11 sm:h-11 rounded-full flex items-center justify-center border transition-colors ${
              isOverHero
                ? 'border-[#F6F1E7]/40 text-[#F6F1E7] bg-[#2A1B0E]/40'
                : 'border-[#E2C799] text-[#583A21] bg-[#EDE3D2]/60'
            }`}
          >
            {mobileOpen ? <X className="w-4 h-4 sm:w-5 sm:h-5" /> : <Menu className="w-4 h-4 sm:w-5 sm:h-5" />}
          </button>
        </div>
      </div>

      {/* Senior-Friendly Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-[#F6F1E7] border-t border-[#E2C799] px-6 py-6 shadow-xl">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => {
              const isCurrent = activeNavKey === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  aria-current={isCurrent ? 'location' : undefined}
                  onClick={() => handleLinkClick(item)}
                  className={`w-full text-left py-3.5 px-4 rounded-xl text-lg flex items-center justify-between transition-colors ${
                    isCurrent
                      ? 'bg-[#EDE3D2] text-[#583A21] font-semibold border-l-4 border-[#C58E2B]'
                      : 'text-[#583A21] font-medium hover:bg-[#EDE3D2]/70'
                  }`}
                >
                  <span>{item.label}</span>
                  {isCurrent && (
                    <span
                      className="w-2 h-2 rounded-full bg-[#C58E2B] shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
            <div className="h-px bg-[#E2C799] my-2" />
            <div className="flex items-center justify-between px-4 py-2">
              <span className="text-base font-medium text-[#583A21]">Reading Text Size</span>
              <button
                type="button"
                onClick={onToggleLargeText}
                className="px-4 py-2 rounded-full text-sm font-semibold bg-[#EDE3D2] border border-[#E2C799] text-[#583A21]"
              >
                {largeText ? 'Large (Active)' : 'Standard — Tap for Large'}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
