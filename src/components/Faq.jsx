import { faq } from '../data/faq.js';
import { useLanguage } from '../context/LanguageContext.jsx';

export default function Faq() {
  const { t, lang } = useLanguage();
  return (
    <section className="section faq" aria-labelledby="faq-h">
      <div className="container faq__grid">
        <h2 id="faq-h">{t('faqs.title')}</h2>
        <div className="faq__list">
          {faq.map((item) => (
            <details key={item.id}>
              <summary>{item.q[lang] || item.q.en}</summary>
              {item.pending ? (
                <p><span className="tag tag--demo">{t('common.placeholder')}</span> {t('faqs.pending')}</p>
              ) : (
                <p>{item.a[lang] || item.a.en}</p>
              )}
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
