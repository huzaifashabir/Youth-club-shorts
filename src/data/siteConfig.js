/**
 * Site-wide settings.
 * Anything that still contains "REPLACE" is shown on the site as a labelled placeholder.
 */
export const siteConfig = {
  name: 'Youth Club Unofficial',
  shortName: 'Youth Club Fan',

  // Final domain (no trailing slash). Set it when you have one: used for the sitemap, canonical
  // links and Open Graph tags. While it still says example.com those tags are left out
  // and shared links use the address the site is actually opened on.
  url: 'https://www.example.com',

  // Show the monthly chart once at least this many reports are published.
  chartMinReports: 3,

  // Urdu heading style: 'sans' (Noto Sans Arabic) or 'nastaliq' (Noto Nastaliq Urdu).
  urduHeadingFont: 'sans',

  // Optional image shown before the wordmark (e.g. '/logo.png' placed in /public).
  // Leave empty: this site must not use Youth Club's official logo unless they give written permission.
  logoImage: '',

  contact: {
    // WhatsApp numbers in international format, digits only (92 = Pakistan). The FIRST one is used
    // for the "Message us on WhatsApp" button on the Donations page.
    whatsappNumbers: ['923400407708', '923205723980'],
    email: 'huzaifashabirofficial@gmail.com',
  },
};

/** True when a value is empty or still a placeholder. */
export const isPlaceholder = (value) =>
  !value || /REPLACE/i.test(String(value)) || String(value).trim().startsWith('[');

/** True once a real domain has been set above. */
export const hasRealDomain = () => !/example\.com/i.test(siteConfig.url);

/** The site's public address: the configured domain, or (until one is set) where the site is open right now. */
export function siteUrl() {
  if (hasRealDomain()) return siteConfig.url.replace(/\/$/, '');
  return typeof window !== 'undefined' ? window.location.origin : '';
}

/** 923400407708 -> 03400407708 (local Pakistani format); other numbers get a leading +. */
export const localPhone = (n) => (String(n).startsWith('92') ? `0${String(n).slice(2)}` : `+${n}`);
