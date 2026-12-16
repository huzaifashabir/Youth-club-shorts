// Pure helpers. No React, no imports: also used by the Node scripts.

export const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const isNum = (v) => typeof v === 'number' && Number.isFinite(v);

export const monthIndex = (m) =>
  MONTHS.findIndex((x) => x.toLowerCase() === String(m ?? '').toLowerCase());
export const monthSlug = (m) => String(m ?? '').toLowerCase();
export const reportPath = (r) => `/transparency/${r.year}/${monthSlug(r.month)}`;

/** "March 2024". For a combined period (optional endMonth/endYear): "December 2024 – January 2025". */
export const periodLabel = (r, tm = (m) => m) => {
  const m1 = tm(r.month);
  if (!r.endMonth) return `${m1} ${r.year}`;
  const y2 = r.endYear ?? r.year;
  return y2 === r.year ? `${m1} – ${tm(r.endMonth)} ${r.year}` : `${m1} ${r.year} – ${tm(r.endMonth)} ${y2}`;
};

const startIdx = (r) => r.year * 12 + monthIndex(r.month);
const endIdx = (r) => (r.endYear ?? r.year) * 12 + monthIndex(r.endMonth || r.month);

export const compareChronological = (a, b) =>
  a.year - b.year || monthIndex(a.month) - monthIndex(b.month);

/** A line starting with an amount ("7,000 ka rashan...") has that amount. Small numbers ("3 families") do not. */
const AMOUNT_RE = /^\s*(\d{1,3}(?:,\d{3})+|\d{3,})(?!\d)/;

/** Turns a case (string or { text, amount }) into { text, amount|null, lead|null }. */
export function parseCase(c) {
  const text = String(c && typeof c === 'object' ? c.text ?? '' : c ?? '').trim();
  const m = text.match(AMOUNT_RE);
  const lead = m ? m[1] : null;
  const explicit = c && typeof c === 'object' && isNum(c.amount) ? c.amount : null;
  return { text, lead, amount: explicit ?? (lead ? Number(lead.replace(/,/g, '')) : null) };
}

export function enrichReport(r) {
  const cases = (Array.isArray(r.cases) ? r.cases : []).map(parseCase);
  const allAmounts = cases.length > 0 && cases.every((c) => c.amount !== null);
  return {
    ...r,
    slug: monthSlug(r.month),
    path: reportPath(r),
    cases,
    caseCount: cases.length,
    casesSum: allAmounts ? cases.reduce((s, c) => s + c.amount, 0) : null,
    computedLeft: isNum(r.total) && isNum(r.spend) ? r.total - r.spend : null,
  };
}

/** Overall figures from enriched published reports (chronological). Everything is calculated, never typed. */
export function getOverallTotals(list) {
  const last = list[list.length - 1];
  return {
    totalSpent: list.reduce((s, r) => s + (isNum(r.spend) ? r.spend : 0), 0),
    cases: list.reduce((s, r) => s + r.caseCount, 0),
    remaining: last ? last.left : null,
    remainingMonth: last ? last.month : null,
    count: list.length,
    hasDemo: list.some((r) => r.demo),
  };
}

/**
 * Checks the raw list. Returns [{ level: 'error' | 'warning', id, message }].
 * Errors = structure problems. Warnings = numbers that do not add up (the data is shown as written).
 * Never changes the data.
 */
export function validateReports(reports) {
  const issues = [];
  const add = (level, id, message) => issues.push({ level, id: id || '(no id)', message });
  if (!Array.isArray(reports)) {
    add('error', null, 'monthlyReports must be an array.');
    return issues;
  }
  const ids = new Set();
  const periods = new Set();

  reports.forEach((r, i) => {
    const id = r && r.id ? r.id : `report #${i + 1}`;
    if (!r || typeof r !== 'object') return add('error', id, 'Report is not an object.');

    ['id', 'month', 'year', 'total', 'spend', 'left'].forEach((f) => {
      if (r[f] === undefined || r[f] === null || r[f] === '') add('error', id, `Missing required field "${f}".`);
    });
    if (r.month !== undefined && monthIndex(r.month) < 0)
      add('error', id, `"month" must be a full English month name like "January" (got "${r.month}").`);
    if (r.endMonth !== undefined && monthIndex(r.endMonth) < 0)
      add('error', id, `"endMonth" must be a full English month name (got "${r.endMonth}").`);
    if (r.year !== undefined && !Number.isInteger(r.year)) add('error', id, '"year" must be a whole number such as 2026.');
    if (typeof r.published !== 'boolean') add('warning', id, '"published" should be true or false.');

    ['total', 'spend', 'left'].forEach((f) => {
      if (r[f] === undefined || r[f] === null || r[f] === '') return;
      if (!isNum(r[f])) add('error', id, `"${f}" must be a plain number (no quotes or commas).`);
      else if (r[f] < 0) add('error', id, `"${f}" is negative (${r[f]}).`);
    });

    if (!Array.isArray(r.cases)) add('error', id, '"cases" must be a list (use [] when nothing was spent).');
    else r.cases.forEach((c, j) => {
      const text = c && typeof c === 'object' ? c.text : c;
      if (typeof text !== 'string' || !text.trim()) add('error', id, `case #${j + 1}: text is empty.`);
      if (c && typeof c === 'object' && c.amount !== undefined && !isNum(c.amount)) add('error', id, `case #${j + 1}: "amount" must be a plain number.`);
    });

    if (r.id) {
      if (ids.has(r.id)) add('error', id, `Duplicate report id "${r.id}".`);
      ids.add(r.id);
    }
    if (r.month && r.year) {
      const period = `${r.year}-${monthIndex(r.month)}`;
      if (periods.has(period)) add('error', id, `Another report already starts in ${r.month} ${r.year}.`);
      periods.add(period);
    }

    if (isNum(r.total) && isNum(r.spend) && isNum(r.left) && r.total - r.spend !== r.left)
      add('warning', id, `CHECK: Total ${r.total} − Spend ${r.spend} = ${r.total - r.spend}, but Left is written as ${r.left}.`);
    if (Array.isArray(r.cases) && isNum(r.spend)) {
      const e = enrichReport({ ...r, cases: r.cases });
      if (e.casesSum !== null && e.casesSum !== r.spend)
        add('warning', id, `CHECK: the amounts in the case lines add up to ${e.casesSum}, but Spend is written as ${r.spend}.`);
      if (r.spend > 0 && r.cases.length === 0) add('warning', id, 'CHECK: money was spent but no case lines are listed.');
    }
  });

  const published = reports
    .filter((r) => r && r.published === true && monthIndex(r.month) >= 0 && Number.isInteger(r.year))
    .sort(compareChronological);
  for (let i = 1; i < published.length; i += 1) {
    const prev = published[i - 1];
    const cur = published[i];
    const gap = startIdx(cur) - endIdx(prev);
    if (gap > 1) add('warning', cur.id, `No report for the ${gap - 1} month(s) between ${prev.id} and this one.`);
    if (gap < 1) add('error', cur.id, `Overlaps the period of ${prev.id}.`);
  }
  return issues;
}

export const formatPKR = (n) => `Rs. ${Math.round(Number(n) || 0).toLocaleString('en-US')}`;
