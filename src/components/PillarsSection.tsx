import { useLanguage, formatClubTime } from '../i18n';
import { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { ACTIVITY_PILLARS, type ActivityPillar } from '../data/clubData';
import { ModalDialog } from './ModalDialog';
import { ResilientImage } from './ResilientImage';

interface PillarsSectionProps {
  onBookTrial: () => void;
}

export function PillarsSection({ onBookTrial }: PillarsSectionProps) {
  const { language, t } = useLanguage();
  const [selected, setSelected] = useState<ActivityPillar | null>(null);

  return (
    <section id="activities" className="section-space" aria-labelledby="activities-title">
      <div className="site-container">
        <div className="activity-heading">
          <div>
            <h2 id="activities-title" className="section-title">{t("Find your kind of day")}</h2>
            <p className="section-intro">{t("Come for a conversation, a gentle stretch, or a quiet hour with a good book.")}</p>
          </div>
          <a className="text-link" href="#calendar">{t("Weekly activity schedule")} <ArrowRight size={18} aria-hidden="true" /></a>
        </div>

        <div className="activity-list">
          {ACTIVITY_PILLARS.map((activity) => (
            <article key={activity.id}>
              <ResilientImage src={activity.image} alt={t(activity.imageAlt)} className="w-full object-cover" />
              <h3>{t(activity.title)}</h3>
              <p>{t(activity.summary)}</p>
              <button type="button" className="text-link" onClick={() => setSelected(activity)} aria-label={t("See sessions for {title}", { title: t(activity.title) })}>
                {t("See sessions")} <ArrowRight size={18} aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </div>

      {selected && (
        <ModalDialog label={t(selected.title)} onClose={() => setSelected(null)}>
          <div className="dialog-heading">
            <h2>{t(selected.title)}</h2>
            <button type="button" className="dialog-close" aria-label={t("Close activity details")} onClick={() => setSelected(null)} autoFocus>
              <X size={22} aria-hidden="true" />
            </button>
          </div>
          <div className="p-5 sm:p-7 space-y-6">
            <ResilientImage src={selected.image} alt={t(selected.imageAlt)} className="aspect-3/2 w-full object-cover" />
            <p>{t(selected.summary)}</p>
            <div>
              <h3 className="text-xl font-bold mb-2">{t("Weekly sessions")}</h3>
              <ul className="divide-y divide-rule border-t border-rule">
                {selected.sessions.map((session) => (
                  <li key={session.name} className="py-3 flex flex-wrap justify-between gap-x-4">
                    <div>
                      <strong>{t(session.name)}</strong>
                      <p className="text-muted">{t(session.day)} · {formatClubTime(session.time, language)}</p>
                    </div>
                    <span>{t(session.effort)}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-l-2 border-brick pl-4">
              <h3 className="text-xl font-bold">{t("A note for your first session")}</h3>
              <p className="text-muted">{t(selected.note)}</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">{t("What to expect")}</h3>
              <ul className="list-disc ps-5 space-y-1">
                {selected.amenities.map((amenity) => <li key={amenity}>{t(amenity)}</li>)}
              </ul>
            </div>
            <button type="button" className="button-primary" onClick={() => { setSelected(null); onBookTrial(); }}>
              {t("Plan a free visit")} <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </ModalDialog>
      )}
    </section>
  );
}
