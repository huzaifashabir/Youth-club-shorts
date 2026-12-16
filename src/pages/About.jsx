import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SourcesSection from '../components/SourcesSection.jsx';
import Disclaimer from '../components/Disclaimer.jsx';
import { facebookGroups, whatsappGroups } from '../data/groups.js';
import { ORIGINAL_URDU_MESSAGE } from '../data/translations.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import useMeta from '../utils/useMeta.js';

function Block({ title, children, id }) {
  return (
    <section className="ab" aria-labelledby={id}>
      <div className="container ab__grid">
        <h2 id={id} className="ab__title">{title}</h2>
        <div className="ab__body">{children}</div>
      </div>
    </section>
  );
}

export default function About() {
  const { t } = useLanguage();
  useMeta(t('meta.about.title'), t('meta.about.desc'));
  const welfare = t('about.welfare.items');

  return (
    <>
      <header className="about-hero">
        <div className="container">
          <p className="eyebrow">{t('about.eyebrow')}</p>
          <h1>{t('about.title')}</h1>
          <p className="about-hero__lead">{t('about.intro')}</p>
        </div>
      </header>

      <Block id="story" title={t('about.story.title')}>
        <p>{t('about.story.p1')}</p>
        <p>{t('about.story.p2')}</p>
      </Block>

      <section className="why" aria-labelledby="why-h">
        <div className="container why__grid">
          <h2 id="why-h" className="ab__title">{t('about.why.title')}</h2>
          <div>
            <blockquote className="why__quote">{t('about.why.quote')}</blockquote>
            <p className="why__p">{t('about.why.p')}</p>
          </div>
        </div>
      </section>

      <Block id="inspiration" title={t('about.inspiration.title')}><p>{t('about.inspiration.p')}</p></Block>
      <SourcesSection />
      <Block id="purpose" title={t('about.purpose.title')}><p className="ab__big">{t('about.purpose.p')}</p></Block>

      <Block id="what" title={t('about.what.title')}>
        <ul className="ticks">{t('about.what.items').map((i) => <li key={i}>{i}</li>)}</ul>
      </Block>

      <Block id="community" title={t('about.community.title')}>
        <p>{t('about.community.p')}</p>
        <p className="ab__counts"><span dir="ltr"><strong>{facebookGroups.length}</strong> {t('common.facebook')}</span><span dir="ltr"><strong>{whatsappGroups.length}</strong> {t('common.whatsapp')}</span></p>
        <Link to="/community" className="btn btn--dark">{t('nav.community')} <ArrowRight size={18} aria-hidden="true" className="flip-rtl" /></Link>
      </Block>

      <Block id="welfare" title={t('about.welfare.title')}>
        <dl className="welfare">
          {welfare.map(([h, d]) => <div key={h}><dt>{h}</dt><dd>{d}</dd></div>)}
        </dl>
        <p className="ab__note">{t('about.welfare.note')}</p>
      </Block>

      <section className="message" aria-labelledby="msg-h">
        <div className="container">
          <h2 id="msg-h" className="message__title">{t('about.original.title')}</h2>
          <div className="message__grid">
            <figure className="message__card" lang="ur" dir="rtl">
              <figcaption>{t('about.original.urduLabel')}</figcaption>
              {ORIGINAL_URDU_MESSAGE.map((p, i) => <p key={i} className={i === 0 ? 'message__salaam' : ''}>{p}</p>)}
            </figure>
            <figure className="message__card" lang="en" dir="ltr">
              <figcaption>{t('about.original.translationLabel')}</figcaption>
              {t('about.original.translation').map((p, i) => <p key={i}>{p}</p>)}
            </figure>
          </div>
        </div>
      </section>

      <section className="aff" aria-labelledby="aff-h">
        <div className="container aff__grid">
          <div>
            <h2 id="aff-h">{t('about.disclaimerTitle')}</h2>
            <p className="aff__text">{t('common.disclaimerFull')}</p>
          </div>
          <div className="aff__not">
            <h3>{t('about.notTitle')}</h3>
            <ul>{t('about.notList').map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        </div>
      </section>
      <div className="strip"><div className="container"><Disclaimer variant="short" /></div></div>
    </>
  );
}
