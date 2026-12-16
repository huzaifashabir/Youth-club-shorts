import { ArrowUpRight, Mail } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import Disclaimer from '../components/Disclaimer.jsx';
import { FacebookIcon, WhatsAppIcon } from '../components/BrandIcons.jsx';
import { facebookGroups } from '../data/groups.js';
import { siteConfig, isPlaceholder, localPhone } from '../data/siteConfig.js';
import { useLanguage } from '../context/LanguageContext.jsx';
import useMeta from '../utils/useMeta.js';

export default function Contact() {
  const { t } = useLanguage();
  useMeta(t('meta.contact.title'), t('meta.contact.desc'));
  const { whatsappNumbers, email } = siteConfig.contact;
  const numbers = whatsappNumbers.filter((n) => !isPlaceholder(n));
  const mailOk = !isPlaceholder(email);

  return (
    <>
      <PageHeader eyebrow={t('contact.eyebrow')} title={t('contact.title')} text={t('contact.text')} />
      <section className="section contact">
        <div className="container contact__list">
          <div className="crow crow--wa">
            <WhatsAppIcon size={28} />
            <div className="crow__body">
              <h2>{t('contact.whatsapp')}</h2>
              {numbers.length === 0 ? <p className="crow__ph">{t('common.notAdded')}</p> : (
                <ul className="crow__numbers">
                  {numbers.map((n) => (
                    <li key={n}>
                      <span dir="ltr">{localPhone(n)}</span>
                      <a className="btn btn--wa btn--sm" href={`https://wa.me/${n}`} target="_blank" rel="noopener noreferrer" aria-label={`${t('contact.open')} ${localPhone(n)}`}>{t('contact.open')} <ArrowUpRight size={18} aria-hidden="true" className="flip-rtl" /></a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
          <div className="crow crow--mail">
            <Mail size={28} aria-hidden="true" />
            <div className="crow__body"><h2>{t('contact.email')}</h2>{mailOk ? <p dir="ltr">{email}</p> : <p className="crow__ph">{t('common.notAdded')}</p>}</div>
            {mailOk ? <a className="btn btn--dark" href={`mailto:${email}`}>{t('contact.write')} <ArrowUpRight size={18} aria-hidden="true" className="flip-rtl" /></a> : <span className="tag tag--demo">{t('common.placeholder')}</span>}
          </div>
          <div className="crow crow--fb">
            <FacebookIcon size={28} />
            <div className="crow__body">
              <h2>{t('contact.facebook')}</h2>
              <ul>{facebookGroups.map((g) => <li key={g.id}><a href={g.url} target="_blank" rel="noopener noreferrer">{g.name} <span className="crow__sub">({g.description})</span></a></li>)}</ul>
            </div>
          </div>
        </div>
      </section>
      <div className="strip"><div className="container"><Disclaimer variant="short" /></div></div>
    </>
  );
}
