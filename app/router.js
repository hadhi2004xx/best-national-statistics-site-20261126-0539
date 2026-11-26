// Hash router: one section per route, every route reached by a link.
// Sections are plain functions returning HTML strings; charts are SVG.

import {
  AGE_STRUCTURE, EMPLOYMENT_SECTORS, GDP_EXPENDITURE, GDP_GROWTH, GDP_SECTORS,
  HEADLINE, INFLATION_2025_MONTHLY, INFLATION_ANNUAL, ISLAND_GROUPS, LABOUR,
  METHODS, POPULATION_SERIES, POVERTY_LINE, POVERTY_SERIES, POVERTY_URBAN_RURAL,
  SITE, SOURCES, TOP_PROVINCES, TRADE, TRADE_PARTNERS, UNEMPLOYMENT_SERIES,
} from "./data.js";
import { barChart, fmt, hbarChart, lineChart } from "./charts.js";

const view = document.getElementById("view");

function srcLine(source, year, extra = "") {
  return `<p class="source-line">Source: <strong>${source}, ${year}</strong>${extra ? ` · ${extra}` : ""}</p>`;
}

function kpiCard(h) {
  return `<article class="kpi">
    <p class="kpi-label">${h.label}</p>
    <p class="kpi-value">${fmt(h.value, h.decimals ?? (h.key === "growth" || h.key === "inflation" || h.key === "unemployment" || h.key === "poverty" || h.key === "hdi" ? 2 : 0))}<span class="kpi-unit">${h.unit}</span></p>
    <p class="kpi-note">${h.note}</p>
    <p class="kpi-source">${h.source} · ${h.year}</p>
  </article>`;
}

function sectionHead(index, title, note = "") {
  return `<div class="section-head"><span class="section-index">${index}</span><h2 class="section-title">${title}</h2>${note ? `<span class="section-note">${note}</span>` : ""}</div>`;
}

function renderOverview() {
  const pop = POPULATION_SERIES.map((p) => ({ x: String(p.year), y: p.pop }));
  const growth = GDP_GROWTH.map((g) => ({ label: String(g.year), value: g.growth }));
  const poverty = POVERTY_SERIES[POVERTY_SERIES.length - 1];
  return `
  <p class="page-kicker">National statistics · ${SITE.country}</p>
  <h1 class="page-title">Indonesia in numbers</h1>
  <p class="page-lede">The fourth most populous country on earth and the largest economy in
  Southeast Asia. <strong>281.6 million people, Rp 22,139 trillion of output, 5.03% growth</strong> —
  every figure below carries the publisher and year it came from.</p>

  <div class="kpi-grid compact">${HEADLINE.slice(0, 6).map(kpiCard).join("")}</div>

  <section class="section section-tight">
    ${sectionHead("01", "Population keeps growing, slowly", "BPS · 2020–2025")}
    <div class="grid-2">
      <div class="panel">
        <p class="panel-title">Population, mid-year</p>
        <p class="panel-sub">Millions of people. 2025 is the BPS projection.</p>
        ${lineChart(pop, { height: 220, format: (v) => fmt(v, 1), yMin: 265 })}
        ${srcLine("BPS", "2020–2025", "Statistical Yearbook of Indonesia 2025")}
      </div>
      <div class="panel">
        <p class="panel-title">Real GDP growth</p>
        <p class="panel-sub">Percent, year on year. 2025 is the IMF estimate.</p>
        ${barChart(growth, { height: 220, format: (v) => fmt(v, 2) + "%" })}
        ${srcLine("BPS", "2020–2024", "IMF WEO for 2025")}
      </div>
    </div>
  </section>

  <section class="section">
    ${sectionHead("02", "Poverty is at its lowest ever recorded", "BPS · Mar 2026")}
    <div class="callout"><p><strong>${poverty.rate}% of Indonesians — ${poverty.people} million people — lived below the
    national poverty line in March 2026</strong>, down from 9.03% in March 2024. The line itself was
    Rp 595,242 per person per month in September 2024.</p></div>
    <p class="source-line">Source: <strong>BPS, Susenas Mar 2024 – Mar 2026</strong></p>
    <p>See the full series in <a href="#/employment">Employment &amp; poverty</a>, the price picture in
    <a href="#/prices">Prices</a>, and where people live in <a href="#/provinces">Provinces</a>.</p>
  </section>`;
}

function renderPopulation() {
  const pop = POPULATION_SERIES.map((p) => ({ x: String(p.year), y: p.pop }));
  const ages = AGE_STRUCTURE.map((a) => ({ label: a.group, value: a.share }));
  const islands = [...ISLAND_GROUPS].sort((a, b) => b.pop - a.pop)
    .map((g) => ({ label: g.group, value: g.pop / 1e6, note: `${g.share}%` }));
  return `
  <p class="page-kicker">02 · People</p>
  <h1 class="page-title">Population</h1>
  <p class="page-lede"><strong>281.6 million people at mid-2024 (BPS)</strong>, growing about 0.8% a year.
  More than half live on Java; the median Indonesian is 30 years old.</p>

  <section class="section">
    ${sectionHead("01", "How the population grew", "BPS · 2020–2025")}
    <div class="panel">
      <p class="panel-title">Population, mid-year, millions</p>
      ${lineChart(pop, { format: (v) => fmt(v, 1), yMin: 265 })}
      ${srcLine("BPS", "2020–2025", "2025 is the BPS projection (284.4 million)")}
    </div>
  </section>

  <section class="section">
    ${sectionHead("02", "A young, working-age country", "World Bank · 2024")}
    <div class="grid-2">
      <div class="panel">
        <p class="panel-title">Age structure, % of population</p>
        ${hbarChart(ages, { format: (v) => fmt(v, 1) + "%" })}
        ${srcLine("World Bank WDI", "2024")}
      </div>
      <div class="panel">
        <p class="panel-title">At a glance</p>
        <ul class="stat-list">
          <li><span>Median age</span><span class="stat-value">30.1 years<small>UN · 2024</small></span></li>
          <li><span>Fertility rate</span><span class="stat-value">2.1<small>World Bank · 2024</small></span></li>
          <li><span>Urban population</span><span class="stat-value">59.0%<small>World Bank · 2024</small></span></li>
          <li><span>Life expectancy</span><span class="stat-value">74.5 years<small>BPS · 2025</small></span></li>
          <li><span>Population density</span><span class="stat-value">148 / km²<small>BPS · 2024</small></span></li>
          <li><span>Human Development Index</span><span class="stat-value">75.02<small>BPS · 2024</small></span></li>
        </ul>
      </div>
    </div>
  </section>

  <section class="section">
    ${sectionHead("03", "Where people live", "BPS · mid-2025")}
    <div class="grid-2">
      <div class="panel">
        <p class="panel-title">Population by island group, millions</p>
        ${hbarChart(islands, { format: (v) => fmt(v, 1) })}
        ${srcLine("BPS", "mid-2025", "seven geographical units")}
      </div>
      <div class="panel">
        <p class="panel-title">Largest provinces, mid-2024</p>
        ${hbarChart(TOP_PROVINCES.map((p) => ({ label: p.name, value: p.pop / 1e6, note: `${p.share}%` })), { format: (v) => fmt(v, 1) })}
        ${srcLine("BPS", "2024", "38 provinces; smallest is South Papua, 0.55 million")}
      </div>
    </div>
    <p style="margin-top:16px">Full provincial table, sortable and searchable, in
    <a href="#/provinces">Provinces</a>.</p>
  </section>`;
}

function renderEconomy() {
  const growth = GDP_GROWTH.map((g) => ({ label: String(g.year), value: g.growth }));
  const sectors = [...GDP_SECTORS].sort((a, b) => b.share - a.share)
    .map((s) => ({ label: s.sector, value: s.share }));
  const trade = TRADE.map((t) => ({ label: String(t.year), value: t.exports - t.imports }));
  return `
  <p class="page-kicker">03 · Money</p>
  <h1 class="page-title">Economy</h1>
  <p class="page-lede"><strong>Rp 22,139 trillion of GDP in 2024 (BPS)</strong> — US$ 1,396.3 billion,
  US$ 4,958 per person — growing 5.03% in real terms. Manufacturing is the largest
  single sector; household spending is more than half of demand.</p>

  <section class="section">
    ${sectionHead("01", "Growth, year by year", "BPS · 2020–2025")}
    <div class="grid-2">
      <div class="panel">
        <p class="panel-title">Real GDP growth, % year on year</p>
        ${barChart(growth, { format: (v) => fmt(v, 2) + "%" })}
        ${srcLine("BPS", "2020–2024", "2025 is the IMF estimate, 5.11%")}
      </div>
      <div class="panel">
        <p class="panel-title">Trade balance, goods, US$ billion</p>
        <p class="panel-sub">Exports minus imports. Surplus every year shown.</p>
        ${barChart(trade, { format: (v) => "$" + fmt(v, 1) + "B" })}
        ${srcLine("World Bank / BPS", "2022–2024", "exports $264.7B, imports $233.7B in 2024")}
      </div>
    </div>
  </section>

  <section class="section">
    ${sectionHead("02", "What the economy is made of", "BPS · 2024")}
    <div class="grid-2">
      <div class="panel">
        <p class="panel-title">GDP by sector, % of nominal GDP</p>
        ${hbarChart(sectors, { format: (v) => fmt(v, 1) + "%" })}
        ${srcLine("BPS", "2024", "shares sum to 100 with rounding")}
      </div>
      <div class="panel">
        <p class="panel-title">GDP by expenditure, % of nominal GDP</p>
        <ul class="stat-list">
          ${GDP_EXPENDITURE.map((e) => `<li><span>${e.item}</span><span class="stat-value">${e.share > 0 ? "" : "−"}${fmt(Math.abs(e.share), 1)}%</span></li>`).join("")}
        </ul>
        ${srcLine("BPS", "2024")}
        <p class="panel-sub" style="margin-top:14px">Largest trading partners, ranked 2024 (BPS):
        exports — ${TRADE_PARTNERS.exports.join(", ")}; imports — ${TRADE_PARTNERS.imports.join(", ")}.</p>
      </div>
    </div>
  </section>`;
}

let priceMode = "annual";

function inflationChartHtml() {
  if (priceMode === "monthly") {
    const pts = INFLATION_2025_MONTHLY.map((m) => ({ x: m.month, y: m.rate }));
    return lineChart(pts, { format: (v) => fmt(v, 2) + "%", yMin: -0.5, yMax: 3.2 });
  }
  const bars = INFLATION_ANNUAL.map((y) => ({ label: String(y.year), value: y.rate }));
  return barChart(bars, { format: (v) => fmt(v, 2) + "%" });
}

function renderPrices() {
  return `
  <p class="page-kicker">04 · Prices</p>
  <h1 class="page-title">Prices &amp; inflation</h1>
  <p class="page-lede">Headline inflation ended 2025 at <strong>2.92% year on year (BPS)</strong>, inside
  Bank Indonesia's 2.5% ± 1% target band — after the 2022 spike to 5.51% and the 2024 low of 1.57%.</p>

  <section class="section">
    ${sectionHead("01", "Inflation", "BPS · CPI, 2022 = 100")}
    <div class="panel">
      <div class="controls">
        <span class="toggle" role="group" aria-label="Inflation view">
          <button type="button" data-price-mode="annual" aria-pressed="${priceMode === "annual"}">Annual, 2020–2025</button>
          <button type="button" data-price-mode="monthly" aria-pressed="${priceMode === "monthly"}">Monthly, 2025</button>
        </span>
        <label id="price-caption">${priceMode === "annual" ? "December year-on-year rate, %" : "Year-on-year rate by month, %"}</label>
      </div>
      <div id="inflation-chart">${inflationChartHtml()}</div>
      ${srcLine("BPS", "2020–2025", "CPI Dec 2025: 109.92; Dec 2024: 106.80")}
    </div>
    <div class="callout"><p><strong>Food prices rose fastest in 2025:</strong> the food, beverages &amp; tobacco
    group was up 4.58% year on year in December 2025 (food alone +4.95%), against headline inflation of 2.92%.</p></div>
    <p class="source-line">Source: <strong>BPS, CPI release 5 January 2026</strong></p>
  </section>`;
}

function renderEmployment() {
  const unemp = UNEMPLOYMENT_SERIES.map((u) => ({ x: u.label, y: u.rate }));
  const sectors = EMPLOYMENT_SECTORS.map((s) => ({ label: s.sector, value: s.share }));
  const poverty = POVERTY_SERIES.map((p) => ({ x: p.label, y: p.rate }));
  return `
  <p class="page-kicker">05 · Work &amp; welfare</p>
  <h1 class="page-title">Employment &amp; poverty</h1>
  <p class="page-lede">Open unemployment was <strong>4.85% in August 2025 (BPS)</strong> — 7.46 million
  people out of a labour force of about 154 million. Poverty, at 8.07% in March 2026, is the
  lowest BPS has ever recorded.</p>

  <section class="section">
    ${sectionHead("01", "Unemployment is falling from its pandemic peak", "BPS Sakernas")}
    <div class="grid-2">
      <div class="panel">
        <p class="panel-title">Open unemployment rate, % of labour force</p>
        ${lineChart(unemp, { format: (v) => fmt(v, 2) + "%", yMin: 4 })}
        ${srcLine("BPS Sakernas", "Aug 2020 – Aug 2025")}
      </div>
      <div class="panel">
        <p class="panel-title">Labour market, February 2025</p>
        <ul class="stat-list">
          <li><span>Working-age population</span><span class="stat-value">${fmt(LABOUR.workingAge, 2)} million<small>BPS</small></span></li>
          <li><span>Labour force</span><span class="stat-value">${fmt(LABOUR.labourForce, 2)} million<small>BPS</small></span></li>
          <li><span>Employed</span><span class="stat-value">${fmt(LABOUR.employed, 2)} million<small>BPS</small></span></li>
          <li><span>Unemployed</span><span class="stat-value">${fmt(LABOUR.unemployed, 2)} million<small>BPS</small></span></li>
          <li><span>Formal workers</span><span class="stat-value">${fmt(LABOUR.formalShare, 1)}%<small>of employed</small></span></li>
          <li><span>Informal workers</span><span class="stat-value">${fmt(LABOUR.informalShare, 1)}%<small>of employed</small></span></li>
          <li><span>Youth unemployment, 15–24</span><span class="stat-value">${fmt(LABOUR.youthUnemployment, 1)}%<small>BPS · Aug 2025</small></span></li>
          <li><span>Average wage, formal</span><span class="stat-value">Rp ${fmt(LABOUR.wageFormal, 2)}m / mo<small>BPS · 2024</small></span></li>
          <li><span>Average wage, informal</span><span class="stat-value">Rp ${fmt(LABOUR.wageInformal, 2)}m / mo<small>BPS · 2024</small></span></li>
        </ul>
      </div>
    </div>
  </section>

  <section class="section">
    ${sectionHead("02", "Where people work", "BPS · Aug 2025")}
    <div class="panel">
      <p class="panel-title">Employment by sector, % of employed</p>
      ${hbarChart(sectors, { format: (v) => fmt(v, 2) + "%" })}
      ${srcLine("BPS Sakernas", "Aug 2025", "agriculture 28.15%, trade 18.73%, manufacturing 13.86%")}
    </div>
  </section>

  <section class="section">
    ${sectionHead("03", "Poverty, at its lowest ever", "BPS · Susenas")}
    <div class="grid-2">
      <div class="panel">
        <p class="panel-title">Poverty rate, % of population</p>
        ${lineChart(poverty, { format: (v) => fmt(v, 2) + "%", yMin: 7.5 })}
        ${srcLine("BPS", "Mar 2024 – Mar 2026")}
      </div>
      <div class="panel">
        <p class="panel-title">The poverty line</p>
        <ul class="stat-list">
          <li><span>Poverty line</span><span class="stat-value">Rp ${fmt(POVERTY_LINE.value)}<small>per capita / month · Sep 2024</small></span></li>
          <li><span>Poor people, Sep 2024</span><span class="stat-value">24.06 million<small>8.57% of population</small></span></li>
          <li><span>Poor people, Mar 2026</span><span class="stat-value">22.93 million<small>8.07% of population</small></span></li>
          <li><span>Urban poverty, Sep 2024</span><span class="stat-value">${fmt(POVERTY_URBAN_RURAL.urban, 2)}%<small>BPS</small></span></li>
          <li><span>Rural poverty, Sep 2024</span><span class="stat-value">${fmt(POVERTY_URBAN_RURAL.rural, 2)}%<small>BPS</small></span></li>
        </ul>
      </div>
    </div>
  </section>`;
}

let provSort = { key: "pop", dir: -1 };
let provQuery = "";

function provRows() {
  const q = provQuery.trim().toLowerCase();
  const rows = TOP_PROVINCES.filter((p) => !q || p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q));
  rows.sort((a, b) => {
    const k = provSort.key;
    const av = a[k], bv = b[k];
    const cmp = typeof av === "string" ? av.localeCompare(bv) : av - bv;
    return cmp * provSort.dir;
  });
  return rows;
}

function renderProvinces() {
  const groups = [...ISLAND_GROUPS].sort((a, b) => b.pop - a.pop);
  const options = TOP_PROVINCES.map((p) => `<option value="${p.name}">${p.name}</option>`).join("");
  return `
  <p class="page-kicker">06 · Regions</p>
  <h1 class="page-title">Provinces &amp; regions</h1>
  <p class="page-lede">Indonesia has <strong>38 provinces</strong> grouped into seven geographical
  units. Java alone holds 55.6% of the population; the six largest
  provinces are all on Java except North Sumatra.</p>

  <section class="section">
    ${sectionHead("01", "Seven island groups", "BPS · mid-2025")}
    <div class="table-wrap"><table class="data">
      <thead><tr><th>Island group</th><th>Population</th><th>Share</th><th>Largest city</th></tr></thead>
      <tbody>
        ${groups.map((g) => `<tr><td>${g.group}</td><td>${fmt(g.pop)}</td><td>${fmt(g.share, 1)}%</td><td>${g.largest}</td></tr>`).join("")}
        <tr><td><strong>Indonesia</strong></td><td><strong>284,438,400</strong></td><td><strong>100.0%</strong></td><td>Jakarta</td></tr>
      </tbody>
    </table></div>
    ${srcLine("BPS", "mid-2025", "totals as published; shares computed from the same totals")}
  </section>

  <section class="section">
    ${sectionHead("02", "Largest provinces", "BPS · mid-2024")}
    <div class="controls">
      <label for="prov-search">Search provinces</label>
      <input type="search" id="prov-search" placeholder="Type a name or capital…" value="${provQuery.replace(/"/g, "&quot;")}">
      <span class="source-line" style="margin:0">Click a column to sort.</span>
    </div>
    <div class="table-wrap"><table class="data">
      <thead><tr>
        <th><button type="button" class="sort-btn" data-prov-sort="name">Province ↕</button></th>
        <th><button type="button" class="sort-btn" data-prov-sort="pop">Population ↕</button></th>
        <th><button type="button" class="sort-btn" data-prov-sort="share">Share ↕</button></th>
        <th>Capital</th>
      </tr></thead>
      <tbody id="prov-body"></tbody>
    </table></div>
    ${srcLine("BPS", "2024", "six largest of 38 provinces; smallest is South Papua, 549,651 (mid-2025)")}
  </section>

  <section class="section">
    ${sectionHead("03", "Compare two provinces", "BPS · mid-2024")}
    <div class="controls">
      <label for="cmp-a">Province A</label>
      <select id="cmp-a">${options}</select>
      <label for="cmp-b">Province B</label>
      <select id="cmp-b">${options.replace(`value="East Java"`, `value="East Java" selected`)}</select>
    </div>
    <div class="compare-box" id="cmp-box"></div>
  </section>`;
}

function provBodyHtml() {
  const rows = provRows();
  if (rows.length === 0) return `<tr><td colspan="4">No province matches “${provQuery}”. Try another name.</td></tr>`;
  return rows.map((p) => `<tr><td>${p.name} <span style="color:var(--ink-faint)">(${p.id})</span></td><td>${fmt(p.pop)}</td><td>${fmt(p.share, 1)}%</td><td>${p.capital}</td></tr>`).join("");
}

function cmpHtml(aName, bName) {
  const pick = (n) => TOP_PROVINCES.find((p) => p.name === n) || TOP_PROVINCES[0];
  const cell = (p) => `<div class="compare-cell"><h3>${p.name}</h3>
    <ul class="stat-list">
      <li><span>Population</span><span class="stat-value">${fmt(p.pop)}</span></li>
      <li><span>Share of Indonesia</span><span class="stat-value">${fmt(p.share, 1)}%</span></li>
      <li><span>Capital</span><span class="stat-value">${p.capital}</span></li>
      <li><span>Rank by population</span><span class="stat-value">#${TOP_PROVINCES.findIndex((q) => q.name === p.name) + 1} of 38</span></li>
    </ul></div>`;
  return cell(pick(aName)) + cell(pick(bName));
}

function renderSources() {
  return `
  <p class="page-kicker">07 · Provenance</p>
  <h1 class="page-title">Sources &amp; methods</h1>
  <p class="page-lede">Every figure on this site names its publisher and year where it appears.
  This page collects the publishers, what each supplied, and the judgements made when
  two publishers disagree.</p>

  <section class="section">
    ${sectionHead("01", "Publishers", "")}
    ${SOURCES.map((s) => `<div class="panel"><p class="panel-title">${s.publisher} · ${s.years}</p>
      <p style="margin:0 0 8px">${s.covers}.</p>
      <p class="source-line" style="margin:0">${s.note}</p></div>`).join("")}
  </section>

  <section class="section">
    ${sectionHead("02", "Methods &amp; notes", "")}
    <div class="panel"><ul class="stat-list">
      ${METHODS.map((m) => `<li style="display:block"><span>${m}</span></li>`).join("")}
    </ul></div>
    <p style="margin-top:16px">NusaData is an independent reference site, not affiliated with BPS or any
    government body. Figures are republished as released; rounding is the publisher's.</p>
  </section>`;
}

const ROUTES = {
  overview: renderOverview,
  population: renderPopulation,
  economy: renderEconomy,
  prices: renderPrices,
  employment: renderEmployment,
  provinces: renderProvinces,
  sources: renderSources,
};

function bindRoute(name) {
  if (name === "prices") {
    view.querySelectorAll("[data-price-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        priceMode = btn.dataset.priceMode;
        view.querySelectorAll("[data-price-mode]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        document.getElementById("inflation-chart").innerHTML = inflationChartHtml();
        document.getElementById("price-caption").textContent = priceMode === "annual" ? "December year-on-year rate, %" : "Year-on-year rate by month, %";
      });
    });
  }
  if (name === "provinces") {
    const body = document.getElementById("prov-body");
    const paint = () => { body.innerHTML = provBodyHtml(); };
    paint();
    view.querySelectorAll("[data-prov-sort]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.provSort;
        provSort = provSort.key === key ? { key, dir: -provSort.dir } : { key, dir: key === "name" ? 1 : -1 };
        paint();
      });
    });
    const search = document.getElementById("prov-search");
    search.addEventListener("input", () => { provQuery = search.value; paint(); });
    const box = document.getElementById("cmp-box");
    const a = document.getElementById("cmp-a");
    const b = document.getElementById("cmp-b");
    const paintCmp = () => { box.innerHTML = cmpHtml(a.value, b.value); };
    a.addEventListener("change", paintCmp);
    b.addEventListener("change", paintCmp);
    paintCmp();
  }
}

export function route() {
  const name = (location.hash.replace(/^#\/?/, "") || "overview").split("?")[0];
  const render = ROUTES[name] || ROUTES.overview;
  view.innerHTML = render();
  bindRoute(ROUTES[name] ? name : "overview");
  document.querySelectorAll(".mainnav a").forEach((a) => {
    a.classList.toggle("active", a.dataset.route === name);
  });
  window.scrollTo(0, 0);
}
