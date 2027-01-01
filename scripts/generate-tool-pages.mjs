import fs from 'node:fs';
import path from 'node:path';

const origin = 'https://ukbudgetexplorer.co.uk';
const shareImage = `${origin}/og-share.png`;

const pages = [
  {
    slug: 'yearly-splits',
    title: 'UK Yearly Spending and Tax Splits | UK Budget Explorer',
    description:
      'Explore yearly UK spending and tax splits. Switch between growth lines and stacked bars, compare years, and read the source notes that sit with each chart.',
    h1: 'UK yearly spending and tax splits',
    intro:
      'This page is the yearly splits tool for UK Budget Explorer. It shows how UK spending and tax receipts are split across recent financial years. You can switch between growth lines and stacked bars, change the year, compare two years, and open a larger chart. The categories and source notes are the same ones used on the rest of this website. The page gives these charts a stable address that search engines can index. Figures are published statistics and may be revised. This is independent educational information, not an official government publication.',
  },
  {
    slug: 'per-person',
    title: 'UK Budget Per Person Calculator | UK Budget Explorer',
    description:
      'Split the UK budget per person. Compare an illustrative share of public spending for a resident, an Income Tax payer or a household, using site figures.',
    h1: 'UK budget per person',
    intro:
      'This page is the per person budget tool for UK Budget Explorer. It takes published public spending and shows an illustrative equal share for a UK resident, an Income Tax payer or a household. You can change the household size and switch between a yearly, monthly or daily view. The calculation is a simple division for illustration. Public spending is not shared equally in real life. The figures and population notes are the same ones already used on this website. This is independent educational information, not an official government publication.',
  },
  {
    slug: 'g20-comparison',
    title: 'G20 Public Finances Compared with the UK | Budget Explorer',
    description:
      'Compare UK public finances with other G20 national members. See IMF projections for debt, spending, revenue and the fiscal balance, as a share of GDP.',
    h1: 'G20 public finances compared with the UK',
    intro:
      'This page is the G20 comparison tool for UK Budget Explorer. It places the United Kingdom alongside the other national members of the G20 using the same IMF measures of debt, spending, revenue and fiscal balance. Regional members sit outside the country ranking. The UK overview on the homepage uses a different official debt measure, and the page notes that difference. Use this tool to compare published projections, not to rank governments by policy. The table is independent educational information and is not an official IMF or UK government publication.',
  },
  {
    slug: 'public-spending',
    title: 'UK Public Spending by Function | UK Budget Explorer',
    description:
      'Browse UK public spending by official function. Search categories, read what each area covers, and see how spending is grouped with dated Treasury notes.',
    h1: 'UK public spending by function',
    intro:
      'This page is the public spending tool for UK Budget Explorer. It shows how UK public spending is grouped by official function, using the same categories and source notes as the rest of the site. You can search the list, filter by category, and open a function to read a short description of what it covers. The page is meant for readers who want a stable address for UK spending, rather than a control that search engines cannot index. Totals and shares come from published statistics already used on this website and may be revised. This is independent educational information, not an official government publication.',
  },
  {
    slug: 'tax-receipts',
    title: 'Where UK Tax Receipts Come From | UK Budget Explorer',
    description:
      'See how UK tax receipts are grouped, including Income Tax, National Insurance, VAT and other taxes, with HMRC source notes and a searchable breakdown.',
    h1: 'Where UK tax receipts come from',
    intro:
      'This page is the tax receipts tool for UK Budget Explorer. It groups the main UK taxes so you can see how receipts are made up, search the list, and read a short note on each item. The figures and source notes are the same ones used elsewhere on this website. The page exists so that tax receipts have their own address that search engines can index. Receipts are published statistics and may be revised. Borrowing is not treated as tax revenue here. This is independent educational information, not an official government publication, and it does not give personal tax advice.',
  },
  {
    slug: 'chancellor-simulator',
    title: 'Chancellor Simulator: UK Budget Measures | Budget Explorer',
    description:
      'Try the Chancellor Simulator. Choose a published Budget measure and see its estimated direct effect on UK public sector net borrowing, with the source.',
    h1: 'Chancellor Simulator: published UK Budget measures',
    intro:
      'This page is the Chancellor Simulator for UK Budget Explorer. You choose one published Budget measure and the tool shows the estimated direct effect of that measure on UK public sector net borrowing for the stated year. Each example is taken from the official Budget document linked on the page. The simulator does not forecast the whole public finances, and it does not recommend a policy. It is a simple way to inspect published estimates. This is independent educational information, not an official government publication, and it is not personal financial advice.',
  },
  {
    slug: 'historical-trends',
    title: 'UK Historical Budget Trends from 2000 | Budget Explorer',
    description:
      'Follow UK debt, spending, receipts and borrowing across selected years from 2000. Charts use dated ONS figures already shown on this site, with notes.',
    h1: 'UK historical budget trends',
    intro:
      'This page is the historical trends tool for UK Budget Explorer. It charts selected years of UK debt, spending, receipts and borrowing so you can see how those series have moved over time. You can switch the metric, inspect a year, and open the yearly split charts that sit with the history. The figures are dated official outturns already used on this website, not forecasts. Series can be revised when the source office publishes a new vintage. This is independent educational information, not an official government publication.',
  },
];

const navLinks = [
  ['/', 'Overview'],
  ['/yearly-splits/', 'Yearly Splits'],
  ['/per-person/', 'Per Person Budget'],
  ['/g20-comparison/', 'G20 Comparison'],
  ['/public-spending/', 'Public Spending'],
  ['/tax-receipts/', 'Tax Receipts'],
  ['/chancellor-simulator/', 'Chancellor Simulator'],
  ['/historical-trends/', 'Historical Trends'],
  ['/national-debt/', 'National Debt Calculator'],
];

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function navHtml(currentPath) {
  return navLinks
    .map(([href, label]) => {
      const current = href === currentPath ? ' aria-current="page"' : '';
      return `<a class="text-blue-300 hover:underline" href="${href}"${current}>${label}</a>`;
    })
    .join('\n        ');
}

function pageHtml(page) {
  const url = `${origin}/${page.slug}/`;
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const h1 = escapeHtml(page.h1);
  const intro = escapeHtml(page.intro);
  return `<!doctype html>
<html lang="en-GB">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🏛️</text></svg>" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <link rel="canonical" href="${url}" />
    <meta name="robots" content="index,follow" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="UK Budget Explorer" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${shareImage}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="UK Budget Explorer — Where your taxes go, in real numbers" />
    <meta property="og:locale" content="en_GB" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${shareImage}" />
    <meta name="twitter:image:alt" content="UK Budget Explorer — Where your taxes go, in real numbers" />
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": ${JSON.stringify(page.h1)},
      "url": "${url}",
      "applicationCategory": "FinanceApplication",
      "operatingSystem": "Any",
      "isAccessibleForFree": true,
      "inLanguage": "en-GB",
      "description": ${JSON.stringify(page.description)},
      "isPartOf": {"@type": "WebSite", "name": "UK Budget Explorer", "url": "${origin}/"}
    }
    </script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
    <script>
    try {
      const stored = localStorage.getItem('gaConsent');
      if (stored === 'true') {
        window.gaConsent = true;
      } else if (stored === 'false') {
        window.gaConsent = false;
      } else {
        window.gaConsent = null;
      }
    } catch (e) { window.gaConsent = null; }
    if (window.gaConsent) {
      (function(){
        var g=document.createElement('script');
        g.async=true;
        g.src='https://www.googletagmanager.com/gtag/js?id=G-8SP4GE7VJW';
        document.head.appendChild(g);
      })();
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-8SP4GE7VJW', {'anonymize_ip': true});
    }
    </script>
  </head>
  <body class="bg-slate-950 text-slate-100 antialiased font-sans selection:bg-blue-600 selection:text-white min-h-screen">
    <div id="root">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <p><a class="text-lg font-bold text-white hover:text-blue-300" href="/">UK Budget Explorer</a></p>
        <nav aria-label="Public finance tools" class="flex flex-wrap gap-x-4 gap-y-2 text-sm">
        ${navHtml(`/${page.slug}/`)}
        </nav>
        <section class="rounded-2xl border border-slate-800 bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 p-6 sm:p-8">
          <p class="text-xs uppercase tracking-wide text-blue-300 font-semibold">Independent UK public-finance explorer · Published data</p>
          <h1 class="mt-3 text-3xl sm:text-4xl font-extrabold text-white">${h1}</h1>
          <p class="mt-3 text-sm sm:text-base text-slate-200 max-w-3xl leading-relaxed">${intro}</p>
        </section>
        <p class="rounded-xl border border-slate-700 p-5 text-slate-300">Loading the interactive ${h1} tool…</p>
      </div>
    </div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
`;
}

for (const page of pages) {
  const dir = path.join(process.cwd(), page.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), pageHtml(page));
  console.log('Wrote', `${page.slug}/index.html`);
}
