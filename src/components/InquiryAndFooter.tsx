import { useLanguage } from '../i18n';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { CLUB_PHONE, CLUB_PHONE_LINK, PHOTO_ALT, PHOTO_CREDITS } from '../data/clubData';
import { SilverHarmonyLogo } from './SilverHarmonyLogo';
import type { PageView } from './Navbar';

const interests = ['Private Club Tour', 'Membership Plans', 'Door-to-Door Transport'] as const;

export type InquiryInterest = (typeof interests)[number];

const formUrl = (import.meta.env.VITE_INQUIRY_FORM_URL ?? '').trim();
const formId = /^https:\/\/formspree\.io\/f\/([a-z0-9]+)\/?$/i.exec(formUrl)?.[1];
const inquiryEndpoint = formId ? `https://formspree.io/f/${formId}` : null;

type InquiryStep = 'edit' | 'review' | 'sent';
type Delivery = 'idle' | 'sending' | 'failed' | 'rateLimited';

interface InquiryProps {
  request: { interest: InquiryInterest };
  onChannelNotice: (channel: string) => void;
}

export function InquiryAndFooter({ request, onChannelNotice }: InquiryProps) {
  const { t } = useLanguage();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState(request.interest);
  const [error, setError] = useState<'name' | 'phone' | null>(null);
  const [step, setStep] = useState<InquiryStep>('edit');
  const [delivery, setDelivery] = useState<Delivery>('idle');
  const sending = useRef(false);
  const nameInput = useRef<HTMLInputElement>(null);
  const phoneInput = useRef<HTMLInputElement>(null);
  const formHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (sending.current) return;
    setInterest(request.interest);
    setStep('edit');
    setDelivery('idle');
  }, [request]);

  useEffect(() => {
    if (step !== 'edit') formHeading.current?.focus({ preventScroll: true });
  }, [step]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (fullName.trim().length < 2) {
      setError('name');
      nameInput.current?.focus();
      return;
    }
    const digits = phone.replace(/[^\d]/g, '');
    if (digits.length < 8 || digits.length > 15) {
      setError('phone');
      phoneInput.current?.focus();
      return;
    }
    setError(null);
    setStep('review');
  }


  async function sendInquiry() {
    if (!inquiryEndpoint || step !== 'review' || sending.current) return;

    sending.current = true;
    setDelivery('sending');
    const fields = new FormData();
    fields.set('name', fullName.trim());
    fields.set('phone', phone.trim());
    fields.set('interest', t(interest));
    fields.set('subject', 'Silver Harmony — Yêu cầu ghé thăm');

    try {
      const response = await fetch(inquiryEndpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: fields,
        credentials: 'omit',
        redirect: 'error',
        signal: AbortSignal.timeout(15_000),
      });
      if (response.status === 429) {
        setDelivery('rateLimited');
        return;
      }
      if (!response.ok) {
        setDelivery('failed');
        return;
      }
      const result = await response.json();
      if (typeof result?.next !== 'string' && result?.ok !== true) {
        setDelivery('failed');
        return;
      }

      setFullName('');
      setPhone('');
      setDelivery('idle');
      setStep('sent');
    } catch {
      setDelivery('failed');
    } finally {
      sending.current = false;
    }
  }

  function returnToForm() {
    if (step === 'sent') setInterest(request.interest);
    setDelivery('idle');
    setStep('edit');
    window.requestAnimationFrame(() => nameInput.current?.focus());
  }

  return (
    <section id="inquiry" className="section-space inquiry-section" aria-labelledby="inquiry-title">
      <div className="site-container split-section">
        <div>
          <h2 className="section-title" id="inquiry-title">{t("Come by for a visit")}</h2>
          <p className="section-intro">{t("Bring a family member or come on your own. Tell us what you’d like to try, or call to talk through your visit.")}</p>
          <a href={CLUB_PHONE_LINK} className="text-link text-xl">{t('Call {phone}', { phone: CLUB_PHONE })}</a>
          <p className="text-muted">{t("Daily, 7:30 AM – 8:00 PM")}</p>
          <div className="flex flex-wrap gap-x-5 mt-3" role="group" aria-label={t("Messaging channels")}>
            {['WhatsApp', 'Zalo'].map((channel) => (
              <button type="button" key={channel} className="text-link" onClick={() => onChannelNotice(channel)}>
                {channel}
              </button>
            ))}
          </div>
        </div>

        {step === 'sent' ? (
          <div className="inquiry-form">
            <h3 ref={formHeading} tabIndex={-1} className="text-2xl font-bold">{t('Visit request sent')}</h3>
            <p>{t('Thank you. The club can use the phone number you provided to follow up.')}</p>
            <button type="button" className="text-link" onClick={returnToForm}>{t('Send another request')}</button>
          </div>
        ) : step === 'review' ? (
          <div className="inquiry-form">
            <h3 ref={formHeading} tabIndex={-1} className="text-2xl font-bold">{t("Your visit details are ready")}</h3>
            <p>{t(inquiryEndpoint
              ? 'Check your details before sending your request to the club.'
              : 'Call the club to share these details and ask for a callback or confirm a visit.')}</p>
            <dl className="space-y-2 border-y border-rule py-3">
              <div><dt className="font-bold">{t("Name")}</dt><dd>{fullName.trim()}</dd></div>
              <div><dt className="font-bold">{t("Phone number")}</dt><dd>{phone.trim()}</dd></div>
              <div><dt className="font-bold">{t("I’m interested in")}</dt><dd>{t(interest)}</dd></div>
            </dl>
            {delivery === 'rateLimited' && (
              <p role="alert" className="text-brick">{t('The form is busy. Wait a moment and try again.')}</p>
            )}
            {delivery === 'failed' && (
              <p role="alert" className="text-brick">{t('We could not confirm that your request was sent. Try again or call the club.')}</p>
            )}
            {inquiryEndpoint ? (
              <>
                <button type="button" className="button-primary w-fit disabled:opacity-70" disabled={delivery === 'sending'} onClick={sendInquiry}>
                  {t(delivery === 'sending' ? 'Sending request…' : 'Send request')} <ArrowRight size={18} aria-hidden="true" />
                </button>
                <p className="sr-only" role="status">{delivery === 'sending' && t('Sending request…')}</p>
                {delivery === 'failed' && <a href={CLUB_PHONE_LINK} className="text-link">{t('Call the club')}</a>}
              </>
            ) : (
              <a href={CLUB_PHONE_LINK} className="button-primary w-fit">{t('Call the club')} <ArrowRight size={18} aria-hidden="true" /></a>
            )}
            <button type="button" className="text-link disabled:opacity-70" disabled={delivery === 'sending'} onClick={returnToForm}>{t('Edit details')}</button>
          </div>
        ) : (
          <form noValidate onSubmit={handleSubmit} className="inquiry-form" aria-describedby="inquiry-instructions">
            <h3 className="text-2xl font-bold">{t("Prepare a callback request")}</h3>
            <p id="inquiry-instructions" className="text-muted">{t(inquiryEndpoint
              ? 'When you send the form, your details go to the club through Formspree so we can contact you.'
              : 'These details stay on this page. Have them ready when you call the club.')}</p>
            <div>
              <label htmlFor="inquiry-name">{t("Full name")}</label>
              <input ref={nameInput} id="inquiry-name" type="text" required autoComplete="name" value={fullName} onChange={(event) => setFullName(event.target.value)} aria-invalid={error === 'name'} aria-describedby={error === 'name' ? 'name-error' : undefined} />
              {error === 'name' && <p id="name-error" role="alert" className="text-brick">{t("Enter your name.")}</p>}
            </div>
            <div>
              <label htmlFor="inquiry-phone">{t("Phone number")}</label>
              <input ref={phoneInput} id="inquiry-phone" type="tel" required autoComplete="tel" value={phone} onChange={(event) => setPhone(event.target.value)} aria-invalid={error === 'phone'} aria-describedby={error === 'phone' ? 'phone-error' : undefined} />
              {error === 'phone' && <p id="phone-error" role="alert" className="text-brick">{t("Enter a phone number with 8 to 15 digits.")}</p>}
            </div>
            <div>
              <label htmlFor="inquiry-interest">{t("I’m interested in")}</label>
              <select id="inquiry-interest" value={interest} onChange={(event) => setInterest(event.target.value as InquiryInterest)}>
                {interests.map((option) => <option key={option} value={option}>{t(option)}</option>)}
              </select>
            </div>
            <button type="submit" className="button-primary w-fit">{t("Review visit details")} <ArrowRight size={18} aria-hidden="true" /></button>
          </form>
        )}
      </div>
    </section>
  );
}

export function SiteFooter({ onNavigate }: { onNavigate: (view: PageView, sectionId?: string) => void }) {
  const { t } = useLanguage();
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-content">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <SilverHarmonyLogo className="size-10" />
              <span className="text-2xl font-bold">Silver Harmony</span>
            </div>
            <p>{t("Health & Connection Club")}</p>
          </div>

          <nav aria-label={t("Footer navigation")}>
            <p className="font-bold">{t("Explore the club")}</p>
            <ul>
              <li><button type="button" className="text-link" onClick={() => onNavigate('home', 'activities')}>{t("Activities")}</button></li>
              <li><button type="button" className="text-link" onClick={() => onNavigate('home', 'safety')}>{t("Safety & access")}</button></li>
              <li><button type="button" className="text-link" onClick={() => onNavigate('home', 'transport')}>{t("Transport")}</button></li>
              <li><button type="button" className="text-link" onClick={() => onNavigate('logbook')}>{t("Log book")}</button></li>
              <li><button type="button" className="text-link" onClick={() => onNavigate('blog')}>{t("Journal")}</button></li>
            </ul>
          </nav>

          <div>
            <p className="font-bold">{t("Visit or call")}</p>
            <address className="not-italic mt-2">
              {t("89 Kim Ma Street, Ba Dinh District, Hanoi")}<br />
              {t("Open daily, 7:30 AM – 8:00 PM")}<br />
              <a href={CLUB_PHONE_LINK} className="text-link">{CLUB_PHONE}</a>
            </address>
          </div>
        </div>

        <div className="footer-credits">
          <p>© {new Date().getFullYear()} Silver Harmony</p>
          <details>
            <summary className="cursor-pointer py-3">{t("Photo credits")}</summary>
            <ul>
              {Object.entries(PHOTO_CREDITS).map(([image, { author, source, url }]) => (
                <li key={url}>
                  <a className="text-link" href={url}>{t(PHOTO_ALT[image])} · {author} / {source}</a>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </div>
    </footer>
  );
}
