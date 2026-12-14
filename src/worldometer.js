'use strict';

const fs = require('fs');
const path = require('path');
const {
  getRepositoryMetrics,
  listTraditionMetrics
} = require('./repository-data');

const SUPPORTED_LANGUAGES = [
  { code: 'en', name: 'English', path: 'README.md' },
  { code: 'es', name: 'Español', path: 'lang/es/WORLDOMETER.md' },
  { code: 'fr', name: 'Français', path: 'lang/fr/WORLDOMETER.md' },
  { code: 'pt', name: 'Português', path: 'lang/pt/WORLDOMETER.md' },
  { code: 'ar', name: 'العربية', path: 'lang/ar/WORLDOMETER.md' },
  { code: 'zh', name: '中文简体', path: 'lang/zh/WORLDOMETER.md' },
  { code: 'hi', name: 'हिन्दी', path: 'lang/hi/WORLDOMETER.md' }
];

function renderMeterBar(value, maxValue) {
  if (maxValue === 0 || value === 0) {
    return '░░░░░░░░░░';
  }

  const filled = Math.max(1, Math.round((value / maxValue) * 10));
  return `${'█'.repeat(filled)}${'░'.repeat(10 - filled)}`;
}

function createWorldometerSnapshot(repoRoot) {
  const metrics = getRepositoryMetrics(repoRoot);
  const traditions = listTraditionMetrics(repoRoot);
  const activeRegions = metrics.regions.filter((region) => region.institutionsIndexed > 0);
  const totalCountriesCovered = metrics.regions.reduce((sum, region) => sum + region.countriesCovered, 0);

  const regions = metrics.regions.map((region) => {
    const sharePercent = metrics.institutionsIndexed > 0
      ? Number(((region.institutionsIndexed / metrics.institutionsIndexed) * 100).toFixed(1))
      : 0;
    return {
      ...region,
      sharePercent,
      status: region.institutionsIndexed > 0 ? 'active' : 'pending'
    };
  });

  return {
    service: 'PANORAFUS.AI Worldometer',
    generatedAt: metrics.generatedAt,
    headline: 'PANORAFUS.AI WORLDOMETER — GLOBAL READING AROUND THE GLOBE',
    globalCounters: {
      activeRegions: activeRegions.length,
      totalRegions: metrics.regions.length,
      institutionsIndexed: metrics.institutionsIndexed,
      countriesCovered: totalCountriesCovered,
      traditionsCovered: traditions.length,
      languagesSupported: SUPPORTED_LANGUAGES.length,
      documentationFiles: metrics.docsCount,
      documentationLines: metrics.docsLines,
      externalLinks: metrics.externalLinks,
      workflows: metrics.workflowCount
    },
    regions,
    traditions,
    languages: SUPPORTED_LANGUAGES
  };
}

function generateWorldometerMarkdown(snapshot) {
  const maxInstitutions = Math.max(...snapshot.regions.map((region) => region.institutionsIndexed), 0);
  const regionRows = snapshot.regions.map((region) => (
    `| ${region.region} | ${region.institutionsIndexed} | ${region.sharePercent}% | ${region.countriesCovered} | ${region.traditionsCovered} | ${region.categoriesCovered} | ${region.status === 'active' ? '✅ Active' : '⏳ Pending'} |`
  )).join('\n');

  const meterLines = snapshot.regions.map((region) => (
    `${region.region.padEnd(14, ' ')} | ${renderMeterBar(region.institutionsIndexed, maxInstitutions)} ${region.institutionsIndexed} (${region.sharePercent}%)`
  )).join('\n');

  const traditionRows = snapshot.traditions.map((entry) => (
    `| ${entry.tradition} | ${entry.count} |`
  )).join('\n');

  const languageRows = snapshot.languages.map((lang) => (
    `| ${lang.name} (\`${lang.code}\`) | ✅ Active | [View](${lang.path}) |`
  )).join('\n');

  return `> **PANORAFUS.AI** — The Pivotal Head of the Global Network

# 🌍 PANORAFUS.AI Worldometer — Reading Around the Globe

> **${snapshot.headline}**
>
> Live global reading snapshot generated from tracked PANORAFUS.AI repository indexes, regional directories, and multilingual editions.

Generated at: \`${snapshot.generatedAt}\`

---

## 🌐 Global Worldometer Counters

| Global Metric | Live Reading |
|---|---:|
| Active Platform Regions | **${snapshot.globalCounters.activeRegions} / ${snapshot.globalCounters.totalRegions}** |
| Institutions Indexed Worldwide | **${snapshot.globalCounters.institutionsIndexed}** |
| Regional Country Entries Covered | **${snapshot.globalCounters.countriesCovered}** |
| Faith & Ministry Traditions Indexed | **${snapshot.globalCounters.traditionsCovered}** |
| Multilingual Editions | **${snapshot.globalCounters.languagesSupported}** |
| Documentation Files Tracked | **${snapshot.globalCounters.documentationFiles}** |
| Documentation Lines Tracked | **${snapshot.globalCounters.documentationLines}** |
| External Links Tracked | **${snapshot.globalCounters.externalLinks}** |
| Automated Workflows Active | **${snapshot.globalCounters.workflows}** |

---

## 🗺️ Regional Global Reading Meter

| Platform Region | Institutions | Global Share | Countries | Traditions | Categories | Status |
|---|---:|---:|---:|---:|---:|---|
${regionRows}

\`\`\`text
PANORAFUS.AI Regional Distribution
${meterLines}
\`\`\`

---

## 🏛️ Tradition & Outreach Breakdown

| Tradition / Sector | Institutions Indexed |
|---|---:|
${traditionRows}

---

## 🗣️ Global Language Editions

| Language | Status | Link |
|---|---|---|
${languageRows}

---

## 🔌 Worldometer API & Static Snapshot

- **Live API Endpoint:** \`GET /api/worldometer\`
- **Static Snapshot:** \`public/api/worldometer.json\`
- **Regenerate Worldometer:** \`npm run worldometer:generate\`

---

**Selina** — *Website Manager, PANORAFUS.AI / Seasoned Christian Ministry Church*  
🌐 [www.seasonedchristianministrychurch.com](https://www.seasonedchristianministrychurch.com)
`;
}

function generateWorldometerFile(repoRoot) {
  const root = path.resolve(repoRoot || path.resolve(__dirname, '..'));
  const worldometerPath = path.join(root, 'WORLDOMETER.md');
  const snapshot = createWorldometerSnapshot(root);
  fs.writeFileSync(worldometerPath, generateWorldometerMarkdown(snapshot));
  return snapshot;
}

module.exports = {
  createWorldometerSnapshot,
  generateWorldometerFile,
  generateWorldometerMarkdown
};
