import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { formatPKR } from '../utils/accounting.js';
import { useLanguage } from '../context/LanguageContext.jsx';

/** Summary card for one year; opens /transparency/<year> with every month of that year. */
export default function YearCard({ summary }) {
  const { t } = useLanguage();
  const { year, count, spent, cases, left, leftMonth } = summary;
  return (
    <article className="ycard">
      <h3 className="ycard__year">{year}</h3>
      <dl className="ycard__rows">
        <div><dt>{t('st.spent')}</dt><dd dir="ltr">{formatPKR(spent)}</dd></div>
        <div><dt>{t('st.cases')}</dt><dd>{cases}</dd></div>
        <div><dt>{t('st.months')}</dt><dd>{count}</dd></div>
        <div><dt>{t('rep.left')}<small>{t('rep.afterMonth', { month: t(`months.${leftMonth}`) })}</small></dt><dd dir="ltr">{formatPKR(left)}</dd></div>
      </dl>
      <Link to={`/transparency/${year}`} className="btn btn--lime" aria-label={t('transparency.viewYear', { year })}>
        {t('transparency.viewYear', { year })} <ArrowRight size={18} aria-hidden="true" className="flip-rtl" />
      </Link>
    </article>
  );
}
