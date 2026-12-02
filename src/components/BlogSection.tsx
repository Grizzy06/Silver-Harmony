import { useLanguage, type MessageKey } from '../i18n';
import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Square, Volume2 } from 'lucide-react';
import { BLOG_ARTICLES, PHOTO_ALT, type BlogArticle, type BlogCategory } from '../data/clubData';
import { ResilientImage } from './ResilientImage';

const categories: BlogCategory[] = ['All Articles', 'Healthy Aging', 'Nutrition & Tea', 'Club Life', 'Family Guides'];

type BlogSectionProps = { onOpenArticle: (articleId: string) => void } & (
  | { mode: 'preview'; onViewAllArticles: () => void }
  | { mode: 'full'; selectedArticleId: string | null; onCloseArticle: () => void; onBackHome: () => void }
);

function ArticleReader({ article, onBack }: { article: BlogArticle; onBack: () => void }) {
  const { language, t } = useLanguage();
  const [speaking, setSpeaking] = useState(false);
  const [speechNotice, setSpeechNotice] = useState<MessageKey | null>(null);

  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  function toggleNarration() {
    if (!window.speechSynthesis) {
      setSpeechNotice('This browser cannot read the article aloud.');
      return;
    }
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      setSpeechNotice('Stopped reading.');
      return;
    }

    const speech = new SpeechSynthesisUtterance(`${t(article.title)}. ${article.body.map((paragraph) => t(paragraph)).join(' ')}`);
    speech.lang = language === 'vi' ? 'vi-VN' : 'en';
    speech.rate = 0.92;
    speech.onend = () => { setSpeaking(false); setSpeechNotice('Finished reading.'); };
    speech.onerror = () => { setSpeaking(false); setSpeechNotice('Reading stopped.'); };
    setSpeaking(true);
    setSpeechNotice('Reading the article aloud.');
    window.speechSynthesis.speak(speech);
  }

  return (
    <article className="section-space reader">
      <button className="text-link mb-5" type="button" onClick={onBack}><ArrowLeft size={18} aria-hidden="true" /> {t("All articles")}</button>
      <p className="text-brick font-semibold mb-2">{t(article.category)}</p>
      <h1 tabIndex={-1} className="section-title">{t(article.title)}</h1>
      <div className="flex flex-wrap items-center justify-between gap-2 border-y border-rule py-3 my-5">
        <p>Silver Harmony</p>
        <button type="button" className="text-link" onClick={toggleNarration}>
          {speaking ? <Square size={18} aria-hidden="true" /> : <Volume2 size={20} aria-hidden="true" />}
          {t(speaking ? 'Stop reading' : 'Listen to article')}
        </button>
      </div>
      <p role="status" className={speechNotice ? 'text-base mb-3' : 'sr-only'}>{speechNotice && t(speechNotice)}</p>
      <ResilientImage src={article.image} alt={t(PHOTO_ALT[article.image])} className="w-full aspect-2/1 object-cover mb-6" loading="eager" />
      <div className="space-y-5 text-xl">
        {article.body.map((paragraph) => <p key={paragraph}>{t(paragraph)}</p>)}
      </div>
    </article>
  );
}

export function BlogSection(props: BlogSectionProps) {
  const { mode, onOpenArticle } = props;
  const { language, t } = useLanguage();
  const [category, setCategory] = useState<BlogCategory>('All Articles');
  if (props.mode === 'full') {
    const article = BLOG_ARTICLES.find((item) => item.id === props.selectedArticleId);
    if (article) return <ArticleReader key={`${language}:${article.id}`} article={article} onBack={props.onCloseArticle} />;
  }

  const Title = mode === 'full' ? 'h1' : 'h2';
  const visibleArticles = mode === 'preview' ? BLOG_ARTICLES.slice(0, 3) : BLOG_ARTICLES.filter((item) => category === 'All Articles' || item.category === category);

  return (
    <section id={mode === 'preview' ? 'blog-preview' : 'blog-page'} className="section-space bg-linen border-y border-rule" aria-labelledby="journal-title">
      <div className="site-container journal-layout">
        <div>
          {props.mode === 'full' && <button type="button" className="text-link mb-5" onClick={props.onBackHome}><ArrowLeft size={18} aria-hidden="true" /> {t("Home")}</button>}
          <Title id="journal-title" tabIndex={mode === 'full' ? -1 : undefined} className="section-title">{t("From the journal")}</Title>
          <p className="section-intro">{t("Short reads about activities, everyday connection, and planning a visit with family.")}</p>
          {props.mode === 'preview' && <button type="button" className="text-link" onClick={props.onViewAllArticles}>{t("View all articles")} <ArrowRight size={18} aria-hidden="true" /></button>}
        </div>
        <div>
          {mode === 'full' && (
            <div role="group" aria-label={t("Filter journal articles by topic")} className="flex flex-wrap gap-2 mb-5">
              {categories.map((option) => (
                <button key={option} type="button" aria-pressed={category === option} onClick={() => setCategory(option)} className="rounded px-3 min-h-11 border border-rule bg-paper font-semibold hover:bg-white-paper aria-pressed:bg-ink aria-pressed:text-paper">{t(option)}</button>
              ))}
            </div>
          )}
          <ul className="border-y border-rule divide-y divide-rule">
            {visibleArticles.map((item) => (
              <li key={item.id} className="journal-row">
                <ResilientImage src={item.image} alt="" className="w-full aspect-4/3 object-cover" />
                <div>
                  <p className="text-base text-brick font-semibold">{t(item.category)}</p>
                  <h3><button type="button" className="text-link text-left text-xl leading-tight" onClick={() => onOpenArticle(item.id)}>{t(item.title)}</button></h3>
                  <p className="text-muted">{t(item.excerpt)}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
