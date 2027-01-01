export type TabType =
  | 'overview'
  | 'yearly_splits'
  | 'g20'
  | 'per_person'
  | 'spending'
  | 'revenue'
  | 'simulator'
  | 'historical';

export const SITE_ORIGIN = 'https://ukbudgetexplorer.co.uk';
export const SHARE_IMAGE_PATH = '/og-share.png';
export const SHARE_IMAGE_URL = `${SITE_ORIGIN}${SHARE_IMAGE_PATH}`;
export const SHARE_IMAGE_ALT = 'UK Budget Explorer — Where your taxes go, in real numbers';

export interface ToolPage {
  tab: TabType;
  path: string;
  slug: string;
  navLabel: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
}

export const HOME_PAGE = {
  path: '/',
  title: 'UK Budget Explorer: Spending, Tax and Public Money',
  description:
    'See how the UK raises and spends public money. Explore the budget overview, tax receipts, public spending, per-person figures, G20 comparisons and trends.',
  h1: 'How the United Kingdom raises and spends public money',
  intro:
    'UK Budget Explorer is an independent guide to how the United Kingdom raises and spends public money. The homepage gives an overview of receipts, spending and borrowing, with links to each tool. Dedicated pages cover public spending by function, tax receipts, the budget per person, comparisons with other G20 countries, published Budget measures, yearly spending and tax splits, and historical trends. A separate page explains published national debt and an illustrative interest counter. Each tool uses dated official sources named on the site. Figures may be revised. This website is educational information and is not an official government service.',
};

export const TOOL_PAGES: ToolPage[] = [
  {
    tab: 'yearly_splits',
    path: '/yearly-splits/',
    slug: 'yearly-splits',
    navLabel: 'Yearly Splits',
    title: 'UK Yearly Spending and Tax Splits | UK Budget Explorer',
    description:
      'Explore yearly UK spending and tax splits. Switch between growth lines and stacked bars, compare years, and read the source notes that sit with each chart.',
    h1: 'UK yearly spending and tax splits',
    intro:
      'This page is the yearly splits tool for UK Budget Explorer. It shows how UK spending and tax receipts are split across recent financial years. You can switch between growth lines and stacked bars, change the year, compare two years, and open a larger chart. The categories and source notes are the same ones used on the rest of this website. The page gives these charts a stable address that search engines can index. Figures are published statistics and may be revised. This is independent educational information, not an official government publication.',
  },
  {
    tab: 'per_person',
    path: '/per-person/',
    slug: 'per-person',
    navLabel: 'Per Person Budget',
    title: 'UK Budget Per Person Calculator | UK Budget Explorer',
    description:
      'Split the UK budget per person. Compare an illustrative share of public spending for a resident, an Income Tax payer or a household, using site figures.',
    h1: 'UK budget per person',
    intro:
      'This page is the per person budget tool for UK Budget Explorer. It takes published public spending and shows an illustrative equal share for a UK resident, an Income Tax payer or a household. You can change the household size and switch between a yearly, monthly or daily view. The calculation is a simple division for illustration. Public spending is not shared equally in real life. The figures and population notes are the same ones already used on this website. This is independent educational information, not an official government publication.',
  },
  {
    tab: 'g20',
    path: '/g20-comparison/',
    slug: 'g20-comparison',
    navLabel: 'G20 Comparison',
    title: 'G20 Public Finances Compared with the UK | Budget Explorer',
    description:
      'Compare UK public finances with other G20 national members. See IMF projections for debt, spending, revenue and the fiscal balance, as a share of GDP.',
    h1: 'G20 public finances compared with the UK',
    intro:
      'This page is the G20 comparison tool for UK Budget Explorer. It places the United Kingdom alongside the other national members of the G20 using the same IMF measures of debt, spending, revenue and fiscal balance. Regional members sit outside the country ranking. The UK overview on the homepage uses a different official debt measure, and the page notes that difference. Use this tool to compare published projections, not to rank governments by policy. The table is independent educational information and is not an official IMF or UK government publication.',
  },
  {
    tab: 'spending',
    path: '/public-spending/',
    slug: 'public-spending',
    navLabel: 'Public Spending',
    title: 'UK Public Spending by Function | UK Budget Explorer',
    description:
      'Browse UK public spending by official function. Search categories, read what each area covers, and see how spending is grouped with dated Treasury notes.',
    h1: 'UK public spending by function',
    intro:
      'This page is the public spending tool for UK Budget Explorer. It shows how UK public spending is grouped by official function, using the same categories and source notes as the rest of the site. You can search the list, filter by category, and open a function to read a short description of what it covers. The page is meant for readers who want a stable address for UK spending, rather than a control that search engines cannot index. Totals and shares come from published statistics already used on this website and may be revised. This is independent educational information, not an official government publication.',
  },
  {
    tab: 'revenue',
    path: '/tax-receipts/',
    slug: 'tax-receipts',
    navLabel: 'Tax Receipts',
    title: 'Where UK Tax Receipts Come From | UK Budget Explorer',
    description:
      'See how UK tax receipts are grouped, including Income Tax, National Insurance, VAT and other taxes, with HMRC source notes and a searchable breakdown.',
    h1: 'Where UK tax receipts come from',
    intro:
      'This page is the tax receipts tool for UK Budget Explorer. It groups the main UK taxes so you can see how receipts are made up, search the list, and read a short note on each item. The figures and source notes are the same ones used elsewhere on this website. The page exists so that tax receipts have their own address that search engines can index. Receipts are published statistics and may be revised. Borrowing is not treated as tax revenue here. This is independent educational information, not an official government publication, and it does not give personal tax advice.',
  },
  {
    tab: 'simulator',
    path: '/chancellor-simulator/',
    slug: 'chancellor-simulator',
    navLabel: 'Chancellor Simulator',
    title: 'Chancellor Simulator: UK Budget Measures | Budget Explorer',
    description:
      'Try the Chancellor Simulator. Choose a published Budget measure and see its estimated direct effect on UK public sector net borrowing, with the source.',
    h1: 'Chancellor Simulator: published UK Budget measures',
    intro:
      'This page is the Chancellor Simulator for UK Budget Explorer. You choose one published Budget measure and the tool shows the estimated direct effect of that measure on UK public sector net borrowing for the stated year. Each example is taken from the official Budget document linked on the page. The simulator does not forecast the whole public finances, and it does not recommend a policy. It is a simple way to inspect published estimates. This is independent educational information, not an official government publication, and it is not personal financial advice.',
  },
  {
    tab: 'historical',
    path: '/historical-trends/',
    slug: 'historical-trends',
    navLabel: 'Historical Trends',
    title: 'UK Historical Budget Trends from 2000 | Budget Explorer',
    description:
      'Follow UK debt, spending, receipts and borrowing across selected years from 2000. Charts use dated ONS figures already shown on this site, with notes.',
    h1: 'UK historical budget trends',
    intro:
      'This page is the historical trends tool for UK Budget Explorer. It charts selected years of UK debt, spending, receipts and borrowing so you can see how those series have moved over time. You can switch the metric, inspect a year, and open the yearly split charts that sit with the history. The figures are dated official outturns already used on this website, not forecasts. Series can be revised when the source office publishes a new vintage. This is independent educational information, not an official government publication.',
  },
];

export const TAB_PATHS: Record<TabType, string> = {
  overview: '/',
  yearly_splits: '/yearly-splits/',
  per_person: '/per-person/',
  g20: '/g20-comparison/',
  spending: '/public-spending/',
  revenue: '/tax-receipts/',
  simulator: '/chancellor-simulator/',
  historical: '/historical-trends/',
};

export function normalisePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const trimmed = pathname.replace(/\/+$/, '');
  return `${trimmed}/`;
}

export function tabFromPath(pathname: string): TabType {
  const path = normalisePath(pathname);
  const match = TOOL_PAGES.find((page) => page.path === path);
  return match ? match.tab : 'overview';
}

export function pageFromTab(tab: TabType): ToolPage | undefined {
  return TOOL_PAGES.find((page) => page.tab === tab);
}
