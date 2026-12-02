import { useLanguage } from '../i18n';
import { ArrowRight } from 'lucide-react';
import { CLUB_IMAGES, PHOTO_ALT, PHOTO_CREDITS } from '../data/clubData';
import { ResilientImage } from './ResilientImage';

interface TransportSectionProps {
  onRequestPickup: () => void;
}

const journeySteps = [
  { title: 'Arrange a ride', description: 'Ask about a one-time pickup or a regular ride to the club.' },
  { title: 'Get help at your door', description: 'Tell us what support you need getting to and into the vehicle.' },
  { title: 'Plan your return', description: 'Discuss drop-off and let us know if you would like a family member to be notified.' },
] as const;

export function TransportSection({ onRequestPickup }: TransportSectionProps) {
  const { t } = useLanguage();
  return (
    <section id="transport" className="section-space transport-section" aria-labelledby="transport-title">
      <div className="site-container split-section">
        <figure className="transport-photo">
          <ResilientImage src={CLUB_IMAGES.transport} alt={t(PHOTO_ALT[CLUB_IMAGES.transport])} className="w-full h-full object-cover" />
          <figcaption>{t("Illustrative photo by {author} / {source}", PHOTO_CREDITS[CLUB_IMAGES.transport])}</figcaption>
        </figure>
        <div>
          <h2 id="transport-title" className="section-title">{t("Door-to-door transport")}</h2>
          <p className="section-intro">{t("Need help getting to the club? Ask us about pickup and drop-off in Hanoi.")}</p>
          <ol className="transport-steps">
            {journeySteps.map(({ title, description }) => (
              <li key={title}><strong>{t(title)}</strong><p>{t(description)}</p></li>
            ))}
          </ol>
          <button type="button" className="button-primary" onClick={onRequestPickup}>{t("Ask about pickup")} <ArrowRight size={19} aria-hidden="true" /></button>
        </div>
      </div>
    </section>
  );
}
