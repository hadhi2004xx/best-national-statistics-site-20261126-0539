// NusaData figures: Indonesia, verified against the publishers named on
// each row. Every number below carries its source and year; the site shows
// both next to the figure. No figure here is estimated by this site, except
// where the row itself says "projection" or "estimate" as the publisher does.

export const SITE = {
  name: "NusaData",
  title: "NusaData — Statistik Indonesia",
  tagline: "Indonesia in numbers. Every figure sourced, every year labelled.",
  updated: "26 November 2026",
  country: "Indonesia",
};

// Headline indicators shown on the overview (value, unit, source, year).
export const HEADLINE = [
  { key: "population", label: "Population", value: 281.6, unit: "million", note: "mid-year", source: "BPS", year: 2024, decimals: 1 },
  { key: "gdp", label: "GDP", value: 22139, unit: "Rp trillion", note: "current prices", source: "BPS", year: 2024 },
  { key: "gdpUsd", label: "GDP", value: 1396.3, unit: "US$ billion", note: "current US$", source: "World Bank", year: 2024 },
  { key: "gdpPerCapita", label: "GDP per capita", value: 4958, unit: "US$", note: "current US$", source: "IMF WEO / EIU", year: 2024 },
  { key: "growth", label: "Real GDP growth", value: 5.03, unit: "%", note: "year on year", source: "BPS", year: 2024 },
  { key: "inflation", label: "Inflation", value: 2.92, unit: "%", note: "Dec, year on year", source: "BPS", year: 2025 },
  { key: "unemployment", label: "Open unemployment", value: 4.85, unit: "%", note: "of labour force", source: "BPS", year: 2025 },
  { key: "poverty", label: "Poverty rate", value: 8.07, unit: "%", note: "of population", source: "BPS", year: 2026 },
  { key: "hdi", label: "Human Development Index", value: 75.02, unit: "points", note: "IPM, 0-100 scale", source: "BPS", year: 2024 },
];

// Population, mid-year, millions (BPS; 2025 is the BPS projection).
export const POPULATION_SERIES = [
  { year: 2020, pop: 270.2 },
  { year: 2021, pop: 272.7 },
  { year: 2022, pop: 275.7 },
  { year: 2023, pop: 278.7 },
  { year: 2024, pop: 281.6 },
  { year: 2025, pop: 284.4, est: true },
];

// Age structure, % of population (World Bank WDI, 2024).
export const AGE_STRUCTURE = [
  { group: "0-14 years", share: 24.6 },
  { group: "15-64 years", share: 68.1 },
  { group: "65+ years", share: 7.3 },
];

// Seven geographical units, mid-2025 population (BPS estimates).
export const ISLAND_GROUPS = [
  { group: "Java", pop: 158079100, share: 55.6, largest: "Jakarta" },
  { group: "Sumatra", pop: 62259500, share: 21.9, largest: "Medan" },
  { group: "Sulawesi", pop: 21044800, share: 7.4, largest: "Makassar" },
  { group: "Kalimantan", pop: 17951300, share: 6.3, largest: "Samarinda" },
  { group: "Nusa Tenggara", pop: 15935000, share: 5.6, largest: "Denpasar" },
  { group: "Papua", pop: 5824500, share: 2.0, largest: "Jayapura" },
  { group: "Maluku", pop: 3344200, share: 1.2, largest: "Ambon" },
];

// Largest provinces by population, mid-2024 (BPS). 38 provinces in total;
// the smallest is South Papua, 549,651 people (mid-2025, BPS).
export const TOP_PROVINCES = [
  { name: "West Java", id: "Jawa Barat", pop: 50345200, share: 17.9, capital: "Bandung" },
  { name: "East Java", id: "Jawa Timur", pop: 41814500, share: 14.9, capital: "Surabaya" },
  { name: "Central Java", id: "Jawa Tengah", pop: 37892300, share: 13.5, capital: "Semarang" },
  { name: "North Sumatra", id: "Sumatera Utara", pop: 15588500, share: 5.5, capital: "Medan" },
  { name: "Banten", id: "Banten", pop: 11834087, share: 4.2, capital: "Serang" },
  { name: "Jakarta", id: "DKI Jakarta", pop: 11135191, share: 3.9, capital: "Jakarta" },
];

// Real GDP growth, % year on year (BPS; 2025 is the IMF estimate).
export const GDP_GROWTH = [
  { year: 2020, growth: -2.07 },
  { year: 2021, growth: 3.7 },
  { year: 2022, growth: 5.31 },
  { year: 2023, growth: 5.05 },
  { year: 2024, growth: 5.03 },
  { year: 2025, growth: 5.11, est: true },
];

// GDP by sector, % of nominal GDP (BPS, 2024).
export const GDP_SECTORS = [
  { sector: "Manufacturing", share: 19.0 },
  { sector: "Wholesale & retail trade", share: 13.1 },
  { sector: "Agriculture, forestry & fishery", share: 12.6 },
  { sector: "Construction", share: 10.1 },
  { sector: "Mining & quarrying", share: 9.2 },
  { sector: "Transportation & storage", share: 6.1 },
  { sector: "Information & communication", share: 4.3 },
  { sector: "Government administration", share: 3.0 },
  { sector: "Hotels & restaurants", share: 2.6 },
  { sector: "Real estate", share: 2.4 },
  { sector: "Business services", share: 1.9 },
  { sector: "Electricity & gas", share: 1.0 },
  { sector: "Other services", share: 14.7 },
];

// GDP by expenditure, % of nominal GDP (BPS, 2024).
export const GDP_EXPENDITURE = [
  { item: "Household consumption", share: 54.0 },
  { item: "Fixed-asset investment", share: 29.1 },
  { item: "Exports of goods & services", share: 22.3 },
  { item: "Government consumption", share: 7.7 },
  { item: "Imports of goods & services", share: -20.5 },
];

// Merchandise trade, US$ billion (World Bank / BPS).
export const TRADE = [
  { year: 2022, exports: 291.9, imports: 237.4 },
  { year: 2023, exports: 258.8, imports: 221.9 },
  { year: 2024, exports: 264.7, imports: 233.7 },
];

// Largest trading partners, ranked (BPS, 2024). No values: ranks only.
export const TRADE_PARTNERS = {
  exports: ["China", "United States", "Japan", "India", "Singapore"],
  imports: ["China", "Singapore", "Japan", "United States", "Thailand"],
};

// Headline inflation, December year on year, % (BPS).
export const INFLATION_ANNUAL = [
  { year: 2020, rate: 1.68 },
  { year: 2021, rate: 1.87 },
  { year: 2022, rate: 5.51 },
  { year: 2023, rate: 2.61 },
  { year: 2024, rate: 1.57 },
  { year: 2025, rate: 2.92 },
];

// Monthly inflation, year on year, % (BPS, 2025).
export const INFLATION_2025_MONTHLY = [
  { month: "Jan", rate: 0.76 },
  { month: "Feb", rate: -0.09 },
  { month: "Mar", rate: 1.03 },
  { month: "Apr", rate: 1.95 },
  { month: "May", rate: 1.6 },
  { month: "Jun", rate: 1.87 },
  { month: "Jul", rate: 2.37 },
  { month: "Aug", rate: 2.31 },
  { month: "Sep", rate: 2.65 },
  { month: "Oct", rate: 2.86 },
  { month: "Nov", rate: 2.72 },
  { month: "Dec", rate: 2.92 },
];

// Open unemployment rate, % of labour force (BPS Sakernas).
export const UNEMPLOYMENT_SERIES = [
  { label: "Aug 2020", rate: 7.07 },
  { label: "Aug 2021", rate: 6.49 },
  { label: "Aug 2022", rate: 5.86 },
  { label: "Aug 2023", rate: 5.32 },
  { label: "Aug 2024", rate: 4.91 },
  { label: "Feb 2025", rate: 4.76 },
  { label: "Aug 2025", rate: 4.85 },
];

// Labour market snapshot, February 2025 (BPS Sakernas).
export const LABOUR = {
  workingAge: 216.79,
  labourForce: 153.05,
  employed: 145.77,
  unemployed: 7.28,
  formalShare: 40.6,
  informalShare: 59.4,
  youthUnemployment: 16.9,
  youthNote: "ages 15-24, Aug 2025",
  fullTimeShare: 66.19,
  partTimeShare: 25.81,
  underemployedShare: 8.0,
  wageFormal: 3.27,
  wageInformal: 1.95,
};

// Employment by sector, % of employed (BPS, Aug 2025).
export const EMPLOYMENT_SECTORS = [
  { sector: "Agriculture", share: 28.15 },
  { sector: "Trade", share: 18.73 },
  { sector: "Manufacturing", share: 13.86 },
  { sector: "Other services & industry", share: 39.26 },
];

// Poverty, % of population (BPS). Sep 2024: 24.06 million people.
export const POVERTY_SERIES = [
  { label: "Mar 2024", rate: 9.03, people: 25.22 },
  { label: "Sep 2024", rate: 8.57, people: 24.06 },
  { label: "Mar 2025", rate: 8.47, people: null },
  { label: "Sep 2025", rate: 8.25, people: null },
  { label: "Mar 2026", rate: 8.07, people: 22.93 },
];

export const POVERTY_LINE = { value: 595242, unit: "Rp per capita per month", source: "BPS", year: 2024, month: "Sep" };
export const POVERTY_URBAN_RURAL = { urban: 6.66, rural: 11.34, source: "BPS", year: 2024, month: "Sep" };

// Sources page: what each publisher supplied.
export const SOURCES = [
  { publisher: "BPS — Statistics Indonesia", covers: "Population (mid-year), GDP and growth, sector and expenditure shares, inflation and CPI, unemployment and labour force, poverty and the poverty line, Human Development Index, life expectancy", years: "2020-2026", note: "National statistical office; figures as released in BPS statistical releases and the Statistical Yearbook of Indonesia 2025." },
  { publisher: "World Bank — World Development Indicators", covers: "GDP in current US$, merchandise exports and imports, urban population share, age structure, fertility rate, life expectancy (international series)", years: "2024", note: "International series; population and GDP totals differ slightly from BPS mid-year figures because methods differ." },
  { publisher: "IMF — World Economic Outlook", covers: "GDP per capita in current US$ (with EIU), 2025 growth estimate", years: "2024-2025", note: "2025 growth is an estimate, labelled as such wherever shown." },
  { publisher: "UN — World Population Prospects", covers: "Median age", years: "2024", note: "UN medium variant." },
  { publisher: "Ministry of Health / BPS life tables", covers: "Life expectancy at birth (national series)", years: "2025", note: "74.46 years; the World Bank international series gives 71.3 years for 2024 — different methods, both labelled." },
  { publisher: "CIA World Factbook", covers: "GDP at purchasing power parity", years: "2024", note: "US$ 4,102 billion." },
];

export const METHODS = [
  "BPS mid-year population (281.6 million, 2024) and the World Bank total (283.5 million, 2024) differ because BPS counts residents at mid-year from census-based projections while the World Bank uses its own series; this site uses BPS figures for national series and labels World Bank figures where they appear.",
  "Growth and inflation are year-on-year rates; December inflation is the rate for the full calendar year.",
  "Provincial populations are BPS mid-2024 estimates; island-group populations are BPS mid-2025 estimates. Shares are computed from the same totals and rounded to one decimal.",
  "Figures are rounded as published; shares may not sum to exactly 100 because of rounding.",
];
