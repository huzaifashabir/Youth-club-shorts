import { ArrowUpRight } from 'lucide-react';
import { officialSources } from '../data/officialSources.js';
import { useLanguage } from '../context/LanguageContext.jsx';

export default function SourcesSection() {
  const { t } = useLanguage();
  if (!officialSources.length) return null;
  return (
    <section className="ab" aria-labelledby="src-h">
      <div className="container ab__grid">
        <h2 id="src-h" className="ab__title">{t('sources.title')}</h2>
        <div className="ab__body">
          <p>{t('sources.text')}</p>
          <ul className="sources">
            {officialSources.map((s) => (
              <li key={s.id}>
                <a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}<ArrowUpRight size={18} aria-hidden="true" className="flip-rtl" /></a>
                {(/REPLACE/i.test(s.url) || /REPLACE/i.test(s.label)) && <span className="tag tag--demo">{t('common.placeholder')}</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
