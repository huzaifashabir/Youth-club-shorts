import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig.js';

/**
 * Text wordmark. Optional: set `logoImage` in siteConfig.js to show an image next to it.
 * The "Unofficial" tag always stays visible.
 */
export default function Logo({ onClick }) {
  return (
    <Link to="/" className="logo" onClick={onClick} aria-label={`${siteConfig.name} — home`} dir="ltr">
      {siteConfig.logoImage && <img className="logo__img" src={siteConfig.logoImage} alt="" height="36" />}
      <span className="logo__name">Youth Club</span>
      <span className="logo__tag">Unofficial</span>
    </Link>
  );
}
