#!/usr/bin/env node

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const manifest = JSON.parse(read("package.json"));
const lockfile = JSON.parse(read("package-lock.json"));
const workflow = read(".github/workflows/recovery-ci.yml");

assert.equal(manifest.packageManager, "npm@10.8.2");
assert.deepEqual(manifest.engines, { node: ">=18.17 <21" });
assert.equal(read(".nvmrc").trim(), "18.20.8");
assert.equal(lockfile.lockfileVersion, 3);

assert.match(workflow, /^permissions:\n  contents: read$/m);
assert.match(workflow, /PUPPETEER_SKIP_DOWNLOAD: "true"/);
assert.match(workflow, /npm ci --no-audit --no-fund/);
assert.match(workflow, /npm run build/);
assert.doesNotMatch(
  workflow,
  /\bnpm (?:publish|deploy)|docker (?:push|login)|\bgh release\b/
);

const actions = [...workflow.matchAll(/^\s*uses:\s*(\S+)/gm)].map(
  (match) => match[1]
);
assert.ok(actions.length > 0, "Recovery CI must use pinned actions");
for (const action of actions) {
  assert.match(
    action,
    /^[^@\s]+@[0-9a-f]{40}$/,
    `Action is not pinned to a full commit SHA: ${action}`
  );
}

console.log("Public Kaguya recovery contract verified");
