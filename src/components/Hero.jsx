import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { latestReport } from '../utils/reports.js';
import { formatPKR, periodLabel } from '../utils/accounting.js';

/** Original arch + eight-point-star artwork (no external imagery). */
function ArchArt() {
  return (
    <svg className="hero__art" viewBox="0 0 360 440" role="img" aria-label="" focusable="false" aria-hidden="true">
      <path d="M40 440V190a140 140 0 0 1 280 0v250z" fill="none" stroke="#D7F05B" strokeOpacity=".35" strokeWidth="2" transform="translate(18 -14)" />
      <path d="M20 440V180a160 160 0 0 1 320 0v260z" fill="#D7F05B" />
      <path d="M50 440V182a130 130 0 0 1 260 0v258z" fill="none" stroke="#102F2B" strokeWidth="2" />
      <path d="M80 440V184a100 100 0 0 1 200 0v256z" fill="none" stroke="#102F2B" strokeWidth="2" />
      <g fill="none" stroke="#102F2B" strokeWidth="3" transform="translate(180 200)">
        <rect x="-52" y="-52" width="104" height="104" />
        <rect x="-52" y="-52" width="104" height="104" transform="rotate(45)" />
        <rect x="-24" y="-24" width="48" height="48" fill="#102F2B" stroke="none" transform="rotate(45)" />
      </g>
    </svg>
  );
}

/** Shown instead of the artwork once a real (non-example) report exists. */
function HeroReportCard({ r }) {
  const { t } = useLanguage();
  return (
    <aside className="hcard" aria-label={t('heroCard.label')}>
      <p className="hcard__label">{t('heroCard.label')}</p>
      <h2 className="hcard__month">{periodLabel(r, (m) => t(`months.${m}`))}</h2>
      <p className="hcard__k">{t('rep.spent')}</p>
      <p className="hcard__v" dir="ltr">{formatPKR(r.spend)}</p>
      <dl className="hcard__rows">
        <div><dt>{t('rep.total')}</dt><dd dir="ltr">{formatPKR(r.total)}</dd></div>
        <div><dt>{t('rep.left')}</dt><dd dir="ltr">{formatPKR(r.left)}</dd></div>
        <div><dt>{t('rep.cases')}</dt><dd>{r.caseCount}</dd></div>
      </dl>
      <Link to={r.path} className="btn btn--lime btn--sm">{t('heroCard.open')} <ArrowRight size={18} aria-hidden="true" className="flip-rtl" /></Link>
    </aside>
  );
}

export default function Hero() {
  const { t } = useLanguage();
  return (
    <section className="hero">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="hero__label"><span aria-hidden="true" className="hero__dot" />{t('home.hero.label')}</p>
          <h1 className="hero__title">
            <span>{t('home.hero.title1')}</span>
            <span className="hero__title2">{t('home.hero.title2')}</span>
          </h1>
          <p className="hero__text">{t('home.hero.text')}</p>
          <div className="hero__actions">
            <Link to="/community" className="btn btn--lime btn--lg">{t('home.hero.cta1')} <ArrowRight size={20} aria-hidden="true" className="flip-rtl" /></Link>
            <Link to="/transparency" className="btn btn--ghost btn--lg">{t('home.hero.cta2')}</Link>
          </div>
        </div>
        <div className="hero__visual">{latestReport && !latestReport.demo ? <HeroReportCard r={latestReport} /> : <ArchArt />}</div>
      </div>
    </section>
  );
}
