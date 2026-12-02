import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../i18n';
import { SilverHarmonyLogo } from './SilverHarmonyLogo';

export type PageView = 'home' | 'logbook' | 'blog';
export type NavSectionKey = 'home' | 'activities' | 'safety' | 'transport' | 'logbook';

interface NavbarProps {
  activeNavKey: NavSectionKey;
  onNavigate: (view: PageView, sectionId?: string) => void;
  onBookVisit: () => void;
}

const navigation = [
  { key: 'home', label: 'Home', id: 'hero' },
  { key: 'activities', label: 'Activities', id: 'activities' },
  { key: 'safety', label: 'Safety', id: 'safety' },
  { key: 'transport', label: 'Transport', id: 'transport' },
  { key: 'logbook', label: 'Club life', id: 'logbook-preview' },
] as const;

function LanguageSelect({ className }: { className: string }) {
  const { language, setLanguage, t } = useLanguage();

  return (
    <label className={`language-control ${className}`}>
      <span className="language-label">{t('Language')}</span>
      <select value={language} onChange={(event) => setLanguage(event.target.value === 'vi' ? 'vi' : 'en')}>
        <option value="en" lang="en">English</option>
        <option value="vi" lang="vi">Tiếng Việt</option>
      </select>
    </label>
  );
}

export function Navbar({ activeNavKey, onNavigate, onBookVisit }: NavbarProps) {
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [largeText, setLargeText] = useState(() => {
    try { return localStorage.getItem('silver-harmony-large-text') === 'true'; }
    catch { return false; }
  });
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.documentElement.dataset.textSize = largeText ? 'large' : 'normal';
    document.documentElement.style.fontSize = largeText ? '20px' : '16px';
    try { localStorage.setItem('silver-harmony-large-text', String(largeText)); }
    catch { /* The choice still works when browser storage is unavailable. */ }
  }, [largeText]);

  function navigate(id: string) {
    setMenuOpen(false);
    onNavigate('home', id);
  }

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (menuOpen && event.key === 'Escape' && !event.defaultPrevented) {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    }}>
      <div className="site-container header-content">
        <button type="button" className="wordmark" onClick={() => navigate('hero')} aria-label={t('Silver Harmony home')}>
          <SilverHarmonyLogo className="size-13 shrink-0" />
          <span lang="en">Silver Harmony</span>
        </button>

        <nav aria-label={t('Primary navigation')} id="primary-navigation" className="site-nav" data-open={menuOpen}>
          {navigation.map(({ key, id, label }) => (
            <button type="button" key={key} aria-current={activeNavKey === key ? 'location' : undefined} onClick={() => navigate(id)}>
              {t(label)}
            </button>
          ))}
          <button type="button" className="mobile-text-size" onClick={() => setLargeText(!largeText)}>
            {t('Text size')}: {largeText ? t('Large') : t('Medium')}
          </button>
          <LanguageSelect className="mobile-language" />
        </nav>

        <div className="header-actions">
          <button type="button" className="text-size-control" onClick={() => setLargeText(!largeText)} aria-label={`${t('Text size')}: ${largeText ? t('Large') : t('Medium')}`}>
            {t('Text size')}: <strong>{largeText ? t('Large') : t('Medium')}</strong>
          </button>
          <LanguageSelect className="desktop-language" />
          <button type="button" className="button-primary" onClick={() => { setMenuOpen(false); onBookVisit(); }}>
            {t('Book a visit')}
          </button>
          <button type="button" ref={menuButton} className="menu-toggle" aria-label={t(menuOpen ? 'Close menu' : 'Open menu')} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
