import { useLanguage } from '../context/LanguageContext.jsx';
import { formatPKR, periodLabel } from '../utils/accounting.js';

const niceMax = (v) => {
  if (v <= 0) return 1000;
  const p = 10 ** Math.floor(Math.log10(v));
  const n = v / p;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p;
};
const short = (v) => (v >= 1000 ? `${v / 1000}k` : String(v));

/** Total (dark) and Spent (lime) for each month. `reports` must be chronological. Pure SVG. */
export default function ReportChart({ reports }) {
  const { t, lang } = useLanguage();
  const data = reports;
  const max = niceMax(Math.max(...data.flatMap((r) => [r.total, r.spend]), 1));
  const G = Math.min(150, Math.max(40, Math.floor(1100 / data.length)));
  const L = 52, T = 14, B = 46, H = 280;
  const bw = Math.round(G * 0.34);
  const W = L + data.length * G + 12;
  const plotH = H - T - B;
  const y = (v) => T + plotH - (v / max) * plotH;
  const ticks = [0, 1, 2, 3, 4].map((i) => (max / 4) * i);
  const name = (m) => (lang === 'ur' ? t(`months.${m}`) : m.slice(0, 3));
  return (
    <figure className="chart">
      <figcaption>
        <h2>{t('chart2.title')}</h2>
        <p>{t('chart2.text')}</p>
        <ul className="chart__legend">
          <li><span className="chart__sw chart__sw--don" />{t('chart2.total')}</li>
          <li><span className="chart__sw chart__sw--sp" />{t('chart2.spent')}</li>
        </ul>
      </figcaption>
      <div className="chart__scroll" dir="ltr">
        <svg viewBox={`0 0 ${W} ${H}`} style={{ minWidth: Math.min(W, 520), width: '100%', maxWidth: W }} role="img" aria-label={t('chart2.summary')}>
          {ticks.map((v) => (
            <g key={v}>
              <line x1={L} x2={W - 8} y1={y(v)} y2={y(v)} stroke="#E3E6DE" />
              <text x={L - 8} y={y(v) + 4} textAnchor="end" fontSize="11" fill="#566057">{short(v)}</text>
            </g>
          ))}
          {data.map((r, i) => {
            const x0 = L + i * G + (G - 2 * bw - 4) / 2;
            const mid = L + i * G + G / 2;
            return (
              <g key={r.id}>
                <rect x={x0} y={y(r.total)} width={bw} height={plotH - (y(r.total) - T)} fill="#102F2B" />
                <rect x={x0 + bw + 4} y={y(r.spend)} width={bw} height={plotH - (y(r.spend) - T)} fill="#D7F05B" stroke="#102F2B" strokeWidth="1.5" />
                <text x={mid} y={H - 24} textAnchor="middle" fontSize={G < 60 ? 9.5 : 12} fill="#202421">{name(r.month)}</text>
                <text x={mid} y={H - 8} textAnchor="middle" fontSize={G < 60 ? 9 : 11} fill="#566057">{r.year}</text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="sr-only"><table>
        <caption>{t('chart2.title')}</caption>
        <thead><tr><th>{t('report.month')}</th><th>{t('chart2.total')}</th><th>{t('chart2.spent')}</th></tr></thead>
        <tbody>{data.map((r) => <tr key={r.id}><td>{periodLabel(r)}</td><td>{formatPKR(r.total)}</td><td>{formatPKR(r.spend)}</td></tr>)}</tbody>
      </table></div>
    </figure>
  );
}
