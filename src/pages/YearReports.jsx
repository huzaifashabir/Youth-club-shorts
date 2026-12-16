import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import DonationStats from '../components/DonationStats.jsx';
import DonationGroupCta from '../components/DonationGroupCta.jsx';
import MonthlyReportCard from '../components/MonthlyReportCard.jsx';
import { getOverallTotals } from '../utils/accounting.js';
import { reportsForYear } from '../utils/reports.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import useMeta from '../utils/useMeta.js';

/** /transparency/<year>: every month of that year as cards. */
export default function YearReports() {
  const { year } = useParams();
  const { t } = useLanguage();
  const list = reportsForYear(year);
  useMeta(`${year} — ${t('meta.year.title')} — Youth Club Unofficial`, t('meta.year.desc'));

  if (list.length === 0) {
    return (
      <section className="section report-nf">
        <div className="container">
          <h1>{year}</h1>
          <p>{t('transparency.yearNotFound')}</p>
          <Link to="/transparency" className="btn btn--dark"><ArrowLeft size={18} aria-hidden="true" className="flip-rtl" /> {t('common.back')}</Link>
        </div>
      </section>
    );
  }
  const totals = getOverallTotals([...list].reverse());

  return (
    <>
      <PageHeader tone="dark" eyebrow={t('transparency.eyebrow')} title={String(year)} text={t('transparency.yearIntro', { year })}>
        <DonationStats totals={totals} tone="dark" />
      </PageHeader>
      <section className="section archive">
        <div className="container">
          <Link to="/transparency" className="yback"><ArrowLeft size={18} aria-hidden="true" className="flip-rtl" /> {t('common.back')}</Link>
          <div className="archive__grid">{list.map((r) => <MonthlyReportCard key={r.id} report={r} />)}</div>
        </div>
      </section>
      <DonationGroupCta />
    </>
  );
}
