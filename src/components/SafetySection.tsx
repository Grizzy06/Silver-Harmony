import { useLanguage } from '../i18n';
import { SAFETY_STANDARDS } from '../data/clubData';

export function SafetySection() {
  const { t } = useLanguage();
  return (
    <section id="safety" className="section-space safety-section" aria-labelledby="safety-title">
      <div className="site-container split-section">
        <div>
          <h2 id="safety-title" className="section-title">{t("A comfortable visit starts with the details.")}</h2>
          <p className="section-intro">{t("Talk with us before you visit about mobility needs, activity support, and what helps you feel comfortable.")}</p>
          <a className="text-link" href="#inquiry">{t("Ask about accessibility")}</a>
        </div>
        <dl className="standards-list">
          {SAFETY_STANDARDS.map((standard) => (
            <div key={standard.id}>
              <dt>{t(standard.title)}</dt>
              <dd>{t(standard.description)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
