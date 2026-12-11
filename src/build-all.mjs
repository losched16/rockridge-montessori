#!/usr/bin/env node
// Builds both websites (one build per SITE_KEY; each reads SITE_KEY when it loads src/content/site.mjs).
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const script = fileURLToPath(new URL('./build.mjs', import.meta.url));
for (const SITE_KEY of ['rockridge', 'oak-grove']) {
  const r = spawnSync(process.execPath, [script], { stdio: 'inherit', env: { ...process.env, SITE_KEY } });
  if (r.status !== 0) process.exit(r.status ?? 1);
}
