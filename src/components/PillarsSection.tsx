import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Clock, X } from 'lucide-react';
import { ACTIVITY_PILLARS, ActivityPillar } from '../data/clubData';
import { ResilientImage } from './ResilientImage';

interface PillarsSectionProps {
  onBookTrial: (interest?: string) => void;
}

export const PillarsSection: React.FC<PillarsSectionProps> = ({ onBookTrial }) => {
  const [selectedPillar, setSelectedPillar] = useState<ActivityPillar | null>(null);

  useEffect(() => {
    if (!selectedPillar) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPillar(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedPillar]);

  return (
    <section id="activities" className="py-20 lg:py-28 bg-[#F6F1E7]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 lg:mb-16">
          <div className="max-w-2xl">
            <p className="text-sm sm:text-base font-medium text-[#C58E2B] tracking-wide mb-3">
              Three Pillars of Daily Harmony
            </p>
            <h2
              className="font-serif font-medium text-[#583A21] leading-[1.12]"
              style={{ fontSize: 'clamp(2.1rem, 3.6vw, 3.35rem)' }}
            >
              Unhurried Rituals for Mind, Body &amp; Fellowship
            </h2>
          </div>
          <p className="text-lg text-[#735237] max-w-md leading-relaxed">
            Every day at Silver Harmony balances joyful companionship, gentle movement, and quiet restoration. Select any pillar to explore session times and host notes.
          </p>
        </div>

        {/* Clean 3-Column Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {ACTIVITY_PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              onClick={() => setSelectedPillar(pillar)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedPillar(pillar);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`View schedule and details for ${pillar.title}`}
              className="group cursor-pointer rounded-3xl bg-[#FBF8F2] border border-[#E2C799] overflow-hidden flex flex-col transition-all duration-200 hover:border-[#C58E2B] hover:shadow-[0_16px_40px_rgba(88,58,33,0.09)] focus-visible:ring-2 focus-visible:ring-[#C58E2B]"
            >
              {/* Editorial Photograph */}
              <div className="relative aspect-4/3 w-full overflow-hidden bg-[#EDE3D2]">
                <ResilientImage
                  src={pillar.image}
                  alt={pillar.imageAlt}
                  fallbackTitle={pillar.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              {/* Card Content */}
              <div className="p-7 sm:p-8 flex flex-col flex-1">
                <p className="text-sm text-[#735237] mb-2.5">
                  <span className="font-semibold text-[#C58E2B] tabular-nums mr-2">
                    {pillar.number}.
                  </span>
                  {pillar.subtitle}
                </p>

                <h3 className="font-serif text-3xl font-medium text-[#583A21] mb-4 leading-snug">
                  {pillar.title}
                </h3>

                <p className="text-base sm:text-lg text-[#735237] leading-relaxed mb-7 flex-1">
                  {pillar.summary}
                </p>

                <div className="pt-5 border-t border-[#E2C799]/70 flex items-center justify-between gap-4">
                  <span className="text-base font-semibold text-[#583A21] group-hover:text-[#C58E2B] transition-colors">
                    View Sessions &amp; Host Notes
                  </span>
                  <span className="w-10 h-10 rounded-full border border-[#E2C799] bg-[#F6F1E7] group-hover:bg-[#C58E2B] group-hover:border-[#C58E2B] group-hover:text-[#F6F1E7] text-[#583A21] flex items-center justify-center shrink-0 transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Distraction-Free Detail Drawer */}
      {selectedPillar && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPillar.title}
          className="fixed inset-0 z-50 flex justify-end bg-[#2A1B0E]/65 backdrop-blur-xs"
          onClick={() => setSelectedPillar(null)}
        >
          <div
            className="relative w-full max-w-2xl h-full overflow-y-auto bg-[#F6F1E7] border-l border-[#E2C799] shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Drawer Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 sm:px-8 py-5 bg-[#F6F1E7]/95 backdrop-blur-sm border-b border-[#E2C799]">
              <div>
                <p className="text-sm text-[#C58E2B] font-medium">
                  Pillar {selectedPillar.number} · Silver Harmony Club
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#583A21]">
                  {selectedPillar.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPillar(null)}
                aria-label="Close activity details"
                className="w-12 h-12 rounded-full border border-[#E2C799] bg-[#FBF8F2] hover:bg-[#EDE3D2] text-[#583A21] flex items-center justify-center shrink-0 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Body */}
            <div className="p-6 sm:p-8 space-y-8 flex-1">
              <div className="aspect-16/9 w-full rounded-2xl overflow-hidden border border-[#E2C799]">
                <ResilientImage
                  src={selectedPillar.image}
                  alt={selectedPillar.imageAlt}
                  fallbackTitle={selectedPillar.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="text-lg text-[#583A21] leading-relaxed">
                {selectedPillar.summary}
              </p>

              {/* Weekly Session Times */}
              <div className="space-y-4">
                <h4 className="font-serif text-2xl font-semibold text-[#583A21]">
                  Weekly Session Times
                </h4>
                <div className="divide-y divide-[#E2C799]/80 rounded-2xl border border-[#E2C799] bg-[#FBF8F2]">
                  {selectedPillar.sessions.map((session) => (
                    <div
                      key={`${session.day}-${session.name}`}
                      className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div>
                        <p className="font-semibold text-[#583A21] text-base sm:text-lg">
                          {session.name}
                        </p>
                        <p className="text-sm sm:text-base text-[#735237] flex items-center gap-2 mt-0.5 tabular-nums">
                          <Clock className="w-4 h-4 text-[#C58E2B] shrink-0" />
                          <span>
                            {session.day} · {session.time}
                          </span>
                        </p>
                      </div>
                      <span className="text-sm font-medium text-[#735237] whitespace-nowrap">
                        Pace: {session.effort}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Instructor Note */}
              <div className="rounded-2xl p-6 bg-[#EDE3D2]/85 border border-[#E2C799]">
                <p className="text-sm font-medium text-[#C58E2B] mb-2">
                  Note from Your Specialist
                </p>
                <p className="font-serif italic text-xl sm:text-2xl text-[#583A21] leading-relaxed mb-4">
                  {selectedPillar.instructor.note}
                </p>
                <p className="text-base font-semibold text-[#583A21]">
                  {selectedPillar.instructor.name}
                </p>
                <p className="text-sm text-[#735237]">
                  {selectedPillar.instructor.role}
                </p>
              </div>

              {/* Thoughtful Comforts */}
              <div className="space-y-3">
                <h4 className="font-serif text-2xl font-semibold text-[#583A21]">
                  Included Comforts &amp; Support
                </h4>
                <ul className="space-y-3">
                  {selectedPillar.amenities.map((amenity) => (
                    <li
                      key={amenity}
                      className="flex items-start gap-3 text-base text-[#583A21]"
                    >
                      <Check className="w-5 h-5 text-[#C58E2B] shrink-0 mt-1" />
                      <span>{amenity}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sticky Drawer Footer Action */}
            <div className="sticky bottom-0 px-6 sm:px-8 py-5 bg-[#FBF8F2] border-t border-[#E2C799] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-base text-[#735237]">
                First trial visit is complimentary for seniors and family.
              </span>
              <button
                type="button"
                onClick={() => {
                  setSelectedPillar(null);
                  onBookTrial('Private Club Tour');
                }}
                className="inline-flex items-center justify-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#C58E2B] hover:bg-[#B07B1E] text-[#F6F1E7] text-base font-semibold whitespace-nowrap shrink-0 min-h-[48px]"
              >
                <span>Reserve a Free Visit</span>
                <span className="w-9 h-9 rounded-full bg-[#583A21] flex items-center justify-center">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
