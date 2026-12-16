import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Logo from './Logo.jsx';
import LanguageSwitcher from './LanguageSwitcher.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';

const links = [
  ['/', 'home'],
  ['/community', 'community'],
  ['/donations', 'donations'],
  ['/transparency', 'transparency'],
  ['/about', 'about'],
  ['/contact', 'contact'],
];

export default function Navbar() {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('no-scroll', open);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('no-scroll');
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header className={`navbar${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="container navbar__inner">
        <Logo onClick={() => setOpen(false)} />

        <nav className="navbar__links" id="site-menu" aria-label={t('nav.main')}>
          {links.map(([to, key]) => (
            <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `navlink${isActive ? ' is-active' : ''}`}>
              {t(`nav.${key}`)}
            </NavLink>
          ))}
          <Link to="/community" className="btn btn--lime btn--sm navbar__join">{t('nav.join')}</Link>
        </nav>

        <div className="navbar__tools">
          <LanguageSwitcher />
          <Link to="/community" className="btn btn--lime btn--sm navbar__join-desktop">{t('nav.join')}</Link>
          <button type="button" className="navbar__toggle" aria-expanded={open} aria-controls="site-menu" aria-label={open ? t('nav.close') : t('nav.menu')} onClick={() => setOpen((v) => !v)}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
}
