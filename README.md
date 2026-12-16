# Youth Club Unofficial

An independent, unofficial community website: sharing beneficial Islamic knowledge, linking the Facebook and WhatsApp groups, explaining manual Easypaisa donations, and publishing every month's donations and spending, case by case.

**Stack:** React, Vite, JavaScript, React Router DOM, plain CSS, Lucide React. No backend, database, authentication or admin panel.

## Install and run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # validates reports, regenerates the sitemap, builds to /dist, writes per-page link previews
npm run preview    # test the production build locally
npm run validate   # check the monthly reports only (add -- --strict to make warnings fail too)
```

Requires Node 20 or newer.

## Add a month (the only thing you do each month)

Open `src/data/monthlyReports.js`, copy the last entry, paste it at the end and edit:

```js
{ id: 'december-2026', month: 'December', year: 2026, published: true,
  total: 90000,    // "Total"
  spend: 60000,    // "Spend"
  left: 30000,     // "Left"
  cases: [
    '10,000 ka rashan ek family ko diya',
    '50,000 masjid ki tameer ke liye diye',
  ],
  note: 'Optional sentence shown under the cases.',
},
```

- Each line in `cases` is one case (one numbered row). Write it in your own words.
- If a line starts with an amount, the site shows it in bold and checks that the amounts add up to `spend`.
- Use `cases: []` and a `note` when nothing was spent.
- Everything else is automatic: year cards, totals, case counts, the chart, and the "what has been spent so far" band on the Donations page.
- `npm run validate` warns (never silently changes anything) if `left` is not `total − spend`, or if the case amounts don't add up to `spend`.

## Replace the placeholders

| What | File |
| --- | --- |
| Facebook (2) and WhatsApp (5) group links, **donation group join link** | `src/data/groups.js` |
| Easypaisa name and number | `src/data/donationSettings.js` |
| WhatsApp contact, email, domain, optional logo image | `src/data/siteConfig.js` |
| Team members and who holds/records/checks the money | `src/data/team.js` |
| Official Youth Club links ("Learn from the source") | `src/data/officialSources.js` |
| FAQ answers (items marked `pending: true`) | `src/data/faq.js` |
| Any wording (English and Urdu) | `src/data/translations.js` |

Anything still containing `REPLACE` shows a "Placeholder" label on the site.

## Deploy

`npm run build` creates `dist/` with a static copy of every page (and `404.html`) so shared links show proper previews. Set the real domain in `src/data/siteConfig.js` first. Netlify (`public/_redirects`) and Vercel (`vercel.json`) rules are included; on other hosts add a single-page-app fallback to `/index.html`.

## Structure

```
src/components  Navbar, Footer, Hero, YearCard, MonthlyReportCard, CaseList, DonationStats,
                ImpactBand, DonationGroupCta, ReportChart, CopyButton, Faq, Team, ...
src/pages       Home, About, Community, Donations, Transparency, YearReports, MonthlyReport, Contact, NotFound
src/data        siteConfig, groups, donationSettings, monthlyReports, translations, team, faq, officialSources
src/utils       accounting.js (pure logic + validation), reports.js (derived values), useMeta.js
scripts         validate-reports.mjs, generate-sitemap.mjs, prerender-meta.mjs
```

This site is independent and unofficial. It uses no Youth Club logo or graphics.
