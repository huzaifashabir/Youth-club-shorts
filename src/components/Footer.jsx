import { Link } from 'react-router-dom';
import Logo from './Logo.jsx';
import Disclaimer from './Disclaimer.jsx';
import { facebookGroups, whatsappGroups } from '../data/groups.js';
import { siteConfig, isPlaceholder, localPhone } from '../data/siteConfig.js';
import { useLanguage } from '../context/LanguageContext.jsx';

const nav = [['/', 'home'], ['/community', 'community'], ['/donations', 'donations'], ['/transparency', 'transparency'], ['/about', 'about'], ['/contact', 'contact']];

export default function Footer() {
  const { t } = useLanguage();
  const { whatsappNumbers, email } = siteConfig.contact;
  const numbers = whatsappNumbers.filter((n) => !isPlaceholder(n));
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo />
          <p>{t('footer.mission')}</p>
          <p className="footer__note">{t('footer.handled')}</p>
        </div>
        <nav aria-label={t('footer.explore')}>
          <h2 className="footer__h">{t('footer.explore')}</h2>
          <ul>{nav.map(([to, k]) => <li key={to}><Link to={to}>{t(`nav.${k}`)}</Link></li>)}</ul>
        </nav>
        <div>
          <h2 className="footer__h">{t('footer.groups')}</h2>
          <ul>
            {facebookGroups.map((g, i) => <li key={g.id}><a href={g.url} target="_blank" rel="noopener noreferrer">{t('common.facebook')} {i + 1}</a></li>)}
            {whatsappGroups.map((g, i) => <li key={g.id}><a href={g.url} target="_blank" rel="noopener noreferrer">{t('common.whatsapp')} {i + 1}</a></li>)}
          </ul>
        </div>
        <div>
          <h2 className="footer__h">{t('footer.contact')}</h2>
          <ul>
            {numbers.length === 0 && <li><span className="footer__muted">{t('common.whatsapp')}: {t('common.notAdded')}</span></li>}
            {numbers.map((n) => <li key={n}><a href={`https://wa.me/${n}`} target="_blank" rel="noopener noreferrer" dir="ltr">{t('common.whatsapp')} {localPhone(n)}</a></li>)}
            <li>{isPlaceholder(email) ? <span className="footer__muted">{t('contact.email')}: {t('common.notAdded')}</span> : <a href={`mailto:${email}`} dir="ltr">{email}</a>}</li>
          </ul>
        </div>
      </div>
      <div className="container footer__bottom">
        <Disclaimer variant="footer" />
        <p className="footer__copy">© {new Date().getFullYear()} {siteConfig.name}. {t('common.rights')}</p>
      </div>
    </footer>
  );
}
