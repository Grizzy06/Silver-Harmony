import { useCallback, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from './i18n';
import { CLUB_PHONE, type DayKey } from './data/clubData';
import { Navbar, NavSectionKey, PageView } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ClubTourModal } from './components/ClubTourModal';
import { PillarsSection } from './components/PillarsSection';
import { WeatherCalendarSection } from './components/WeatherCalendarSection';
import { SafetySection } from './components/SafetySection';
import { TransportSection } from './components/TransportSection';
import { LogBookSection } from './components/LogBookSection';
import { BlogSection } from './components/BlogSection';
import { ClubChat } from './components/ClubChat';
import {
  InquiryAndFooter,
  InquiryInterest,
  SiteFooter,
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

function scrollBehavior() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
}

export default function App() {
  const { t } = useLanguage();
  const [activeView, setActiveView] = useState<PageView>('home');
  const [activeNavKey, setActiveNavKey] = useState<NavSectionKey>('home');
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [tourOpen, setTourOpen] = useState<boolean>(false);
  const [requestedCalendarDay, setRequestedCalendarDay] = useState<{ day: DayKey } | null>(null);
  const [inquiryRequest, setInquiryRequest] =
    useState<{ interest: InquiryInterest }>({ interest: 'Private Club Tour' });
  const [notice, setNotice] = useState<{ channel: string; kind: 'social' | 'message' } | null>(null);
  const scrollSpyLockUntilRef = useRef<number>(0);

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
        el.tabIndex = -1;
        el.focus({ preventScroll: true });
        el.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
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
        if (sectionId === 'hero') window.scrollTo({ top: 0, behavior: scrollBehavior() });
        window.setTimeout(() => scrollToSection(sectionId), 40);
      } else {
        window.scrollTo({ top: 0, behavior: scrollBehavior() });
      }
    },
    [scrollToSection]
  );

  const handleBookVisit = useCallback(
    (interest: InquiryInterest = 'Private Club Tour') => {
      setInquiryRequest({ interest });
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

  useEffect(() => {
    if (activeView !== 'home') {
      document.querySelector<HTMLElement>('main h1')?.focus({ preventScroll: true });
    }
  }, [activeView, selectedArticleId]);

  const handleOpenArticle = useCallback((articleId: string) => {
    setSelectedArticleId(articleId);
    setActiveNavKey('logbook');
    setActiveView('blog');
    window.scrollTo({ top: 0, behavior: scrollBehavior() });
  }, []);

  const handleSocialClick = useCallback((channel: string) => {
    setNotice({ channel, kind: 'social' });
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <a className="button-primary skip-link" href="#main-content">{t("Skip to content")}</a>
      <Navbar
        activeNavKey={activeNavKey}
        onNavigate={handleNavigate}
        onBookVisit={() => handleBookVisit('Private Club Tour')}
      />

      <main id="main-content" tabIndex={-1} className="flex-1">
        {activeView === 'home' && (
          <>
            <HeroSection
              onScheduleVisit={() => handleBookVisit('Private Club Tour')}
              onOpenTour={() => setTourOpen(true)}
              onSocialClick={handleSocialClick}
            />

            <PillarsSection onBookTrial={() => handleBookVisit()} />

            <WeatherCalendarSection requestedDay={requestedCalendarDay} />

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
              onOpenArticle={handleOpenArticle}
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
              window.scrollTo({ top: 0, behavior: scrollBehavior() });
            }}
            onBackHome={() => handleNavigate('home', 'hero')}
          />
        )}

        <InquiryAndFooter
          request={inquiryRequest}
          onChannelNotice={(channel) => setNotice({ channel, kind: 'message' })}
        />
      </main>
      <SiteFooter onNavigate={handleNavigate} />
      <ClubChat
        onInquiry={handleBookVisit}
        onViewSchedule={(day) => {
          if (day) setRequestedCalendarDay({ day });
          handleNavigate('home', 'calendar');
        }}
      />

      {tourOpen && (
        <ClubTourModal
          onClose={() => setTourOpen(false)}
          onScheduleVisit={() => handleBookVisit('Private Club Tour')}
        />
      )}

      {notice && (
        <div
          role="status"
          className="[--focus-color:#f0cca5] fixed bottom-20 left-1/2 -translate-x-1/2 z-50 max-w-xl w-[calc(100%-2rem)] rounded bg-ink text-paper border border-rule px-5 py-4 flex items-center justify-between gap-4"
        >
          <p className="text-base leading-snug">{notice.kind === 'social'
            ? t('Silver Harmony Hanoi on {channel} — Follow @SilverHarmonyClub or reach our Family Concierge at {phone}.', { channel: notice.channel, phone: CLUB_PHONE })
            : t('{channel} contact · Silver Harmony Hanoi · {phone}', { channel: notice.channel, phone: CLUB_PHONE })}</p>
          <button
            type="button"
            onClick={() => setNotice(null)}
            aria-label={t("Dismiss message")}
            className="min-w-11 min-h-11 rounded bg-paper/15 hover:bg-paper/25 flex items-center justify-center shrink-0 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
