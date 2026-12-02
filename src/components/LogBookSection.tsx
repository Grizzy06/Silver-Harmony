import { useLanguage } from '../i18n';
import { useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { LOGBOOK_ENTRIES, PHOTO_ALT, type LogBookCategory } from '../data/clubData';
import { ModalDialog } from './ModalDialog';
import { ResilientImage } from './ResilientImage';

const categories: LogBookCategory[] = ['All Moments', 'Tea & Conversation', 'Morning Movement', 'Seasonal Celebrations'];

interface LogBookSectionProps {
  mode: 'preview' | 'full';
  onOpenFullLogBook?: () => void;
  onBackHome?: () => void;
}

export function LogBookSection({ mode, onOpenFullLogBook, onBackHome }: LogBookSectionProps) {
  const { t } = useLanguage();
  const [category, setCategory] = useState<LogBookCategory>('All Moments');
  const [photoIndex, setPhotoIndex] = useState<number | null>(null);
  const filtered = LOGBOOK_ENTRIES.filter((entry) => category === 'All Moments' || entry.category === category);
  const visible = mode === 'preview' ? filtered.slice(0, 3) : filtered;
  const photo = photoIndex === null ? null : filtered[photoIndex];
  const Title = mode === 'full' ? 'h1' : 'h2';

  function stepPhoto(direction: number) {
    setPhotoIndex((current) => current === null ? null : (current + direction + filtered.length) % filtered.length);
  }

  return (
    <section id={mode === 'preview' ? 'logbook-preview' : 'logbook-page'} className="section-space" aria-labelledby="logbook-title">
      <div className="site-container">
        {onBackHome && <button type="button" className="text-link mb-5" onClick={onBackHome}><ArrowLeft size={18} aria-hidden="true" /> {t("Home")}</button>}
        <div className="activity-heading">
          <div>
            <Title id="logbook-title" tabIndex={mode === 'full' ? -1 : undefined} className="section-title">{t("The club log book")}</Title>
            <p className="section-intro">{t("Explore what a day at the club can include. The photos are illustrative.")}</p>
          </div>
          {onOpenFullLogBook && <button type="button" className="text-link" onClick={onOpenFullLogBook}>{t("See the full log book")} <ArrowRight size={18} aria-hidden="true" /></button>}
        </div>
        <div role="group" aria-label={t("Filter log book by activity")} className="flex flex-wrap gap-2 mb-6">
          {categories.map((option) => (
            <button key={option} type="button" aria-pressed={category === option} onClick={() => { setCategory(option); setPhotoIndex(null); }} className="rounded px-3 min-h-11 border border-rule font-semibold hover:bg-linen aria-pressed:bg-ink aria-pressed:text-paper">
              {t(option)}
            </button>
          ))}
        </div>
        <div className={mode === 'preview' ? 'logbook-preview' : 'logbook-grid'}>
          {visible.map((entry, index) => (
            <figure key={entry.id}>
              <button type="button" className="photo-button" aria-label={t("Open photo: {title}", { title: t(entry.title) })} onClick={() => setPhotoIndex(index)}>
                <ResilientImage src={entry.image} alt="" fallbackTitle={t(entry.title)} className="w-full h-full object-cover object-top" />
              </button>
              <figcaption>
                <h3 className="font-bold leading-tight">{t(entry.title)}</h3>
                {mode === 'full' && <p className="text-muted mt-1">{t(entry.caption)}</p>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {photo && photoIndex !== null && (
        <ModalDialog label={t("Log book photo viewer")} onClose={() => setPhotoIndex(null)}>
          <div onKeyDown={(event) => {
            if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
              event.preventDefault();
              stepPhoto(event.key === 'ArrowLeft' ? -1 : 1);
            }
          }}>
            <div className="dialog-heading">
              <p className="font-semibold">{t('Photo {current} of {total}', { current: photoIndex + 1, total: filtered.length })}</p>
              <button type="button" className="dialog-close" aria-label={t("Close photo viewer")} onClick={() => setPhotoIndex(null)} autoFocus>
                <X size={22} aria-hidden="true" />
              </button>
            </div>
            <ResilientImage src={photo.image} alt={t(PHOTO_ALT[photo.image])} className="w-full max-h-[52dvh] object-contain bg-ink" loading="eager" />
            <div className="p-5">
              <div aria-live="polite">
                <h2 className="text-2xl font-bold">{t(photo.title)}</h2>
                <p className="text-muted">{t(photo.caption)}</p>
              </div>
              <div className="flex flex-wrap justify-between gap-2 mt-3">
                <button type="button" className="text-link" onClick={() => stepPhoto(-1)}><ChevronLeft size={20} aria-hidden="true" /> {t("Previous")}</button>
                <button type="button" className="text-link" onClick={() => stepPhoto(1)}>{t("Next")} <ChevronRight size={20} aria-hidden="true" /></button>
              </div>
            </div>
          </div>
        </ModalDialog>
      )}
    </section>
  );
}
