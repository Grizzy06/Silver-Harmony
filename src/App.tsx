import { useCallback, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { Navbar, NavSectionKey, PageView } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ClubTourModal } from './components/ClubTourModal';
import { PillarsSection } from './components/PillarsSection';
import { WeatherCalendarSection } from './components/WeatherCalendarSection';
import { SafetySection } from './components/SafetySection';
import { TransportSection } from './components/TransportSection';
import { LogBookSection } from './components/LogBookSection';
import { BlogSection } from './components/BlogSection';
import {
  InquiryAndFooter,
  InquiryInterest,
} from './components/InquiryAndFooter';

const HOME_SECTION_MAP: { id: string; navKey: NavSectionKey }[] = [
  { id: 'hero', navKey: 'home' },
  { id: 'activities', navKey: 'activities' },
  { id: 'calendar', navKey: 'activities' },
  { id: 'safety', navKey: 'safety' },
  { id: 'transport', navKey: 'transport' },
  { id: 'logbook-preview', navKey: 'logbook' },
  { id: 'blog-preview', navKey: 'logbook' },
];

function resolveNavKey(view: PageView, sectionId?: string): NavSectionKey {
  if (view === 'logbook' || view === 'blog') return 'logbook';
  if (!sectionId) return 'home';
  const match = HOME_SECTION_MAP.find((item) => item.id === sectionId);
  return match ? match.navKey : 'home';
}

export default function App() {
  const [activeView, setActiveView] = useState<PageView>('home');
  const [activeNavKey, setActiveNavKey] = useState<NavSectionKey>('home');
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [largeText, setLargeText] = useState<boolean>(false);
  const [tourOpen, setTourOpen] = useState<boolean>(false);
  const [inquiryInterest, setInquiryInterest] =
    useState<InquiryInterest>('Private Club Tour');
  const [notice, setNotice] = useState<string | null>(null);
  const scrollSpyLockUntilRef = useRef<number>(0);

  useEffect(() => {
    const root = document.documentElement;
    if (largeText) {
      root.classList.add('text-scale-large');
    } else {
      root.classList.remove('text-scale-large');
    }
  }, [largeText]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 5000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    if (activeView !== 'home') {
      setActiveNavKey('logbook');
      return;
    }

    let rafId: number | null = null;

    const updateActiveSectionFromScroll = () => {
      rafId = null;
      if (Date.now() < scrollSpyLockUntilRef.current) return;

      if (window.scrollY < 80) {
        setActiveNavKey('home');
        return;
      }

      const triggerOffset = Math.min(180, Math.round(window.innerHeight * 0.28));
      let nextKey: NavSectionKey = 'home';

      for (const entry of HOME_SECTION_MAP) {
        const el = document.getElementById(entry.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerOffset) {
          nextKey = entry.navKey;
        }
      }

      setActiveNavKey(nextKey);
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateActiveSectionFromScroll);
    };

    const releaseScrollLock = () => {
      scrollSpyLockUntilRef.current = 0;
    };

    updateActiveSectionFromScroll();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    window.addEventListener('wheel', releaseScrollLock, { passive: true });
    window.addEventListener('touchstart', releaseScrollLock, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('wheel', releaseScrollLock);
      window.removeEventListener('touchstart', releaseScrollLock);
    };
  }, [activeView]);

  const scrollToSection = useCallback((sectionId: string) => {
    window.requestAnimationFrame(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }, []);

  const handleNavigate = useCallback(
    (view: PageView, sectionId?: string) => {
      const nextNavKey = resolveNavKey(view, sectionId);
      setActiveNavKey(nextNavKey);
      scrollSpyLockUntilRef.current = Date.now() + 800;

      setActiveView(view);
      if (view !== 'blog') {
        setSelectedArticleId(null);
      }

      if (view === 'home' && sectionId) {
        if (sectionId === 'hero') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          window.setTimeout(() => scrollToSection(sectionId), 40);
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [scrollToSection]
  );

  const handleBookVisit = useCallback(
    (interest: InquiryInterest = 'Private Club Tour') => {
      setInquiryInterest(interest);
      if (activeView !== 'home') {
        setActiveView('home');
        setSelectedArticleId(null);
        window.setTimeout(() => scrollToSection('inquiry'), 80);
      } else {
        scrollToSection('inquiry');
      }
    },
    [activeView, scrollToSection]
  );

  const handleOpenArticle = useCallback((articleId: string) => {
    setSelectedArticleId(articleId);
    setActiveNavKey('logbook');
    setActiveView('blog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSocialClick = useCallback((channel: string) => {
    setNotice(
      `Silver Harmony Hanoi on ${channel} — Follow @SilverHarmonyClub or reach our Family Concierge at +84 24 3890 6688.`
    );
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F1E7] text-[#583A21]">
      <Navbar
        activeView={activeView}
        activeNavKey={activeNavKey}
        onNavigate={handleNavigate}
        largeText={largeText}
        onToggleLargeText={() => setLargeText((prev) => !prev)}
        onBookVisit={() => handleBookVisit('Private Club Tour')}
      />

      <main className="flex-1">
        {activeView === 'home' && (
          <>
            <HeroSection
              onScheduleVisit={() => handleBookVisit('Private Club Tour')}
              onOpenTour={() => setTourOpen(true)}
              onSocialClick={handleSocialClick}
            />

            <PillarsSection
              onBookTrial={(interest) =>
                handleBookVisit(
                  (interest as InquiryInterest) || 'Private Club Tour'
                )
              }
            />

            <WeatherCalendarSection />

            <SafetySection />

            <TransportSection
              onRequestPickup={() => handleBookVisit('Door-to-Door Transport')}
            />

            <LogBookSection
              mode="preview"
              onOpenFullLogBook={() => handleNavigate('logbook')}
            />

            <BlogSection
              mode="preview"
              selectedArticleId={null}
              onOpenArticle={handleOpenArticle}
              onCloseArticle={() => setSelectedArticleId(null)}
              onViewAllArticles={() => {
                setSelectedArticleId(null);
                handleNavigate('blog');
              }}
            />
          </>
        )}

        {activeView === 'logbook' && (
          <LogBookSection
            mode="full"
            onBackHome={() => handleNavigate('home', 'hero')}
          />
        )}

        {activeView === 'blog' && (
          <BlogSection
            mode="full"
            selectedArticleId={selectedArticleId}
            onOpenArticle={handleOpenArticle}
            onCloseArticle={() => {
              setSelectedArticleId(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onBackHome={() => handleNavigate('home', 'hero')}
          />
        )}

        <InquiryAndFooter
          defaultInterest={inquiryInterest}
          onNavigate={handleNavigate}
          onChannelNotice={(message) => setNotice(message)}
        />
      </main>

      <ClubTourModal
        isOpen={tourOpen}
        onClose={() => setTourOpen(false)}
        onScheduleVisit={() => handleBookVisit('Private Club Tour')}
      />

      {/* Gentle High-Contrast Concierge Toast */}
      {notice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-xl w-[calc(100%-2rem)] rounded-2xl bg-[#583A21] text-[#F6F1E7] border border-[#C58E2B] px-5 py-4 shadow-2xl flex items-center justify-between gap-4"
        >
          <p className="text-base leading-snug">{notice}</p>
          <button
            type="button"
            onClick={() => setNotice(null)}
            aria-label="Dismiss message"
            className="w-9 h-9 rounded-full bg-[#F6F1E7]/15 hover:bg-[#F6F1E7]/25 flex items-center justify-center shrink-0 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
