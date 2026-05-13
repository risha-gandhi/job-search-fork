#!/usr/bin/env node
/**
 * generate-batch-resumes.mjs — Generate all resumes in preferred format
 * Uses cv-template-preferred.html (Times New Roman, B&W, single page)
 */

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';

const __dirname = dirname(fileURLToPath(import.meta.url));

const TEMPLATE = readFileSync(join(__dirname, 'templates/cv-template-preferred.html'), 'utf-8');

// Contact info
const NAME = 'RISHA GANDHI';
const EMAIL = 'rishagandhi24@gmail.com';
const PHONE = '(206)-600-8315';
const LOCATION = 'New York, NY';
const LINKEDIN_URL = 'https://linkedin.com/in/risha-gandhi/';
const LINKEDIN_DISPLAY = 'linkedin.com/in/risha-gandhi/';

// Shared education HTML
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

// Skills variants
const SKILLS = {
  'gtm-strat': `<div class="skills-row"><span class="skills-label">Data & Analytics:</span> SQL (Snowflake, Databricks), dbt, Python (statistical modeling), R, Microsoft Excel (Advanced)</div>
<div class="skills-row"><span class="skills-label">Visualization & BI:</span> Tableau, PowerBI, Looker, Alteryx</div>`,

  'strat-analytics': `<div class="skills-row"><span class="skills-label">Data & Analytics:</span> SQL (Snowflake, Databricks), dbt, Git, Python (statistical modeling), Prefect, R, Microsoft Excel (Advanced)</div>
<div class="skills-row"><span class="skills-label">Visualization & BI tools:</span> Tableau, PowerBI, Looker, Alteryx</div>`,

  'revops': `<div class="skills-row"><span class="skills-label">Programming & Analytics:</span> SQL (Snowflake, Databricks), dbt, Git, Python (regression, classification, forecasting), R, Stata, Microsoft Excel (Advanced)</div>
<div class="skills-row"><span class="skills-label">Data Visualization:</span> Tableau, PowerBI, Looker, Alteryx</div>`,

  'analytics': `<div class="skills-row"><span class="skills-label">Analytics:</span> SQL (Snowflake, Databricks), dbt, Git, Python (statistical modeling), R, Stata, Microsoft Excel (Advanced)</div>
<div class="skills-row"><span class="skills-label">Data Visualization:</span> Tableau, PowerBI, Looker, Alteryx</div>`,

  'analytics-finstrat': `<div class="skills-row"><span class="skills-label">Data & Analytics:</span> SQL (Snowflake, Databricks), dbt, Git, Python (statistical modeling), Prefect, R, Stata, Microsoft Excel (Advanced)</div>
<div class="skills-row"><span class="skills-label">Visualization & BI:</span> Tableau, PowerBI, Looker, Alteryx</div>`,

  'product-analytics': `<div class="skills-row"><span class="skills-label">Data & Analytics:</span> SQL (Snowflake, Databricks), dbt, Git, Python (statistical modeling, regression, classification, time-series forecasting), R, Stata, Microsoft Excel (Advanced)</div>
<div class="skills-row"><span class="skills-label">Visualization & BI tools:</span> Tableau, PowerBI, Looker, Alteryx</div>`,

  'cos': `<div class="skills-row"><span class="skills-label">Data & Analytics:</span> SQL (Snowflake, Databricks), dbt, Git, Python (statistical modeling, regression, classification, time-series forecasting), R, Stata, Microsoft Excel (Advanced)</div>
<div class="skills-row"><span class="skills-label">Visualization & BI tools:</span> Tableau, PowerBI, Looker, Alteryx</div>`,
};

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

// Liberty Mutual stays the same for all
const LM_BULLETS_DEFAULT = [
  'Designed and automated executive dashboards (Snowflake + PowerBI) for 250+ stakeholders, synthesizing operational metrics leveraged in quarterly business reviews to guide vendor partnership and sourcing decisions',
  'Performed market, risk, and vendor benchmarking analyses across IT and supply chain outsourcing operations, identifying cost reduction strategies that lowered expenses by 15% and informed long-term portfolio planning',
];

// Resume definitions: archetype -> content
const RESUMES = {
  'anthropic-gtm-public-sector': {
    slug: 'anthropic/finance-strategy-gtm-public-sector',
    filename: 'cv-risha-gandhi-anthropic-gtm-public-sector.pdf',
    skillsKey: 'analytics-finstrat',
    summary: 'Strategy and analytics leader with 5+ years building automated reporting, resource allocation frameworks, and executive decision infrastructure across global media and fintech organizations. Experienced partnering with senior leadership on growth planning, forecasting, and market intelligence to inform investment decisions and drive performance against plan. Delivered $25M+ measurable business impact through scalable analytics, self-serve tools, and cross-functional alignment',
    iCapitalBullets: [
      'Designed and launched a firmwide revenue analytics dashboard covering ~1,600 funds across 600 asset managers (~$300B platform assets) by consolidating multi-source financial data into a unified Snowflake model (dbt + SQL), enabling drill-down visibility through Tableau to support executive planning, performance governance, and investment prioritization',
      'Co-developed revenue allocation logic translating fund-level activity into investor- and firm-level intelligence, implemented via dbt (SQL) models materialized in Snowflake and visualized in Tableau; replaced manual Excel workflows, saving ~40 hours/month while improving reporting accuracy and financial transparency for FP&A',
    ],
    wmgBullets: [
      'Built automated global revenue reporting (Snowflake + Tableau) with an embedded two-month forecast (+-5% variance) to monitor performance across regions and partners; produced monthly and quarterly business review materials that informed CEO-led planning and investment decisions, contributing to +7% total revenue and +8.5% subscription streaming growth in Q3 FY\'25',
      'Developed market intelligence fact packs across 15+ international markets combining macro trends, revenue by business line, audience segmentation, and competitive landscape; delivered executive recommendations that shaped territory prioritization, deal strategy, and resource allocation in expansion reviews',
      'Led large-scale revenue analyses (20M+ rows) using regression modeling and hypothesis testing to quantify incremental lift and adoption thresholds for Spotify\'s Discovery Mode; established profitability benchmarks and operating frameworks to guide commercial decision-making and revenue planning, driving >$25M incremental revenue and ~1% market share gain',
      'Built and scaled the Business Intelligence function, managing 3 direct reports and leading cross-functional initiatives; partnered with Data Engineering on discrepancy triage, validation checks, and system reconciliation, standardizing metric definitions and improving stakeholder trust. Reduced ad hoc turnaround time by 20% through self-service reporting and AI-assisted workflows',
    ],
  },
  'anthropic-marketplace': {
    slug: 'anthropic/strategic-operations-manager-claude-marketplace',
    filename: 'cv-risha-gandhi-anthropic-marketplace.pdf',
    skillsKey: 'gtm-strat',
    summary: 'Strategy and operations leader with 5+ years building scalable operating systems across high-growth organizations. Experienced translating ambiguous problems into clear priorities, metrics, and execution plans - partnering with leaders and technical teams to improve operational performance. Known for building self-serve reporting, automation workflows, and governance mechanisms that increase speed, trust, and accountability',
    iCapitalBullets: [
      'Designed and launched a firmwide revenue and performance analytics dashboard covering ~1,600 alternative funds across 600 asset managers (~$300B platform assets) by consolidating multi-source financial and investor data, enabling executive planning, performance governance, and investment prioritization across leadership teams',
      'Co-developed revenue allocation logic translating fund-level activity into investor- and firm-level intelligence, implemented via dbt (SQL) models materialized in Snowflake and visualized in Tableau; replaced manual Excel workflows, saving ~40 hours/month while improving reporting accuracy and financial transparency for FP&A',
    ],
    wmgBullets: [
      'Built automated global performance reporting (Snowflake + Tableau) with an embedded two-month forecast (+-5% variance) to track regional performance and guardrails to flag underperformance and trigger proactive root-cause deep dives; produced monthly and quarterly business review materials informing CEO-led planning and investment decisions (+7% total revenue, +8.5% subscription streaming growth in Q3 FY\'25)',
      'Developed market intelligence fact packs across 15+ international markets combining disparate data sources to surface risks/opportunities and deliver executive recommendations that shaped territory prioritization, deal strategy, and resource allocation in leadership reviews',
      'Led large-scale impact analyses (20M+ rows) using regression modeling and hypothesis testing to quantify performance drivers and incremental lift for Spotify\'s Discovery Mode; established profitability benchmarks and operating frameworks, driving >$25M incremental revenue and ~1% market share gain',
      'Built and scaled the Business Intelligence function (2 direct reports) and led cross-functional initiatives; partnered with Data Engineering to run recurring discrepancy triage, validation checks, and reconciliation across systems, standardizing definitions and improving trust. Implemented self-serve reporting and AI-assisted workflows, reducing analysis turnaround time by 20%',
    ],
  },
  'anthropic-workforce': {
    slug: 'anthropic/workforce-planning-lead',
    filename: 'cv-risha-gandhi-anthropic-workforce-planning.pdf',
    skillsKey: 'analytics',
    summary: 'Analytics leader with 5+ years building governed metrics, scalable data models, and exec-ready dashboards across global organizations. Experienced partnering with product/business stakeholders to define measurement frameworks, improve data quality, and deliver insights that drive operational decisions. Proven impact includes $25M+ measurable outcomes and faster reporting cycles through data modeling, self-serve analytics, and validation workflows',
    iCapitalBullets: [
      'Designed and launched a firmwide revenue and performance analytics dashboard covering ~1,600 alternative funds across 600 asset managers (~$300B platform assets) by consolidating multi-source financial and investor data, enabling executive planning, performance governance, and investment prioritization across leadership teams',
      'Co-developed revenue allocation logic translating fund-level activity into investor- and firm-level intelligence, implemented via dbt (SQL) models materialized in Snowflake and visualized in Tableau; replaced manual Excel workflows, saving ~40 hours/month while improving reporting accuracy and financial transparency for FP&A',
    ],
    wmgBullets: [
      'Built automated global performance reporting (Snowflake + Tableau) with an embedded two-month forecast (+-5% variance) to track regional performance, KPIs, subscription growth and set up guardrails to flag underperformance; produced monthly and quarterly business review materials informing CEO-led planning and investment decisions (+7% total revenue, +8.5% subscription streaming growth in Q3 FY\'25)',
      'Designed and launched a self-serve spend allocation tool for marketing across 20+ international markets, using segmentation and performance modeling to simulate spend scenarios and quantify impact on regional/global market share; enabled faster decision-making on campaign prioritization and budget trade-offs',
      'Led large-scale ROI analyses (20M+ rows) using regression modeling and hypothesis testing to quantify incremental lift and adoption thresholds for Spotify\'s Discovery Mode; operationalized findings into KPI views to track profitability benchmarks, guide investment trade-offs and resource allocation, driving >$25M incremental revenue and ~1% market share gain',
      'Built and scaled the Business Intelligence function (2 direct reports) and led cross-functional initiatives; partnered with Data Engineering to run recurring discrepancy triage, validation checks, and reconciliation across systems, strengthening foundational data quality and metric governance. Implemented self-serve reporting and AI-assisted workflows, reducing analysis turnaround time by 20%',
    ],
  },
  'anthropic-data-scientist': {
    slug: 'anthropic/data-scientist-finance-forecasting',
    filename: 'cv-risha-gandhi-anthropic-data-scientist.pdf',
    skillsKey: 'analytics-finstrat',
    summary: 'Analytics leader with 5+ years spanning data analysis, business intelligence, and analytics engineering, with direct experience building financial reporting infrastructure and governed data models for finance, strategy and marketing teams. Translated complex questions into scalable technical solutions, standardizing metrics and delivering insights that executives trust and act on, with $25M+ in measurable business impact',
    iCapitalBullets: [
      'Designed and launched a firmwide revenue and performance analytics dashboard for Corporate Finance covering ~1,600 alternative funds across 600 asset managers (~$300B platform assets) by consolidating multi-source financial and investor data, enabling executive planning, performance governance, and investment prioritization',
      'Co-developed revenue allocation logic translating fund-level activity into investor- and firm-level intelligence, implemented via dbt models materialized in Snowflake and visualized in Tableau; replaced manual Excel workflows, saving ~40 hours/month while improving reporting accuracy and financial transparency for FP&A',
    ],
    wmgBullets: [
      'Built automated global performance reporting (Snowflake + Tableau) with an embedded two-month forecast (+-5% variance) to track regional KPIs and revenue trends; implemented guardrails to flag underperformance and trigger proactive root-cause deep dives, producing monthly and quarterly business review materials that informed CEO-led planning and investment decisions (+7% total revenue, +8.5% streaming growth in Q3 FY\'25)',
      'Designed and launched a self-serve spend allocation tool across 20+ markets, using segmentation and performance modeling to simulate spend scenarios and quantify impact on regional growth and global market share; connected upstream investment to downstream activity metrics, enabling faster campaign prioritization',
      'Led large-scale analyses (20M+ rows) using regression modeling and hypothesis testing to quantify incremental lift and adoption thresholds for Spotify\'s Discovery Mode; established profitability benchmarks and operating frameworks, driving >$25M incremental revenue and ~1% market share gain',
      'Built and scaled the Business Intelligence function (2 direct reports); partnered with Data Engineering to build scalable data pipelines, run discrepancy triage, validation checks, and reconciliation between transactional reporting and the financial system of record, strengthening foundational data quality and metric governance. Implemented self-serve reporting and AI-assisted workflows, reducing analysis turnaround time by 20%',
    ],
  },
  'netflix': {
    slug: 'netflix/analytics-engineer',
    filename: 'cv-risha-gandhi-netflix.pdf',
    skillsKey: 'strat-analytics',
    summary: 'Strategy and analytics leader with 5+ years building automated reporting, resource allocation frameworks, and executive decision infrastructure across global media and fintech organizations. Experienced partnering with senior leadership on growth planning, forecasting, and market intelligence to inform investment decisions and drive performance against plan. Delivered $25M+ measurable business impact through scalable analytics, self-serve tools, and cross-functional alignment',
    iCapitalBullets: [
      'Designed and launched a firmwide revenue analytics dashboard covering ~1,600 funds across 600 asset managers (~$300B platform assets) by consolidating multi-source financial data into a unified Snowflake model (dbt + SQL), enabling drill-down visibility through Tableau to support executive planning, performance governance, and investment prioritization',
      'Co-developed revenue allocation logic translating fund-level activity into investor- and firm-level intelligence, implemented via dbt (SQL) models materialized in Snowflake and visualized in Tableau; replaced manual Excel workflows, saving ~40 hours/month while improving reporting accuracy and financial transparency for FP&A',
    ],
    wmgBullets: [
      'Built automated global revenue reporting (Snowflake + Tableau) with an embedded two-month forecast (+-5% variance) to track regional performance and streaming velocity across partners along with guardrails to flag underperformance and trigger proactive root-cause deep dives; produced monthly and quarterly business review materials that informed CEO-led planning and investment decisions, contributing to +7% total revenue and +8.5% subscription streaming growth in Q3 FY\'25',
      'Developed market intelligence fact packs across 15+ international markets combining macro trends, revenue by business line, audience segmentation, genre dynamics, and competitive landscape, delivering executive recommendations that shaped territory prioritization, deal strategy, and resource allocation in expansion reviews',
      'Led large-scale revenue analyses (20M+ rows) using regression modeling and hypothesis testing to quantify incremental lift and adoption thresholds for Spotify\'s Discovery Mode; established profitability benchmarks and operating frameworks to guide commercial decision-making and revenue planning, driving >$25M incremental revenue and ~1% market share gain',
      'Built and scaled the Business Intelligence function, managing 3 direct reports and leading cross-functional initiatives; partnered with Data Engineering on discrepancy triage, validation checks, and system reconciliation, standardizing metric definitions and improving stakeholder trust. Reduced ad hoc turnaround time by 20% through self-service reporting and AI-assisted workflows',
    ],
  },
  'sierra': {
    slug: 'sierra/pricing-strategy-operations',
    filename: 'cv-risha-gandhi-sierra.pdf',
    skillsKey: 'gtm-strat',
    summary: 'Strategy and revenue analytics leader with 5+ years building automated reporting, standardized metrics, and executive decision frameworks across global organizations. Partnered with senior leadership on growth planning, forecasting, and resource allocation through business reviews, deep-dives, and market analyses - driving $25M+ business impact',
    iCapitalBullets: [
      'Designed and launched a firmwide revenue analytics dashboard covering ~1,600 funds across 600 asset managers (~$300B platform assets) by consolidating multi-source financial data into a unified Snowflake model (dbt + SQL), enabling drill-down visibility through Tableau to support executive planning, performance governance, and investment prioritization',
      'Co-developed revenue allocation logic translating fund-level activity into investor- and firm-level intelligence, implemented via dbt (SQL) models materialized in Snowflake and visualized in Tableau; replaced manual Excel workflows, saving ~40 hours/month while improving reporting accuracy and financial transparency for FP&A',
    ],
    wmgBullets: [
      'Built automated global revenue reporting (Snowflake + Tableau) with an embedded two-month forecast (+-5% variance) to monitor performance across regions and partners; produced monthly and quarterly business review materials that informed CEO-led planning and investment decisions, contributing to +7% total revenue and +8.5% subscription streaming growth in Q3 FY\'25',
      'Developed market intelligence fact packs across 15+ international markets combining macro trends, revenue by business line, audience segmentation, and competitive landscape; delivered executive recommendations that shaped territory prioritization, deal strategy, and resource allocation in expansion reviews',
      'Led large-scale impact and performance analyses (20M+ rows) using regression modeling and hypothesis testing to quantify incremental lift and adoption thresholds for Spotify\'s Discovery Mode; established profitability benchmarks and to guide resource allocation, driving >$25M incremental revenue and ~1% market share gain',
      'Built and scaled the Business Intelligence function (2 direct reports) and led cross-functional initiatives; partnered with Data Engineering to run recurring discrepancy triage, validation checks, and reconciliation between transactional reporting and the financial system, standardizing metric definitions and improving stakeholder trust. Implemented self-service reporting and AI-assisted workflows, reducing analysis turnaround time by 20%',
    ],
  },
  'airtable': {
    slug: 'airtable/ai-analytics-engineer',
    filename: 'cv-risha-gandhi-airtable.pdf',
    skillsKey: 'analytics',
    summary: 'Analytics leader with 5+ years building governed metrics, scalable data models, and exec-ready dashboards across global organizations. Experienced partnering with product/business stakeholders to define measurement frameworks, improve data quality, and deliver insights that drive operational decisions. Proven impact includes $25M+ measurable outcomes and faster reporting cycles through data modeling, self-serve analytics, and validation workflows',
    iCapitalBullets: [
      'Designed and launched a firmwide revenue and performance analytics dashboard covering ~1,600 alternative funds across 600 asset managers (~$300B platform assets) by consolidating multi-source financial and investor data, enabling executive planning, performance governance, and investment prioritization across leadership teams',
      'Co-developed revenue allocation logic translating fund-level activity into investor- and firm-level intelligence, implemented via dbt (SQL) models materialized in Snowflake and visualized in Tableau; replaced manual Excel workflows, saving ~40 hours/month while improving reporting accuracy and financial transparency for FP&A',
    ],
    wmgBullets: [
      'Built automated global performance reporting (Snowflake + Tableau) with an embedded two-month forecast (+-5% variance) to track regional performance, KPIs, subscription growth and set up guardrails to flag underperformance; produced monthly and quarterly business review materials informing CEO-led planning and investment decisions (+7% total revenue, +8.5% subscription streaming growth in Q3 FY\'25)',
      'Designed and launched a self-serve spend allocation tool for marketing across 20+ international markets, using segmentation and performance modeling to simulate spend scenarios and quantify impact on regional/global market share; enabled faster decision-making on campaign prioritization and budget trade-offs',
      'Led large-scale ROI analyses (20M+ rows) using regression modeling and hypothesis testing to quantify incremental lift and adoption thresholds for Spotify\'s Discovery Mode; operationalized findings into KPI views to track profitability benchmarks, guide investment trade-offs and resource allocation, driving >$25M incremental revenue and ~1% market share gain',
      'Built and scaled the Business Intelligence function (2 direct reports) and led cross-functional initiatives; partnered with Data Engineering to run recurring discrepancy triage, validation checks, and reconciliation across systems, strengthening foundational data quality and metric governance. Implemented self-serve reporting and AI-assisted workflows, reducing analysis turnaround time by 20%',
    ],
  },
  'spotify': {
    slug: 'spotify/revenue-forecasting',
    filename: 'cv-risha-gandhi-spotify.pdf',
    skillsKey: 'revops',
    summary: 'Revenue analytics and operations leader with 5+ years building the reporting foundations, KPI governance, and executive cadences that power high-growth teams. Experienced leading teams, standardizing definitions across stakeholders, delivering variance analysis and decision-ready insights through scalable dashboards and automation',
    iCapitalBullets: [
      'Designed and launched a firmwide revenue analytics dashboard covering ~1,600 funds across 600 asset managers (~$300B platform assets) by consolidating multi-source financial data into a unified Snowflake model (dbt + SQL), enabling drill-down visibility through Tableau to support executive planning, performance governance, and investment prioritization',
      'Co-developed revenue allocation logic translating fund-level activity into investor- and firm-level intelligence, implemented via dbt (SQL) models materialized in Snowflake and visualized in Tableau; replaced manual Excel workflows, saving ~40 hours/month while improving reporting accuracy and financial transparency for FP&A',
    ],
    wmgBullets: [
      'Built automated global revenue reporting (Snowflake + Tableau) with an embedded two-month forecast (+-5% variance) to track regional performance and streaming velocity across partners; produced monthly and quarterly business review materials that informed CEO-led planning and investment decisions, contributing to +7% total revenue and +8.5% subscription streaming growth in Q3 FY\'25',
      'Developed market intelligence fact packs across 15+ international markets combining macro trends, revenue by business line, audience segmentation, genre dynamics, and competitive landscape, delivering executive recommendations that shaped territory prioritization, deal strategy, and resource allocation in expansion reviews',
      'Led large-scale impact and performance analyses (20M+ rows) using regression modeling and hypothesis testing to quantify incremental lift and adoption thresholds for Spotify\'s Discovery Mode; established profitability benchmarks and operating frameworks, driving >$25M incremental revenue and ~1% market share gain',
      'Built and scaled the Business Intelligence function (2 direct reports) and led cross-functional initiatives; partnered with Data Engineering to run recurring discrepancy triage, validation checks, and reconciliation between transactional reporting and the financial system, standardizing metric definitions and improving stakeholder trust. Implemented self-service reporting and AI-assisted workflows, reducing analysis turnaround time by 20%',
    ],
  },
  'cohere': {
    slug: 'cohere/business-operations-lead',
    filename: 'cv-risha-gandhi-cohere.pdf',
    skillsKey: 'gtm-strat',
    summary: 'Strategy and revenue analytics leader with 5+ years building automated reporting, standardized metrics, and executive decision frameworks across global organizations. Partnered with senior leadership on growth planning, forecasting, and resource allocation through business reviews, deep-dives, and market analyses - driving $25M+ business impact',
    iCapitalBullets: [
      'Designed and launched a firmwide revenue analytics dashboard covering ~1,600 funds across 600 asset managers (~$300B platform assets) by consolidating multi-source financial data into a unified Snowflake model (dbt + SQL), enabling drill-down visibility through Tableau to support executive planning, performance governance, and investment prioritization',
      'Co-developed revenue allocation logic translating fund-level activity into investor- and firm-level intelligence, implemented via dbt (SQL) models materialized in Snowflake and visualized in Tableau; replaced manual Excel workflows, saving ~40 hours/month while improving reporting accuracy and financial transparency for FP&A',
    ],
    wmgBullets: [
      'Built automated global revenue reporting (Snowflake + Tableau) with an embedded two-month forecast (+-5% variance) to monitor performance across regions and partners; produced monthly and quarterly business review materials that informed CEO-led planning and investment decisions, contributing to +7% total revenue and +8.5% subscription streaming growth in Q3 FY\'25',
      'Developed market intelligence fact packs across 15+ international markets combining macro trends, revenue by business line, audience segmentation, and competitive landscape; delivered executive recommendations that shaped territory prioritization, deal strategy, and resource allocation in expansion reviews',
      'Led large-scale impact and performance analyses (20M+ rows) using regression modeling and hypothesis testing to quantify incremental lift and adoption thresholds for Spotify\'s Discovery Mode; established profitability benchmarks and to guide resource allocation, driving >$25M incremental revenue and ~1% market share gain',
      'Built and scaled the Business Intelligence function (2 direct reports) and led cross-functional initiatives; partnered with Data Engineering to run recurring discrepancy triage, validation checks, and reconciliation between transactional reporting and the financial system, standardizing metric definitions and improving stakeholder trust. Implemented self-service reporting and AI-assisted workflows, reducing analysis turnaround time by 20%',
    ],
  },
  'legora': {
    slug: 'legora/revenue-operations',
    filename: 'cv-risha-gandhi-legora.pdf',
    skillsKey: 'revops',
    summary: 'Revenue analytics and operations leader with 5+ years building the reporting foundations, KPI governance, and executive cadences that power high-growth teams. Experienced leading teams, standardizing definitions across stakeholders, delivering variance analysis and decision-ready insights through scalable dashboards and automation',
    iCapitalBullets: [
      'Designed and launched a firmwide revenue analytics dashboard covering ~1,600 funds across 600 asset managers (~$300B platform assets) by consolidating multi-source financial data into a unified Snowflake model (dbt + SQL), enabling drill-down visibility through Tableau to support executive planning, performance governance, and investment prioritization',
      'Co-developed revenue allocation logic translating fund-level activity into investor- and firm-level intelligence, implemented via dbt (SQL) models materialized in Snowflake and visualized in Tableau; replaced manual Excel workflows, saving ~40 hours/month while improving reporting accuracy and financial transparency for FP&A',
    ],
    wmgBullets: [
      'Built automated global revenue reporting (Snowflake + Tableau) with an embedded two-month forecast (+-5% variance) to track regional performance and streaming velocity across partners; produced monthly and quarterly business review materials that informed CEO-led planning and investment decisions, contributing to +7% total revenue and +8.5% subscription streaming growth in Q3 FY\'25',
      'Developed market intelligence fact packs across 15+ international markets combining macro trends, revenue by business line, audience segmentation, genre dynamics, and competitive landscape, delivering executive recommendations that shaped territory prioritization, deal strategy, and resource allocation in expansion reviews',
      'Led large-scale impact and performance analyses (20M+ rows) using regression modeling and hypothesis testing to quantify incremental lift and adoption thresholds for Spotify\'s Discovery Mode; established profitability benchmarks and operating frameworks, driving >$25M incremental revenue and ~1% market share gain',
      'Built and scaled the Business Intelligence function (2 direct reports) and led cross-functional initiatives; partnered with Data Engineering to run recurring discrepancy triage, validation checks, and reconciliation between transactional reporting and the financial system, standardizing metric definitions and improving stakeholder trust. Implemented self-service reporting and AI-assisted workflows, reducing analysis turnaround time by 20%',
    ],
  },
  'openai': {
    slug: 'openai/gtm-strategic-planning',
    filename: 'cv-risha-gandhi-openai.pdf',
    skillsKey: 'gtm-strat',
    summary: 'Strategy and revenue analytics leader with 5+ years building automated reporting, standardized metrics, and executive decision frameworks across global organizations. Partnered with senior leadership on growth planning, forecasting, and resource allocation through business reviews, deep-dives, and market analyses - driving $25M+ business impact',
    iCapitalBullets: [
      'Designed and launched a firmwide revenue analytics dashboard covering ~1,600 funds across 600 asset managers (~$300B platform assets) by consolidating multi-source financial data into a unified Snowflake model (dbt + SQL), enabling drill-down visibility through Tableau to support executive planning, performance governance, and investment prioritization',
      'Co-developed revenue allocation logic translating fund-level activity into investor- and firm-level intelligence, implemented via dbt (SQL) models materialized in Snowflake and visualized in Tableau; replaced manual Excel workflows, saving ~40 hours/month while improving reporting accuracy and financial transparency for FP&A',
    ],
    wmgBullets: [
      'Built automated global revenue reporting (Snowflake + Tableau) with an embedded two-month forecast (+-5% variance) to monitor performance across regions and partners; produced monthly and quarterly business review materials that informed CEO-led planning and investment decisions, contributing to +7% total revenue and +8.5% subscription streaming growth in Q3 FY\'25',
      'Developed market intelligence fact packs across 15+ international markets combining macro trends, revenue by business line, audience segmentation, and competitive landscape; delivered executive recommendations that shaped territory prioritization, deal strategy, and resource allocation in expansion reviews',
      'Led large-scale impact and performance analyses (20M+ rows) using regression modeling and hypothesis testing to quantify incremental lift and adoption thresholds for Spotify\'s Discovery Mode; established profitability benchmarks and to guide resource allocation, driving >$25M incremental revenue and ~1% market share gain',
      'Built and scaled the Business Intelligence function (2 direct reports) and led cross-functional initiatives; partnered with Data Engineering to run recurring discrepancy triage, validation checks, and reconciliation between transactional reporting and the financial system, standardizing metric definitions and improving stakeholder trust. Implemented self-service reporting and AI-assisted workflows, reducing analysis turnaround time by 20%',
    ],
  },
};

const DATE = new Date().toISOString().split('T')[0];

function generateHTML(config) {
  const experience = [
    makeJob('iCapital', 'New York, NY', 'Assistant Vice President, Business Intelligence Engineering', 'January 2026 - Present', config.iCapitalBullets),
    makeJob('Warner Music Group', 'New York, NY', 'Director, Business Intelligence', 'July 2022 - December 2025', config.wmgBullets),
    makeJob('Liberty Mutual Insurance', 'Remote, India', 'Research Analyst - Global Business Services', 'January 2021 - May 2021', LM_BULLETS_DEFAULT),
  ].join('\n');

  let html = TEMPLATE
    .replace(/\{\{NAME\}\}/g, NAME)
    .replace(/\{\{EMAIL\}\}/g, EMAIL)
    .replace(/\{\{PHONE\}\}/g, PHONE)
    .replace(/\{\{LOCATION\}\}/g, LOCATION)
    .replace(/\{\{LINKEDIN_URL\}\}/g, LINKEDIN_URL)
    .replace(/\{\{LINKEDIN_DISPLAY\}\}/g, LINKEDIN_DISPLAY)
    .replace(/\{\{LANG\}\}/g, 'en')
    .replace(/\{\{PAGE_WIDTH\}\}/g, '8.5in')
    .replace(/\{\{SUMMARY_TEXT\}\}/g, config.summary)
    .replace(/\{\{SKILLS\}\}/g, SKILLS[config.skillsKey])
    .replace(/\{\{EXPERIENCE\}\}/g, experience)
    .replace(/\{\{EDUCATION\}\}/g, EDUCATION_HTML);

  return html;
}

// Generate all
let generated = 0;
for (const [key, config] of Object.entries(RESUMES)) {
  const outDir = join(__dirname, 'output', config.slug);
  mkdirSync(outDir, { recursive: true });

  const htmlPath = `/tmp/cv-risha-gandhi-${key}.html`;
  const pdfPath = join(outDir, config.filename);

  const html = generateHTML(config);
  writeFileSync(htmlPath, html);

  try {
    execSync(`node ${join(__dirname, 'generate-pdf.mjs')} "${htmlPath}" "${pdfPath}" --format=letter`, {
      cwd: __dirname,
      encoding: 'utf-8',
      timeout: 30000,
    });
    console.log(`✅ ${key}: ${pdfPath}`);
    generated++;
  } catch (err) {
    console.error(`❌ ${key}: ${err.message.split('\n')[0]}`);
  }
}

console.log(`\nGenerated ${generated}/${Object.keys(RESUMES).length} resumes`);
