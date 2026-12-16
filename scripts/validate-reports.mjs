import monthlyReports from '../src/data/monthlyReports.js';
import { validateReports } from '../src/utils/accounting.js';

const issues = validateReports(monthlyReports);
const strict = process.argv.includes('--strict'); // --strict: warnings also stop the build
const errors = issues.filter((i) => i.level === 'error' || (strict && i.level === 'warning'));
issues.forEach((i) => console[i.level === 'error' ? 'error' : 'warn'](`${i.level.toUpperCase()}  ${i.id}: ${i.message}`));
if (errors.length) {
  console.error(`\n${errors.length} accounting error(s). Fix src/data/monthlyReports.js before publishing.`);
  process.exit(1);
}
console.log(`Reports OK (${monthlyReports.length} checked, ${issues.length - errors.length} warning(s)).`);
