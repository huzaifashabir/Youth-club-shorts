import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext.jsx';
import useMeta from '../utils/useMeta.js';

export default function NotFound() {
  const { t } = useLanguage();
  useMeta(t('meta.notFound.title'), t('meta.notFound.desc'));
  return (
    <section className="nf">
      <div className="container">
        <p className="nf__code" aria-hidden="true">404</p>
        <h1>{t('notFound.title')}</h1>
        <p>{t('notFound.text')}</p>
        <Link to="/" className="btn btn--lime btn--lg">{t('notFound.cta')}</Link>
      </div>
    </section>
  );
}
