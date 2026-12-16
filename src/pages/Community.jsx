import PageHeader from '../components/PageHeader.jsx';
import SocialGroupCard from '../components/SocialGroupCard.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import Disclaimer from '../components/Disclaimer.jsx';
import { siteUrl } from '../data/siteConfig.js';
import { Share2 } from 'lucide-react';
import { facebookGroups, whatsappGroups } from '../data/groups.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import useMeta from '../utils/useMeta.js';

export default function Community() {
  const { t } = useLanguage();
  useMeta(t('meta.community.title'), t('meta.community.desc'));
  return (
    <>
      <PageHeader eyebrow={t('community.eyebrow')} title={t('community.title')} text={t('community.text')} />
      <section className="section comm comm--fb" aria-labelledby="fb-h">
        <div className="container">
          <SectionHeading id="fb-h" eyebrow={t('common.facebook')} title={t('community.fbTitle')} text={t('community.fbText')} />
          <div className="comm__list comm__list--two">
            {facebookGroups.map((g) => <SocialGroupCard key={g.id} group={g} type="facebook" />)}
          </div>
        </div>
      </section>
      <section className="section comm comm--wa" aria-labelledby="wa-h">
        <div className="container">
          <SectionHeading id="wa-h" eyebrow={t('common.whatsapp')} title={t('community.waTitle')} text={t('community.waText')} />
          <p className="comm__same">{t('community.sameContent')}</p>
          <div className="comm__list">
            {whatsappGroups.map((g) => <SocialGroupCard key={g.id} group={g} type="whatsapp" />)}
          </div>
          <div className="invite">
            <div><h3>{t('community.inviteTitle')}</h3><p>{t('community.inviteText')}</p></div>
            <a className="btn btn--lime" href={`https://wa.me/?text=${encodeURIComponent(`${t('community.inviteMsg')} ${siteUrl()}/community`)}`} target="_blank" rel="noopener noreferrer"><Share2 size={18} aria-hidden="true" />{t('community.inviteBtn')}</a>
          </div>
          <p className="comm__note">{t('community.note')}</p>
        </div>
      </section>
      <div className="strip"><div className="container"><Disclaimer variant="short" /></div></div>
    </>
  );
}
