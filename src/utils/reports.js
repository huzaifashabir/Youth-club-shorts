import monthlyReports from '../data/monthlyReports.js';
import {
  compareChronological,
  enrichReport,
  getOverallTotals,
  monthSlug,
  validateReports,
} from './accounting.js';

/** Published reports, oldest → newest. Drafts (published: false) are excluded. */
export const publishedChronological = monthlyReports
  .filter((r) => r && r.published === true)
  .map(enrichReport)
  .sort(compareChronological);

export const publishedNewestFirst = [...publishedChronological].reverse();
export const overallTotals = getOverallTotals(publishedChronological);
export const latestReport = publishedNewestFirst[0] || null;
export const reportYears = [...new Set(publishedChronological.map((r) => r.year))].sort((a, b) => b - a);

/** One summary per year, newest year first. "left" is what remained after the year's last month. */
export const yearSummaries = reportYears.map((year) => {
  const list = publishedChronological.filter((r) => r.year === year);
  const last = list[list.length - 1];
  return {
    year,
    count: list.length,
    spent: list.reduce((s, r) => s + r.spend, 0),
    cases: list.reduce((s, r) => s + r.caseCount, 0),
    left: last.left,
    leftMonth: last.month,
  };
});
export const reportsForYear = (year) => publishedNewestFirst.filter((r) => String(r.year) === String(year));
export const validationIssues = validateReports(monthlyReports);

export function findReport(year, slug) {
  return publishedChronological.find((r) => String(r.year) === String(year) && r.slug === monthSlug(slug)) || null;
}

export function getNeighbours(report) {
  const i = publishedChronological.findIndex((r) => r.id === report.id);
  return { previous: publishedChronological[i - 1] || null, next: publishedChronological[i + 1] || null };
}

if (import.meta.env?.DEV && validationIssues.length) {
  validationIssues.forEach((x) => console[x.level === 'error' ? 'error' : 'warn'](`[reports] ${x.id}: ${x.message}`));
}
