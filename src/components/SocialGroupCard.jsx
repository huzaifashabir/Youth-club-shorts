import { ArrowUpRight } from 'lucide-react';
import { FacebookIcon, WhatsAppIcon } from './BrandIcons.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

export default function SocialGroupCard({ group, type }) {
  const { t } = useLanguage();
  const isWa = type === 'whatsapp';
  const placeholder = /REPLACE/i.test(group.url) || /REPLACE/i.test(group.name);
  const Icon = isWa ? WhatsAppIcon : FacebookIcon;
  return (
    <article className={`group group--${type}`}>
      <div className="group__icon"><Icon size={26} /></div>
      <div className="group__body">
        <h3 className="group__name">{group.name}</h3>
        <p className="group__desc">{group.description}</p>
        {placeholder && <p className="group__flag">{t('common.placeholder')} · {t('community.placeholderNote')}</p>}
      </div>
      <a className={`btn ${isWa ? 'btn--wa' : 'btn--fb'}`} href={group.url} target="_blank" rel="noopener noreferrer" aria-label={`${t('common.joinGroup')}: ${group.name}`}>
        {t('common.joinGroup')}
        <ArrowUpRight size={18} aria-hidden="true" className="flip-rtl" />
      </a>
    </article>
  );
}
