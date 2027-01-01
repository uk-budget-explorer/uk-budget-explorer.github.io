import assert from 'node:assert/strict';
import fs from 'node:fs';

const origin = 'https://ukbudgetexplorer.co.uk';
const pages = [
  {
    file: 'dist/index.html',
    url: `${origin}/`,
    title: 'UK Budget Explorer: Spending, Tax and Public Money',
    h1: 'How the United Kingdom raises and spends public money',
  },
  {
    file: 'dist/national-debt/index.html',
    url: `${origin}/national-debt/`,
    title: 'UK National Debt Calculator &amp; Debt Interest Per Second | Budget Explorer',
    h1: 'UK National Debt Calculator &amp; Debt Interest Counter',
  },
  {
    file: 'dist/yearly-splits/index.html',
    url: `${origin}/yearly-splits/`,
    title: 'UK Yearly Spending and Tax Splits | UK Budget Explorer',
    h1: 'UK yearly spending and tax splits',
  },
  {
    file: 'dist/per-person/index.html',
    url: `${origin}/per-person/`,
    title: 'UK Budget Per Person Calculator | UK Budget Explorer',
    h1: 'UK budget per person',
  },
  {
    file: 'dist/g20-comparison/index.html',
    url: `${origin}/g20-comparison/`,
    title: 'G20 Public Finances Compared with the UK | Budget Explorer',
    h1: 'G20 public finances compared with the UK',
  },
  {
    file: 'dist/public-spending/index.html',
    url: `${origin}/public-spending/`,
    title: 'UK Public Spending by Function | UK Budget Explorer',
    h1: 'UK public spending by function',
  },
  {
    file: 'dist/tax-receipts/index.html',
    url: `${origin}/tax-receipts/`,
    title: 'Where UK Tax Receipts Come From | UK Budget Explorer',
    h1: 'Where UK tax receipts come from',
  },
  {
    file: 'dist/chancellor-simulator/index.html',
    url: `${origin}/chancellor-simulator/`,
    title: 'Chancellor Simulator: UK Budget Measures | Budget Explorer',
    h1: 'Chancellor Simulator: published UK Budget measures',
  },
  {
    file: 'dist/historical-trends/index.html',
    url: `${origin}/historical-trends/`,
    title: 'UK Historical Budget Trends from 2000 | Budget Explorer',
    h1: 'UK historical budget trends',
  },
];

const sitemap = fs.readFileSync('dist/sitemap.xml', 'utf8');
assert.ok(fs.existsSync('dist/og-share.png'), 'Share image must be in the build');

for (const page of pages) {
  const html = fs.readFileSync(page.file, 'utf8');
  assert.match(html, new RegExp(`<title>${page.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}</title>`));
  assert.match(html, new RegExp(`<h1[^>]*>${page.h1.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}</h1>`));
  if (page.file !== 'dist/national-debt/index.html') {
    assert.match(html, /<meta name="description" content="[^"]{140,170}"/);
  }
  assert.match(html, new RegExp(`<link rel="canonical" href="${page.url}"`));
  assert.match(html, /property="og:image" content="https:\/\/ukbudgetexplorer.co.uk\/og-share.png"/);
  assert.match(html, /name="twitter:image" content="https:\/\/ukbudgetexplorer.co.uk\/og-share.png"/);
  assert.match(html, /name="twitter:card" content="summary_large_image"/);
  assert.ok(sitemap.includes(`<loc>${page.url}</loc>`), `Sitemap missing ${page.url}`);
  const introMatch = html.match(/<h1[^>]*>[\s\S]*?<\/h1>\s*<p[^>]*>([\s\S]*?)<\/p>/);
  assert.ok(introMatch, `${page.file} needs an intro paragraph after the H1`);
  const words = introMatch[1].replace(/<[^>]+>/g, '').trim().split(/\s+/).length;
  if (page.file !== 'dist/national-debt/index.html') {
    assert.ok(words >= 80 && words <= 150, `${page.file} intro has ${words} words`);
  }
}

assert.ok(!/UK National Debt Calculator/.test(fs.readFileSync('dist/index.html', 'utf8').match(/<title>.*?<\/title>/)[0]));
console.log('PASS: crawlable titles, H1s, intros, canonicals, share tags and sitemap URLs.');
