#!/usr/bin/env node
/**
 * Verify that every /assets/... path referenced from the build output
 * actually exists in dist/. Fails the build if any are missing.
 *
 * Run after `astro build`.
 */
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';

const DIST = 'dist';

if (!existsSync(DIST)) {
  console.error(`✗ ${DIST}/ not found — run \`npm run build\` first.`);
  process.exit(1);
}

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const s = statSync(p);
    if (s.isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

const files = walk(DIST).filter((f) => /\.(html|css|svg|xml)$/.test(extname(f)));

const re = /["'\(](\/assets\/[^"'\)\s>]+)/g;
const referenced = new Set();
for (const f of files) {
  const text = readFileSync(f, 'utf8');
  for (const m of text.matchAll(re)) referenced.add(m[1]);
}

const missing = [];
for (const url of referenced) {
  const filepath = join(DIST, url);
  if (!existsSync(filepath)) missing.push(url);
}

if (missing.length === 0) {
  console.log(
    `✓ All ${referenced.size} /assets/* references resolve in ${DIST}/.`
  );
  process.exit(0);
}

console.error(`✗ ${missing.length} broken /assets/* references:\n`);
for (const url of missing) console.error(`  ${url}`);
process.exit(1);
