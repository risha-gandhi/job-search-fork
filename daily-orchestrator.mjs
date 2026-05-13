#!/usr/bin/env node
/**
 * daily-orchestrator.mjs -- Automated daily job search pipeline
 *
 * Phases:
 *   1. Scan portals for new jobs (node scan.mjs)
 *   2. Pre-filter pipeline.md by location, level, H-1B, relevance
 *   3. Batch evaluate top N candidates (batch-runner.sh)
 *   4. Merge results into tracker + Excel
 *   5. Log summary
 *
 * Usage:
 *   node daily-orchestrator.mjs [flags]
 *
 * Flags:
 *   --dry-run         Show what would happen without executing
 *   --skip-scan       Skip Phase 1 (assume scan already ran)
 *   --threshold=N     Minimum score to prepare materials (default: 4.0)
 *   --max-candidates=N Maximum candidates to evaluate (default: 25)
 *   --parallel=N      Parallel batch workers (default: 3)
 *   --verbose         Show detailed output
 */

import { readFileSync, writeFileSync, appendFileSync, existsSync, mkdirSync, readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { execSync, spawn } from 'child_process';
import YAML from 'js-yaml';

const __dirname = dirname(fileURLToPath(import.meta.url));

// Parse CLI flags
const args = process.argv.slice(2);
const DRY_RUN = args.includes('--dry-run');
const SKIP_SCAN = args.includes('--skip-scan');
const VERBOSE = args.includes('--verbose');

function getFlag(name, defaultVal) {
  const arg = args.find(a => a.startsWith(`--${name}=`));
  return arg ? arg.split('=')[1] : defaultVal;
}

const THRESHOLD = parseFloat(getFlag('threshold', '4.0'));
const MAX_CANDIDATES = parseInt(getFlag('max-candidates', '25'));
const PARALLEL = parseInt(getFlag('parallel', '3'));

// Paths
const PIPELINE_FILE = join(__dirname, 'data/pipeline.md');
const SCAN_HISTORY = join(__dirname, 'data/scan-history.tsv');
const BATCH_INPUT = join(__dirname, 'batch/batch-input.tsv');
const BATCH_STATE = join(__dirname, 'batch/batch-state.tsv');
const DAILY_LOG = join(__dirname, 'data/daily-runs.log');
const NON_SPONSORS_FILE = join(__dirname, 'config/non-sponsors.yml');
const PROFILE_FILE = join(__dirname, 'config/profile.yml');

// Location blockers (titles or company context containing these indicate wrong region)
const LOCATION_BLOCKERS = [
  'APAC', 'EMEA', 'LATAM', 'DACH', 'ANZ', 'MENA', 'JAPAC',
  'India', 'Singapore', 'Tokyo', 'London', 'Berlin', 'Paris',
  'Sydney', 'Toronto', 'Sao Paulo', 'Mexico City',
  'Copenhagen', 'Barcelona', 'Stockholm', 'Amsterdam', 'Dublin',
  'Munich', 'Zurich', 'Vienna', 'Prague', 'Warsaw', 'Lisbon',
];

// Companies primarily based outside US (unlikely to sponsor H-1B for these roles)
const NON_US_COMPANIES = [
  'getyourguide', 'hellofresh', 'n26', 'deliveryhero', 'zalando',
  'klarna', 'spotify', // Note: Spotify has US offices, but check role location
  'lovable', 'celonis', 'forto', 'pigment', 'intercom',
  'sumup', 'wayve', 'trustpilot', 'contentful', 'personio',
  'messagebird', 'adyen', 'mollie', 'bolt', 'wolt',
  'synthesia', // London-based
];

// Level blockers (too junior)
const LEVEL_BLOCKERS = [
  'Associate', 'Junior', 'Intern', 'Entry Level', 'Graduate',
  'Coordinator', 'Specialist', // Usually too junior
  'Estágio', 'Estagio', 'Werkstudent', 'Stagiaire', // Non-English internships
];

// Level blockers (too senior for current profile)
const SENIOR_BLOCKERS = [
  'VP,', 'Vice President', 'C-Suite', 'Chief', 'Principal',
  'Staff', // Usually too senior
];

function log(msg) {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${msg}`);
}

function logFile(msg) {
  const timestamp = new Date().toISOString();
  const line = `[${timestamp}] ${msg}\n`;
  if (!DRY_RUN) {
    appendFileSync(DAILY_LOG, line);
  }
}

// ---- Phase 1: Scan ----
function runScan() {
  log('Phase 1: Scanning portals...');
  if (SKIP_SCAN) {
    log('  (skipped via --skip-scan)');
    return 0;
  }
  if (DRY_RUN) {
    log('  (dry run - would run: node scan.mjs)');
    return 0;
  }
  try {
    const output = execSync(`node ${join(__dirname, 'scan.mjs')}`, {
      cwd: __dirname,
      encoding: 'utf-8',
      timeout: 300000, // 5 min timeout
    });
    if (VERBOSE) console.log(output);
    // Count new entries from output
    const newMatch = output.match(/(\d+) new/);
    const newCount = newMatch ? parseInt(newMatch[1]) : 0;
    log(`  Found ${newCount} new postings`);
    return newCount;
  } catch (err) {
    log(`  Scan failed: ${err.message}`);
    return 0;
  }
}

// ---- Phase 2: Filter ----
function loadNonSponsors() {
  if (!existsSync(NON_SPONSORS_FILE)) return [];
  try {
    const config = YAML.load(readFileSync(NON_SPONSORS_FILE, 'utf-8'));
    if (!config?.non_sponsors || !Array.isArray(config.non_sponsors)) return [];
    return config.non_sponsors.map(s => s.name?.toLowerCase()).filter(Boolean);
  } catch { return []; }
}

function loadProfile() {
  if (!existsSync(PROFILE_FILE)) return null;
  try {
    return YAML.load(readFileSync(PROFILE_FILE, 'utf-8'));
  } catch { return null; }
}

function parsePipeline() {
  if (!existsSync(PIPELINE_FILE)) return [];
  const content = readFileSync(PIPELINE_FILE, 'utf-8');
  const lines = content.split('\n');
  const pending = [];

  for (const line of lines) {
    // Match: - [ ] URL | Company | Role
    const match = line.match(/^-\s*\[\s*\]\s*(.+?)(?:\s*\|\s*(.+?)\s*\|\s*(.+))?$/);
    if (match) {
      const url = match[1].trim();
      const company = match[2]?.trim() || '';
      const role = match[3]?.trim() || '';
      pending.push({ url, company, role, line });
    }
  }
  return pending;
}

function loadEvaluatedURLs() {
  const evaluated = new Set();
  // Check batch-state.tsv for already-processed URLs
  if (existsSync(BATCH_STATE)) {
    const lines = readFileSync(BATCH_STATE, 'utf-8').split('\n');
    for (const line of lines) {
      const cols = line.split('\t');
      if (cols.length >= 3 && cols[2] !== 'status') {
        // cols[1] = url, cols[2] = status
        if (cols[2] === 'completed' || cols[2] === 'failed') {
          evaluated.add(cols[1].trim());
        }
      }
    }
  }
  // Also check applications.md for already-tracked URLs (via reports)
  const appsFile = join(__dirname, 'data/applications.md');
  if (existsSync(appsFile)) {
    const content = readFileSync(appsFile, 'utf-8');
    // Extract URLs from report links — reports reference the URL in their header
    // For now, just track that we have entries for these companies+roles
  }
  return evaluated;
}

function filterCandidates(pending) {
  const nonSponsors = loadNonSponsors();
  const profile = loadProfile();
  const evaluatedURLs = loadEvaluatedURLs();
  const filtered = [];
  const skipped = { location: 0, level: 0, senior: 0, sponsor: 0, duplicate: 0 };

  for (const item of pending) {
    // Skip already-evaluated URLs
    if (evaluatedURLs.has(item.url)) { skipped.duplicate++; continue; }
    const title = item.role.toLowerCase();
    const company = item.company.toLowerCase();

    // Location filter
    const locationBlocked = LOCATION_BLOCKERS.some(loc =>
      title.includes(loc.toLowerCase()) || item.role.includes(loc)
    );
    if (locationBlocked) { skipped.location++; continue; }

    // Level filter (too junior)
    const levelBlocked = LEVEL_BLOCKERS.some(lvl =>
      title.includes(lvl.toLowerCase())
    );
    if (levelBlocked) { skipped.level++; continue; }

    // Level filter (too senior)
    const seniorBlocked = SENIOR_BLOCKERS.some(lvl =>
      title.includes(lvl.toLowerCase())
    );
    if (seniorBlocked) { skipped.senior++; continue; }

    // Non-US company filter (check if role explicitly mentions US location)
    const isNonUS = NON_US_COMPANIES.some(c => company.includes(c));
    const hasUSLocation = /new york|nyc|san francisco|sf|los angeles|la|seattle|austin|chicago|boston|remote/i.test(item.role + ' ' + item.url);
    if (isNonUS && !hasUSLocation) { skipped.location++; continue; }

    // H-1B sponsor filter
    if (nonSponsors.includes(company)) { skipped.sponsor++; continue; }

    filtered.push(item);
  }

  log(`  Pre-filter: ${pending.length} pending -> ${filtered.length} candidates`);
  log(`  Skipped: ${skipped.duplicate} already-evaluated, ${skipped.location} location, ${skipped.level} junior, ${skipped.senior} senior, ${skipped.sponsor} non-sponsor`);

  return filtered;
}

function rankCandidates(candidates, profile) {
  // Score by keyword match against target roles
  const targetKeywords = [];
  if (profile?.target_roles?.primary) {
    for (const role of profile.target_roles.primary) {
      targetKeywords.push(...role.toLowerCase().split(/\s+/));
    }
  }
  if (profile?.target_roles?.archetypes) {
    for (const arch of profile.target_roles.archetypes) {
      targetKeywords.push(...arch.name.toLowerCase().split(/\s+/));
    }
  }
  // Dedupe
  const keywords = [...new Set(targetKeywords.filter(k => k.length > 3))];

  return candidates.map(c => {
    const title = c.role.toLowerCase();
    const matchCount = keywords.filter(k => title.includes(k)).length;
    // Boost primary fit archetypes
    const isPrimary = profile?.target_roles?.archetypes?.some(a =>
      a.fit === 'primary' && a.name.toLowerCase().split(/\s+/).some(w => title.includes(w.toLowerCase()))
    );
    return { ...c, relevance: matchCount + (isPrimary ? 5 : 0) };
  }).sort((a, b) => b.relevance - a.relevance);
}

// ---- Phase 3: Batch Evaluate ----
function prepareBatchInput(candidates) {
  const maxNum = getMaxReportNum();
  const lines = [];

  for (let i = 0; i < Math.min(candidates.length, MAX_CANDIDATES); i++) {
    const c = candidates[i];
    const num = maxNum + i + 1;
    const id = String(num).padStart(3, '0');
    lines.push(`${id}\t${c.url}\t${c.company}\t${c.role}`);
  }

  if (DRY_RUN) {
    log(`  Would write ${lines.length} candidates to batch-input.tsv:`);
    for (const line of lines.slice(0, 5)) {
      log(`    ${line}`);
    }
    if (lines.length > 5) log(`    ... and ${lines.length - 5} more`);
    return lines.length;
  }

  // Ensure batch dir exists
  const batchDir = join(__dirname, 'batch');
  if (!existsSync(batchDir)) mkdirSync(batchDir, { recursive: true });

  writeFileSync(BATCH_INPUT, lines.join('\n') + '\n');
  log(`  Wrote ${lines.length} candidates to batch-input.tsv`);
  return lines.length;
}

function getMaxReportNum() {
  const reportsDir = join(__dirname, 'reports');
  if (!existsSync(reportsDir)) return 0;
  try {
    const files = readdirSync(reportsDir);
    let max = 0;
    for (const f of files) {
      const m = f.match(/^(\d{3})-/);
      if (m) max = Math.max(max, parseInt(m[1]));
    }
    return max;
  } catch { return 0; }
}

function runBatchEvaluation() {
  log('Phase 3: Running batch evaluation...');
  if (DRY_RUN) {
    log(`  (dry run - would run: batch-runner.sh --parallel ${PARALLEL})`);
    return;
  }

  const batchRunner = join(__dirname, 'batch/batch-runner.sh');
  if (!existsSync(batchRunner)) {
    log('  batch-runner.sh not found. Skipping batch evaluation.');
    return;
  }

  try {
    execSync(`bash ${batchRunner} --parallel ${PARALLEL}`, {
      cwd: __dirname,
      encoding: 'utf-8',
      timeout: 3600000, // 1 hour timeout
      stdio: VERBOSE ? 'inherit' : 'pipe',
    });
    log('  Batch evaluation complete');
  } catch (err) {
    log(`  Batch evaluation failed: ${err.message}`);
  }
}

// ---- Phase 4: Merge + Export ----
function mergeAndExport() {
  log('Phase 4: Merging results...');
  if (DRY_RUN) {
    log('  (dry run - would run: merge-tracker.mjs + export-excel.mjs)');
    return;
  }

  try {
    execSync(`node ${join(__dirname, 'merge-tracker.mjs')}`, {
      cwd: __dirname,
      encoding: 'utf-8',
      stdio: VERBOSE ? 'inherit' : 'pipe',
    });
    log('  Tracker merged');
  } catch (err) {
    log(`  Merge failed: ${err.message}`);
  }

  try {
    execSync(`node ${join(__dirname, 'export-excel.mjs')}`, {
      cwd: __dirname,
      encoding: 'utf-8',
      stdio: VERBOSE ? 'inherit' : 'pipe',
    });
    log('  Excel exported');
  } catch (err) {
    log(`  Excel export failed: ${err.message}`);
  }
}

// ---- Phase 5: Summary ----
function generateSummary(scanCount, evalCount, startTime) {
  const elapsed = ((Date.now() - startTime) / 1000 / 60).toFixed(1);
  const summary = [
    `--- Daily Pipeline Summary ---`,
    `Date: ${new Date().toISOString().split('T')[0]}`,
    `New postings found: ${scanCount}`,
    `Candidates evaluated: ${evalCount}`,
    `Elapsed: ${elapsed} minutes`,
    `Threshold: ${THRESHOLD}/5`,
    `Mode: ${DRY_RUN ? 'DRY RUN' : 'LIVE'}`,
    `------------------------------`,
  ].join('\n');

  console.log('\n' + summary);
  logFile(summary);
  return summary;
}

// ---- Main ----
async function main() {
  const startTime = Date.now();

  // Prevent sleep during execution
  let caffeinate;
  if (!DRY_RUN) {
    try {
      caffeinate = spawn('caffeinate', ['-s', '-w', String(process.pid)], {
        stdio: 'ignore',
        detached: true,
      });
      caffeinate.unref();
    } catch { /* caffeinate not available */ }
  }

  log('=== Daily Job Search Pipeline ===');
  log(`Config: threshold=${THRESHOLD}, max=${MAX_CANDIDATES}, parallel=${PARALLEL}`);

  // Phase 1: Scan
  const scanCount = runScan();

  // Phase 2: Filter
  log('Phase 2: Filtering candidates...');
  const pending = parsePipeline();
  log(`  ${pending.length} items in pipeline`);

  const filtered = filterCandidates(pending);
  const profile = loadProfile();
  const ranked = rankCandidates(filtered, profile);
  const selected = ranked.slice(0, MAX_CANDIDATES);

  if (selected.length === 0) {
    log('  No candidates to evaluate after filtering.');
    generateSummary(scanCount, 0, startTime);
    return;
  }

  log(`  Selected ${selected.length} candidates for evaluation (top ${MAX_CANDIDATES})`);
  if (VERBOSE) {
    for (const c of selected.slice(0, 10)) {
      log(`    [${c.relevance}] ${c.company} - ${c.role}`);
    }
  }

  // Phase 3: Prepare batch input + evaluate
  const evalCount = prepareBatchInput(selected);
  runBatchEvaluation();

  // Phase 4: Merge + Export
  mergeAndExport();

  // Phase 5: Summary
  const summary = generateSummary(scanCount, evalCount, startTime);

  // Kill caffeinate
  if (caffeinate) {
    try { caffeinate.kill(); } catch { /* ignore */ }
  }

  log('Pipeline complete.');
}

main().catch(err => {
  console.error('Pipeline failed:', err);
  logFile(`FATAL: ${err.message}`);
  process.exit(1);
});
