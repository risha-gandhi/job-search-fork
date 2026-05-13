# Evaluación: Airtable — AI Analytics Engineer (Marketing Analytics)

**Fecha:** 2026-05-10
**Arquetipo:** Analytics / BI + GTM Analytics (Marketing-Embedded IC)
**Score:** 3.0/5
**Legitimacy:** High Confidence
**URL:** https://job-boards.greenhouse.io/airtable/jobs/8434307002
**PDF:** output/cv-risha-gandhi-airtable-marketing-analytics-2026-05-10.pdf
**Batch ID:** 093

---

## A) Resumen del Rol

| Campo | Detalle |
|-------|---------|
| **Arquetipo** | Analytics / BI + GTM Analytics (Marketing-Embedded IC) |
| **Domain** | Enterprise SaaS / No-Code Platform |
| **Function** | Data Science & Analytics — embedded within Marketing |
| **Seniority** | IC, 1-4 years preferred (scope is mid-senior IC) |
| **Remote** | Hybrid — SF, Austin, or NYC |
| **Team size** | Not specified; embedded analytics partner for Marketing org |
| **Salary** | $157,100 - $193,600 (NYC/SF/LA/Seattle); $141,600 - $175,100 (all other) |
| **TL;DR** | Build Airtable's marketing analytics infrastructure from scratch: canonical dbt data models for marketing metrics, real-time self-serve Looker/Omni dashboards (campaign performance, funnel conversion, pipeline contribution, lead scoring), and establish the AI Business Context layer for marketing use cases |

This is the **third variant** of Airtable's "AI Analytics Engineer" hiring wave (the others: Business Analytics #037/038, AI Platform #077). Compared to both, this role is the most marketing-domain-specific: deeply embedded in GTM data and B2B SaaS marketing funnel rather than financial or platform analytics. Core technical stack is identical across all three — dbt + Snowflake/Databricks + Looker/Omni — but stakeholder environment and domain context differ meaningfully.

**Key distinction from 037/038:** Financial data context (ACV/ARR, billings) replaced by GTM funnel context (campaign performance, MQL/SQL conversion, pipeline attribution, lead scoring). Cross-functional partners are marketing leadership, not FP&A/Accounting.

**Key distinction from 077:** Unlike the AI Platform role where evaluation frameworks and agent architecture are primary responsibilities (real hard gaps for Risha), this role treats AI tooling as an enabler, not the product being built. The primary job is marketing analytics infrastructure — Risha's core skill set.

---

## B) Match con CV

### Requisito-a-CV Mapping

| Requisito del JD | Match en CV | Strength |
|-----------------|-------------|----------|
| Expert-level SQL (complex joins, aggregations, window functions) | "SQL (Snowflake, Databricks)" — Technical Skills; used in every role | Strong |
| dbt proficiency or equivalent transformation tools | "dbt" — Technical Skills; iCapital bullet: "implemented via dbt models materialized in Snowflake" | Strong |
| BI/visualization platforms (Looker, Omni, Tableau, Hex) | Looker, Tableau, PowerBI all listed; WMG Tableau at production scale | Strong |
| Active daily use of AI coding tools (Claude, Cursor, ChatGPT) with concrete examples | iCapital bullet (AI-forward): "leveraged AI development tools (Claude Code, GitHub Copilot) to navigate complex data environments and accelerate analytical delivery" | Moderate-Strong |
| GitHub version control in standard development workflow | dbt + Git listed in Technical Skills; implied across all data engineering work | Strong |
| Self-serve analytics infrastructure | WMG bullet 4: "self-service reporting... reducing analysis turnaround time by 20%" | Strong |
| Data modeling lifecycle (prototyping to production) | iCapital bullet 1: built unified Snowflake model (dbt + SQL) from scratch at $300B AUM firm | Strong |
| Data integrity standards and SLAs for timely, accurate delivery | WMG bullet 4 (strat analytics): "recurring discrepancy triage, validation checks, reconciliation"; iCapital: revenue allocation validation logic | Strong |
| Translate technical data findings to non-technical leadership | WMG bullet 1: CEO-led business reviews; WMG bullet 3: executive recommendations for territory and deal strategy | Strong |
| Cross-functional collaboration with business stakeholders | WMG bullet 4: "partnered with Data Engineering"; iCapital: Corporate Finance partnership | Strong |
| AI Business Context layer for marketing | Adjacent (iCapital/WMG metric documentation, semantic layer, data governance) — marketing domain is not direct | Moderate |
| Marketing analytics (campaign performance, pipeline attribution) | WMG bullet 3: marketing spend allocation tool across 20+ international markets; conversion rate and engagement pattern analysis | Partial |
| B2B SaaS funnel (MQL/SQL conversion, lead scoring, pipeline contribution) | Not in CV — WMG is B2C streaming, not B2B SaaS | Gap |
| Lead scoring | Not in CV | Gap |
| Databricks active usage | Listed in Technical Skills but not featured in a specific production bullet | Weak |

### Gap Analysis

| Gap | Severity | Mitigation |
|-----|----------|------------|
| B2B SaaS marketing funnel (funnel conversion, pipeline attribution, lead scoring) | **Moderate-Hard** — this is the embedded domain context | Bridge via WMG marketing tool (segmentation, conversion rate analysis, spend allocation across 20+ markets) + iCapital investor funnel analog; but Salesforce/Marketo/HubSpot data exposure is absent |
| Lead scoring specifically | **Moderate** — explicit JD responsibility | Adjacent: WMG segmentation testing and conversion analysis covers the statistical methodology; domain differs |
| 1-4yr preferred vs 5+ years | **Moderate** — overqualification perception risk | Frame senior track record as delivery-velocity asset; emphasize "IC by choice for greenfield build" |
| B2C media spend vs B2B SaaS marketing domain | **Moderate** — daily embedded context is B2B marketing | Analytical techniques (segmentation, attribution, conversion) are transferable; data sources differ |
| Databricks active use | **Low** — listed in CV, not featured | Mention Snowflake/Databricks interoperability; Databricks SQL is structurally similar |

**Verdict:** Unlike the AI Platform role (077) with hard primary-responsibility gaps, this role has **no hard technical blockers**. SQL/dbt/Snowflake/Looker is an exact match. The challenge is domain translation — Risha's analytics experience centers on financial and strategic analytics, not B2B SaaS marketing funnel. The WMG marketing spend allocation tool is the strongest bridge, but it's B2C media, not SaaS pipeline/MQL conversion. Manageable with the right framing.

**H-1B:** Same risk as all Airtable roles (~22 LCAs in FY2025, primarily SWE/Data Scientist). Confirm sponsorship early before investing significant time in the process.

---

## C) Nivel y Estrategia

### Nivel Detectado vs. Risha's Level

| Dimension | JD Signal | Risha's Position |
|-----------|-----------|-----------------|
| Experience | 1-4 years preferred | 5+ years at Director/AVP |
| Scope | IC, embedded in Marketing | Has managed 2 DRs + full BI function |
| Marketing domain | B2B SaaS funnel, campaign, pipeline | B2C media, financial analytics |
| Data stack | dbt + Snowflake/Databricks + Looker (exact) | Exact match |
| AI tool usage | Daily mandatory, concrete examples required | iCapital AI-forward bullet is the proof point |

### Plan "Sell Senior Without Lying"

1. **Lead with the stack match, not seniority.** "I've shipped production dbt models in Snowflake, built self-serve Looker dashboards that executives actually use, and standardized metrics across competing stakeholder definitions. The technical foundation is identical — the domain context shifts from financial to marketing."

2. **Make the marketing connection explicit.** WMG marketing spend allocation tool: modeled conversion rates and engagement patterns across 20+ international markets, optimized paid media on Meta. That is real marketing analytics work. The techniques (segmentation, conversion analysis, budget attribution) carry over. The channel context (B2C media vs. B2B SaaS) differs — name this proactively rather than hoping it isn't noticed.

3. **Use the AI tooling mandate as a genuine differentiator.** The role requires daily AI coding tool usage with concrete examples — most candidates cannot provide this credibly. Risha can: "I use Claude Code to navigate Snowflake data lineage and accelerate dbt model development. At iCapital, tracing upstream sources through a 200+ table schema went from a week of manual exploration to a day with Claude Code. I can walk through specifics."

4. **Address seniority directly.** "I've managed teams and built BI functions. I'm applying for an IC role because I want to build marketing analytics infrastructure myself, not manage others building it. The marketing analytics function at Airtable doesn't exist yet — that greenfield scope is exactly what I want."

### Plan "If Downleveled"

- Accept if base reaches $185K+ with RSU grant ($40K+/yr vested = ~$225K+ total comp)
- At $4B valuation, RSU is meaningful but not transformative for analytics roles vs. SWE tracks
- 6-month milestones: (1) dbt models for 3+ core marketing metrics in production, (2) first self-serve Looker dashboard owned end-to-end, (3) first AI Business Context layer prototype for a marketing use case
- Title must be "Analytics Engineer" — not "Analyst"

---

## D) Comp y Demanda

### Salary Data

| Source | Data | Notes |
|--------|------|-------|
| JD (employer-provided) | $157,100 - $193,600 (NYC/SF/LA/Seattle) | Transparent; same band as all three Airtable AI Analytics Engineer roles |
| Glassdoor — Airtable | $55K - $312K range across all roles; analytics/data likely $140K-$190K base | NYC: 103 submitted salaries per Jan 2026 Glassdoor data |
| Levels.fyi — Airtable SWEs | IC3: ~$226K total comp; IC5: ~$495K | SWE comps only; analytics engineer tracks significantly lower in TC |
| Market context — Analytics Engineer NYC 2026 | Senior AE: $160K-$200K base; Marketing Analytics Engineer: $140K-$180K base | B2B SaaS marketing analytics slightly below pure data engineering |
| Airtable company health | $478M ARR, 27% YoY growth, cash-flow positive, ~927 employees | No 2025-2026 layoff signals; IPO candidate; financially stable |

**Comp Score: 2.5/5**

- Base ceiling of $193,600 sits at the very low end of Risha's $160K-$220K+ target
- Analytics role RSU at Airtable (estimated): $100K-$160K over 4 years (~$25K-$40K/yr vested)
- Total comp at top of band + RSU: ~$220K-$235K — achievable but not above-market
- All three Airtable AI Analytics Engineer variants share the same comp band — this is the floor
- For comparison: Netflix analytics engineer ($330K-$566K TC), Spotify ($200K-$250K estimated) pay materially more
- **Score 2.5/5**: at market for analytics engineering, below Risha's target without RSU upside

**Company health:** Post-2023 restructuring Airtable is performing well. $478M ARR (27% YoY), cash-flow positive, roughly half of $735M Series F still in the bank (per CEO Jan 2026). IPO candidate. The three-role AI analytics engineering hiring wave signals genuine strategic investment, not window dressing.

---

## E) Plan de Personalización

### Top 5 CV Changes

| # | Section | Current | Proposed Change | Why |
|---|---------|---------|-----------------|-----|
| 1 | Summary | Analytics/BI variants | Lead with "marketing analytics infrastructure," "dbt pipelines," "funnel analytics," "campaign performance data models" — frame as GTM analytics builder | ATS keyword coverage for marketing-specific JD; summary is first ATS scan |
| 2 | iCapital Bullet 2 | Various | Use AI-forward variant: "leveraged AI development tools (Claude Code, GitHub Copilot) to navigate complex data environments and accelerate analytical delivery, saving ~40 hours/month" | Role REQUIRES concrete daily AI tool examples — this is the only proof point in CV; must be visible |
| 3 | WMG Bullet 3 | Marketing spend allocation | Use "analytics finstrat" variant: "self-serve spend allocation tool for marketing across 20+ international markets, using segmentation and performance modeling to simulate spend scenarios and quantify impact on regional growth" | Most direct marketing analytics evidence in CV; makes the marketing domain connection explicit |
| 4 | WMG Bullet 4 | Various | Use "strat analytics" variant: "partnered with Data Engineering to run recurring discrepancy triage, validation checks, and reconciliation between transactional reporting and financial system, standardizing metric definitions" | Maps directly to JD's "data integrity standards and SLAs for timely, accurate delivery" |
| 5 | Skills | Current layout | Lead with: dbt, Snowflake, SQL, Looker — add "AI-assisted analytics (Claude Code, GitHub Copilot)" as explicit skill | JD mandates daily AI tool usage; make it visible in skills scanning before recruiter reads bullets |

### Top 5 LinkedIn Changes

| # | Section | Change |
|---|---------|--------|
| 1 | About | Add: "marketing analytics," "campaign performance," "funnel conversion analytics," "dbt data pipelines," "AI-assisted development" to keyword density |
| 2 | iCapital description | Feature AI-forward bullet prominently: "Leverage Claude Code and GitHub Copilot for daily dbt/SQL development workflows" |
| 3 | WMG description | Surface marketing spend allocation tool explicitly: "Built self-serve spend allocation tool for marketing across 20+ international markets via segmentation modeling" |
| 4 | Skills | Feature "dbt," "Looker," "Marketing Analytics" as top 3 skills |
| 5 | Headline | If targeting this archetype: "Analytics Engineering · dbt + Snowflake · Marketing Data Infrastructure · AI-Native" |

---

## F) Plan de Entrevistas

### STAR Stories Mapped to JD

| # | Requisito del JD | Historia | S | T | A | R |
|---|-----------------|---------|---|---|---|---|
| 1 | dbt pipeline governance + data integrity SLAs | iCapital Revenue Data Infrastructure | ~1,600 alternative funds across 600 asset managers; corporate finance needed zero-error reporting on $300B platform | Build production-grade dbt models with systematic validation that FP&A can rely on without manual spot-checks | Co-developed revenue allocation logic, dbt tests for all key metrics, reconciliation views vs. financial system of record | No restatement incidents; Corporate Finance adopted as primary reporting tool; eliminated ~40 hrs/month of manual Excel |
| 2 | Self-serve dashboards (campaign performance, pipeline) | WMG Marketing Spend Allocation Tool | Marketing teams across 20+ markets made spend decisions on intuition; no self-serve way to model trade-offs or quantify impact | Build a tool that lets marketing leadership answer their own budget allocation questions without analyst involvement | Designed self-serve spend allocation tool via segmentation and performance modeling; scenario simulation for Meta paid media across 20+ international markets | Tool adopted for global campaign reviews; marketing leadership moved from intuition to data-driven trade-off analysis |
| 3 | Mandatory AI coding tool usage with concrete examples | iCapital Revenue Allocation (AI-forward) | Complex Snowflake data environment with 200+ tables, layered schemas, and no documentation; tight deadline for financial reporting | Deliver precise dbt models faster than traditional exploration-and-build cycles allow | Used Claude Code daily to trace data lineage, identify upstream sources, generate boilerplate SQL, validate logic; used GitHub Copilot for dbt model scaffolding | Work that would have taken 1-2 weeks of manual schema exploration completed in 1-2 days; ~40 hrs/month saved; framework adopted by team |
| 4 | Data integrity + validation (accurate, timely delivery) | WMG Global Revenue Reporting | CEO business reviews required that numbers from 15+ markets, 600+ artists, 10+ streaming platforms be exactly right — any discrepancy would surface in front of the CEO | Build automated validation and guardrails so reporting catches errors before they reach leadership | Built Snowflake + Tableau reporting with embedded two-month forecast (±5% variance), automated guardrails to flag underperformance vs. benchmark, reconciliation against financial system | Contributed to CEO-led reviews that informed investment decisions; +7% total revenue, +8.5% subscription streaming growth Q3 FY25 |
| 5 | Translate technical findings to non-technical leadership | WMG CEO Business Reviews | Raw analytics output was complex (multi-market, multi-partner, multi-channel); leadership needed a clear narrative, not a data dump | Turn analytics pipeline output into executive-ready business review materials with actionable recommendations | Wrote narrative framing, anomaly explanations, and investment recommendations for monthly/quarterly CEO reviews; built the Tableau views to support them | Executives used reviews for investment prioritization; insights contributed to +7% total revenue growth |
| 6 | AI Business Context layer for marketing | iCapital + WMG Semantic Documentation | Downstream AI tools and analytics queries failed when metric names were ambiguous or undocumented | Create structured business context layer — machine-readable, consistent, unambiguous — that makes data interpretable for both humans and AI tools | Built dbt model descriptions with standardized vocabulary, Confluence glossaries for metric definitions, reconciliation views that surface meaning | AI-assisted development (Claude Code) produced more accurate SQL; stakeholder disputes about "which number is right" dropped significantly |
| 7 | Funnel and conversion analysis (B2C proxy) | WMG Spotify Discovery Mode Analysis | Needed to quantify incremental revenue "conversion" from Spotify's Discovery Mode across 20M+ rows of streaming data | Build regression-based analysis that identifies adoption threshold and incremental lift with statistical rigor | Hypothesis testing and regression modeling on 20M+ rows; profitability benchmarks; operationalized into dashboard KPI views | >$25M incremental revenue, ~1% market share gain; became the operating framework for commercial decision-making |

### Case Study to Present

**"Data Infrastructure for Marketing Decisions" — WMG Marketing Analytics Narrative**

Frame the WMG marketing spend allocation work and CEO business review infrastructure as the same domain challenge Airtable is hiring for:

1. **The problem:** Marketing teams across 20+ global markets had no self-serve analytics. Budget decisions on Meta paid media were made on intuition, not data. Leadership reviews required weeks of manual data prep per cycle.
2. **The build:** Segmentation modeling to identify high-monetization markets; conversion rate and engagement pattern analysis; self-serve spend allocation tool built in Tableau with scenario simulation capability; monthly/quarterly business review infrastructure in Snowflake + Tableau.
3. **The outcome:** Marketing leadership adopted the self-serve tool for global campaign reviews. Budget decisions moved from intuition to quantitative trade-off analysis. Business review cycle reduced from weeks to hours.

Bridge: "At Airtable the domain shifts from B2C media spend to B2B SaaS marketing funnel — campaign performance, pipeline contribution, lead scoring instead of streaming artist performance. The infrastructure challenge is identical: build canonical dbt data models for marketing metrics, establish quality standards, create self-serve dashboards that non-technical marketing stakeholders actually adopt. The stack (dbt + Snowflake + Looker) is exactly what I've been building on."

### Red Flag Questions

| Question | Risk | Response |
|----------|------|----------|
| "You've been at Director/AVP — why an IC role?" | Overqualification | "The WMG BI function didn't exist when I joined — I built it, then eventually led it. What I want now is another greenfield build, in a company where I use the tools I love on a domain I haven't fully built in yet. Airtable's marketing analytics infrastructure doesn't exist — that's exactly the kind of problem I want to own." |
| "Your marketing experience is B2C media, not B2B SaaS funnel" | Domain gap | "Fair distinction. The analytical methods are the same — segmentation, conversion modeling, attribution — but the data sources differ. I'm not coming in as a Salesforce/Marketo expert; I'm coming as someone who builds data infrastructure fast, learns domain context quickly from embedded stakeholders, and translates ambiguous business questions into reliable data models." |
| "Give a concrete example of daily AI coding tool usage" | Must pass — mandatory requirement | "I use Claude Code every day for SQL and dbt development. At iCapital, I traced data lineage through a 200+ table Snowflake schema using Claude Code — identifying upstream sources, data types, join logic — in hours instead of the week it would have taken manually. I then used it to scaffold the base dbt models, validate logic, and iterate on edge cases. I can walk through the specific workflow." |
| "Do you need visa sponsorship?" | H-1B | "Yes, H-1B transfer. Happy to discuss process and timeline — I know Airtable has sponsored data and engineering roles before and I'm flexible on start timing." |
| "We've already seen your profile for the Business Analytics and AI Platform roles" | Redundancy concern | "Those are three genuinely distinct teams and use cases. Business Analytics is financial data for FP&A. AI Platform is building evaluation frameworks and agent architecture (a role I was honest with myself about having real gaps in). Marketing Analytics is the GTM data layer — closer to what I've spent 5 years building. I'm applying to this specific role, not to Airtable in general." |

---

## G) Posting Legitimacy

**Assessment: High Confidence**
**Verification: Unconfirmed (batch mode — Playwright not available)**

| Signal | Status | Notes |
|--------|--------|-------|
| Description specificity | Strong | Specific responsibilities: campaign performance, funnel conversion, pipeline contribution, lead scoring; AI Business Context layer for marketing; mandatory AI tool usage with examples — not a generic template |
| Salary transparency | Strong | Explicit bands by geography; same as companion roles |
| AI tooling requirement | Distinctive | "Active, demonstrated daily use" with concrete examples required — filters for genuine candidates, not just familiarity |
| Company health | Strong | $478M ARR, 27% growth, cash-flow positive, no 2025-2026 layoff signals |
| Scan history | Present | First appeared 2026-05-07 in scan-history.tsv |
| Prior report for this job ID | None | 037/038 = Business Analytics (8470036002); 077 = AI Platform (8434287002); 8434307002 = Marketing Analytics — genuinely new |
| Posting freshness | Unverified (batch mode) | Greenhouse URL active as of 2026-05-07 scan |
| Contextual legitimacy | Strong | Third distinct role in Airtable's AI Analytics Engineer wave — real organizational investment, not duplicate |

**Context Notes:** This is a legitimately distinct role. The three-role Airtable AI Analytics Engineer wave (Business Analytics, AI Platform, Marketing Analytics) reflects a deliberate organizational investment across different business contexts. No reposting signals. Genuine active opening.

---

## Keywords Extraídas

dbt, SQL, Snowflake, Databricks, Looker, Omni, marketing analytics, campaign performance, funnel conversion, pipeline contribution, lead scoring, data modeling, analytics engineering, AI Business Context layer, self-serve analytics, data integrity, SLA, AI coding tools, Claude Code, GitHub, cross-functional communication, Python, segmentation, conversion analysis

---

## Score Global

| Dimensión | Score |
|-----------|-------|
| Match con CV | 3.5/5 |
| Alineación North Star | 3/5 |
| Comp | 2.5/5 |
| Señales culturales | 3.5/5 |
| Red flags | -0.5 (H-1B + overqualification + B2B SaaS marketing domain gap) |
| **Global** | **3.0/5** |

**Recomendación:** PROCEED WITH CAUTION — technical stack is an exact match (dbt/Snowflake/Looker/SQL); the gap is domain-specific (B2B SaaS marketing funnel vs. Risha's financial/strategic analytics background). Unlike the AI Platform role (077), no hard primary-responsibility gaps exist. The main challenge is the B2C-to-B2B marketing domain translation and the 1-4yr vs 5+ overqualification risk. Confirm H-1B sponsorship before investing time. If the marketing analytics domain genuinely interests Risha and the IC level is acceptable, this is worth a targeted application — the WMG marketing tool and AI tooling proof point make the candidacy credible. Score below 4.0; no cover letter generated.

> **Resume format note:** For actual application, use Risha's standard B&W Times New Roman 1-page format — not the styled evaluation PDF generated here.
