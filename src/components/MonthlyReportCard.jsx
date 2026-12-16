import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import CaseList from './CaseList.jsx';
import { formatPKR, periodLabel } from '../utils/accounting.js';
import { useLanguage } from '../context/LanguageContext.jsx';

/** A whole month at a glance: Total / Spent / Left, then every case as its own row. */
export default function MonthlyReportCard({ report }) {
  const { t } = useLanguage();
  const label = periodLabel(report, (m) => t(`months.${m}`));
  const n = report.caseCount;
  return (
    <article className="rcard">
      <header className="rcard__head">
        <h3 className="rcard__month">{label}</h3>
        <span className="rcard__count">{n === 1 ? t('rep.oneCase') : t('rep.nCases', { n })}</span>
      </header>
      <dl className="trio">
        <div><dt>{t('rep.total')}</dt><dd dir="ltr">{formatPKR(report.total)}</dd></div>
        <div><dt>{t('rep.spent')}</dt><dd dir="ltr">{formatPKR(report.spend)}</dd></div>
        <div className="trio__left"><dt>{t('rep.left')}</dt><dd dir="ltr">{formatPKR(report.left)}</dd></div>
      </dl>
      {n > 0 ? <CaseList cases={report.cases} /> : <p className="rcard__none">{t('rep.noSpend')}</p>}
      {report.note && <p className="rcard__note" dir="auto">{report.note}</p>}
      <Link to={report.path} className="btn btn--outline btn--sm" aria-label={`${t('rep.viewMonth')}: ${label}`}>
        {t('rep.viewMonth')} <ArrowRight size={18} aria-hidden="true" className="flip-rtl" />
      </Link>
    </article>
  );
}
