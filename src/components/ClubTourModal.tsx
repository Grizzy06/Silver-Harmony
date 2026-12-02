import { useLanguage } from '../i18n';
import { useEffect, useState } from 'react';
import { ArrowRight, Pause, Play, X } from 'lucide-react';
import { CLUB_TOUR_CHAPTERS, PHOTO_ALT } from '../data/clubData';
import { ResilientImage } from './ResilientImage';
import { ModalDialog } from './ModalDialog';

interface ClubTourModalProps {
  onClose: () => void;
  onScheduleVisit: () => void;
}

export function ClubTourModal({ onClose, onScheduleVisit }: ClubTourModalProps) {
  const { t } = useLanguage();
  const [chapterIndex, setChapterIndex] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isPlaying, setIsPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const chapter = CLUB_TOUR_CHAPTERS[chapterIndex];

  function selectChapter(index: number) {
    setChapterIndex(index);
    setSeconds(0);
  }

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setTimeout(() => {
      if (seconds + 1 < chapter.durationSec) {
        setSeconds(seconds + 1);
      } else if (chapterIndex < CLUB_TOUR_CHAPTERS.length - 1) {
        selectChapter(chapterIndex + 1);
      } else {
        setSeconds(chapter.durationSec);
        setIsPlaying(false);
      }
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [chapter.durationSec, chapterIndex, isPlaying, seconds]);

  return (
    <ModalDialog label={t("Silver Harmony one-minute tour")} onClose={onClose}>
      <div className="dialog-heading">
        <div>
          <p className="text-base text-muted">{t("Silver Harmony club tour")}</p>
          <h2>{t(chapter.title)}</h2>
        </div>
        <button type="button" className="dialog-close" aria-label={t("Close club tour")} onClick={onClose} autoFocus>
          <X size={22} aria-hidden="true" />
        </button>
      </div>
      <ResilientImage src={chapter.image} alt={t(PHOTO_ALT[chapter.image])} loading="eager" className="aspect-16/8 max-h-[42dvh] w-full object-cover object-[center_35%] bg-linen" />
      <div className="p-5 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="max-w-prose">{t(chapter.caption)}</p>
          <button type="button" className="text-link" onClick={() => {
            if (seconds === chapter.durationSec) selectChapter(0);
            setIsPlaying(!isPlaying);
          }}>
            {isPlaying ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
            {t(isPlaying ? 'Pause tour' : seconds === chapter.durationSec ? 'Replay tour' : 'Resume tour')}
          </button>
        </div>

        <progress className="block w-full h-2 accent-brick" aria-label={t("Progress through the current tour chapter")} value={seconds} max={chapter.durationSec} />
        <div role="group" aria-label={t("Tour chapters")} className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {CLUB_TOUR_CHAPTERS.map(({ id, title }, index) => (
            <button type="button" key={id} onClick={() => selectChapter(index)} aria-pressed={index === chapterIndex} className="rounded border border-rule p-2 min-h-11 text-base text-left hover:bg-linen aria-pressed:bg-ink aria-pressed:text-paper">
              {t(title)}
            </button>
          ))}
        </div>
        <button type="button" className="button-primary" onClick={() => { onClose(); onScheduleVisit(); }}>
          {t("Plan a free visit")} <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
    </ModalDialog>
  );
}
