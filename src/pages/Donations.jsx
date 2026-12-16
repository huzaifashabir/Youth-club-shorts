import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, ShieldCheck } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import CopyButton from '../components/CopyButton.jsx';
import MoneyHandling from '../components/MoneyHandling.jsx';
import ImpactBand from '../components/ImpactBand.jsx';
import DonationGroupCta from '../components/DonationGroupCta.jsx';
import Faq from '../components/Faq.jsx';
import { donationSettings } from '../data/donationSettings.js';
import { siteConfig, isPlaceholder } from '../data/siteConfig.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import useMeta from '../utils/useMeta.js';

export default function Donations() {
  const { t } = useLanguage();
  useMeta(t('meta.donations.title'), t('meta.donations.desc'));
  const { method, accountName, mobileNumber, accountNote } = donationSettings;
  const wa = siteConfig.contact.whatsappNumbers.find((n) => !isPlaceholder(n));
  const anyPlaceholder = isPlaceholder(accountName) || isPlaceholder(mobileNumber);

  return (
    <>
      <PageHeader tone="dark" eyebrow={t('donations.eyebrow')} title={t('donations.title')} text={t('donations.text')} />

      <ImpactBand />

      <section className="section dn-account" aria-labelledby="ep-h">
        <div className="container">
          <div className="epcard">
            <div className="epcard__top">
              <h2 id="ep-h">{method} {t('donations.accountWord')}</h2>
              <p className="epcard__note">{t('donations.cardNote')}</p>
            </div>
            <ul className="epcard__rows">
              <li>
                <div className="epcard__val">
                  <span className="epcard__label">{t('donations.accountName')}</span>
                  <strong>{accountName}</strong>
                </div>
                <CopyButton value={accountName} label={t('donations.copyName')} />
              </li>
              <li>
                <div className="epcard__val">
                  <span className="epcard__label">{t('donations.mobile')}</span>
                  <strong className="epcard__number" dir="ltr">{mobileNumber}</strong>
                </div>
                <CopyButton value={mobileNumber} label={t('donations.copyNumber')} />
              </li>
              {accountNote && (
                <li className="epcard__extra"><div className="epcard__val"><span className="epcard__label">{t('donations.accountNoteLabel')}</span><strong>{accountNote}</strong></div></li>
              )}
            </ul>
            {anyPlaceholder && <p className="epcard__flag"><span className="tag tag--demo">{t('common.placeholder')}</span> {t('donations.placeholderNote')}</p>}
          </div>
        </div>
      </section>

      <section className="section dn-why">
        <div className="container">
          <ul className="dn-points dn-points--row">
            {t('donations.points').map(([h, d]) => <li key={h}><h3>{h}</h3><p>{d}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="section dn-steps">
        <div className="container dn-steps__grid">
          <h2>{t('donations.stepsTitle')}</h2>
          <ol className="steps">
            {t('donations.steps').map((s) => <li key={s}>{s}</li>)}
          </ol>
        </div>
      </section>

      <DonationGroupCta />

      <section className="dn-confirm" aria-labelledby="confirm-h">
        <div className="container dn-confirm__inner">
          <MessageCircle size={28} aria-hidden="true" />
          <div>
            <h2 id="confirm-h">{t('share.confirmTitle')}</h2>
            <p>{t('share.confirmText')}</p>
          </div>
          {wa ? (
            <a className="btn btn--wa" href={`https://wa.me/${wa}?text=${encodeURIComponent(t('share.confirmMsg'))}`} target="_blank" rel="noopener noreferrer">{t('share.confirmBtn')}</a>
          ) : (
            <span className="tag tag--demo">{t('share.confirmMissing')}</span>
          )}
        </div>
      </section>

      <MoneyHandling />

      <section className="dn-manual">
        <div className="container dn-manual__grid">
          <div className="dn-manual__box">
            <ShieldCheck size={28} aria-hidden="true" />
            <div>
              <h2>{t('donations.manualTitle')}</h2>
              <p>{t('donations.manualText')}</p>
            </div>
          </div>
          <div className="dn-after">
            <h2>{t('donations.afterTitle')}</h2>
            <p>{t('donations.afterText')}</p>
            <Link to="/transparency" className="btn btn--dark">{t('donations.afterCta')} <ArrowRight size={18} aria-hidden="true" className="flip-rtl" /></Link>
          </div>
        </div>
      </section>

      <Faq />
    </>
  );
}
