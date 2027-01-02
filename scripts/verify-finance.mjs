import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

const source = fs.readFileSync('src/data/ukBudgetData.ts', 'utf8');
const output = ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.CommonJS }
}).outputText;
const sandbox = { exports: {}, console };
vm.runInNewContext(output, sandbox, { timeout: 5000 });
const {
  UK_FISCAL_TOTALS, UK_SPENDING_DATA, UK_REVENUE_DATA, HMRC_REVENUE_TOTAL_2024_25, HMRC_REVENUE_TOTAL_2025_26,
  LATEST_ONS_NET_DEBT, DEBT_INTEREST_METRICS, estimateDebtWithInterest,
  UK_HISTORICAL_DATA, YEARLY_SPENDING_SPLITS, YEARLY_REVENUE_SPLITS,
  TES_PERCENT_OF_GDP, UK_MIDYEAR_POPULATION_MILLIONS, midYearPopulationMillionsForFiscalYear,
  OBR_INTEREST_FORECAST_END, OBR_INTEREST_FORECAST_END_LABEL, isObrInterestForecastExpired
} = sandbox.exports;

const close = (actual, expected, tolerance=0.001) =>
  assert.ok(Number.isFinite(actual) && Math.abs(actual - expected) <= tolerance,
    'Expected ' + actual + ' to be within ' + tolerance + ' of ' + expected);

close(UK_FISCAL_TOTALS.totalSpending, 1289.869);
close(UK_FISCAL_TOTALS.totalReceipts, 1139.286);
close(UK_FISCAL_TOTALS.netBorrowing, 150.583);
close(UK_FISCAL_TOTALS.borrowingPercentGdp, 5.1);
close(UK_FISCAL_TOTALS.totalSpending - UK_FISCAL_TOTALS.totalReceipts, UK_FISCAL_TOTALS.netBorrowing);
close(UK_FISCAL_TOTALS.netDebt, 2806.144);
close(UK_FISCAL_TOTALS.population, 69.2563);
close(UK_FISCAL_TOTALS.taxPayingAdults, 38.6);
close(DEBT_INTEREST_METRICS.annualAmount, 123900000000);
close(DEBT_INTEREST_METRICS.perSecond, DEBT_INTEREST_METRICS.annualAmount / 31536000, 0.00001);
close(DEBT_INTEREST_METRICS.perDay, 339452054.79, 0.01);

const interestStart = Date.parse('2026-12-01T00:00:00Z');
const forecastEnd = Date.parse('2027-04-01T00:00:00+01:00');
const baseline = LATEST_ONS_NET_DEBT.amount;
assert.equal(LATEST_ONS_NET_DEBT.interestStart, interestStart, 'Illustrated interest starts on 1 December 2026');
assert.equal(LATEST_ONS_NET_DEBT.date, 'November 2026');
close(estimateDebtWithInterest(interestStart - 1000).total, baseline);
const afterDay = estimateDebtWithInterest(interestStart + 86_400_000);
close(afterDay.interest, Math.round(DEBT_INTEREST_METRICS.perDay));
close(afterDay.total, baseline + afterDay.interest);
close(estimateDebtWithInterest(forecastEnd + 86_400_000).total, estimateDebtWithInterest(forecastEnd).total);

assert.equal(YEARLY_REVENUE_SPLITS.length,5,'HMRC official tax history has five sourced years');
for(const row of YEARLY_REVENUE_SPLITS){
  close(row.incomeTax+row.nics+row.vat+row.corpTax+row.otherTaxes,row.totalReceiptsAndBorrowing);
  close(row.borrowing,0);
}
close(YEARLY_REVENUE_SPLITS[0].totalReceiptsAndBorrowing,608.8);
close(YEARLY_REVENUE_SPLITS[4].totalReceiptsAndBorrowing,876.0);
assert.equal(UK_REVENUE_DATA.length, 7, 'Exactly seven HMRC tax groups');
close(HMRC_REVENUE_TOTAL_2024_25, 876.0);
close(HMRC_REVENUE_TOTAL_2025_26, 966.4);
close(LATEST_ONS_NET_DEBT.amount, 3_063_500_000_000);
close(LATEST_ONS_NET_DEBT.percentGdp, 95.8);
close(UK_REVENUE_DATA.reduce((sum, item) => sum + item.percentage, 0), 100);
close(UK_REVENUE_DATA.reduce((a,b)=>a+b.amount,0),HMRC_REVENUE_TOTAL_2024_25);
close(UK_REVENUE_DATA.find(x=>x.id === 'income-tax').amount,309.4);
close(UK_REVENUE_DATA.find(x=>x.id === 'nics').amount,168.8);
close(UK_REVENUE_DATA.find(x=>x.id === 'vat').amount,178.5);
close(UK_REVENUE_DATA.find(x=>x.id === 'corporation-tax').amount,89.7);
assert.ok(!UK_REVENUE_DATA.some(x=>x.id === 'borrowing-shortfall'),
  'Borrowing is NOT HMRC tax revenue');
assert.equal(UK_HISTORICAL_DATA.length,13,'Historical chart must show 13 independently checked ONS fiscal periods');
close(UK_HISTORICAL_DATA[0].borrowing,-16.322);
close(UK_HISTORICAL_DATA[UK_HISTORICAL_DATA.length-1].debtAmount,2915.930);
for(const row of UK_HISTORICAL_DATA){
  close(row.spending - row.receipts,row.borrowing);
}
assert.ok(UK_SPENDING_DATA.some(x=>x.name==='Social protection'),'Official spending category exists');
assert.equal(YEARLY_SPENDING_SPLITS.length,15,'Treasury Table 9 covers every year 2010/11–2024/25');
assert.equal(YEARLY_SPENDING_SPLITS[YEARLY_SPENDING_SPLITS.length-1].year,'2024/25','Spending splits must not add 2025/26');
for(const row of YEARLY_SPENDING_SPLITS){
  close(row.welfare+row.health+row.debtInterest+row.education+row.defence+row.otherServices,row.totalSpending,0.00001);
}
close(YEARLY_SPENDING_SPLITS[0].totalSpending,675.2);
close(YEARLY_SPENDING_SPLITS[YEARLY_SPENDING_SPLITS.length-1].totalSpending,1166.5);
close(YEARLY_SPENDING_SPLITS[YEARLY_SPENDING_SPLITS.length-1].welfare,386.3);
close(YEARLY_SPENDING_SPLITS[YEARLY_SPENDING_SPLITS.length-1].health,242.4);
close(YEARLY_SPENDING_SPLITS[YEARLY_SPENDING_SPLITS.length-1].debtInterest,125.1);
assert.equal(UK_SPENDING_DATA.length, 10, 'Exactly ten official COFOG functional categories');
close(UK_SPENDING_DATA.reduce((a,b)=>a+b.amount,0),1166.5);
close(UK_SPENDING_DATA.find(x=>x.id==='social-protection').amount,386.3);
close(UK_SPENDING_DATA.find(x=>x.id==='health').amount,242.4);
close(UK_SPENDING_DATA.find(x=>x.id==='general-public-services').amount,158.8);
close(UK_SPENDING_DATA.find(x=>x.id==='education').amount,122.9);
close(UK_SPENDING_DATA.find(x=>x.id==='economic-affairs').amount,88.0);
close(UK_SPENDING_DATA.find(x=>x.id==='defence').amount,63.7);
close(UK_SPENDING_DATA.find(x=>x.id==='public-order').amount,51.8);
close(UK_SPENDING_DATA.find(x=>x.id==='housing-communities').amount,21.7);
close(UK_SPENDING_DATA.find(x=>x.id==='environment-rural').amount,17.3);
close(UK_SPENDING_DATA.find(x=>x.id==='culture').amount,13.6);
for (const item of UK_SPENDING_DATA) {
  close(item.percentage, item.amount / 1166.5 * 100, 0.0001);
  assert.equal(item.perCapita, Math.round(item.amount * 1000 / UK_FISCAL_TOTALS.population));
}
assert.ok(UK_SPENDING_DATA.every(x=>x.delVsAme==='Mixed'),
  'COFOG and budget control DEL/AME must not be misrepresented as equivalent');
assert.ok(UK_SPENDING_DATA.every(x=>x.breakdown.length===0),
  'No invented departmental or programme sub-allocations');
const history = UK_HISTORICAL_DATA.find(x=>x.year==='2024/25');
close(history.borrowing, 150.583);
close(history.debtAmount, 2806.144);
close(history.spending, 1289.869);
close(history.receipts, 1139.286);

// Independent internal coherence tests for the IMF October 2026 G20 display.
// These do not replace matching each value to the IMF's original WEO workbook.
const g20Source = fs.readFileSync('src/data/g20FiscalData.ts', 'utf8');
const g20Code = ts.transpileModule(g20Source, {
  compilerOptions: { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.CommonJS }
}).outputText;
const g20Sandbox = { exports: {} };
vm.runInNewContext(g20Code, g20Sandbox, { timeout: 5000 });
const g20 = g20Sandbox.exports.g20FiscalData;
assert.equal(g20.length, 19, 'G20 should list 19 national members only');
assert.equal(new Set(g20.map(row => row.code)).size, 19, 'G20 country codes must be distinct');
assert.ok(g20.some(row => row.code === 'GBR'), 'G20 includes the UK');
for (const row of g20) {
  for (const key of ['debt', 'spending', 'revenue', 'balance']) {
    assert.ok(Number.isFinite(row[key]), 'G20 ' + row.code + ' ' + key + ' is finite');
  }
  assert.ok(row.debt >= 0 && row.spending >= 0 && row.revenue >= 0,
    'G20 stock/flow ratios must not be negative: ' + row.code);
  close(row.revenue - row.spending, row.balance, 0.002);
}
console.log('PASS: IMF G20 national-member count, unique country identifiers and fiscal-balance arithmetic. IMF source-by-source comparison remains an editorial check.');

console.log('PASS: ONS/OBR/HMT/HMRC reconciliations, 15 annual Treasury category splits, historical outturns and demographics.');

// Review regressions for PR #3: modal figures, historical charts, population basis,
// forecast-period expiry, README source note, and layout-sensitive source checks.
const expectedTesPercent = {
  '2010/11': 41.4, '2011/12': 40.3, '2012/13': 39.2, '2013/14': 38.1, '2014/15': 37.3,
  '2015/16': 37.0, '2016/17': 35.8, '2017/18': 35.4, '2018/19': 35.1, '2019/20': 35.2,
  '2020/21': 47.8, '2021/22': 39.8, '2022/23': 40.7, '2023/24': 39.8, '2024/25': 39.5
};
assert.deepEqual(Object.keys(TES_PERCENT_OF_GDP), Object.keys(expectedTesPercent));
for (const [year, value] of Object.entries(expectedTesPercent)) {
  close(TES_PERCENT_OF_GDP[year], value);
}

const expectedPopulationMillions = {
  2010: 62.7595, 2011: 63.2851, 2012: 63.7105, 2013: 64.1382, 2014: 64.6187,
  2015: 65.0870, 2016: 65.6058, 2017: 65.9643, 2018: 66.2867, 2019: 66.6275,
  2020: 66.7399, 2021: 66.9780, 2022: 67.6800, 2023: 68.5880, 2024: 69.2563
};
for (const row of YEARLY_SPENDING_SPLITS) {
  const startYear = Number(row.year.slice(0, 4));
  close(midYearPopulationMillionsForFiscalYear(row.year), expectedPopulationMillions[startYear]);
  close(UK_MIDYEAR_POPULATION_MILLIONS[startYear], expectedPopulationMillions[startYear]);
}
close(UK_MIDYEAR_POPULATION_MILLIONS[2024], UK_FISCAL_TOTALS.population);
assert.equal(UK_MIDYEAR_POPULATION_MILLIONS[2025], undefined, 'Do not refresh historical modal populations to mid-2025');
assert.equal(Math.round(YEARLY_SPENDING_SPLITS[0].welfare * 1000 / midYearPopulationMillionsForFiscalYear('2010/11')), 3671);
assert.equal(Math.round(YEARLY_SPENDING_SPLITS[YEARLY_SPENDING_SPLITS.length - 1].welfare * 1000 / midYearPopulationMillionsForFiscalYear('2024/25')), 5578);

const surplusYears = UK_HISTORICAL_DATA.filter(row => row.borrowing < 0);
assert.equal(surplusYears.length, 1, 'Only 2000/01 is a surplus year in the selected historical series');
assert.equal(surplusYears[0].year, '2000/01');
close(surplusYears[0].borrowing, -16.322);
close(UK_HISTORICAL_DATA.find(row => row.year === '2020/21').borrowing, 310.842);
assert.ok(UK_HISTORICAL_DATA.every(row => Number.isFinite(row.receipts) && row.receipts > 0),
  'Historical receipts series must be present for the Spending vs Tax chart');
close(UK_HISTORICAL_DATA[0].receipts, 406.437);
close(UK_HISTORICAL_DATA.find(row => row.year === '2024/25').receipts, 1139.286);

assert.equal(OBR_INTEREST_FORECAST_END, Date.parse('2027-04-01T00:00:00+01:00'));
assert.equal(OBR_INTEREST_FORECAST_END_LABEL, '31 March 2027');
assert.equal(isObrInterestForecastExpired(OBR_INTEREST_FORECAST_END - 1000), false);
assert.equal(isObrInterestForecastExpired(OBR_INTEREST_FORECAST_END), true);
close(estimateDebtWithInterest(OBR_INTEREST_FORECAST_END + 86_400_000).interest,
  estimateDebtWithInterest(OBR_INTEREST_FORECAST_END).interest);
close(DEBT_INTEREST_METRICS.annualAmount, 123900000000);
close(DEBT_INTEREST_METRICS.perSecond, 3928.843226788432, 0.0000001);

const modalSource = fs.readFileSync('src/components/YearlySplitGraphs.tsx', 'utf8');
assert.match(modalSource, /Expenditure on services as % of GDP/);
assert.match(modalSource, /public sector net borrowing of £310\.842bn/);
assert.match(modalSource, /Treasury public sector debt interest that year was £129\.1bn/);
assert.match(modalSource, /midYearPopulationMillionsForFiscalYear/);
assert.match(modalSource, /series UKPOP, released 26 November 2026/);
assert.match(modalSource, /aria-label="Close enlarged breakdown"/);
assert.match(modalSource, /aria-label="Previous Year"/);
assert.match(modalSource, /aria-label="Next Year"/);
assert.doesNotMatch(modalSource, /~44\.3%/);
assert.doesNotMatch(modalSource, /£313bn emergency borrowing/);
assert.doesNotMatch(modalSource, /£111\.8bn/);
assert.doesNotMatch(modalSource, /UK_FISCAL_TOTALS\.population/);

const historicalSource = fs.readFileSync('src/components/HistoricalTab.tsx', 'utf8');
assert.match(historicalSource, /item\.receipts/);
assert.match(historicalSource, /Receipts \(ONS current receipts\)/);
assert.match(historicalSource, /item\.borrowing < 0/);
assert.match(historicalSource, /negative borrowing/);
assert.doesNotMatch(historicalSource, /Math\.max\(0, item\.borrowing\)/);

const tickerSource = fs.readFileSync('src/components/DebtInterestTicker.tsx', 'utf8');
assert.match(tickerSource, /OBR_INTEREST_FORECAST_END/);
assert.match(tickerSource, /Illustration ended/);
assert.match(tickerSource, /31 March 2027|OBR_INTEREST_FORECAST_END_LABEL/);
assert.match(tickerSource, /isObrInterestForecastExpired/);

const readme = fs.readFileSync('README.md', 'utf8');
assert.match(readme, /£310\.842bn/);
assert.match(readme, /DZLS/);
assert.match(readme, /22 December 2026/);
assert.doesNotMatch(readme, /£313bn/);

const css = fs.readFileSync('src/index.css', 'utf8');
assert.match(css, /overflow-x:\s*clip/);

console.log('PASS: modal GDP shares, historical notes, year-specific UKPOP per-person basis, surplus borrowing axis, receipts series, forecast-period expiry, README DZLS note and overflow guards.');
