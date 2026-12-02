import { useLanguage } from '../i18n';
import { ArrowDownRight, ArrowRight, MapPin, Play } from 'lucide-react';
import { CLUB_IMAGES, CLUB_PHONE, CLUB_PHONE_LINK, PHOTO_ALT, PHOTO_CREDITS } from '../data/clubData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onScheduleVisit: () => void;
  onOpenTour: () => void;
  onSocialClick: (channel: string) => void;
}

const socialChannels = ['Instagram', 'Facebook', 'YouTube', 'Zalo / WhatsApp'];
const heroPreview: string | undefined = import.meta.env.DEV
  ? import.meta.env.VITE_HERO_PREVIEW_URL
  : undefined;

export function HeroSection({ onScheduleVisit, onOpenTour, onSocialClick }: HeroSectionProps) {
  const { t } = useLanguage();
  const heroAlt = heroPreview ? 'A group of older adults gathered around a table' : PHOTO_ALT[CLUB_IMAGES.hero];
  return (
    <section id="hero" aria-labelledby="welcome-title">
      <div className="site-container hero-layout">
        <div className="hero-copy">
          <p className="hero-location"><MapPin size={18} aria-hidden="true" /> {t("A community club in Hanoi")}</p>
          <h1 id="welcome-title">{t("Good days,")}<br />{t("together.")}</h1>
          <p className="hero-description">{t("Silver Harmony is a place for older adults to meet friends, stay active, and spend the day at their own pace.")}</p>
          <div className="hero-actions">
            <button type="button" className="button-primary" onClick={onScheduleVisit}>
              {t("Plan a free visit")} <ArrowRight size={19} aria-hidden="true" />
            </button>
            <button type="button" className="text-link" onClick={onOpenTour}>
              <Play size={17} aria-hidden="true" /> {t('Take a 1-minute tour')}
            </button>
          </div>
        </div>
        <figure className="hero-photo">
          <ResilientImage src={heroPreview ?? CLUB_IMAGES.hero} alt={t(heroAlt)} loading="eager" className="h-full w-full object-cover" />
          <figcaption>
            {heroPreview
              ? t("Preview photo by {author} / {source}", { author: 'Simplylove', source: 'iStock' })
              : t("Illustrative photo by {author} / {source}", PHOTO_CREDITS[CLUB_IMAGES.hero])}
          </figcaption>
        </figure>
      </div>

      <div className="hero-information">
        <div className="site-container hero-information-inner">
          <div><strong>{t("Club hours")}</strong><span>{t("Open daily, 7:30 AM – 8:00 PM")}</span></div>
          <div><strong>{t("Talk to us")}</strong><a href={CLUB_PHONE_LINK}>{CLUB_PHONE}</a></div>
          <a className="text-link" href="#calendar">{t("See the weekly schedule")} <ArrowDownRight size={20} aria-hidden="true" /></a>
        </div>
      </div>

      <div className="site-container social-links" aria-label={t("Social channels")} role="group">
        <span>{t("Connect with us")}</span>
        {socialChannels.map((channel) => (
          <button key={channel} type="button" className="text-link" onClick={() => onSocialClick(channel)}>{channel}</button>
        ))}
      </div>
    </section>
  );
}
