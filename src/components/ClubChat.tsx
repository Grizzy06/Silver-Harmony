import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { classifyQuestion, getChatTopic, membershipPrices, suggestions, type ChatReply } from '../data/chatbot';
import { CLUB_PHONE, WEEKLY_SCHEDULE, type DayKey } from '../data/clubData';
import { formatClubTime, translate, useLanguage } from '../i18n';
import type { InquiryInterest } from './InquiryAndFooter';

interface ClubChatProps {
  onInquiry: (interest: InquiryInterest) => void;
  onViewSchedule: (day?: DayKey) => void;
}

interface ChatTurn extends ChatReply {
  question: string;
}

export function ClubChat({ onInquiry, onViewSchedule }: ClubChatProps) {
  const { language, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolling, setScrolling] = useState(false);
  const [draft, setDraft] = useState('');
  const [turns, setTurns] = useState<ChatTurn[]>([]);
  const launcher = useRef<HTMLButtonElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const transcript = useRef<HTMLDivElement>(null);
  const restoreFocus = useRef(false);

  useEffect(() => {
    let idleTimer: ReturnType<typeof setTimeout>;
    const handleScroll = () => {
      setScrolling(true);
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => setScrolling(false), 350);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(idleTimer);
    };
  }, []);

  useLayoutEffect(() => {
    if (open) {
      heading.current?.focus({ preventScroll: true });
    } else if (restoreFocus.current) {
      restoreFocus.current = false;
      launcher.current?.focus({ preventScroll: true });
    }
  }, [open]);

  useEffect(() => {
    if (open && turns.length > 0 && transcript.current) {
      transcript.current.scrollTop = transcript.current.scrollHeight;
    }
  }, [open, turns.length]);

  function hideChat(returnFocus: boolean) {
    restoreFocus.current = returnFocus;
    setOpen(false);
  }

  function ask(question: string, reply: ChatReply) {
    setTurns((previous) => [...previous, { question, ...reply }]);
    setDraft('');
    input.current?.focus({ preventScroll: true });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const question = draft.trim();
    if (question) ask(question, classifyQuestion(question, language));
  }

  return (
    <div className="club-chat">
      {!open && (
        <button
          type="button"
          ref={launcher}
          className="button-primary club-chat-launcher"
          data-scrolling={scrolling}
          aria-expanded={false}
          aria-controls="club-chat-panel"
          onClick={() => setOpen(true)}
        >
          <MessageCircle size={20} aria-hidden="true" />
          {t('Ask Silver Harmony')}
        </button>
      )}

      <section
        id="club-chat-panel"
        className="club-chat-panel"
        aria-labelledby="club-chat-title"
        hidden={!open}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            event.stopPropagation();
            hideChat(true);
          }
        }}
      >
        <div className="club-chat-heading">
          <h2 id="club-chat-title" tabIndex={-1} ref={heading}>{t('Ask about Silver Harmony')}</h2>
          <button type="button" className="dialog-close" aria-label={t('Close chat')} onClick={() => hideChat(true)}>
            <X size={21} aria-hidden="true" />
          </button>
        </div>

        <div className="club-chat-transcript" ref={transcript}>
          <p className="club-chat-answer">{t(getChatTopic('greeting').answer)}</p>
          <div className="club-chat-suggestions" role="group" aria-label={t('Suggested questions')}>
            {suggestions.map(({ question, topic }) => (
              <button type="button" key={topic} onClick={() => ask(t(question), { topic, language })}>
                {t(question)}
              </button>
            ))}
          </div>
          <div role="log" aria-label={t('Conversation')}>
            {turns.map(({ question, topic, language: replyLanguage, day, months }, index) => {
              const { answer, action } = getChatTopic(topic);
              const values: Record<string, string | number> = { phone: CLUB_PHONE };
              if (day) values.day = translate(replyLanguage, day);
              if (months || topic === 'pricing') {
                const { format } = new Intl.NumberFormat(replyLanguage);
                Object.assign(values, months
                  ? { months, price: format(membershipPrices[months]) }
                  : { one: format(membershipPrices[1]), three: format(membershipPrices[3]), six: format(membershipPrices[6]) });
              }
              const sessions = day && day !== 'Sun' ? WEEKLY_SCHEDULE[day] : null;
              return (
                <div key={index} className="club-chat-turn" lang={replyLanguage}>
                  <p className="club-chat-question">
                    <span className="sr-only">{translate(replyLanguage, 'You')} </span>
                    {question}
                  </p>
                  <div className="club-chat-answer">
                    <span className="sr-only">Silver Harmony </span>
                    <p>{translate(replyLanguage, answer, values)}</p>
                    {topic === 'sunday' && (
                      <p className="mt-2">{translate(replyLanguage, 'Open daily, 7:30 AM – 8:00 PM')}</p>
                    )}
                    {sessions && (
                      <ul className="mt-2 list-disc space-y-1 ps-5">
                        {sessions.map(({ id, time, title }) => (
                          <li key={id}>{formatClubTime(time, replyLanguage)} · {translate(replyLanguage, title)}</li>
                        ))}
                      </ul>
                    )}
                    {action && (
                      <button
                        type="button"
                        className="text-link"
                        onClick={() => {
                          hideChat(false);
                          if (action.type === 'calendar') onViewSchedule(day);
                          else onInquiry(action.interest);
                        }}
                      >
                        {translate(replyLanguage, action.type === 'calendar' ? 'View the weekly schedule' : action.label)}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <form className="club-chat-compose" onSubmit={handleSubmit}>
          <label className="sr-only" htmlFor="club-chat-question">{t('Your question')}</label>
          <input
            id="club-chat-question"
            ref={input}
            type="text"
            value={draft}
            maxLength={300}
            autoComplete="off"
            placeholder={t('Type a question')}
            onChange={(event) => setDraft(event.target.value)}
          />
          <button type="submit" className="button-primary" disabled={!draft.trim()}>{t('Send')}</button>
        </form>
      </section>
    </div>
  );
}
