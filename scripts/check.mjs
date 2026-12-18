#!/usr/bin/env node
// Checks the skills before a release: `node scripts/check.mjs`.
//
// - every SKILL.md has front matter whose name is its folder's name and a
//   description of at most 1,024 characters (the Agent Skills limit);
// - every relative Markdown link in a skill points at a file that exists;
// - prose lines stay within 80 characters (tables, code, links and front
//   matter are left alone);
// - every skill declares its cost boundary in `metadata` (`cost-boundary`,
//   `estimated-credits`) and has a `## Cost` section; a skill that spends
//   credits prices the job first there and runs only after the user's yes;
// - the plugin manifests and marketplaces carry one version.

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SKILLS = join(ROOT, 'plugins/makemidas/skills');
const MAX_DESCRIPTION = 1024;
const MAX_LINE = 80;

const problems = [];
const report = (file, message) =>
  problems.push(`${relative(ROOT, file)}: ${message}`);

function markdownFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return markdownFiles(path);
    return entry.name.endsWith('.md') ? [path] : [];
  });
}

function checkFrontMatter(file, folder, text) {
  const match = /^---\n([\s\S]*?)\n---\n/.exec(text);
  if (!match) return report(file, 'no front matter');
  const name = /^name: (.+)$/m.exec(match[1])?.[1]?.trim();
  const description = /^description: (.+)$/m.exec(match[1])?.[1]?.trim();
  if (name !== folder) report(file, `name "${name}" is not "${folder}"`);
  if (!description) return report(file, 'no description');
  if (description.length > MAX_DESCRIPTION) {
    report(
      file,
      `description is ${description.length} characters (max ${MAX_DESCRIPTION})`
    );
  }
}

const COST_BOUNDARIES = [
  'free', // spends no credits
  'plan-first', // proposals are free; the chosen one is priced and confirmed
  'quote-then-confirm', // priced first, run only after the user's yes
  'staged-confirm', // each paid stage priced and confirmed on its own
];

function checkCost(file, text) {
  const front = /^---\n([\s\S]*?)\n---\n/.exec(text)?.[1] ?? '';
  const boundary = /^ {2}cost-boundary: (.+)$/m.exec(front)?.[1]?.trim();
  const estimate = /^ {2}estimated-credits: (.+)$/m.exec(front)?.[1]?.trim();
  if (!/^metadata:$/m.test(front) || !boundary) {
    return report(file, 'no metadata.cost-boundary');
  }
  if (!COST_BOUNDARIES.includes(boundary)) {
    report(file, `cost-boundary "${boundary}" is not one of ${COST_BOUNDARIES}`);
  }
  if (!estimate) report(file, 'no metadata.estimated-credits');
  const cost = /^## Cost\n([\s\S]*?)(?=^## |(?![\s\S]))/m.exec(text)?.[1];
  if (!cost) return report(file, 'no "## Cost" section');
  if (boundary === 'free') return;
  if (!/estimate|quoted-credits|film get|makemidas credits/.test(cost)) {
    report(file, '"## Cost" does not say how to price the job first');
  }
  if (!/\byes\b/.test(cost)) {
    report(file, '"## Cost" does not wait for the user\'s yes');
  }
  const description = /^description: (.+)$/m.exec(front)?.[1] ?? '';
  if (!/credits/i.test(description)) {
    report(file, 'description does not say it spends credits');
  }
}

function checkLinks(file, text) {
  for (const [, target] of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (/^(https?:|mailto:|#)/.test(target)) continue;
    const path = join(dirname(file), target.split('#')[0]);
    if (!existsSync(path)) report(file, `broken link ${target}`);
  }
}

function checkLines(file, text) {
  let inCode = false;
  let inFrontMatter = text.startsWith('---\n');
  text.split('\n').forEach((line, index) => {
    if (index > 0 && inFrontMatter && line === '---') {
      inFrontMatter = false;
      return;
    }
    if (inFrontMatter) return;
    if (line.startsWith('```')) inCode = !inCode;
    if (inCode || line.startsWith('|') || line.length <= MAX_LINE) return;
    if (/https?:\/\/|\]\(/.test(line)) return;
    report(file, `line ${index + 1} is ${line.length} characters`);
  });
}

for (const folder of readdirSync(SKILLS)) {
  const dir = join(SKILLS, folder);
  const skill = join(dir, 'SKILL.md');
  if (!existsSync(skill)) {
    report(dir, 'no SKILL.md');
    continue;
  }
  checkFrontMatter(skill, folder, readFileSync(skill, 'utf8'));
  checkCost(skill, readFileSync(skill, 'utf8'));
  for (const file of markdownFiles(dir)) {
    const text = readFileSync(file, 'utf8');
    checkLinks(file, text);
    checkLines(file, text);
  }
}

const json = (path) => JSON.parse(readFileSync(join(ROOT, path), 'utf8'));
const versions = {
  'plugins/makemidas/.claude-plugin/plugin.json': json(
    'plugins/makemidas/.claude-plugin/plugin.json'
  ).version,
  'plugins/makemidas/.cursor-plugin/plugin.json': json(
    'plugins/makemidas/.cursor-plugin/plugin.json'
  ).version,
};
for (const market of [
  '.claude-plugin/marketplace.json',
  '.cursor-plugin/marketplace.json',
]) {
  const meta = json(market).metadata?.version;
  if (meta) versions[`${market} (metadata)`] = meta;
  for (const plugin of json(market).plugins ?? []) {
    if (plugin.version) versions[`${market} (${plugin.name})`] = plugin.version;
  }
}
if (new Set(Object.values(versions)).size > 1) {
  problems.push(
    `versions differ:\n${Object.entries(versions)
      .map(([file, version]) => `  ${version}  ${file}`)
      .join('\n')}`
  );
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`Skills OK (version ${Object.values(versions)[0]}).`);
