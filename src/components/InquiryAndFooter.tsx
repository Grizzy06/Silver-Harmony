import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { SilverHarmonyLogo } from './SilverHarmonyLogo';
import { PageView } from './Navbar';

export type InquiryInterest =
  | 'Private Club Tour'
  | 'Membership Plans'
  | 'Door-to-Door Transport';

interface InquiryAndFooterProps {
  defaultInterest: InquiryInterest;
  onNavigate: (view: PageView, sectionId?: string) => void;
  onChannelNotice: (message: string) => void;
}

export const InquiryAndFooter: React.FC<InquiryAndFooterProps> = ({
  defaultInterest,
  onNavigate,
  onChannelNotice,
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState<InquiryInterest>(defaultInterest);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setInterest(defaultInterest);
  }, [defaultInterest]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const cleanedPhone = phone.replace(/[^\d+]/g, '');

    if (trimmedName.length < 2) {
      setError('Please share your name so our concierge can greet you warmly.');
      return;
    }
    if (cleanedPhone.length < 8) {
      setError('Please enter a valid phone number so we can call you back.');
      return;
    }

    setError(null);
    setSubmitted(true);
  };

  return (
    <>
      {/* Section 8A: Direct Inquiry Card (3 Simple Fields) */}
      <section id="inquiry" className="py-20 lg:py-28 bg-[#F6F1E7]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="rounded-[2rem] bg-[#FBF8F2] border border-[#E2C799] p-8 sm:p-12 lg:p-14 shadow-[0_16px_44px_rgba(88,58,33,0.07)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              {/* Left Concierge Welcome & Direct Contact */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <p className="text-sm sm:text-base font-medium text-[#C58E2B] tracking-wide mb-3">
                    Warm Personal Concierge
                  </p>
                  <h2
                    className="font-serif font-medium text-[#583A21] leading-[1.12] mb-4"
                    style={{ fontSize: 'clamp(2.1rem, 3.3vw, 3.1rem)' }}
                  >
                    We Would Love to Welcome You Over Tea
                  </h2>
                  <p className="text-lg text-[#735237] leading-relaxed">
                    Leave your name and phone number below. Our Family Concierge will call you back within two hours—with zero pressure and complete warmth.
                  </p>
                </div>

                {/* Direct Click-to-Call / WhatsApp / Zalo Badges */}
                <div className="pt-4 border-t border-[#E2C799]/80 space-y-3">
                  <p className="text-sm font-semibold text-[#583A21]">
                    Prefer to Reach Us Directly?
                  </p>
                  <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
                    <a
                      href="tel:+842438906688"
                      className="inline-flex items-center justify-between gap-3 px-5 py-3.5 rounded-2xl bg-[#EDE3D2]/85 hover:bg-[#E2C799]/75 border border-[#E2C799] text-[#583A21] font-semibold transition-colors min-h-[52px]"
                    >
                      <span className="inline-flex items-center gap-3">
                        <Phone className="w-5 h-5 text-[#C58E2B]" />
                        <span className="tabular-nums">+84 24 3890 6688</span>
                      </span>
                      <span className="text-sm text-[#735237]">Call Concierge</span>
                    </a>

                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          onChannelNotice(
                            'WhatsApp Concierge (Hanoi): +84 24 3890 6688 — Available daily 7:30 AM – 8:00 PM.'
                          )
                        }
                        className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-[#F6F1E7] hover:bg-[#EDE3D2] border border-[#E2C799] text-[#583A21] text-base font-semibold min-h-[50px] transition-colors"
                      >
                        <MessageCircle className="w-5 h-5 text-[#C58E2B]" />
                        <span>WhatsApp</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          onChannelNotice(
                            'Zalo Official Account: Silver Harmony Club Hanoi (+84 24 3890 6688).'
                          )
                        }
                        className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-[#F6F1E7] hover:bg-[#EDE3D2] border border-[#E2C799] text-[#583A21] text-base font-semibold min-h-[50px] transition-colors"
                      >
                        <MessageCircle className="w-5 h-5 text-[#C58E2B]" />
                        <span>Zalo</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Uncluttered 3-Field Form */}
              <div className="lg:col-span-7">
                {submitted ? (
                  <div className="rounded-3xl bg-[#EDE3D2]/70 border border-[#C58E2B]/60 p-8 sm:p-10 space-y-5">
                    <CheckCircle2 className="w-12 h-12 text-[#C58E2B]" />
                    <h3 className="font-serif text-3xl font-semibold text-[#583A21]">
                      Thank You, {fullName}
                    </h3>
                    <p className="text-lg text-[#583A21]/90 leading-relaxed">
                      Our Family Concierge has received your request regarding{' '}
                      <strong>{interest}</strong> and will call{' '}
                      <strong className="tabular-nums">{phone}</strong> shortly during club hours (7:30 AM – 8:00 PM).
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFullName('');
                        setPhone('');
                      }}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#583A21]/30 bg-[#F6F1E7] hover:bg-[#EDE3D2] text-[#583A21] text-base font-semibold min-h-[48px] transition-colors"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-base font-semibold text-[#583A21] mb-2"
                      >
                        Full Name
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="e.g., Mrs. Lan Phuong Nguyen"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full rounded-2xl bg-[#F6F1E7] border border-[#E2C799] focus:border-[#C58E2B] px-5 py-4 text-lg text-[#583A21] placeholder:text-[#735237]/60 min-h-[58px]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-phone"
                        className="block text-base font-semibold text-[#583A21] mb-2"
                      >
                        Phone Number
                      </label>
                      <input
                        id="inquiry-phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        placeholder="e.g., 090 123 4567"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-2xl bg-[#F6F1E7] border border-[#E2C799] focus:border-[#C58E2B] px-5 py-4 text-lg text-[#583A21] placeholder:text-[#735237]/60 tabular-nums min-h-[58px]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-interest"
                        className="block text-base font-semibold text-[#583A21] mb-2"
                      >
                        Area of Interest
                      </label>
                      <select
                        id="inquiry-interest"
                        value={interest}
                        onChange={(e) =>
                          setInterest(e.target.value as InquiryInterest)
                        }
                        className="w-full rounded-2xl bg-[#F6F1E7] border border-[#E2C799] focus:border-[#C58E2B] px-5 py-4 text-lg text-[#583A21] min-h-[58px] cursor-pointer"
                      >
                        <option value="Private Club Tour">Private Club Tour</option>
                        <option value="Membership Plans">Membership Plans</option>
                        <option value="Door-to-Door Transport">
                          Door-to-Door Transport
                        </option>
                      </select>
                    </div>

                    {error && (
                      <p
                        role="alert"
                        className="text-base font-medium text-[#8B3A21] bg-[#F5E4DC] border border-[#D8A592] rounded-xl px-4 py-3"
                      >
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-4 px-8 py-4 rounded-full bg-[#C58E2B] hover:bg-[#B07B1E] text-[#F6F1E7] text-lg font-semibold shadow-md transition-colors min-h-[60px]"
                    >
                      <span>Request a Callback</span>
                      <span
                        className="w-10 h-10 rounded-full bg-[#583A21] text-[#F6F1E7] flex items-center justify-center"
                        aria-hidden="true"
                      >
                        <ArrowUpRight className="w-5 h-5" />
                      </span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Brand Gradient Divider */}
      <div className="h-1.5 w-full brand-gradient-strip" aria-hidden="true" />

      {/* Section 8B: Deep Espresso Brown Luxury Footer */}
      <footer className="bg-[#583A21] text-[#F6F1E7]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-[#C58E2B]/40">
            {/* Brand Column */}
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-3.5">
                <SilverHarmonyLogo className="w-12 h-12 shrink-0" variant="ivory" />
                <div>
                  <span className="block font-serif text-2xl font-semibold tracking-[0.06em] text-[#F6F1E7]">
                    SILVER HARMONY
                  </span>
                  <span className="block text-sm text-[#E2C799]">
                    Health &amp; Connection Club
                  </span>
                </div>
              </div>
              <p className="text-base text-[#F6F1E7]/85 leading-relaxed max-w-md">
                An unhurried social, wellness, and light-activity sanctuary created for older adults and cherished by their families.
              </p>
            </div>

            {/* Quick Navigation */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="font-serif text-2xl font-medium text-[#E2C799]">
                Explore the Club
              </h3>
              <ul className="space-y-3 text-base">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('home', 'activities')}
                    className="text-[#F6F1E7]/85 hover:text-[#E2C799] transition-colors"
                  >
                    Activities &amp; Calendar
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('home', 'safety')}
                    className="text-[#F6F1E7]/85 hover:text-[#E2C799] transition-colors"
                  >
                    Safety &amp; Operational Standards
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('home', 'transport')}
                    className="text-[#F6F1E7]/85 hover:text-[#E2C799] transition-colors"
                  >
                    Door-to-Door Transportation
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('logbook')}
                    className="text-[#F6F1E7]/85 hover:text-[#E2C799] transition-colors"
                  >
                    The Log Book Gallery
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('blog')}
                    className="text-[#F6F1E7]/85 hover:text-[#E2C799] transition-colors"
                  >
                    Journal &amp; Articles
                  </button>
                </li>
              </ul>
            </div>

            {/* Club Address, Hours & Concierge Hotline */}
            <div className="lg:col-span-4 space-y-4">
              <h3 className="font-serif text-2xl font-medium text-[#E2C799]">
                Visit &amp; Family Concierge
              </h3>
              <div className="space-y-3.5 text-base text-[#F6F1E7]/88">
                <p className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#C58E2B] shrink-0 mt-1" />
                  <span>
                    28 Kim Ma Street, Ba Dinh District, Hanoi
                  </span>
                </p>
                <p className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-[#C58E2B] shrink-0" />
                  <span>Daily Hours: 7:30 AM – 8:00 PM</span>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#C58E2B] shrink-0" />
                  <a
                    href="tel:+842438906688"
                    className="font-semibold text-[#F6F1E7] hover:text-[#E2C799] tabular-nums transition-colors"
                  >
                    Family Concierge Hotline: +84 24 3890 6688
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-[#F6F1E7]/70">
            <p>© {new Date().getFullYear()} Silver Harmony — Health &amp; Connection Club. All rights reserved.</p>
            <p>Designed with warmth, dignity, and visual serenity.</p>
          </div>
        </div>
      </footer>
    </>
  );
};
