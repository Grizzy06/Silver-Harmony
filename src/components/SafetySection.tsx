import React from 'react';
import { HeartPulse, ShieldCheck, Users, Wind } from 'lucide-react';
import { SAFETY_STANDARDS, SafetyStandard } from '../data/clubData';

const iconMap: Record<SafetyStandard['iconName'], React.ReactNode> = {
  shield: <ShieldCheck className="w-7 h-7 text-[#C58E2B]" strokeWidth={1.6} />,
  heart: <HeartPulse className="w-7 h-7 text-[#C58E2B]" strokeWidth={1.6} />,
  users: <Users className="w-7 h-7 text-[#C58E2B]" strokeWidth={1.6} />,
  wind: <Wind className="w-7 h-7 text-[#C58E2B]" strokeWidth={1.6} />,
};

export const SafetySection: React.FC = () => {
  return (
    <section id="safety" className="py-20 lg:py-28 bg-[#F6F1E7]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-sm sm:text-base font-medium text-[#C58E2B] tracking-wide mb-3">
              Safety &amp; Operational Standards
            </p>
            <h2
              className="font-serif font-medium text-[#583A21] leading-[1.12]"
              style={{ fontSize: 'clamp(2.1rem, 3.6vw, 3.35rem)' }}
            >
              Quiet Peace of Mind for Members &amp; Families
            </h2>
          </div>
          <p className="text-lg text-[#735237] max-w-lg leading-relaxed">
            Luxury should feel effortlessly reassuring. Every architectural detail, clinical readiness protocol, and air-quality benchmark is thoughtfully engineered without ever looking clinical.
          </p>
        </div>

        {/* Structured 2x2 Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SAFETY_STANDARDS.map((standard) => (
            <div
              key={standard.id}
              className="rounded-3xl bg-[#FBF8F2] border border-[#E2C799] p-8 sm:p-10 flex flex-col justify-between gap-5"
            >
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-2xl bg-[#F6F1E7] border border-[#E2C799] flex items-center justify-center shrink-0">
                  {iconMap[standard.iconName]}
                </div>
                <div>
                  <h3 className="font-serif text-3xl font-medium text-[#583A21] leading-snug mb-1.5">
                    {standard.title}
                  </h3>
                  <p className="text-sm sm:text-base font-semibold text-[#C58E2B] tabular-nums">
                    {standard.metric}
                  </p>
                </div>
              </div>

              <p className="text-base sm:text-lg text-[#735237] leading-relaxed">
                {standard.description}
              </p>
            </div>
          ))}
        </div>

        {/* Adjacent Attributable Family Proof */}
        <div className="mt-10 rounded-3xl bg-[#EDE3D2]/60 border border-[#E2C799] p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <blockquote className="font-serif italic text-2xl sm:text-[1.7rem] text-[#583A21] leading-relaxed max-w-3xl">
            “Knowing there is a registered nurse on site, zero steps anywhere in the lounge, and a chauffeur who walks my mother right to her front door gave our entire family serenity during the workday.”
          </blockquote>
          <div className="lg:text-right shrink-0">
            <p className="text-lg font-semibold text-[#583A21]">Ms. Ngoc Linh Tran</p>
            <p className="text-base text-[#735237]">
              Daughter of Silver Harmony Member (Joined 2025)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
