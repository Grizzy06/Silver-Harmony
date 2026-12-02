import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  LOGBOOK_ENTRIES,
  LogBookCategory,
  LogBookEntry,
} from '../data/clubData';
import { ResilientImage } from './ResilientImage';

const CATEGORIES: LogBookCategory[] = [
  'All Moments',
  'Tea & Conversation',
  'Morning Movement',
  'Seasonal Celebrations',
];

interface LogBookSectionProps {
  mode: 'preview' | 'full';
  onOpenFullLogBook?: () => void;
  onBackHome?: () => void;
}

export const LogBookSection: React.FC<LogBookSectionProps> = ({
  mode,
  onOpenFullLogBook,
  onBackHome,
}) => {
  const [activeCategory, setActiveCategory] = useState<LogBookCategory>('All Moments');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredEntries = useMemo(() => {
    if (activeCategory === 'All Moments') return LOGBOOK_ENTRIES;
    return LOGBOOK_ENTRIES.filter((entry) => entry.category === activeCategory);
  }, [activeCategory]);

  const activeEntry: LogBookEntry | null =
    lightboxIndex !== null && filteredEntries[lightboxIndex]
      ? filteredEntries[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredEntries.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredEntries.length) % filteredEntries.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, filteredEntries.length]);

  const handleSelectCategory = (cat: LogBookCategory) => {
    setActiveCategory(cat);
    setLightboxIndex(null);
  };

  return (
    <section
      id={mode === 'preview' ? 'logbook-preview' : 'logbook-page'}
      className={`${
        mode === 'full' ? 'pt-32 pb-24 min-h-screen' : 'py-20 lg:py-28'
      } bg-[#F6F1E7]`}
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        {mode === 'full' && onBackHome && (
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2.5 text-base font-semibold text-[#583A21] hover:text-[#C58E2B] mb-8 py-2 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Home</span>
          </button>
        )}

        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm sm:text-base font-medium text-[#C58E2B] tracking-wide mb-3">
              Coffee-Table Memory Album
            </p>
            <h2
              className="font-serif font-medium text-[#583A21] leading-[1.12]"
              style={{ fontSize: 'clamp(2.1rem, 3.6vw, 3.35rem)' }}
            >
              The Silver Harmony Log Book
            </h2>
            <p className="text-lg text-[#735237] mt-4 leading-relaxed">
              Sunlit afternoons, shared chess games, morning courtyard stretches, and seasonal celebrations captured with warmth. Tap any photograph to open the full viewer.
            </p>
          </div>

          {mode === 'preview' && onOpenFullLogBook && (
            <button
              type="button"
              onClick={onOpenFullLogBook}
              className="inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full border border-[#C58E2B] bg-[#FBF8F2] hover:bg-[#EDE3D2] text-[#583A21] text-base font-semibold whitespace-nowrap shrink-0 self-start lg:self-end min-h-[50px] transition-colors"
            >
              <span>Open Full Log Book</span>
              <span className="w-9 h-9 rounded-full bg-[#C58E2B] text-[#F6F1E7] flex items-center justify-center">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </button>
          )}
        </div>

        {/* Category Filter Interactive Controls */}
        <div
          role="tablist"
          aria-label="Filter Log Book memories by category"
          className="flex flex-wrap items-center gap-3 mb-12"
        >
          {CATEGORIES.map((category) => {
            const selected = category === activeCategory;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => handleSelectCategory(category)}
                className={`px-5 py-2.5 rounded-full text-base font-semibold whitespace-nowrap transition-colors min-h-[46px] ${
                  selected
                    ? 'bg-[#583A21] text-[#F6F1E7]'
                    : 'bg-[#FBF8F2] text-[#583A21] border border-[#E2C799] hover:bg-[#EDE3D2]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Editorial Masonry-Style Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-7 space-y-7">
          {filteredEntries.map((entry, idx) => (
            <figure
              key={entry.id}
              onClick={() => setLightboxIndex(idx)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setLightboxIndex(idx);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Open photo: ${entry.title}`}
              className="break-inside-avoid group cursor-pointer rounded-3xl bg-[#FBF8F2] border border-[#E2C799] overflow-hidden transition-all duration-200 hover:border-[#C58E2B] hover:shadow-[0_14px_34px_rgba(88,58,33,0.09)]"
            >
              <div
                className={`w-full overflow-hidden bg-[#EDE3D2] ${
                  entry.aspect === 'tall' ? 'aspect-4/4' : 'aspect-4/3'
                }`}
              >
                <ResilientImage
                  src={entry.image}
                  alt={entry.title}
                  fallbackTitle={entry.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <figcaption className="p-6 sm:p-7 space-y-2.5">
                <p className="text-sm text-[#735237]">
                  <span>{entry.date}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{entry.category}</span>
                </p>
                <h3 className="font-serif text-2xl font-medium text-[#583A21] leading-snug">
                  {entry.title}
                </h3>
                <p className="text-base text-[#735237] leading-relaxed">
                  {entry.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* High-Contrast Senior-Friendly Lightbox Viewer */}
      {activeEntry && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Log Book photograph: ${activeEntry.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#22150A]/90 backdrop-blur-sm"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-5xl rounded-3xl overflow-hidden bg-[#F6F1E7] border border-[#E2C799] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between gap-4 px-6 py-4 bg-[#FBF8F2] border-b border-[#E2C799]">
              <p className="text-sm sm:text-base font-medium text-[#735237] tabular-nums">
                Moment {lightboxIndex + 1} of {filteredEntries.length} · {activeEntry.date} · {activeEntry.location}
              </p>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close photo viewer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#E2C799] bg-[#F6F1E7] hover:bg-[#EDE3D2] text-[#583A21] text-base font-semibold min-h-[44px]"
              >
                <X className="w-5 h-5" />
                <span>Close</span>
              </button>
            </div>

            {/* Large Photograph */}
            <div className="relative bg-[#2A1B0E] max-h-[60vh] flex items-center justify-center overflow-hidden">
              <ResilientImage
                src={activeEntry.image}
                alt={activeEntry.title}
                fallbackTitle={activeEntry.title}
                className="w-full max-h-[60vh] object-contain"
              />
            </div>

            {/* Caption & Large Easy-to-Click Previous / Next Controls */}
            <div className="p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-[#F6F1E7]">
              <div className="max-w-2xl">
                <h3 className="font-serif text-3xl font-semibold text-[#583A21] mb-2">
                  {activeEntry.title}
                </h3>
                <p className="text-base sm:text-lg text-[#735237] leading-relaxed">
                  {activeEntry.caption}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + filteredEntries.length) %
                        filteredEntries.length
                    )
                  }
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#583A21]/30 bg-[#FBF8F2] hover:bg-[#EDE3D2] text-[#583A21] text-base font-semibold min-h-[52px] transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % filteredEntries.length)
                  }
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C58E2B] hover:bg-[#B07B1E] text-[#F6F1E7] text-base font-semibold min-h-[52px] transition-colors"
                >
                  <span>Next</span>
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
