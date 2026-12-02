import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Square,
  Volume2,
} from 'lucide-react';
import {
  BLOG_ARTICLES,
  BlogArticle,
  BlogCategory,
} from '../data/clubData';
import { ResilientImage } from './ResilientImage';

const BLOG_CATEGORIES: BlogCategory[] = [
  'All Articles',
  'Healthy Aging',
  'Nutrition & Tea',
  'Member Stories',
  'Family Guides',
];

interface BlogSectionProps {
  mode: 'preview' | 'full';
  selectedArticleId: string | null;
  onOpenArticle: (articleId: string) => void;
  onCloseArticle: () => void;
  onViewAllArticles?: () => void;
  onBackHome?: () => void;
}

export const BlogSection: React.FC<BlogSectionProps> = ({
  mode,
  selectedArticleId,
  onOpenArticle,
  onCloseArticle,
  onViewAllArticles,
  onBackHome,
}) => {
  const [activeCategory, setActiveCategory] = useState<BlogCategory>('All Articles');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechNotice, setSpeechNotice] = useState<string | null>(null);

  const activeArticle: BlogArticle | null = useMemo(
    () => BLOG_ARTICLES.find((a) => a.id === selectedArticleId) || null,
    [selectedArticleId]
  );

  const visibleArticles = useMemo(() => {
    if (mode === 'preview') return BLOG_ARTICLES.slice(0, 3);
    if (activeCategory === 'All Articles') return BLOG_ARTICLES;
    return BLOG_ARTICLES.filter((article) => article.category === activeCategory);
  }, [mode, activeCategory]);

  // Stop narration cleanly on article switch or unmount
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [selectedArticleId]);

  const stopNarration = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  const toggleNarration = (article: BlogArticle) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSpeechNotice('Audio narration is not supported in this browser.');
      return;
    }

    if (isSpeaking) {
      stopNarration();
      setSpeechNotice('Audio narration stopped.');
      return;
    }

    window.speechSynthesis.cancel();
    const fullText = `${article.title}. By ${article.author.name}. ${article.body.join(' ')}`;
    const utterance = new SpeechSynthesisUtterance(fullText);
    utterance.rate = 0.92; // Gentle, calm reading pace for older adults
    utterance.pitch = 1;
    utterance.onend = () => {
      setIsSpeaking(false);
      setSpeechNotice('Finished reading article aloud.');
    };
    utterance.onerror = () => {
      setIsSpeaking(false);
      setSpeechNotice('Audio narration stopped.');
    };

    setSpeechNotice('Reading aloud at a gentle pace...');
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  // Dedicated Single-Column Article Reader Mode (20px comfortable reading typography)
  if (mode === 'full' && activeArticle) {
    return (
      <article className="pt-32 pb-24 min-h-screen bg-[#F6F1E7]">
        <div className="max-w-[780px] mx-auto px-5 sm:px-8">
          <button
            type="button"
            onClick={() => {
              stopNarration();
              onCloseArticle();
            }}
            className="inline-flex items-center gap-2.5 text-base font-semibold text-[#583A21] hover:text-[#C58E2B] mb-8 py-2 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to All Articles</span>
          </button>

          {/* Clean unboxed editorial metadata */}
          <p className="text-base text-[#735237] mb-4">
            <span className="font-semibold text-[#C58E2B]">{activeArticle.category}</span>
            <span className="mx-2.5" aria-hidden="true">·</span>
            <span>{activeArticle.date}</span>
            <span className="mx-2.5" aria-hidden="true">·</span>
            <span>{activeArticle.readTime}</span>
          </p>

          <h1
            className="font-serif font-medium text-[#583A21] leading-[1.12] mb-7"
            style={{ fontSize: 'clamp(2.2rem, 4vw, 3.4rem)' }}
          >
            {activeArticle.title}
          </h1>

          {/* Listen to Article Audio-Narration Bar */}
          <div className="rounded-2xl bg-[#FBF8F2] border border-[#E2C799] p-5 mb-9 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-base font-semibold text-[#583A21]">
                {activeArticle.author.name}
              </p>
              <p className="text-sm text-[#735237]">
                {activeArticle.author.role}
              </p>
            </div>

            <button
              type="button"
              onClick={() => toggleNarration(activeArticle)}
              className={`inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-full text-base font-semibold whitespace-nowrap shrink-0 min-h-[48px] transition-colors ${
                isSpeaking
                  ? 'bg-[#583A21] text-[#F6F1E7]'
                  : 'bg-[#C58E2B] hover:bg-[#B07B1E] text-[#F6F1E7]'
              }`}
            >
              {isSpeaking ? (
                <>
                  <Square className="w-4 h-4 fill-current" />
                  <span>Stop Listening</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-5 h-5" />
                  <span>Listen to Article</span>
                </>
              )}
            </button>
          </div>

          {speechNotice && (
            <p aria-live="polite" className="text-sm text-[#735237] -mt-5 mb-7">
              {speechNotice}
            </p>
          )}

          {/* Hero Article Image */}
          <div className="aspect-16/10 w-full rounded-3xl overflow-hidden border border-[#E2C799] mb-10 bg-[#EDE3D2]">
            <ResilientImage
              src={activeArticle.image}
              alt={activeArticle.title}
              fallbackTitle={activeArticle.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* 20px Single-Column Reading Body */}
          <div className="space-y-7 text-[20px] leading-[1.8] text-[#583A21]">
            {activeArticle.body.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {/* Author Bio Card */}
          <div className="mt-14 pt-8 border-t border-[#E2C799]">
            <div className="rounded-3xl bg-[#EDE3D2]/65 border border-[#E2C799] p-7 sm:p-8">
              <p className="text-sm font-semibold text-[#C58E2B] mb-1.5">
                About the Author
              </p>
              <h2 className="font-serif text-2xl font-semibold text-[#583A21] mb-1">
                {activeArticle.author.name}
              </h2>
              <p className="text-sm text-[#735237] mb-3">
                {activeArticle.author.role}
              </p>
              <p className="text-base text-[#583A21]/90 leading-relaxed">
                {activeArticle.author.bio}
              </p>
            </div>
          </div>
        </div>
      </article>
    );
  }

  // Homepage 3-Article Preview OR Dedicated Blog Index Page
  return (
    <section
      id={mode === 'preview' ? 'blog-preview' : 'blog-page'}
      className={`${
        mode === 'full' ? 'pt-32 pb-24 min-h-screen bg-[#F6F1E7]' : 'py-20 lg:py-28 bg-[#EDE3D2]/55 border-t border-[#E2C799]/80'
      }`}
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

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm sm:text-base font-medium text-[#C58E2B] tracking-wide mb-3">
              The Silver Harmony Journal
            </p>
            <h2
              className="font-serif font-medium text-[#583A21] leading-[1.12]"
              style={{ fontSize: 'clamp(2.1rem, 3.6vw, 3.35rem)' }}
            >
              Stories, Tea Rituals &amp; Guides for Graceful Aging
            </h2>
          </div>

          {mode === 'preview' && onViewAllArticles && (
            <button
              type="button"
              onClick={onViewAllArticles}
              className="inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#C58E2B] hover:bg-[#B07B1E] text-[#F6F1E7] text-base font-semibold whitespace-nowrap shrink-0 self-start lg:self-end min-h-[50px] transition-colors"
            >
              <span>View All Articles</span>
              <span className="w-9 h-9 rounded-full bg-[#583A21] text-[#F6F1E7] flex items-center justify-center">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </button>
          )}
        </div>

        {/* Category Filter Tabs (Full Blog Page) */}
        {mode === 'full' && (
          <div
            role="tablist"
            aria-label="Filter journal articles by topic"
            className="flex flex-wrap items-center gap-3 mb-12"
          >
            {BLOG_CATEGORIES.map((category) => {
              const selected = category === activeCategory;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(category)}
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
        )}

        {/* Editorial Article Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleArticles.map((article) => (
            <article
              key={article.id}
              onClick={() => onOpenArticle(article.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onOpenArticle(article.id);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Read article: ${article.title}`}
              className="group cursor-pointer rounded-3xl bg-[#FBF8F2] border border-[#E2C799] overflow-hidden flex flex-col transition-all duration-200 hover:border-[#C58E2B] hover:shadow-[0_14px_34px_rgba(88,58,33,0.08)]"
            >
              <div className="aspect-4/3 w-full overflow-hidden bg-[#EDE3D2]">
                <ResilientImage
                  src={article.image}
                  alt={article.title}
                  fallbackTitle={article.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-7 flex flex-col flex-1">
                <p className="text-sm text-[#735237] mb-3">
                  <span className="font-semibold text-[#C58E2B]">
                    {article.category}
                  </span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </p>

                <h3 className="font-serif text-2xl sm:text-[1.7rem] font-medium text-[#583A21] leading-snug mb-3 group-hover:text-[#C58E2B] transition-colors">
                  {article.title}
                </h3>

                <p className="text-base text-[#735237] leading-relaxed mb-6 flex-1">
                  {article.excerpt}
                </p>

                <div className="pt-4 border-t border-[#E2C799]/70 flex items-center justify-between text-base font-semibold text-[#583A21]">
                  <span className="inline-flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#C58E2B]" />
                    Read &amp; Listen
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-[#C58E2B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
