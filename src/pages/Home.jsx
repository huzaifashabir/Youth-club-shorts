import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, HandHeart } from 'lucide-react';
import Hero from '../components/Hero.jsx';
import Disclaimer from '../components/Disclaimer.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import DonationStats from '../components/DonationStats.jsx';
import { facebookGroups, whatsappGroups } from '../data/groups.js';
import { latestReport, overallTotals } from '../utils/reports.js';
import { formatPKR, periodLabel } from '../utils/accounting.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import useMeta from '../utils/useMeta.js';

export default function Home() {
  const { t } = useLanguage();
  useMeta(t('meta.home.title'), t('meta.home.desc'));
  const r = latestReport;
  const money = (n) => <span dir="ltr">{formatPKR(n)}</span>;

  return (
    <>
      <Hero />
      <div className="strip"><div className="container"><Disclaimer variant="short" /></div></div>

      <section className="flow" aria-labelledby="flow-h">
        <div className="container">
          <h2 id="flow-h" className="flow__title">{t('home.hero.cycleTitle')}</h2>
          <ol className="flow__list">
            {t('home.hero.steps').map((s, i) => (
              <li key={s.t}><span className="flow__n" aria-hidden="true">{i + 1}</span><div><h3>{s.t}</h3><p>{s.d}</p></div></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section intro">
        <div className="container intro__grid">
          <div>
            <p className="eyebrow">{t('home.intro.eyebrow')}</p>
            <h2 className="intro__title">{t('home.intro.title')}</h2>
          </div>
          <div className="intro__body">
            <p className="intro__lead">{t('home.intro.lead')}</p>
            <div className="intro__pair">
              <div><h3>{t('home.intro.p1t')}</h3><p>{t('home.intro.p1d')}</p></div>
              <div><h3>{t('home.intro.p2t')}</h3><p>{t('home.intro.p2d')}</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="mission" aria-labelledby="mission-h">
        <h2 id="mission-h" className="sr-only">{t('home.mission.eyebrow')}</h2>
        <div className="mission__block mission__block--dark">
          <div className="mission__inner">
            <BookOpen size={30} aria-hidden="true" />
            <h3>{t('home.mission.kTitle')}</h3>
            <ul>{t('home.mission.kItems').map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        </div>
        <div className="mission__block mission__block--lime">
          <div className="mission__inner">
            <HandHeart size={30} aria-hidden="true" />
            <h3>{t('home.mission.wTitle')}</h3>
            <ul>{t('home.mission.wItems').map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="section cpreview">
        <div className="container">
          <SectionHeading eyebrow={t('home.community.eyebrow')} title={t('home.community.title')} text={t('home.community.text')} />
          <div className="cpreview__cols">
            <div className="cpreview__col">
              <p className="cpreview__count" dir="ltr">{facebookGroups.length}</p>
              <h3>{t('home.community.fb')}</h3>
              <ul>{facebookGroups.map((g) => <li key={g.id}>{g.name}</li>)}</ul>
            </div>
            <div className="cpreview__col">
              <p className="cpreview__count" dir="ltr">{whatsappGroups.length}</p>
              <h3>{t('home.community.wa')}</h3>
              <ul>{whatsappGroups.map((g) => <li key={g.id}>{g.name}</li>)}</ul>
            </div>
          </div>
          <Link to="/community" className="btn btn--dark btn--lg">{t('home.community.cta')} <ArrowRight size={20} aria-hidden="true" className="flip-rtl" /></Link>
        </div>
      </section>

      <section className="section section--dark tpreview">
        <div className="container">
          <SectionHeading tone="dark" eyebrow={t('home.transparency.eyebrow')} title={t('home.transparency.title')} text={t('home.transparency.text')} />
          <DonationStats totals={overallTotals} tone="dark" />
          <Link to="/transparency" className="btn btn--lime btn--lg tpreview__cta">{t('home.transparency.cta')} <ArrowRight size={20} aria-hidden="true" className="flip-rtl" /></Link>
        </div>
      </section>

      <section className="section latest">
        <div className="container latest__grid">
          <SectionHeading eyebrow={t('home.latest.eyebrow')} title={t('home.latest.title')} />
          {r ? (
            <div className="latest__card">
              <div className="latest__head">
                <h3>{periodLabel(r, (m) => t(`months.${m}`))}</h3>
                {r.demo && <span className="tag tag--demo">{t('common.exampleData')}</span>}
              </div>
              <dl className="latest__rows">
                <div><dt>{t('rep.total')}</dt><dd>{money(r.total)}</dd></div>
                <div><dt>{t('rep.spent')}</dt><dd>{money(r.spend)}</dd></div>
                <div><dt>{t('rep.cases')}</dt><dd><span dir="ltr">{r.caseCount}</span></dd></div>
                <div className="latest__closing"><dt>{t('rep.left')}</dt><dd>{money(r.left)}</dd></div>
              </dl>
              <Link to={r.path} className="btn btn--dark">{t('common.viewReport')} <ArrowRight size={18} aria-hidden="true" className="flip-rtl" /></Link>
            </div>
          ) : (
            <p className="empty">{t('common.noReports')}</p>
          )}
        </div>
      </section>

      <section className="cta">
        <div className="container cta__inner">
          <h2>{t('home.cta.title')}</h2>
          <p>{t('home.cta.text')}</p>
          <div className="cta__actions">
            <Link to="/community" className="btn btn--dark btn--lg">{t('home.cta.cta1')}</Link>
            <Link to="/about" className="btn btn--outline btn--lg">{t('home.cta.cta2')}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
