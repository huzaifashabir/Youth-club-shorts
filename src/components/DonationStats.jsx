import { formatPKR } from '../utils/accounting.js';
import { useLanguage } from '../context/LanguageContext.jsx';

/** Overall figures, always calculated from report data. tone: "dark" | "light" */
export default function DonationStats({ totals, tone = 'dark' }) {
  const { t } = useLanguage();
  const empty = totals.count === 0;
  const money = (v) => (empty || v === null ? '—' : formatPKR(v));
  const items = [
    [t('st.spent'), money(totals.totalSpent)],
    [t('st.cases'), empty ? '—' : String(totals.cases)],
    [t('st.remaining'), money(totals.remaining), totals.remainingMonth && t('rep.afterMonth', { month: t(`months.${totals.remainingMonth}`) })],
    [t('st.months'), String(totals.count)],
  ];
  return (
    <div>
      <dl className={`stats stats--${tone}`}>
        {items.map(([label, value, sub]) => (
          <div className="stat" key={label}>
            <dt>{label}</dt>
            <dd dir="ltr">{value}</dd>
            {sub && <small className="stat__sub">{sub}</small>}
          </div>
        ))}
      </dl>
      {empty ? <p className="stats__note">{t('stats.none')}</p> : <p className="stats__note">{t('st.note')}</p>}
      {totals.hasDemo && <p className="stats__note stats__note--demo"><span className="tag tag--demo">{t('common.exampleData')}</span> {t('common.exampleNote')}</p>}
    </div>
  );
}
