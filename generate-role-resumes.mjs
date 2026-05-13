#!/usr/bin/env node
/**
 * generate-role-resumes.mjs — Generate role-specific resumes in USER PREFERRED format
 *
 * Uses locked template at templates/cv-template-preferred.html
 * Locked format: Times New Roman, B&W, single page, 13.5px body, 28px name
 * Tightened bullets:
 *   - iCapital allocation: "via dbt models in Snowflake, visualized in Tableau"
 *   - WMG team: "2 direct reports"
 *   - WMG forecast: drop "monthly and"
 *   - WMG Discovery Mode: "Led large-scale controlled experimental and ROI analyses"
 *   - Summary: 4 lines max
 */

import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';

const __dirname = dirname(fileURLToPath(import.meta.url));
const TEMPLATE = readFileSync(join(__dirname, 'templates/cv-template-preferred.html'), 'utf-8');

// === Contact ===
const NAME = 'RISHA GANDHI';
const EMAIL = 'rishagandhi24@gmail.com';
const PHONE = '(206)-600-8315';
const LOCATION = 'New York, NY';
const LINKEDIN_URL = 'https://linkedin.com/in/risha-gandhi/';
const LINKEDIN_DISPLAY = 'linkedin.com/in/risha-gandhi/';

// === Shared education HTML ===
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

// === TIGHTER BULLETS (locked) ===
const ICAP_B1 = "Designed and launched a firmwide revenue and performance analytics dashboard covering ~1,600 funds across 600 asset managers (~$300B platform assets) by consolidating multi-source financial and investor data, enabling executive planning, performance governance, and investment prioritization across leadership teams";

const ICAP_B2 = "Co-developed revenue allocation logic translating fund-level activity into investor- and firm-level intelligence via dbt models in Snowflake, visualized in Tableau; replaced manual Excel workflows, saving ~40 hours/month while improving reporting accuracy and financial transparency for FP&A";

const WMG_B1 = "Built automated global revenue reporting (Snowflake + Tableau) with an embedded two-month forecast (+-5% variance) to track regional performance across partners with guardrails to flag underperformance; produced quarterly business review materials informing CEO-led planning and investment decisions, contributing to +7% total revenue and +8.5% streaming growth in Q3 FY'25";

const WMG_B2 = "Led large-scale controlled experimental and ROI analyses of Spotify's Discovery Mode (20M+ rows) using regression modeling and hypothesis testing to quantify incremental revenue lift and adoption thresholds; established profitability benchmarks tracked through dashboards, driving >$25M incremental revenue and ~1% market share gain";

// WMG Bullet 3 variants — choose the most relevant per role
const WMG_B3 = {
  'market-intel': "Developed market intelligence fact packs across 15+ international markets combining macro trends, revenue by business line, audience segmentation, and competitive landscape; delivered executive recommendations that shaped territory prioritization, deal strategy, and resource allocation",
  'targeting-tool': "Partnered with marketing teams to build a targeting tool optimizing paid media spend allocation on Meta across 20+ international markets; analyzed conversion rates and engagement patterns through segmentation testing, guiding campaign prioritization and resource decisions",
  'spend-allocation': "Designed and launched a self-serve spend allocation tool across 20+ international markets, using segmentation and performance modeling to simulate spend scenarios and quantify impact on regional growth and global market share, enabling faster campaign prioritization",
};

const WMG_B4 = "Built and scaled the Business Intelligence function (2 direct reports); partnered with Data Engineering on validation and reconciliation across transactional and financial systems, standardizing metric definitions and ensuring data integrity. Implemented self-service dashboards and AI-assisted workflows, reducing turnaround time by 20%";

const LM_B1 = "Designed and automated executive dashboards (Snowflake + PowerBI) for 250+ stakeholders, synthesizing operational metrics leveraged in quarterly business reviews to guide vendor partnership and sourcing decisions";

const LM_B2 = "Performed market, risk, and vendor benchmarking analyses across IT and supply chain outsourcing operations, identifying cost reduction strategies that lowered expenses by 15% and informed long-term portfolio planning";

// === SKILLS (locked variants — ALWAYS include Git and Prefect) ===
const SKILLS_DEFAULT = [
  ['Data & Analytics', 'SQL (Snowflake, Databricks), dbt, Git, Python (statistical modeling), Prefect (workflow orchestration), R, Microsoft Excel (Advanced)'],
  ['Visualization', 'Tableau, PowerBI, Looker, Alteryx'],
];

const SKILLS_RESEARCH = [
  ['Data & Analytics', 'SQL (Snowflake, Databricks), dbt, Git, Python (statistical modeling, regression, classification, time-series forecasting), Prefect (workflow orchestration), R, Stata, Microsoft Excel (Advanced)'],
  ['Visualization', 'Tableau, PowerBI, Looker, Alteryx'],
];

// === Helpers ===
function makeBullets(items) {
  return `<ul class="job-bullets">${items.map(i => `<li>${i}</li>`).join('\n')}</ul>`;
}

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

// === ROLE-SPECIFIC SUMMARIES (4 lines max) + B3 variant choice ===
const ROLES = [
  // --- ALREADY APPROVED (for reference) ---
  {
    key: 'netflix-content-dse',
    folder: 'netflix/analytics-engineer-content-dse',
    filename: 'Resume-Risha-Gandhi.pdf',
    summary: "Analytics engineering and BI leader with 5+ years building automated data pipelines, measurement frameworks, and scalable reporting infrastructure across global media and fintech organizations. Experienced translating complex datasets into executive-ready insights through controlled experiments, segmentation analysis, and KPI frameworks to quantify content performance and inform investment decisions. Delivered $25M+ measurable business impact through data-driven commercial strategy and cross-functional analytics",
    b3: 'market-intel',
  },

  // --- NETFLIX ---
  {
    key: 'netflix-ads-supply',
    folder: 'netflix/analytics-engineer-ads-supply-decisioning',
    filename: 'Resume-Risha-Gandhi.pdf',
    summary: "Analytics engineering and BI leader with 5+ years building automated data pipelines, KPI dashboards, and scalable reporting infrastructure across global media and fintech organizations. Experienced building self-serve metrics and visibility into platform performance through controlled experiments, segmentation analysis, and dbt-modeled data products. Delivered $25M+ measurable business impact through data-driven commercial strategy and cross-functional analytics",
    b3: 'targeting-tool',
  },
  {
    key: 'netflix-ad-ranking',
    folder: 'netflix/analytics-engineer-ad-ranking',
    filename: 'Resume-Risha-Gandhi.pdf',
    summary: "Analytics leader with 5+ years building automated reporting infrastructure, ROI models, and KPI dashboards across global media and fintech organizations. Experienced quantifying incremental lift and adoption thresholds through regression modeling, hypothesis testing, and segmentation analysis to optimize marketplace efficiency and ranking decisions. Delivered $25M+ measurable business impact through data-driven commercial strategy and cross-functional analytics",
    b3: 'targeting-tool',
    skills: SKILLS_RESEARCH,
  },

  // --- ANTHROPIC ---
  {
    key: 'anthropic-gtm-public-sector',
    folder: 'anthropic/finance-strategy-gtm-public-sector',
    filename: 'Resume-Risha-Gandhi.pdf',
    summary: "Financial strategy and analytics leader with 5+ years building automated reporting, allocation frameworks, and executive decision infrastructure across global media and fintech organizations. Experienced partnering with senior leadership on resource allocation, forecasting, and market intelligence through scalable dbt-modeled data products and executive review materials. Delivered $25M+ measurable business impact through data-driven commercial strategy and cross-functional analytics",
    b3: 'market-intel',
  },
  {
    key: 'anthropic-marketplace',
    folder: 'anthropic/strategic-operations-manager-claude-marketplace',
    filename: 'Resume-Risha-Gandhi.pdf',
    summary: "Strategy and operations leader with 5+ years building scalable operating systems, KPI governance, and executive decision frameworks across global media and fintech organizations. Experienced translating ambiguous problems into clear priorities and metrics through self-serve reporting, automation workflows, and cross-functional alignment. Delivered $25M+ measurable business impact through data-driven commercial strategy and operational rigor",
    b3: 'market-intel',
  },
  {
    key: 'anthropic-workforce',
    folder: 'anthropic/workforce-planning-lead',
    filename: 'Resume-Risha-Gandhi.pdf',
    summary: "Analytics and BI leader with 5+ years building governed metrics, scalable data models, and executive-ready dashboards across global media and fintech organizations. Experienced partnering with finance and operations stakeholders to standardize KPI definitions, build forecasting infrastructure, and deliver decision-ready insights through self-service reporting and automation. Delivered $25M+ measurable business impact through data-driven planning and cross-functional analytics",
    b3: 'spend-allocation',
  },
  {
    key: 'anthropic-data-scientist',
    folder: 'anthropic/data-scientist-finance-forecasting',
    filename: 'Resume-Risha-Gandhi.pdf',
    summary: "Analytics and BI leader with 5+ years building forecasting models, financial reporting infrastructure, and governed data products across global media and fintech organizations. Experienced applying regression modeling, hypothesis testing, and time-series forecasting to quantify revenue trends and inform executive financial decisions. Delivered $25M+ measurable business impact through data-driven commercial strategy and cross-functional analytics",
    b3: 'market-intel',
    skills: SKILLS_RESEARCH,
  },

  // --- SIERRA ---
  {
    key: 'sierra-pricing-nyc',
    folder: 'sierra/pricing-strategy-ops-nyc',
    filename: 'Resume-Risha-Gandhi.pdf',
    summary: "Strategy and revenue analytics leader with 5+ years building automated reporting, allocation logic, and executive decision infrastructure across global media and fintech organizations. Experienced partnering with senior leadership on revenue strategy, ROI analysis, and market intelligence through controlled experiments and segmentation analysis. Delivered $25M+ measurable business impact through data-driven commercial strategy and cross-functional analytics",
    b3: 'targeting-tool',
  },
  {
    key: 'sierra-pricing-sf',
    folder: 'sierra/pricing-strategy-ops-sf',
    filename: 'Resume-Risha-Gandhi.pdf',
    summary: "Strategy and revenue analytics leader with 5+ years building automated reporting, allocation logic, and executive decision infrastructure across global media and fintech organizations. Experienced partnering with senior leadership on revenue strategy, ROI analysis, and market intelligence through controlled experiments and segmentation analysis. Delivered $25M+ measurable business impact through data-driven commercial strategy and cross-functional analytics",
    b3: 'targeting-tool',
  },
  {
    key: 'sierra-gtm',
    folder: 'sierra/gtm-strategy-operations',
    filename: 'Resume-Risha-Gandhi.pdf',
    summary: "Strategy and revenue operations leader with 5+ years driving data-informed decision making across global media and fintech organizations. Expertise in forecasting, KPI design, process optimization, and scalable analytics infrastructure through SQL, Python, and modern data tools to lead cross-functional initiatives. Delivered $25M+ measurable business impact through data-driven commercial strategy and revenue operations",
    b3: 'market-intel',
  },

  // --- AIRTABLE ---
  {
    key: 'airtable-biz-analytics',
    folder: 'airtable/ai-analytics-engineer-business-analytics',
    filename: 'Resume-Risha-Gandhi.pdf',
    summary: "Analytics and BI leader with 5+ years building governed metrics, self-service dashboards, and scalable reporting infrastructure across global media and fintech organizations. Experienced partnering with business stakeholders to define measurement frameworks, improve data quality, and deliver AI-assisted insights that drive operational decisions. Delivered $25M+ measurable business impact through data-driven commercial strategy and cross-functional analytics",
    b3: 'spend-allocation',
  },
  {
    key: 'airtable-marketing',
    folder: 'airtable/ai-analytics-engineer-marketing-analytics',
    filename: 'Resume-Risha-Gandhi.pdf',
    summary: "Analytics and BI leader with 5+ years building governed metrics, marketing dashboards, and scalable reporting infrastructure across global media and fintech organizations. Experienced partnering with marketing stakeholders on segmentation testing, campaign optimization, and spend allocation through automated data products and AI-assisted workflows. Delivered $25M+ measurable business impact through data-driven commercial strategy and cross-functional analytics",
    b3: 'targeting-tool',
  },
  {
    key: 'airtable-platform',
    folder: 'airtable/ai-analytics-engineer-platform',
    filename: 'Resume-Risha-Gandhi.pdf',
    summary: "Analytics and BI leader with 5+ years building governed metrics, dbt-modeled data products, and scalable reporting infrastructure across global media and fintech organizations. Experienced applying dbt, Snowflake, and AI-assisted workflows to translate complex datasets into self-service insights that drive operational decisions. Delivered $25M+ measurable business impact through data-driven commercial strategy and cross-functional analytics",
    b3: 'spend-allocation',
  },

  // --- LEGORA ---
  {
    key: 'legora-revops',
    folder: 'legora/revenue-operations-manager',
    filename: 'Resume-Risha-Gandhi.pdf',
    summary: "Revenue analytics and operations leader with 5+ years building reporting foundations, KPI governance, and executive cadences that power high-growth teams. Experienced leading cross-functional teams, standardizing metric definitions, and delivering variance analysis and decision-ready insights through scalable dashboards and automation. Delivered $25M+ measurable business impact through data-driven commercial strategy and revenue operations",
    b3: 'market-intel',
  },
  {
    key: 'legora-analytics-finance',
    folder: 'legora/senior-analytics-engineer-finance',
    filename: 'Resume-Risha-Gandhi.pdf',
    summary: "Analytics and BI leader with 5+ years building financial reporting infrastructure, governed data models, and analytics engineering workflows across global media and fintech organizations. Experienced applying dbt, Snowflake, and Tableau to translate complex finance data into executive-ready insights and standardize metrics across stakeholders. Delivered $25M+ measurable business impact through data-driven commercial strategy and cross-functional analytics",
    b3: 'spend-allocation',
  },
  {
    key: 'legora-product-da',
    folder: 'legora/senior-product-data-analyst',
    filename: 'Resume-Risha-Gandhi.pdf',
    summary: "Analytics leader with 5+ years driving data-informed decisions across global media and fintech organizations. Expertise in experimentation, KPI design, segmentation analysis, and scalable analytics infrastructure through SQL, Python, and modern data tools to quantify business impact. Delivered $25M+ measurable business impact through data-driven commercial strategy and cross-functional analytics",
    b3: 'targeting-tool',
    skills: SKILLS_RESEARCH,
  },
  {
    key: 'legora-director',
    folder: 'legora/director-data-analytics',
    filename: 'Resume-Risha-Gandhi.pdf',
    summary: "Analytics and BI leader with 5+ years building governed metrics, scalable data models, and executive-ready dashboards across global media and fintech organizations. Experienced leading cross-functional teams, partnering with Data Engineering on data quality, and delivering insights that drive operational decisions across business systems. Delivered $25M+ measurable business impact through data-driven commercial strategy and cross-functional analytics",
    b3: 'spend-allocation',
  },

  // --- SINGLE-ROLE COMPANIES ---
  {
    key: 'cohere',
    folder: 'cohere/business-operations-lead',
    filename: 'Resume-Risha-Gandhi.pdf',
    summary: "Strategy and revenue analytics leader with 5+ years building automated reporting, KPI governance, and executive decision frameworks across global media and fintech organizations. Experienced partnering with senior leadership on planning, forecasting, and resource allocation through self-service reporting, automation workflows, and cross-functional initiatives. Delivered $25M+ measurable business impact through data-driven commercial strategy and operational rigor",
    b3: 'market-intel',
  },
  {
    key: 'openai',
    folder: 'openai/gtm-strategic-planning-analyst',
    filename: 'Resume-Risha-Gandhi.pdf',
    summary: "Strategy and revenue analytics leader with 5+ years building automated reporting, allocation frameworks, and executive decision infrastructure across global media and fintech organizations. Experienced partnering with senior leadership on growth planning, forecasting, and resource allocation through controlled experiments and market intelligence. Delivered $25M+ measurable business impact through data-driven commercial strategy and cross-functional analytics",
    b3: 'targeting-tool',
  },
  {
    key: 'spotify-revenue-forecasting',
    folder: 'spotify/sr-manager-revenue-forecasting',
    filename: 'Resume-Risha-Gandhi.pdf',
    summary: "Revenue analytics and operations leader with 5+ years building reporting foundations, forecasting infrastructure, and executive cadences that power high-growth teams. Experienced leading cross-functional teams, standardizing metric definitions, and delivering variance analysis through scalable dashboards, automation, and forecasting models. Delivered $25M+ measurable business impact through data-driven revenue strategy and analytics",
    b3: 'market-intel',
  },
];

let generated = 0;
for (const role of ROLES) {
  const outDir = join(__dirname, 'output', role.folder);
  mkdirSync(outDir, { recursive: true });

  const htmlPath = `/tmp/cv-${role.key}.html`;
  const pdfPath = join(outDir, role.filename);

  const html = buildResume({
    summary: role.summary,
    skills: role.skills || SKILLS_DEFAULT,
    b3: role.b3 || 'market-intel',
  });
  writeFileSync(htmlPath, html);

  try {
    execSync(`node ${join(__dirname, 'generate-pdf.mjs')} "${htmlPath}" "${pdfPath}" --format=letter`, {
      cwd: __dirname,
      encoding: 'utf-8',
      timeout: 30000,
    });
    console.log(`✅ ${role.key}: ${role.folder}/${role.filename}`);
    generated++;
  } catch (err) {
    console.error(`❌ ${role.key}: ${err.message.split('\n')[0]}`);
  }
}

console.log(`\nGenerated ${generated}/${ROLES.length} resumes in USER PREFERRED format`);
