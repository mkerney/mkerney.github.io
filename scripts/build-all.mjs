#!/usr/bin/env node
/**
 * Builds the whole deployment into dist/:
 *   dist/index.html        -> new portfolio (served at /)
 *   dist/backup/...        -> archived app (served at /backup/)
 * Add a new app by building it into dist/<name>/ and registering it in src/data/projects.ts.
 */
import { execFileSync } from 'node:child_process';

function step(label, command, args) {
  console.log(`\n▶ ${label}`);
  execFileSync(command, args, { stdio: 'inherit' });
}

step('Build portfolio site -> dist/', 'npm', ['run', '--silent', 'build:site']);
step('Build archived app -> dist/backup/', 'npm', ['run', '--silent', 'build:backup']);
step('Generate sitemap', 'node', ['scripts/generate-sitemap.js']);

console.log('\n✅ dist/ is ready: portfolio at /, earlier site at /backup/');
