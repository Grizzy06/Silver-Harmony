import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Pause, Play, X } from 'lucide-react';
import { CLUB_TOUR_CHAPTERS } from '../data/clubData';
import { ResilientImage } from './ResilientImage';

interface ClubTourModalProps {
  isOpen: boolean;
  onClose: () => void;
  onScheduleVisit: () => void;
}

export const ClubTourModal: React.FC<ClubTourModalProps> = ({
  isOpen,
  onClose,
  onScheduleVisit,
}) => {
  const [chapterIndex, setChapterIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isOpen) {
      setChapterIndex(0);
      setProgress(0);
      setIsPlaying(true);
      return;
    }

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || !isPlaying) return;

    const interval = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setChapterIndex((curr) => (curr + 1) % CLUB_TOUR_CHAPTERS.length);
          return 0;
        }
        return prev + 2; // ~7.5 seconds per chapter for pleasant unhurried pacing
      });
    }, 150);

    return () => window.clearInterval(interval);
  }, [isOpen, isPlaying]);

  if (!isOpen) return null;

  const chapter = CLUB_TOUR_CHAPTERS[chapterIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Silver Harmony 60-Second Club Tour"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#2A1B0E]/82 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl rounded-3xl overflow-hidden bg-[#F6F1E7] border border-[#E2C799] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E2C799]/80 bg-[#FBF8F2]">
          <div>
            <p className="text-sm text-[#735237]">Silver Harmony Sanctuary Tour</p>
            <h3 className="font-serif text-2xl font-semibold text-[#583A21]">
              {chapter.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close club tour"
            className="w-11 h-11 rounded-full border border-[#E2C799] bg-[#F6F1E7] hover:bg-[#EDE3D2] text-[#583A21] flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Visual Stage */}
        <div className="relative aspect-16/9 w-full bg-[#3B2614] overflow-hidden">
          <ResilientImage
            src={chapter.image}
            alt={chapter.title}
            className="w-full h-full object-cover transition-opacity duration-500"
            fallbackTitle={chapter.title}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(42,26,13,0) 45%, rgba(42,26,13,0.82) 100%)',
            }}
          />
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <p className="text-[#F6F1E7] text-base sm:text-lg max-w-2xl leading-relaxed">
              {chapter.caption}
            </p>
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#F6F1E7]/95 text-[#583A21] hover:bg-[#EDE3D2] text-sm font-semibold whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{isPlaying ? 'Pause Tour' : 'Resume Tour'}</span>
            </button>
          </div>
        </div>

        {/* Chapter Progress Selector & CTA */}
        <div className="p-6 bg-[#F6F1E7] flex flex-col gap-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {CLUB_TOUR_CHAPTERS.map((item, idx) => {
              const active = idx === chapterIndex;
              const completed = idx < chapterIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setChapterIndex(idx);
                    setProgress(0);
                  }}
                  className={`text-left p-3 rounded-xl border transition-colors ${
                    active
                      ? 'bg-[#EDE3D2] border-[#C58E2B]'
                      : 'bg-[#FBF8F2] border-[#E2C799]/70 hover:bg-[#EDE3D2]/60'
                  }`}
                >
                  <div className="h-1 w-full rounded-full bg-[#E2C799]/60 overflow-hidden mb-2">
                    <div
                      className="h-full bg-[#C58E2B] transition-all duration-150"
                      style={{
                        width: active ? `${progress}%` : completed ? '100%' : '0%',
                      }}
                    />
                  </div>
                  <span className="block text-sm font-medium text-[#583A21] truncate">
                    {item.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-[#E2C799]/70">
            <p className="text-base text-[#735237]">
              Experience the warmth in person with complimentary afternoon tea for you and your family.
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onScheduleVisit();
              }}
              className="inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#C58E2B] hover:bg-[#B07B1E] text-[#F6F1E7] text-base font-semibold whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <span>Schedule a Free Visit</span>
              <span className="w-9 h-9 rounded-full bg-[#583A21] flex items-center justify-center">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
