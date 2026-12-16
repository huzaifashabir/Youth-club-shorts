import { moneyHandling } from '../data/moneyHandling.js';
import { useLanguage } from '../context/LanguageContext.jsx';

const ph = (v) => !v || /REPLACE/i.test(v);

export default function MoneyHandling() {
  const { t } = useLanguage();
  const rows = [['accountHeldBy', moneyHandling.accountHeldBy], ['recordedBy', moneyHandling.recordedBy], ['checkedBy', moneyHandling.checkedBy]].filter(([, v]) => v !== '');
  if (!rows.length) return null;
  return (
    <section className="section handling" aria-labelledby="handling-h">
      <div className="container handling__grid">
        <div>
          <h2 id="handling-h">{t('team.handlingTitle')}</h2>
          <p>{t('team.handlingText')}</p>
        </div>
        <dl className="handling__list">
          {rows.map(([k, v]) => (
            <div key={k}>
              <dt>{t(`team.${k}`)}</dt>
              <dd>{v} {ph(v) && <span className="tag tag--demo">{t('common.placeholder')}</span>}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
