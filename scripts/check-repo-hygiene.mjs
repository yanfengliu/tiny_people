import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const REQUIRED_REFERENCES = ['nintendo.png', 'printer.png'];

function sha256Hex(filePath) {
  return createHash('sha256').update(readFileSync(filePath)).digest('hex').toUpperCase();
}

function parseReferenceHashes(readmeText) {
  const hashes = new Map();
  const rowPattern = /\|\s*\[([^\]]+\.png)\]\([^)]+\)\s*\|[^|]+\|\s*`([0-9a-fA-F]{64})`\s*\|/g;
  for (const match of readmeText.matchAll(rowPattern)) {
    hashes.set(match[1], match[2].toUpperCase());
  }
  return hashes;
}

function fail(message) {
  console.error(`FAIL: ${message}`);
  process.exit(1);
}

const readmePath = join(REPO_ROOT, 'docs', 'references', 'README.md');
if (!existsSync(readmePath)) fail('docs/references/README.md is missing.');

const declared = parseReferenceHashes(readFileSync(readmePath, 'utf8'));
for (const filename of REQUIRED_REFERENCES) {
  const expectedHash = declared.get(filename);
  if (!expectedHash) fail(`docs/references/README.md is missing a SHA-256 entry for ${filename}.`);
  const assetPath = join(REPO_ROOT, 'docs', 'references', filename);
  if (!existsSync(assetPath)) fail(`docs/references/${filename} is missing.`);
  const actualHash = sha256Hex(assetPath);
  if (actualHash !== expectedHash) {
    fail(`docs/references/${filename} SHA-256 mismatch: expected ${expectedHash}, got ${actualHash}.`);
  }
}

const tracked = execFileSync('git', ['ls-files', '-z'], { cwd: REPO_ROOT, encoding: 'utf8' })
  .split('\0')
  .filter(Boolean);
if (!tracked.includes('package.json')) {
  fail('git ls-files returned an unexpected listing (missing package.json).');
}

const forbiddenTracked = tracked.filter((file) => file.startsWith('output/') || file.startsWith('dist/'));
if (forbiddenTracked.length > 0) {
  fail(`Tracked generated artifacts under output/ or dist/: ${forbiddenTracked.join(', ')}`);
}

console.log(
  `OK: verified ${REQUIRED_REFERENCES.length} reference PNG SHA-256 hashes against docs/references/README.md and 0 tracked files under output/ or dist/.`,
);
