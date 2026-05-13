#!/usr/bin/env node
/**
 * export-excel.mjs -- Export applications.md to Excel with formatting
 *
 * Usage:
 *   node export-excel.mjs [--output=path.xlsx]
 *
 * Reads data/applications.md (markdown table), generates data/applications.xlsx
 * with conditional formatting, auto-filter, hyperlinks, and a summary sheet.
 */

import { readFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import ExcelJS from 'exceljs';

const __dirname = dirname(fileURLToPath(import.meta.url));

// Parse args
let outputPath;
for (const arg of process.argv.slice(2)) {
  if (arg.startsWith('--output=')) outputPath = arg.split('=')[1];
}

const APPS_FILE = existsSync(join(__dirname, 'data/applications.md'))
  ? join(__dirname, 'data/applications.md')
  : join(__dirname, 'applications.md');

if (!outputPath) outputPath = join(__dirname, 'data/applications.xlsx');

// Parse applications.md
function parseApplicationsMd(content) {
  const lines = content.split('\n');
  const rows = [];

  for (const line of lines) {
    if (!line.startsWith('|')) continue;
    if (line.includes('---')) continue;
    // Skip header row
    if (line.includes('Company') && line.includes('Role') && line.includes('Score')) continue;
    // Also skip if it contains column header keywords
    if (line.includes('Empresa') && line.includes('Rol')) continue;

    const parts = line.split('|').map(s => s.trim()).filter(Boolean);
    if (parts.length < 7) continue;

    const num = parseInt(parts[0]);
    if (isNaN(num) || num === 0) continue;

    // Parse score (format: "4.2/5" or just "4.2")
    const scoreStr = parts[4] || '';
    const scoreMatch = scoreStr.replace(/\*\*/g, '').match(/([\d.]+)/);
    const score = scoreMatch ? parseFloat(scoreMatch[1]) : 0;

    // Parse report link: [001](reports/001-company-2026-01-01.md)
    const reportStr = parts[7] || '';
    const reportMatch = reportStr.match(/\[.*?\]\((.*?)\)/);
    const reportPath = reportMatch ? reportMatch[1] : '';

    rows.push({
      num,
      date: parts[1] || '',
      company: parts[2] || '',
      role: parts[3] || '',
      score,
      scoreRaw: scoreStr,
      status: (parts[5] || '').replace(/\*\*/g, ''),
      pdf: parts[6] || '',
      reportPath,
      reportRaw: reportStr,
      notes: parts[8] || '',
    });
  }

  return rows;
}

async function exportExcel() {
  if (!existsSync(APPS_FILE)) {
    console.log('No applications.md found.');
    process.exit(0);
  }

  const content = readFileSync(APPS_FILE, 'utf-8');
  const rows = parseApplicationsMd(content);

  if (rows.length === 0) {
    console.log('No application entries found in applications.md.');
    // Still create the file with headers for future use
  }

  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'career-ops';
  workbook.created = new Date();

  // ---- Applications Sheet ----
  const sheet = workbook.addWorksheet('Applications', {
    views: [{ state: 'frozen', ySplit: 1 }],
  });

  // Define columns
  sheet.columns = [
    { header: '#', key: 'num', width: 5 },
    { header: 'Date', key: 'date', width: 12 },
    { header: 'Company', key: 'company', width: 20 },
    { header: 'Role', key: 'role', width: 35 },
    { header: 'Score', key: 'score', width: 8 },
    { header: 'Status', key: 'status', width: 12 },
    { header: 'PDF', key: 'pdf', width: 5 },
    { header: 'Report', key: 'report', width: 12 },
    { header: 'Notes', key: 'notes', width: 40 },
  ];

  // Style header row
  const headerRow = sheet.getRow(1);
  headerRow.font = { bold: true, size: 11 };
  headerRow.fill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'FF2B2B2B' },
  };
  headerRow.font = { bold: true, size: 11, color: { argb: 'FFFFFFFF' } };
  headerRow.alignment = { vertical: 'middle', horizontal: 'center' };

  // Add data rows
  for (const row of rows) {
    const dataRow = sheet.addRow({
      num: row.num,
      date: row.date,
      company: row.company,
      role: row.role,
      score: row.score,
      status: row.status,
      pdf: row.pdf,
      report: row.reportRaw,
      notes: row.notes,
    });

    // Conditional formatting for score
    const scoreCell = dataRow.getCell('score');
    if (row.score >= 4.5) {
      scoreCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFC6EFCE' } };
      scoreCell.font = { color: { argb: 'FF006100' }, bold: true };
    } else if (row.score >= 4.0) {
      scoreCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFFFCC' } };
      scoreCell.font = { color: { argb: 'FF9C6500' } };
    } else if (row.score > 0) {
      scoreCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFC7CE' } };
      scoreCell.font = { color: { argb: 'FF9C0006' } };
    }

    // Status coloring
    const statusCell = dataRow.getCell('status');
    const statusColors = {
      'Applied': 'FF4472C4',
      'Interview': 'FF70AD47',
      'Offer': 'FF00B050',
      'Rejected': 'FFFF0000',
      'Discarded': 'FF808080',
      'SKIP': 'FFA6A6A6',
    };
    if (statusColors[row.status]) {
      statusCell.font = { color: { argb: statusColors[row.status] }, bold: row.status === 'Offer' };
    }
  }

  // Auto-filter
  sheet.autoFilter = {
    from: { row: 1, column: 1 },
    to: { row: Math.max(rows.length + 1, 2), column: 9 },
  };

  // ---- Summary Sheet ----
  const summary = workbook.addWorksheet('Summary');

  // Status breakdown
  summary.getCell('A1').value = 'Status Breakdown';
  summary.getCell('A1').font = { bold: true, size: 14 };

  const statusCounts = {};
  for (const row of rows) {
    statusCounts[row.status] = (statusCounts[row.status] || 0) + 1;
  }

  let sRow = 3;
  summary.getCell(`A${sRow}`).value = 'Status';
  summary.getCell(`B${sRow}`).value = 'Count';
  summary.getRow(sRow).font = { bold: true };
  sRow++;

  for (const [status, count] of Object.entries(statusCounts).sort()) {
    summary.getCell(`A${sRow}`).value = status;
    summary.getCell(`B${sRow}`).value = count;
    sRow++;
  }
  summary.getCell(`A${sRow}`).value = 'Total';
  summary.getCell(`B${sRow}`).value = rows.length;
  summary.getRow(sRow).font = { bold: true };

  // Company breakdown
  sRow += 2;
  summary.getCell(`A${sRow}`).value = 'By Company';
  summary.getCell(`A${sRow}`).font = { bold: true, size: 14 };
  sRow += 2;

  summary.getCell(`A${sRow}`).value = 'Company';
  summary.getCell(`B${sRow}`).value = 'Count';
  summary.getCell(`C${sRow}`).value = 'Avg Score';
  summary.getRow(sRow).font = { bold: true };
  sRow++;

  const companyCounts = {};
  const companyScores = {};
  for (const row of rows) {
    companyCounts[row.company] = (companyCounts[row.company] || 0) + 1;
    if (!companyScores[row.company]) companyScores[row.company] = [];
    if (row.score > 0) companyScores[row.company].push(row.score);
  }

  for (const [company, count] of Object.entries(companyCounts).sort((a, b) => b[1] - a[1])) {
    summary.getCell(`A${sRow}`).value = company;
    summary.getCell(`B${sRow}`).value = count;
    const scores = companyScores[company] || [];
    const avg = scores.length > 0 ? (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1) : '-';
    summary.getCell(`C${sRow}`).value = avg;
    sRow++;
  }

  // Score distribution
  sRow += 2;
  summary.getCell(`A${sRow}`).value = 'Score Distribution';
  summary.getCell(`A${sRow}`).font = { bold: true, size: 14 };
  sRow += 2;

  const scoreRanges = { '4.5+': 0, '4.0-4.4': 0, '3.5-3.9': 0, '<3.5': 0 };
  for (const row of rows) {
    if (row.score >= 4.5) scoreRanges['4.5+']++;
    else if (row.score >= 4.0) scoreRanges['4.0-4.4']++;
    else if (row.score >= 3.5) scoreRanges['3.5-3.9']++;
    else if (row.score > 0) scoreRanges['<3.5']++;
  }

  summary.getCell(`A${sRow}`).value = 'Range';
  summary.getCell(`B${sRow}`).value = 'Count';
  summary.getRow(sRow).font = { bold: true };
  sRow++;

  for (const [range, count] of Object.entries(scoreRanges)) {
    summary.getCell(`A${sRow}`).value = range;
    summary.getCell(`B${sRow}`).value = count;
    sRow++;
  }

  // Set column widths for summary
  summary.getColumn('A').width = 20;
  summary.getColumn('B').width = 10;
  summary.getColumn('C').width = 12;

  // Pipeline stats
  sRow += 2;
  summary.getCell(`A${sRow}`).value = 'Pipeline Stats';
  summary.getCell(`A${sRow}`).font = { bold: true, size: 14 };
  sRow += 2;
  summary.getCell(`A${sRow}`).value = 'Total Applications';
  summary.getCell(`B${sRow}`).value = rows.length;
  sRow++;
  summary.getCell(`A${sRow}`).value = 'Pass Rate (>= 4.0)';
  const passCount = rows.filter(r => r.score >= 4.0).length;
  summary.getCell(`B${sRow}`).value = rows.length > 0 ? `${((passCount / rows.length) * 100).toFixed(0)}%` : '-';
  sRow++;
  summary.getCell(`A${sRow}`).value = 'Last Updated';
  summary.getCell(`B${sRow}`).value = new Date().toISOString().split('T')[0];

  // Write file
  await workbook.xlsx.writeFile(outputPath);
  console.log(`✅ Excel exported: ${outputPath}`);
  console.log(`📊 ${rows.length} applications, ${Object.keys(companyCounts).length} companies`);
}

exportExcel().catch(err => {
  console.error('❌ Excel export failed:', err.message);
  process.exit(1);
});
