import PageHeader from '../components/PageHeader.jsx';
import DonationStats from '../components/DonationStats.jsx';
import YearCard from '../components/YearCard.jsx';
import ReportChart from '../components/ReportChart.jsx';
import DonationGroupCta from '../components/DonationGroupCta.jsx';
import { siteConfig } from '../data/siteConfig.js';
import { overallTotals, publishedChronological, validationIssues, yearSummaries } from '../utils/reports.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import useMeta from '../utils/useMeta.js';

export default function Transparency() {
  const { t } = useLanguage();
  useMeta(t('meta.transparency.title'), t('meta.transparency.desc'));

  return (
    <>
      <PageHeader tone="dark" eyebrow={t('transparency.eyebrow')} title={t('transparency.title')} text={t('transparency.text')}>
        <DonationStats totals={overallTotals} tone="dark" />
      </PageHeader>

      {import.meta.env.DEV && validationIssues.length > 0 && (
        <div className="container"><div className="issues" role="alert">
          <h2>{t('transparency.issuesTitle')}</h2>
          <ul>{validationIssues.map((i, k) => <li key={k} className={`issues__${i.level}`}><strong>{i.level}</strong> {i.id}: {i.message}</li>)}</ul>
        </div></div>
      )}

      <section className="section archive">
        <div className="container">
          <div className="archive__bar">
            <div><h2>{t('transparency.yearsTitle')}</h2><p className="archive__since">{t('transparency.yearsText')}</p><p className="archive__since">{t('transparency.since')}</p></div>
          </div>
          {yearSummaries.length === 0 ? <p className="empty">{t('common.noReports')}</p> : (
            <div className="years-grid">{yearSummaries.map((s) => <YearCard key={s.year} summary={s} />)}</div>
          )}
        </div>
      </section>

      <DonationGroupCta />

      {publishedChronological.length >= siteConfig.chartMinReports && (
        <section className="section chart-sec"><div className="container"><ReportChart reports={publishedChronological} /></div></section>
      )}

      <section className="section how">
        <div className="container how__grid">
          <h2>{t('transparency.howTitle')}</h2>
          <dl className="how__list">
            {t('transparency.how').map(([h, d]) => <div key={h}><dt>{h}</dt><dd>{d}</dd></div>)}
          </dl>
        </div>
      </section>
    </>
  );
}
