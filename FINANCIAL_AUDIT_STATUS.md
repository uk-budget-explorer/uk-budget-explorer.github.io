# UK Budget Explorer — Financial audit and release gate

**Review date:** 25 December 2026  
**Production branch:** `main`  
**Release status:** **PUBLICLY DEPLOYED — continuous publication; outstanding accuracy, accessibility and search-indexing checks are tracked without taking the site offline.**  
**Design:** Original React/Vite website retained; no visual redesign.

## Verified metrics and definitions

| Dataset | Measure / period | Source and method |
|---|---|---|
| ONS | 2024/25 total managed expenditure £1,289.869bn; public-sector current receipts £1,139.286bn; public-sector net borrowing £150.583bn | ONS public sector finances data, 22 December 2026 vintage. Sum April 2024–March 2025 monthly series KX5Q, JW2O, DZLS; expenditure less receipts equals borrowing. ONS series J5IJ gives borrowing of 5.1% of GDP. PSNB excludes public sector banks. |
| ONS | March 2025 PSND excl banks £2,806.144bn (92.9% GDP); March 2026 £2,915.930bn (92.9% GDP); November 2026 £3,063.5bn (95.8% GDP, provisional) | Series KSE6 and HF6X. November 2026 KSE6 = 3,063,543 (£ million). Debt stocks are at period end, not annual flow values. |
| ONS | Selected long-run FY 2000/01–2025/26 expenditure, receipts and borrowing; March debt | Same 22 December 2026 source series and method; fiscal years reconstructed from 12 monthly figures. Historical macro fields excluded pending separate validation. |
| HMT | 2024/25 TME £1,290.3bn; TES £1,166.5bn; ten COFOG functions £1,166.5bn; EU transactions +£0.1bn | Public Spending Statistics November 2026 (published 18 November 2026), Table 9. HMT and ONS TME reflect different publication vintages. |
| HMT | 2010/11–2024/25 COFOG spending composition | Table 9, nominal figures £bn. Social protection, health, debt interest (subset of general public services), education, defence and remaining expenditure-on-services functions + EU transactions add up to TES annually. No double counting of debt interest. |
| HMRC | 2024/25 restated revenue £876.0bn; 2025/26 revenue £966.4bn | HMRC 2025/26 Trust Statement. The 2024/25 restatement raises Corporation Tax from £89.6bn to £89.7bn. The site shows seven 2024/25 accrual-based revenue groups, with other revenue calculated as a residual. |
| OBR | 2026/27 central government debt interest **net of APF** £123.9bn at published precision | October 2026 Economic and Fiscal Outlook, central government debt interest forecast. The per-second indicator divides forecast annual amount by 365 days; it is **not** real-time debt servicing cash outflow. |
| ONS | UK population revised mid-2024 69,256,300 and 2025 households 29.0m | ONS population estimates, October 2026 revisions; ONS Families and households in the UK: 2025, released 17 April 2026. |
| HMRC | Estimated 2024/25 income tax payers 38.6m | HMRC Income Tax Liabilities Statistics, published 15 July 2026. Estimated tax payers are not equivalent to all workers or residents. |

## Authoritative public source links

- ONS Public Sector Finances: https://www.ons.gov.uk/economy/governmentpublicsectorandtaxes/publicsectorfinance
- HM Treasury November 2026 Public Spending Statistics: https://www.gov.uk/government/statistics/public-spending-statistics-release-november-2026
- HMRC 2024/25 Annual Report: https://www.gov.uk/government/publications/hmrc-annual-report-and-accounts-2025-to-2026/hmrcs-annual-report-and-accounts-2025-to-2026-our-accounts-and-annexes
- OBR October 2026 forecasts: https://obr.uk/economic-and-fiscal-outlooks/
- ONS population mid-2025, with revised mid-2024 estimate: https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/populationestimates/bulletins/annualmidyearpopulationestimates/mid2025
- ONS families and households 2025: https://www.ons.gov.uk/peoplepopulationandcommunity/birthsdeathsandmarriages/families/bulletins/familiesandhouseholds/2025
- HMRC Income Tax payers: https://www.gov.uk/government/statistics/income-tax-liabilities-statistics-tax-year-2023-to-2024-to-tax-year-2026-to-2027/summary-statistics

## Modules under review

1. **G20 comparison.** The October 2026 IMF World Economic Outlook workbook supplies 2026 projections for gross debt, expenditure, revenue and net lending or borrowing as shares of GDP for the 19 national members. The EU and AU are identified separately from the country ranking.
2. **Chancellor Simulator.** The three examples use the published 2026/27 direct effects on borrowing from HM Treasury Budget 2026 Table 6.1, measures 1–3. Treasury records these costs as negative amounts; the site shows the corresponding increases in borrowing.
3. **Yearly revenue composition: WITHHELD.** An older revenue-versus-borrowing chart conflates HMRC receipts and ONS public borrowing. Revenue tax cards are now based on separately reconciled HMRC 2024/25 figures, and Treasury expenditure-history split charts are restored using Table 9.
4. **Macroeconomic history: WITHHELD.** Inflation, Bank Rate and nominal GDP need an independently checked harmonised source series. Fields in legacy data are not presented to visitors.
5. **Subprogramme allocations: WITHHELD.** No invented split amounts. The official ten Treasury COFOG functions remain available.
6. **Debt interest ticker: ILLUSTRATION.** The ticker spreads the OBR 2026/27 forecast across a 365-day financial year. The November 2026 ONS debt stock is displayed separately as a dated, provisional figure. The animated figures show illustrative cumulative forecast interest from 1 December 2026 and an illustrative per-day total. The ONS published debt stock stays static; a synthetic live debt total is not displayed. The running figures stop increasing at the end of the forecast year. The daily interest counter resets at midnight in Europe/London. The per-second rate remains £123.9bn / 31,536,000.

## Build and release requirements

- The production Pages deployment now runs `npm ci`, `npm run build` and `node scripts/verify-finance.mjs` on every push to main. The separate audit workflow remains for pull requests and the audit branch.
- Source-based numerical tests must pass; Treasury annual spending splits, HMRC 2024/25 tax groups, ONS annual accounts identity and OBR interest denominators are checked.
- **The CI test suite does not prove that every qualitative statement or external source is correct.** A separate editorial review, accessibility and responsive-layout/browser QA, privacy and analytics consent review and broken-link check are still required.
- Check source definitions, dates, units and signs before publishing changes to fiscal figures.

## Review decisions

- Retain the original UK Budget Explorer visual design.
- Treat ONS public-finance outturn, Treasury TES functions, HMRC tax receipts and OBR debt-interest forecast as four **distinct measures**.
- Do not alter data until sources and period definitions are recorded.
- Do not infer a cash-flow identity by combining unrelated expenditure, tax revenue and borrowing definitions.


## Publication hardening — 13 November 2026

- The dedicated organisation site is published at https://uk-budget-explorer.github.io/ and GitHub Pages deployment has succeeded for ticker correction commit `57ff90cd`.
- Added a site-wide analytics consent banner, previously imported but not rendered. Analytics should remain unloaded on first visit until acceptance; live network verification remains required.
- Added A4 print-only styling, print statement metadata and an accessible household-size control label. Actual PDF output still requires inspection in a browser.
- Added assistive technology announcements to the fiscal-year selector and keyboard activation of historical bars; actual screen-reader testing remains required.
- The public sitemap and robots.txt target the dedicated GitHub Pages address. Search Console property ownership and indexing remain unverified.
- ONS September 2026 public-sector net debt of £3,005.0bn (94.0% of GDP) was checked against the September 2026 ONS release; OBR £123.9bn interest forecast was checked against the October 2026 EFO. Other values retain the source audit described above, not a universal recheck.
- No claim is made that build success alone certifies responsive appearance, accessibility, privacy compliance or the accuracy of every historical / G20 item.


## Subsequent Treasury publication review — 13 November 2026

- HM Treasury issued Public Spending Statistics July 2026 on 16 July 2026, updated 29 July 2026: https://www.gov.uk/government/statistics/public-spending-statistics-release-july-2026
- The July release contains first 2025/26 outturn and revisions to earlier years, including the same 2024/25 period displayed in the historical functional-spending charts. The May 2026 functional values were a correctly identified older publication vintage. The 25 December 2026 review replaces those May 2026 figures with Public Spending Statistics November 2026.
- The July release states that 2025/26 nominal spending increased in all ten COFOG functions and that social protection rose by £21.0bn, health by £15.1bn and economic affairs by £6.0bn. These are year-on-year changes within the July dataset and MUST NOT be added to the earlier May 2026 level values.
- The July release's 2024/25 Total Managed Expenditure revision of +£4,796m is relative to July 2025, **not** the May 2026 site baseline. Do not apply it to the site's 2024/25 figures without an exact comparable source-date reconciliation.
- **Editorial gate:** Before updating site figures, compare the July source workbook's nominal Table 4.2 or 5.4 functional amounts, revised 2024/25 totals and 2025/26 outturn with the May Table 9 entries on matched periods and definitions; recalculate shares and historical charts together, and preserve ONS/HMRC/OBR metric separation. This source-by-source numerical reconciliation remains OPEN.
- Daily UK Budget Data Change Watch monitors ONS, HMRC, HMT and OBR official releases and flags consequential changes; it does not automatically deploy updates.

## Continuous publication policy — 13 November 2026

- The public site remains online as a dated statistical explorer. Do not defer public availability merely because newer revisions are anticipated.
- Website-wide **Financial data last reviewed: 25 December 2026** is a fixed editorial review checkpoint, **not** a dynamic today's date or a claim that all underlying figures were published that day. Update only after an actual documented review.
- Each chart/dataset must retain its own financial-year labels, source and publication vintage; do not call historical values live or imply forecast interest is actual accumulated debt.
- A daily conditional UK Budget Data Change Watch checks ONS, HMRC, HMT and OBR and alerts for material changes. It does not edit code, reset review dates or deploy without verification.
- When new official data arrive, record the affected periods/definitions, compare matched source vintages, update all dependent calculations, pass build and finance-audit tests, and deploy via GitHub Pages.
- The site deliberately has no built-in download/print statement control; desktop/mobile and screen-reader validation and Google Search Console verification remain separate maintenance checks, not prerequisites for uptime.
