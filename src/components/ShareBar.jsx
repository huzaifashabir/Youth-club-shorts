import { Printer, Share2 } from 'lucide-react';
import { periodLabel } from '../utils/accounting.js';
import { siteUrl } from '../data/siteConfig.js';
import { useLanguage } from '../context/LanguageContext.jsx';

/** WhatsApp share + print/PDF for one report. */
export default function ShareBar({ report }) {
  const { t } = useLanguage();
  const url = `${siteUrl()}${report.path}`;
  const msg = `${t('share.reportMsg', { month: periodLabel(report, (m) => t(`months.${m}`)), year: '' })} ${url}`;
  return (
    <div className="sharebar">
      <a className="btn btn--lime btn--sm" href={`https://wa.me/?text=${encodeURIComponent(msg)}`} target="_blank" rel="noopener noreferrer"><Share2 size={18} aria-hidden="true" />{t('share.whatsapp')}</a>
      <button type="button" className="btn btn--ghost btn--sm" onClick={() => window.print()}><Printer size={18} aria-hidden="true" />{t('share.print')}</button>
    </div>
  );
}
