#!/usr/bin/env node
// QA both built sites (one check per SITE_KEY).
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const script = fileURLToPath(new URL('./check.mjs', import.meta.url));
let failed = false;
for (const SITE_KEY of ['rockridge', 'oak-grove']) {
  const r = spawnSync(process.execPath, [script], { stdio: 'inherit', env: { ...process.env, SITE_KEY } });
  if (r.status !== 0) failed = true;
}
process.exit(failed ? 1 : 0);
