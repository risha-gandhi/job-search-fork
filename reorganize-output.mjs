#!/usr/bin/env node
/**
 * reorganize-output.mjs — Migrate flat output/ to nested output/{company}/{role}/ structure
 *
 * Usage:
 *   node reorganize-output.mjs [--dry-run]
 *
 * Parses existing filenames to extract company + role slugs, creates nested dirs, moves files.
 */

import { readdirSync, mkdirSync, renameSync, existsSync, statSync } from 'fs';
import { join, extname, basename } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = join(__dirname, 'output');
const DRY_RUN = process.argv.includes('--dry-run');

// Known company slugs to help parsing
const COMPANY_SLUGS = [
  'anthropic', 'google', 'netflix', 'salesforce', 'spotify', 'notion',
  'harvey', 'decagon', 'ice', 'meta', 'stripe', 'datadog', 'snowflake',
  'databricks', 'figma', 'airbnb', 'uber', 'doordash', 'instacart',
  'coinbase', 'robinhood', 'plaid', 'brex', 'ramp', 'icapital',
];

function slugify(str) {
  return str.toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function parseFilename(filename) {
  const ext = extname(filename);
  const base = basename(filename, ext);

  // Skip non-resume files
  if (!['.html', '.pdf', '.docx'].includes(ext)) return null;

  // Pattern 1: "Resume_Risha_Gandhi_Company_Role.pdf" or "Resume_Risha_Gandhi.pdf"
  const resumeMatch = base.match(/^Resume_Risha_Gandhi_?(.*)$/i);
  if (resumeMatch) {
    const rest = resumeMatch[1];
    if (!rest) return { company: '_general', role: 'base-resume', ext };
    // Try to extract company from the rest
    const parts = rest.replace(/_/g, '-').toLowerCase().split('-');
    for (const slug of COMPANY_SLUGS) {
      if (parts.includes(slug) || rest.toLowerCase().includes(slug)) {
        const roleStr = rest.replace(new RegExp(slug, 'i'), '').replace(/^[_-]+|[_-]+$/g, '');
        return { company: slug, role: slugify(roleStr) || 'general', ext };
      }
    }
    return { company: slugify(rest), role: 'general', ext };
  }

  // Pattern 2: "Risha_Gandhi_Company_Role.pdf"
  const rishaMatch = base.match(/^Risha_Gandhi_(.+)$/i);
  if (rishaMatch) {
    const rest = rishaMatch[1];
    const parts = rest.replace(/_/g, '-').toLowerCase();
    for (const slug of COMPANY_SLUGS) {
      if (parts.includes(slug)) {
        const roleStr = parts.replace(slug, '').replace(/^[-_]+|[-_]+$/g, '');
        return { company: slug, role: slugify(roleStr) || 'general', ext };
      }
    }
    return { company: slugify(rest), role: 'general', ext };
  }

  // Pattern 3: "company-role-slug.html" (kebab-case)
  const kebabParts = base.toLowerCase().split('-');
  for (const slug of COMPANY_SLUGS) {
    const idx = kebabParts.indexOf(slug);
    if (idx !== -1) {
      const roleParts = kebabParts.filter((_, i) => i !== idx);
      return { company: slug, role: roleParts.join('-') || 'general', ext };
    }
    // Multi-word company check (e.g., "ice" in "ice-senior-manager")
    if (base.toLowerCase().startsWith(slug + '-')) {
      const roleStr = base.substring(slug.length + 1).toLowerCase();
      return { company: slug, role: slugify(roleStr), ext };
    }
  }

  // Pattern 4: first segment is company
  if (kebabParts.length >= 2) {
    return { company: kebabParts[0], role: kebabParts.slice(1).join('-'), ext };
  }

  return { company: '_other', role: slugify(base), ext };
}

// Main
console.log(`📂 Reorganizing output/ directory${DRY_RUN ? ' (dry run)' : ''}\n`);

if (!existsSync(OUTPUT_DIR)) {
  console.log('No output/ directory found.');
  process.exit(0);
}

const files = readdirSync(OUTPUT_DIR).filter(f => {
  const fullPath = join(OUTPUT_DIR, f);
  return statSync(fullPath).isFile();
});

const moves = [];

for (const file of files) {
  const parsed = parseFilename(file);
  if (!parsed) {
    console.log(`⏭️  Skip: ${file} (not a resume file)`);
    continue;
  }

  const destDir = join(OUTPUT_DIR, parsed.company, parsed.role);
  const destPath = join(destDir, file);
  const srcPath = join(OUTPUT_DIR, file);

  moves.push({ src: srcPath, dest: destPath, destDir, file, company: parsed.company, role: parsed.role });
}

// Group by company for summary
const byCompany = {};
for (const m of moves) {
  if (!byCompany[m.company]) byCompany[m.company] = [];
  byCompany[m.company].push(m);
}

console.log(`Found ${moves.length} files to reorganize:\n`);
for (const [company, items] of Object.entries(byCompany).sort()) {
  console.log(`  ${company}/`);
  const byRole = {};
  for (const item of items) {
    if (!byRole[item.role]) byRole[item.role] = [];
    byRole[item.role].push(item.file);
  }
  for (const [role, files] of Object.entries(byRole).sort()) {
    console.log(`    ${role}/`);
    for (const f of files) {
      console.log(`      ${f}`);
    }
  }
}

if (DRY_RUN) {
  console.log('\n(dry run - no files moved)');
  process.exit(0);
}

// Execute moves
let moved = 0;
for (const m of moves) {
  if (!existsSync(m.destDir)) {
    mkdirSync(m.destDir, { recursive: true });
  }
  renameSync(m.src, m.dest);
  moved++;
}

console.log(`\n✅ Moved ${moved} files into nested structure.`);
