import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Route scrolling:
 *  - New page (link click): opens at the top instantly, with no visible "scroll up" animation.
 *  - Back / forward: restores the position you were at.
 *  - #anchor links: scroll smoothly to the section.
 */
export default function ScrollManager() {
  const { key, hash } = useLocation();
  const navType = useNavigationType();
  const positions = useRef(new Map());
  const currentKey = useRef(key);

  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => positions.current.set(currentKey.current, window.scrollY));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, []);

  useLayoutEffect(() => {
    currentKey.current = key;
    const saved = positions.current.get(key);

    if (navType === 'POP' && saved !== undefined) {
      // Pages load lazily, so retry briefly until the page is tall enough.
      let tries = 0;
      const attempt = () => {
        window.scrollTo({ top: saved, left: 0, behavior: 'instant' });
        if (Math.abs(window.scrollY - saved) > 2 && tries < 20) { tries += 1; setTimeout(attempt, 50); }
      };
      attempt();
      return;
    }
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) { el.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' }); return; }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [key, hash, navType]);

  return null;
}

/** Floating "back to top" button with a smooth scroll. Appears after scrolling down a screen or so. */
export function BackToTop() {
  const { t } = useLanguage();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <button
      type="button"
      className={`totop${show ? ' is-visible' : ''}`}
      aria-label={t('nav.top')}
      title={t('nav.top')}
      tabIndex={show ? 0 : -1}
      onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion() ? 'auto' : 'smooth' })}
    >
      <ArrowUp size={22} aria-hidden="true" />
    </button>
  );
}
