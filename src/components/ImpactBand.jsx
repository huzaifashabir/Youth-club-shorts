import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { overallTotals } from '../utils/reports.js';
import { formatPKR } from '../utils/accounting.js';
import { useLanguage } from '../context/LanguageContext.jsx';

/** Live "what has been spent" figures for the Donations page (calculated from the reports). */
export default function ImpactBand() {
  const { t } = useLanguage();
  if (overallTotals.count === 0) return null;
  return (
    <section className="impact" aria-labelledby="impact-h">
      <div className="container impact__inner">
        <div className="impact__copy">
          <p className="eyebrow">{t('impact.eyebrow')}</p>
          <h2 id="impact-h">{t('impact.title')}</h2>
          <p>{t('impact.text')}</p>
        </div>
        <dl className="impact__nums">
          <div><dt>{t('st.spent')}</dt><dd dir="ltr">{formatPKR(overallTotals.totalSpent)}</dd></div>
          <div><dt>{t('st.cases')}</dt><dd>{overallTotals.cases}</dd></div>
          <div><dt>{t('st.months')}</dt><dd>{overallTotals.count}</dd></div>
        </dl>
        <Link to="/transparency" className="btn btn--dark">{t('impact.cta')} <ArrowRight size={18} aria-hidden="true" className="flip-rtl" /></Link>
      </div>
    </section>
  );
}
