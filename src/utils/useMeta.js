import { useEffect } from 'react';
import { hasRealDomain, siteUrl } from '../data/siteConfig.js';

function setTag(selector, attr, value, create) {
  let el = document.head.querySelector(selector);
  if (!el && create) {
    el = document.createElement(create.tag);
    Object.entries(create.attrs).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.appendChild(el);
  }
  if (el) el.setAttribute(attr, value);
}

/** Sets the page title, description, Open Graph tags and (once a real domain is set) the canonical URL. */
export default function useMeta(title, description) {
  useEffect(() => {
    document.title = title;
    setTag('meta[name="description"]', 'content', description, { tag: 'meta', attrs: { name: 'description' } });
    setTag('meta[property="og:title"]', 'content', title, { tag: 'meta', attrs: { property: 'og:title' } });
    setTag('meta[property="og:description"]', 'content', description, { tag: 'meta', attrs: { property: 'og:description' } });
    if (hasRealDomain()) {
      const url = `${siteUrl()}${window.location.pathname}`;
      setTag('meta[property="og:url"]', 'content', url, { tag: 'meta', attrs: { property: 'og:url' } });
      setTag('link[rel="canonical"]', 'href', url, { tag: 'link', attrs: { rel: 'canonical' } });
    }
  }, [title, description]);
}
