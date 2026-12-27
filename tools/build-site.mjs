// Rebuilds docs/index.html and the records table in README.md
// from document-photo-requirements.json (the latest content version).
// Usage: node tools/build-site.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const data = JSON.parse(readFileSync(join(root, 'document-photo-requirements.json'), 'utf8'))

const SITE = 'https://passportvisaphotostudio.com'
const REPO = 'https://github.com/yayadev91/document-photo-requirements'
const RAW = 'https://raw.githubusercontent.com/yayadev91/document-photo-requirements/main'
const PAGES = 'https://yayadev91.github.io/document-photo-requirements/'
const DOC = { passport: 'Passport', visa: 'Visa', idPhoto: 'National ID' }
const DOC_WORD = { passport: 'passport', visa: 'visa', idPhoto: 'ID' }

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const cell = (s) => String(s).replace(/\|/g, '\\|').replace(/\r?\n/g, ' ')
const size = (r) => `${r.dimensions.widthMm} x ${r.dimensions.heightMm} mm`
const inches = (r) => `${r.dimensions.widthInchesApprox} x ${r.dimensions.heightInchesApprox} in`
const selfMade = (r) =>
  r.selfServiceEligible === true ? 'Yes' : r.selfServiceEligible === false ? 'No' : 'Not evaluated'
const guideLabel = (r) =>
  `${r.country.name} ${DOC_WORD[r.documentType] ?? r.documentType} photo guide${
    r.canonicalGuideUrl.includes('/fr/') ? ' (in French)' : ''
  }`

const records = [...data.records].sort(
  (a, b) =>
    a.country.name.localeCompare(b.country.name, 'en') || a.documentType.localeCompare(b.documentType, 'en'),
)
const countries = new Set(records.map((r) => r.country.code)).size
if (records.length !== data.recordCount) {
  throw new Error(`recordCount ${data.recordCount} does not match ${records.length} records`)
}

// ---------- README table ----------
const mdTable = [
  '| Country or region | Document | Print size | Background | Self-made photo accepted | Source reviewed | Guide | Official source |',
  '| --- | --- | --- | --- | --- | --- | --- | --- |',
  ...records.map(
    (r) =>
      `| ${cell(r.country.name)} | ${DOC[r.documentType] ?? r.documentType} | ${size(r)} (${inches(r)}) | ${cell(
        r.background.requirement,
      )} | ${selfMade(r)} | ${r.lastReviewed} | [${cell(guideLabel(r))}](${r.canonicalGuideUrl}) | [${cell(
        r.officialSourceName,
      )}](${r.officialSourceUrl}) |`,
  ),
].join('\n')

const readmePath = join(root, 'README.md')
const readme = readFileSync(readmePath, 'utf8')
const START = '<!-- records:start -->'
const END = '<!-- records:end -->'
if (!readme.includes(START) || !readme.includes(END)) {
  throw new Error('README.md is missing the records markers')
}
writeFileSync(
  readmePath,
  readme.slice(0, readme.indexOf(START) + START.length) + '\n' + mdTable + '\n' + readme.slice(readme.indexOf(END)),
)

// ---------- docs/index.html ----------
const rows = records
  .map(
    (r) => `        <tr>
          <th scope="row">${esc(r.country.name)}</th>
          <td>${DOC[r.documentType] ?? esc(r.documentType)}</td>
          <td>${size(r)}<br><span class="muted">${inches(r)}</span></td>
          <td>${esc(r.background.requirement)}</td>
          <td>${esc(r.headRule?.summary ?? '')}</td>
          <td>${selfMade(r)}</td>
          <td>${esc(r.lastReviewed)}</td>
          <td><a href="${esc(r.canonicalGuideUrl)}">${esc(guideLabel(r))}</a></td>
          <td><a href="${esc(r.officialSourceUrl)}" rel="noopener">${esc(r.officialSourceName)}</a></td>
        </tr>`,
  )
  .join('\n')

const title = 'Passport, visa and ID photo requirements by country: open dataset'
const description = `${data.recordCount} source-reviewed passport, visa and national ID photo requirements for ${countries} countries or regions, as free CSV and JSON under CC BY 4.0.`
const citation = `Barillon, Yanis. (${data.releaseDate.slice(0, 4)}). Verified Document Photo Requirements Dataset (Version ${data.datasetVersion}) [Data set]. Passport Visa Photo Studio. ${REPO}`

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${PAGES}">
  <style>
    :root { color-scheme: light dark; --fg: #1d1d1f; --muted: #6e6e73; --line: #d2d2d7; --bg: #fff; --soft: #f5f5f7; --link: #0066cc; }
    @media (prefers-color-scheme: dark) { :root { --fg: #f5f5f7; --muted: #a1a1a6; --line: #424245; --bg: #111113; --soft: #1d1d1f; --link: #4da3ff; } }
    * { box-sizing: border-box; }
    body { margin: 0; font: 16px/1.55 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; color: var(--fg); background: var(--bg); }
    main { max-width: 1180px; margin: 0 auto; padding: 40px 20px 64px; }
    h1 { font-size: 2rem; line-height: 1.2; margin: 0 0 12px; }
    h2 { font-size: 1.3rem; margin: 40px 0 10px; }
    p { margin: 0 0 14px; max-width: 78ch; }
    a { color: var(--link); }
    .lead { font-size: 1.1rem; }
    .muted { color: var(--muted); font-size: 0.9em; }
    .links { display: flex; flex-wrap: wrap; gap: 10px; margin: 18px 0 6px; padding: 0; list-style: none; }
    .links a { display: inline-block; padding: 8px 14px; border: 1px solid var(--line); border-radius: 999px; text-decoration: none; }
    .wrap { overflow-x: auto; border: 1px solid var(--line); border-radius: 12px; margin-top: 18px; }
    table { border-collapse: collapse; width: 100%; min-width: 980px; font-size: 0.92rem; }
    th, td { text-align: left; vertical-align: top; padding: 10px 12px; border-bottom: 1px solid var(--line); }
    thead th { background: var(--soft); position: sticky; top: 0; }
    tbody tr:last-child th, tbody tr:last-child td { border-bottom: 0; }
    pre { background: var(--soft); padding: 14px 16px; border-radius: 10px; overflow-x: auto; font-size: 0.88rem; }
    ul { padding-left: 20px; }
    footer { margin-top: 48px; padding-top: 18px; border-top: 1px solid var(--line); }
  </style>
</head>
<body>
  <main>
    <h1>Passport, visa and ID photo requirements by country</h1>
    <p class="lead">An open reference dataset: ${data.recordCount} source-reviewed records for ${countries} countries or regions. Each record gives the print size, the background, the head size rule, the official source it was checked against and the date of that check. Free to use under CC BY 4.0.</p>
    <p class="muted">Content version ${esc(data.datasetVersion)}, published ${esc(data.releaseDate)}. Latest source review represented: ${esc(data.lastUpdated)}.</p>
    <ul class="links">
      <li><a href="${RAW}/document-photo-requirements.json">Download JSON</a></li>
      <li><a href="${RAW}/document-photo-requirements.csv">Download CSV</a></li>
      <li><a href="${REPO}">GitHub repository</a></li>
      <li><a href="${SITE}/api-docs">API documentation</a></li>
      <li><a href="${SITE}/en/tools/document-photo-requirements-checker">Requirements checker</a></li>
    </ul>

    <div class="wrap">
      <table>
        <thead>
          <tr>
            <th scope="col">Country or region</th>
            <th scope="col">Document</th>
            <th scope="col">Print size</th>
            <th scope="col">Background</th>
            <th scope="col">Head size rule</th>
            <th scope="col">Self-made photo accepted</th>
            <th scope="col">Source reviewed</th>
            <th scope="col">Guide</th>
            <th scope="col">Official source</th>
          </tr>
        </thead>
        <tbody>
${rows}
        </tbody>
      </table>
    </div>
    <p class="muted" style="margin-top:12px">Self-made photo accepted: ${esc(data.methodology.submissionEligibility)} ${esc(data.methodology.dimensionConversions)}</p>
    <p class="muted">${esc(data.methodology.disclaimer)}</p>

    <h2>Use the data</h2>
    <p>The live files need no key and allow cross-origin requests. The copies in the repository are frozen per version, with SHA-256 checksums.</p>
<pre>curl -s ${SITE}/data/document-photo-requirements.json

// JavaScript
const res = await fetch('${SITE}/data/document-photo-requirements.json')
const { records } = await res.json()
const us = records.find((r) => r.id === 'US:passport')

# Python
import pandas as pd
df = pd.read_csv('${RAW}/document-photo-requirements.csv')</pre>

    <h2>Free tools built on this data</h2>
    <ul>
      <li><a href="${SITE}/en/tools/document-photo-requirements-checker">Document photo requirements checker</a>, with the official source for each country</li>
      <li><a href="${SITE}/en/passport-photo-size-atlas">Passport photo size atlas</a>, the sizes compared in one chart</li>
      <li><a href="${SITE}/en/tools/ds-160-photo-validator">DS-160 photo validator</a> for the U.S. visa form</li>
      <li><a href="${SITE}/en/tools/china-cova-photo-validator">China COVA visa photo validator</a></li>
      <li><a href="${SITE}/en/tools/india-evisa-passport-seva-photo-validator">India eVisa and Passport Seva photo validator</a></li>
      <li><a href="${SITE}/en/tools/uk-online-passport-photo-checker">UK online passport photo checker</a></li>
      <li><a href="${SITE}/en/print-passport-photo-4x6-in-store">How to print passport photos on a 4x6 sheet in a store</a></li>
      <li><a href="${SITE}/en/countries">All country guides</a></li>
    </ul>

    <h2>About</h2>
    <p>The dataset is maintained by Yanis Barillon, who makes <a href="${SITE}/">Passport Visa Photo Studio</a>, an online passport and visa photo maker. No issuing authority endorses this dataset, and inclusion does not guarantee that a photo is accepted. Requirements change: check the linked official source before you submit a photo.</p>
    <p>Read the <a href="${REPO}/blob/main/METHODOLOGY.md">methodology</a>, the <a href="${REPO}/blob/main/LIMITATIONS.md">limitations</a>, the <a href="${REPO}/blob/main/CORRECTIONS.md">correction policy</a> and the <a href="${REPO}/blob/main/CHANGELOG.md">changelog</a>. To report an error, write to support@passportvisaphotostudio.com with the record ID and the official source.</p>

    <h2>Cite</h2>
    <p>${esc(citation)}</p>

    <footer>
      <p class="muted">Data and documentation: <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Copyright 2026 Yanis Barillon. The official sources linked above remain subject to their owners' terms.</p>
    </footer>
  </main>
</body>
</html>
`
mkdirSync(join(root, 'docs'), { recursive: true })
writeFileSync(join(root, 'docs', 'index.html'), html)
console.log(`Built docs/index.html and the README table: ${records.length} records, ${countries} countries or regions.`)
