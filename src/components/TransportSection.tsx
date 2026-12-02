import React from 'react';
import { ArrowUpRight, BellRing, PhoneCall, ShieldCheck } from 'lucide-react';
import { CLUB_IMAGES } from '../data/clubData';
import { ResilientImage } from './ResilientImage';

interface TransportSectionProps {
  onRequestPickup: () => void;
}

const JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Schedule via Phone or App',
    description:
      'Reserve a one-time ride or recurring weekly schedule with a quick phone call to our family concierge.',
    icon: PhoneCall,
  },
  {
    step: '02',
    title: 'Doorstep Greeting & Escort from Home',
    description:
      'Our uniformed hospitality chauffeur greets you at your front door and assists gently into our low-step luxury vehicle.',
    icon: ShieldCheck,
  },
  {
    step: '03',
    title: 'Safe Return Drop-Off with Family Notification',
    description:
      'After an unhurried afternoon, we escort you home and send an instant arrival confirmation message to your family.',
    icon: BellRing,
  },
];

export const TransportSection: React.FC<TransportSectionProps> = ({
  onRequestPickup,
}) => {
  return (
    <section id="transport" className="py-20 lg:py-28 bg-[#E2C799] text-[#583A21]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Narrative & CTA */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm sm:text-base font-semibold tracking-wide text-[#583A21]/80 mb-3">
              Door-to-Door Transportation Services
            </p>
            <h2
              className="font-serif font-medium text-[#583A21] leading-[1.1] mb-6"
              style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.5rem)' }}
            >
              Chauffeured Comfort From Your Front Door to Our Lounge
            </h2>
            <p className="text-lg text-[#583A21]/90 leading-relaxed mb-8">
              Never worry about traffic, parking, or weather. Silver Harmony operates a private fleet of quiet, low-step luxury touring vehicles driven by trained hospitality chauffeurs who know every member by name.
            </p>

            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onRequestPickup}
                className="group inline-flex items-center gap-4 pl-7 pr-2 py-2 rounded-full bg-[#583A21] hover:bg-[#432B17] text-[#F6F1E7] text-base sm:text-lg font-semibold transition-all duration-200 min-h-[56px] shadow-md"
              >
                <span className="whitespace-nowrap">Request Pick-Up Service</span>
                <span
                  className="w-11 h-11 rounded-full bg-[#C58E2B] text-[#F6F1E7] flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                >
                  <ArrowUpRight className="w-5 h-5" />
                </span>
              </button>

              <span className="text-base font-medium text-[#583A21]/85">
                Complimentary within 8 km of the club
              </span>
            </div>
          </div>

          {/* Right Luxury Fleet Photograph */}
          <div className="lg:col-span-6">
            <div className="w-full h-full min-h-[300px] rounded-3xl overflow-hidden border border-[#583A21]/20 shadow-[0_18px_40px_rgba(88,58,33,0.16)] bg-[#EDE3D2]">
              <ResilientImage
                src={CLUB_IMAGES.transport}
                alt="Uniformed Silver Harmony hospitality chauffeur greeting a senior member stepping gracefully from a low-step luxury vehicle"
                fallbackTitle="Door-to-Door Concierge Fleet"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* 3-Step Journey Visual */}
        <div className="mt-14 pt-12 border-t border-[#583A21]/20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {JOURNEY_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-2xl bg-[#F6F1E7]/90 border border-[#583A21]/15 p-7 flex flex-col gap-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-3xl font-semibold text-[#C58E2B] tabular-nums">
                      {item.step}.
                    </span>
                    <Icon className="w-6 h-6 text-[#583A21]" strokeWidth={1.7} />
                  </div>
                  <h3 className="font-serif text-2xl sm:text-[1.65rem] font-semibold text-[#583A21] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-base text-[#735237] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
