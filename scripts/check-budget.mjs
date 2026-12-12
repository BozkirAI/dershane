#!/usr/bin/env node
/**
 * BozkırEdu Dershane — Zero-dependency Performance, Asset & Guardrail Budget Gate.
 * Checks built dist/assets gzip sizes, required public assets, and strict domain/scope hygiene.
 */
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const ROOT = process.cwd();
const DIST_ASSETS = path.join(ROOT, 'dist', 'assets');
const PUBLIC_DIR = path.join(ROOT, 'public');

const LIMITS = {
  cssGzipKb: 25,
  indexJsGzipKb: 55,
  vendorReactGzipKb: 100,
};

const errors = [];
const warnings = [];

function gzipSizeKb(filePath) {
  const buf = fs.readFileSync(filePath);
  const gz = zlib.gzipSync(buf, { level: 9 });
  return +(gz.byteLength / 1024).toFixed(2);
}

// 1. Check dist/assets gzip budgets
if (!fs.existsSync(DIST_ASSETS)) {
  errors.push('dist/assets bulunamadı. Önce `npm run build` çalıştırın.');
} else {
  const files = fs.readdirSync(DIST_ASSETS);
  const cssFiles = files.filter((f) => f.endsWith('.css'));
  const indexJsFiles = files.filter((f) => /^index-.*\.js$/.test(f));
  const vendorReactFiles = files.filter((f) => /^vendor-react-.*\.js$/.test(f));

  const totalCssGzip = cssFiles.reduce(
    (sum, f) => sum + gzipSizeKb(path.join(DIST_ASSETS, f)),
    0,
  );
  console.log(`[budget] Total CSS gzip: ${totalCssGzip.toFixed(2)} kB (limit: ${LIMITS.cssGzipKb} kB)`);
  if (totalCssGzip > LIMITS.cssGzipKb) {
    errors.push(`CSS gzip bütçesi aşıldı: ${totalCssGzip.toFixed(2)} kB > ${LIMITS.cssGzipKb} kB`);
  }

  for (const f of indexJsFiles) {
    const kb = gzipSizeKb(path.join(DIST_ASSETS, f));
    console.log(`[budget] Entry JS (${f}) gzip: ${kb} kB (limit: ${LIMITS.indexJsGzipKb} kB)`);
    if (kb > LIMITS.indexJsGzipKb) {
      errors.push(`Entry JS bütçesi aşıldı (${f}): ${kb} kB > ${LIMITS.indexJsGzipKb} kB`);
    }
  }

  for (const f of vendorReactFiles) {
    const kb = gzipSizeKb(path.join(DIST_ASSETS, f));
    console.log(`[budget] Vendor React (${f}) gzip: ${kb} kB (limit: ${LIMITS.vendorReactGzipKb} kB)`);
    if (kb > LIMITS.vendorReactGzipKb) {
      errors.push(`Vendor React bütçesi aşıldı (${f}): ${kb} kB > ${LIMITS.vendorReactGzipKb} kB`);
    }
  }
}

// 2. Check required public SEO/brand/font assets
const requiredPublicFiles = [
  'og-image.png',
  'favicon.svg',
  'robots.txt',
  'sitemap.xml',
  'manifest.webmanifest',
  'brand/bozkiredu-white.png',
  'brand/bozkiredu-black.png',
  'fonts/bricolage-grotesque-latin.woff2',
  'fonts/atkinson-hyperlegible-next-latin.woff2',
  'fonts/jetbrains-mono-latin.woff2',
];

for (const rel of requiredPublicFiles) {
  const full = path.join(PUBLIC_DIR, rel);
  if (!fs.existsSync(full) || fs.statSync(full).size === 0) {
    errors.push(`Eksik veya boş public dosyası: public/${rel}`);
  }
}

// 3. Scan src/, public/, index.html, README.md for forbidden MTAL/MESEM terms or old domain
const scanRoots = [
  path.join(ROOT, 'src'),
  path.join(ROOT, 'public'),
  path.join(ROOT, 'index.html'),
  path.join(ROOT, 'README.md'),
];

const TEXT_EXTS = new Set(['.ts', '.tsx', '.css', '.html', '.xml', '.txt', '.md', '.webmanifest', '.json']);
const FORBIDDEN_PATTERNS = [
  { name: 'MTAL/MESEM', regex: /\b(mtal|mesem)\b/i },
  { name: 'Legacy domain (onlinedershane.org)', regex: /onlinedershane\.org/i },
];

function walkFiles(target, acc = []) {
  if (!fs.existsSync(target)) return acc;
  const stat = fs.statSync(target);
  if (stat.isFile()) {
    acc.push(target);
    return acc;
  }
  for (const entry of fs.readdirSync(target, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === 'dist') continue;
    walkFiles(path.join(target, entry.name), acc);
  }
  return acc;
}

const filesToScan = scanRoots.flatMap((root) => walkFiles(root));
for (const file of filesToScan) {
  const ext = path.extname(file).toLowerCase();
  if (!TEXT_EXTS.has(ext)) continue;
  const content = fs.readFileSync(file, 'utf-8');
  const rel = path.relative(ROOT, file);
  for (const rule of FORBIDDEN_PATTERNS) {
    if (rule.regex.test(content)) {
      errors.push(`Yasak desen bulundu (${rule.name}): ${rel}`);
    }
  }
}

if (warnings.length > 0) {
  for (const w of warnings) console.warn(`[warn] ${w}`);
}

if (errors.length > 0) {
  console.error('\n[budget] BAŞARISIZ:');
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log('[budget] Tüm performans, varlık ve kapsam kontrolleri geçti.');
