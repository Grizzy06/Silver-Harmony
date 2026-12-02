import React from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { CLUB_IMAGES } from '../data/clubData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onScheduleVisit: () => void;
  onOpenTour: () => void;
  onSocialClick: (channel: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onScheduleVisit,
  onOpenTour,
  onSocialClick,
}) => {
  const socialLinks = ['Instagram', 'Facebook', 'YouTube', 'Zalo / WhatsApp'];

  return (
    <section
      id="hero"
      className="relative min-h-[88vh] lg:min-h-[94vh] w-full flex flex-col justify-end overflow-hidden bg-[#3B2614]"
    >
      {/* Full-bleed golden-hour hero photograph */}
      <div className="absolute inset-0">
        <ResilientImage
          src={CLUB_IMAGES.hero}
          alt="Cheerful older adults sharing warm tea and chess in the sunlit wood-and-beige Silver Harmony lounge"
          loading="eager"
          fallbackTitle="Silver Harmony Lounge"
          className="w-full h-full object-cover object-center"
        />
        {/* Soft, warm espresso gradient vignette on left & bottom for >7:1 text legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(42,26,13,0.84) 0%, rgba(56,36,19,0.62) 42%, rgba(56,36,19,0.22) 72%, rgba(42,26,13,0.12) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(42,26,13,0.34) 0%, rgba(42,26,13,0) 30%, rgba(42,26,13,0.62) 100%)',
          }}
        />
      </div>

      {/* Main Content Grid */}
      <div className="relative z-10 max-w-[1360px] w-full mx-auto px-5 sm:px-8 pt-32 pb-10 lg:pb-12 flex flex-col justify-between min-h-[82vh]">
        {/* Middle Left-Aligned Editorial Headline Block */}
        <div className="my-auto max-w-2xl pt-8 pb-10">
          <p className="text-sm sm:text-base font-medium tracking-[0.14em] text-[#E2C799] mb-4">
            Health &amp; Connection Club · Open Daily 7:30 AM – 8:00 PM
          </p>

          <h1
            className="font-serif font-medium text-[#F6F1E7] leading-[1.08] tracking-[-0.01em] mb-6"
            style={{ fontSize: 'clamp(2.5rem, 4.8vw, 4.35rem)' }}
          >
            Where Golden Years Meet Warmth, Movement &amp; Connection
          </h1>

          <p className="text-lg sm:text-xl text-[#F6F1E7]/90 leading-relaxed max-w-xl mb-9 font-normal">
            Empowering the Golden Generation
          </p>

          {/* Primary Pill CTA with Circular Arrow Badge */}
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onScheduleVisit}
              className="group inline-flex items-center gap-4 pl-7 pr-2 py-2 rounded-full bg-[#F6F1E7] text-[#583A21] hover:bg-[#EDE3D2] text-base sm:text-lg font-semibold shadow-[0_12px_30px_rgba(32,18,8,0.28)] transition-all duration-200 min-h-[56px]"
            >
              <span className="whitespace-nowrap">Schedule a Free Visit</span>
              <span
                className="w-11 h-11 rounded-full bg-[#C58E2B] group-hover:bg-[#B07B1E] text-[#F6F1E7] flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              >
                <ArrowUpRight className="w-5 h-5" />
              </span>
            </button>
          </div>
        </div>

        {/* Bottom Row: Social Links (Left) + Floating Video Tour Card (Right) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pt-4">
          {/* Bottom-Left Horizontal Social Links */}
          <div className="space-y-2.5">
            <p className="font-serif text-lg text-[#E2C799] tracking-wide">
              Connect With Us
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {socialLinks.map((channel) => (
                <button
                  key={channel}
                  type="button"
                  onClick={() => onSocialClick(channel)}
                  className="text-sm sm:text-base text-[#F6F1E7]/85 hover:text-[#E2C799] underline-offset-4 hover:underline transition-colors whitespace-nowrap py-1"
                >
                  {channel}
                </button>
              ))}
            </div>
          </div>

          {/* Bottom-Right Floating Mini Video Card (inspired by reference) */}
          <button
            type="button"
            onClick={onOpenTour}
            className="group relative w-full sm:w-[300px] md:w-[310px] rounded-2xl p-2 bg-[#F6F1E7]/14 backdrop-blur-md border border-[#F6F1E7]/30 hover:border-[#E2C799] transition-all duration-200 text-left shadow-[0_18px_40px_rgba(28,16,7,0.38)]"
          >
            <div className="relative h-[154px] w-full rounded-xl overflow-hidden bg-[#3B2614]">
              <ResilientImage
                src={CLUB_IMAGES.socialSalon}
                alt="Preview of the 60-second Silver Harmony club tour"
                fallbackTitle="60-Second Club Tour"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(42,26,13,0.1) 0%, rgba(42,26,13,0.72) 100%)',
                }}
              />
              <div className="absolute inset-x-3.5 bottom-3 flex items-end justify-between gap-3">
                <div>
                  <span className="block text-xs text-[#E2C799] font-medium">
                    Guided Preview · 1 min
                  </span>
                  <span className="font-serif text-lg font-medium text-[#F6F1E7] leading-tight">
                    Take a 60-Second Club Tour
                  </span>
                </div>
                <span className="w-11 h-11 rounded-full bg-[#C58E2B] group-hover:bg-[#B07B1E] text-[#F6F1E7] flex items-center justify-center shrink-0 shadow-lg transition-transform duration-200 group-hover:scale-105">
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                </span>
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Subtle bottom section progress lines (reference editorial detail) */}
      <div className="relative z-10 w-full border-t border-[#F6F1E7]/15 bg-[#2A1B0E]/35 backdrop-blur-xs">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-3 grid grid-cols-3 gap-4 text-xs sm:text-sm text-[#F6F1E7]/75">
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-8 bg-[#C58E2B] shrink-0" aria-hidden="true" />
            <span className="truncate text-[#F6F1E7]">01. Social Salon &amp; Tea</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-8 bg-[#F6F1E7]/30 shrink-0" aria-hidden="true" />
            <span className="truncate">02. Gentle Vitality</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-8 bg-[#F6F1E7]/30 shrink-0" aria-hidden="true" />
            <span className="truncate">03. Restoration &amp; Concierge</span>
          </div>
        </div>
      </div>
    </section>
  );
};
