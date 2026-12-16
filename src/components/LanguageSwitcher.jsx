import { useLanguage } from '../context/LanguageContext.jsx';

export default function LanguageSwitcher() {
  const { lang, setLang, t } = useLanguage();
  return (
    <div className="lang" role="group" aria-label={t('nav.language')}>
      <button type="button" className={lang === 'en' ? 'is-active' : ''} aria-pressed={lang === 'en'} onClick={() => setLang('en')} lang="en">EN</button>
      <button type="button" className={lang === 'ur' ? 'is-active' : ''} aria-pressed={lang === 'ur'} onClick={() => setLang('ur')} lang="ur">اردو</button>
    </div>
  );
}
