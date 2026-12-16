import { ArrowUpRight, Images } from 'lucide-react';
import { donationGroup } from '../data/groups.js';
import { useLanguage } from '../context/LanguageContext.jsx';

/** "Join the donation group" box. The link comes from donationGroup.url in src/data/groups.js. */
export default function DonationGroupCta() {
  const { t } = useLanguage();
  const placeholder = /REPLACE/i.test(donationGroup.url);
  return (
    <section className="dgroup" aria-labelledby="dgroup-h">
      <div className="container dgroup__inner">
        <Images size={30} aria-hidden="true" />
        <div>
          <h2 id="dgroup-h">{t('dgroup.title')}</h2>
          <p>{t('dgroup.text')}</p>
          {placeholder && <p className="dgroup__flag"><span className="tag tag--demo">{t('common.placeholder')}</span> {t('dgroup.placeholder')}</p>}
        </div>
        <a className="btn btn--lime btn--lg" href={donationGroup.url} target="_blank" rel="noopener noreferrer">
          {t('dgroup.btn')} <ArrowUpRight size={20} aria-hidden="true" className="flip-rtl" />
        </a>
      </div>
    </section>
  );
}
