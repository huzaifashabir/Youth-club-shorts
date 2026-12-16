import { Info } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';

/** variant: "short" (strip), "full" (block), "footer" (compact on dark) */
export default function Disclaimer({ variant = 'short' }) {
  const { t } = useLanguage();
  return (
    <aside className={`disclaimer disclaimer--${variant}`} aria-label={t('common.disclaimerTitle')}>
      <Info size={18} aria-hidden="true" />
      <p>{variant === 'short' ? t('common.disclaimerShort') : t('common.disclaimerFull')}</p>
    </aside>
  );
}
