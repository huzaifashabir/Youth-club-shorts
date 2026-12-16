import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';

async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through to legacy method */
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

/** Copies `value`. If the browser blocks copying, shows a selectable field instead. */
export default function CopyButton({ value, label }) {
  const { t } = useLanguage();
  const [state, setState] = useState('idle'); // idle | copied | manual
  const timer = useRef();
  const field = useRef();

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (state === 'manual') field.current?.select();
  }, [state]);

  const onClick = async () => {
    clearTimeout(timer.current);
    const ok = await copyText(value);
    setState(ok ? 'copied' : 'manual');
    if (ok) timer.current = setTimeout(() => setState('idle'), 2000);
  };

  return (
    <div className="copy">
      <button type="button" className={`btn btn--copy${state === 'copied' ? ' is-copied' : ''}`} onClick={onClick}>
        {state === 'copied' ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
        <span>{state === 'copied' ? t('common.copied') : label}</span>
      </button>
      <span className="sr-only" role="status" aria-live="polite">{state === 'copied' ? t('common.copied') : ''}</span>
      {state === 'manual' && (
        <div className="copy__manual">
          <p>{t('donations.manualCopy')}</p>
          <input ref={field} readOnly value={value} aria-label={label} onFocus={(e) => e.target.select()} />
        </div>
      )}
    </div>
  );
}
