#!/usr/bin/env node
/**
 * generate-batch-2b-resumes.mjs — Batch 2b: 4 additional / corrected resumes (May 12 2026)
 *  - Audible Director, Product Analytics (corrected URL/role from user)
 *  - Apollo.io Manager, GTM Analytics & Intelligence
 *  - Omnicom Director, Growth Analytics
 *  - Pfizer Director, Commercial Performance Analytics & Insights
 */

import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';

const __dirname = dirname(fileURLToPath(import.meta.url));
const TEMPLATE = readFileSync(join(__dirname, 'templates/cv-template-preferred.html'), 'utf-8');

const NAME = 'RISHA GANDHI';
const EMAIL = 'rishagandhi24@gmail.com';
const PHONE = '(206)-600-8315';
const LOCATION = 'New York, NY';
const LINKEDIN_URL = 'https://linkedin.com/in/risha-gandhi/';
const LINKEDIN_DISPLAY = 'linkedin.com/in/risha-gandhi/';

const EDUCATION_HTML = `
<div class="edu-entry">
  <div class="edu-school">University of Washington- Seattle</div>
  <div class="edu-degree">Master of Science in Business Analytics (Judith M. Runstad Wells Fargo Women's Roundtable Scholarship)</div>
</div>
<div class="edu-entry">
  <div class="edu-school">University of Nebraska-Lincoln</div>
  <div class="edu-degree">Bachelor of Arts in Economics (Dean's list, International Achievement Scholarship)</div>
  <div class="edu-details">Minors: Business Administration, Entrepreneurship, Psychology, Communication Studies</div>
</div>`;

const ICAP_B1 = "Designed and launched a firmwide revenue and performance analytics dashboard covering ~1,600 funds across 600 asset managers (~$300B platform assets) by consolidating multi-source financial and investor data, enabling executive planning, performance governance, and investment prioritization across leadership teams";
const ICAP_B2 = "Co-developed revenue allocation logic translating fund-level activity into investor- and firm-level intelligence via dbt models in Snowflake, visualized in Tableau; replaced manual Excel workflows, saving ~40 hours/month while improving reporting accuracy and financial transparency for FP&A";
const WMG_B1 = "Built automated global revenue reporting (Snowflake + Tableau) with an embedded two-month forecast (+-5% variance) to track regional performance across partners with guardrails to flag underperformance; produced quarterly business review materials informing CEO-led planning and investment decisions, contributing to +7% total revenue and +8.5% streaming growth in Q3 FY'25";
const WMG_B2 = "Led large-scale controlled experimental and ROI analyses of Spotify's Discovery Mode (20M+ rows) using regression modeling and hypothesis testing to quantify incremental revenue lift and adoption thresholds; established profitability benchmarks tracked through dashboards, driving >$25M incremental revenue and ~1% market share gain";
const WMG_B3 = {
  'market-intel': "Developed market intelligence fact packs across 15+ international markets combining macro trends, revenue by business line, audience segmentation, and competitive landscape; delivered executive recommendations that shaped territory prioritization, deal strategy, and resource allocation",
  'targeting-tool': "Partnered with marketing teams to build a targeting tool optimizing paid media spend allocation on Meta across 20+ international markets; analyzed conversion rates and engagement patterns through segmentation testing, guiding campaign prioritization and resource decisions",
  'spend-allocation': "Designed and launched a self-serve spend allocation tool across 20+ international markets, using segmentation and performance modeling to simulate spend scenarios and quantify impact on regional growth and global market share, enabling faster campaign prioritization",
};
const WMG_B4 = "Built and scaled the Business Intelligence function (2 direct reports); partnered with Data Engineering on validation and reconciliation across transactional and financial systems, standardizing metric definitions and ensuring data integrity. Implemented self-service dashboards and AI-assisted workflows, reducing turnaround time by 20%";
const LM_B1 = "Designed and automated executive dashboards (Snowflake + PowerBI) for 250+ stakeholders, synthesizing operational metrics leveraged in quarterly business reviews to guide vendor partnership and sourcing decisions";
const LM_B2 = "Performed market, risk, and vendor benchmarking analyses across IT and supply chain outsourcing operations, identifying cost reduction strategies that lowered expenses by 15% and informed long-term portfolio planning";

const SKILLS_DEFAULT = [
  ['Data & Analytics', 'SQL (Snowflake, Databricks), dbt, Git, Python (statistical modeling), Prefect (workflow orchestration), R, Microsoft Excel (Advanced)'],
  ['Visualization', 'Tableau, PowerBI, Looker, Alteryx'],
];
const SKILLS_RESEARCH = [
  ['Data & Analytics', 'SQL (Snowflake, Databricks), dbt, Git, Python (statistical modeling, regression, classification, time-series forecasting), Prefect (workflow orchestration), R, Stata, Microsoft Excel (Advanced)'],
  ['Visualization', 'Tableau, PowerBI, Looker, Alteryx'],
];

function makeBullets(items) { return `<ul class="job-bullets">${items.map(i => `<li>${i}</li>`).join('\n')}</ul>`; }
function makeJob(company, location, title, dates, bullets) {
  return `<div class="job">
  <div class="job-header"><span class="company-name">${company}</span><span class="company-location">${location}</span></div>
  <div class="job-title-row"><span class="job-title">${title}</span><span class="job-dates">${dates}</span></div>
  ${makeBullets(bullets)}
</div>`;
}

function buildResume({ summary, skills = SKILLS_DEFAULT, b3 = 'market-intel' }) {
  const skillsHtml = skills.map(([label, val]) =>
    `<div class="skills-row"><span class="skills-label">${label}:</span> ${val}</div>`
  ).join('\n');
  const wmgBullets = [WMG_B1, WMG_B2, WMG_B3[b3], WMG_B4];
  const experience = [
    makeJob('iCapital', 'New York, NY', 'Assistant Vice President, Business Intelligence Engineering', 'January 2026 - Present', [ICAP_B1, ICAP_B2]),
    makeJob('Warner Music Group', 'New York, NY', 'Director, Business Intelligence', 'July 2022 - December 2025', wmgBullets),
    makeJob('Liberty Mutual Insurance', 'Remote, India', 'Research Analyst - Global Business Services', 'January 2021 - May 2021', [LM_B1, LM_B2]),
  ].join('\n');

  return TEMPLATE
    .replace(/\{\{NAME\}\}/g, NAME)
    .replace(/\{\{EMAIL\}\}/g, EMAIL)
    .replace(/\{\{PHONE\}\}/g, PHONE)
    .replace(/\{\{LOCATION\}\}/g, LOCATION)
    .replace(/\{\{LINKEDIN_URL\}\}/g, LINKEDIN_URL)
    .replace(/\{\{LINKEDIN_DISPLAY\}\}/g, LINKEDIN_DISPLAY)
    .replace(/\{\{LANG\}\}/g, 'en')
    .replace(/\{\{PAGE_WIDTH\}\}/g, '8.5in')
    .replace(/\{\{SUMMARY_TEXT\}\}/g, summary)
    .replace(/\{\{SKILLS\}\}/g, skillsHtml)
    .replace(/\{\{EXPERIENCE\}\}/g, experience)
    .replace(/\{\{EDUCATION\}\}/g, EDUCATION_HTML);
}

const ROLES = [
  {
    key: 'audible-director-product-analytics',
    folder: 'audible/director-product-analytics',
    summary: "Analytics and BI leader with 5+ years building governed metrics, measurement frameworks, and executive-ready dashboards across global media and fintech organizations. Experienced partnering with cross-functional teams on KPI design, self-service analytics, and operational decisions through SQL, Python, and Tableau. Delivered $25M+ measurable business impact through data-driven commercial strategy and cross-functional analytics",
    b3: 'market-intel', skills: SKILLS_RESEARCH,
  },
  {
    key: 'apollo-gtm-analytics-intelligence',
    folder: 'apollo-io/manager-gtm-analytics-intelligence',
    summary: "Strategy and revenue analytics leader with 5+ years building automated reporting, KPI governance, and executive cadences that power high-growth teams. Experienced leading cross-functional teams, standardizing metric definitions across Sales, Marketing, and CS through scalable dashboards, forecasting, and analytics automation. Delivered $25M+ measurable business impact through data-driven commercial strategy and revenue operations",
    b3: 'market-intel', skills: SKILLS_DEFAULT,
  },
  {
    key: 'omnicom-growth-analytics',
    folder: 'omnicom/director-growth-analytics',
    summary: "Analytics and BI leader with 5+ years building automated reporting, performance measurement frameworks, and executive-ready dashboards across global media and fintech organizations. Experienced partnering with marketing and commercial teams on segmentation analysis, ROI tracking, and audience analytics through automated data products and dashboards. Delivered $25M+ measurable business impact through data-driven commercial strategy and cross-functional analytics",
    b3: 'targeting-tool', skills: SKILLS_DEFAULT,
  },
  {
    key: 'pfizer-commercial-performance-analytics',
    folder: 'pfizer/director-commercial-performance-analytics-insights',
    summary: "Strategy and analytics leader with 5+ years building automated reporting, KPI governance, and executive decision infrastructure across global media and fintech organizations. Experienced partnering with senior leadership on performance tracking, forecasting, and commercial insights through scalable dbt-modeled data products and executive review materials. Delivered $25M+ measurable business impact through data-driven commercial strategy and cross-functional analytics",
    b3: 'market-intel', skills: SKILLS_DEFAULT,
  },
];

let generated = 0;
for (const role of ROLES) {
  const outDir = join(__dirname, 'output', role.folder);
  mkdirSync(outDir, { recursive: true });
  const htmlPath = `/tmp/cv-batch2b-${role.key}.html`;
  const pdfPath = join(outDir, 'Resume-Risha-Gandhi.pdf');
  const html = buildResume({ summary: role.summary, skills: role.skills, b3: role.b3 });
  writeFileSync(htmlPath, html);
  try {
    execSync(`node ${join(__dirname, 'generate-pdf.mjs')} "${htmlPath}" "${pdfPath}" --format=letter`, {
      cwd: __dirname, encoding: 'utf-8', timeout: 30000,
    });
    console.log(`✅ ${role.key}: ${role.folder}/Resume-Risha-Gandhi.pdf`);
    generated++;
  } catch (err) {
    console.error(`❌ ${role.key}: ${err.message.split('\n')[0]}`);
  }
}
console.log(`\nGenerated ${generated}/${ROLES.length} resumes`);
