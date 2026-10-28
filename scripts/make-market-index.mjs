#!/usr/bin/env node
/**
 * Generate the plugin market index (`market/index.json`, format 1) from the
 * package manifest and the plugin's locale metadata.
 *
 * The same file is what a DSH "Discover" index source reads:
 *   https://cdn.jsdelivr.net/gh/<owner>/<repo>@main/market/index.json
 *
 * Usage:
 *   node scripts/make-market-index.mjs                 # regenerate, timestamp = now
 *   node scripts/make-market-index.mjs --timestamp 1793159651
 *   node scripts/make-market-index.mjs --check         # fail when the committed file is stale
 *
 * Keep this script dependency-free: it runs in CI before publishing.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const INDEX_PATH = path.join(ROOT, 'market', 'index.json');

const CATEGORY = {
  id: 'appearance',
  title: { en: 'Appearance & UI', zh: '外观与界面' },
};

function readJson(relative) {
  return JSON.parse(readFileSync(path.join(ROOT, relative), 'utf8'));
}

function readMeta(locale) {
  const file = readJson(`locale/${locale}.json`);
  const meta = file && file.meta;
  if (!meta || typeof meta.title !== 'string' || typeof meta.description !== 'string') {
    throw new Error(`locale/${locale}.json must contain meta.title and meta.description`);
  }
  return meta;
}

function absoluteUrl(value, label) {
  if (typeof value !== 'string' || !URL.canParse(value)) {
    throw new Error(`${label} must be an absolute URL`);
  }
  const url = new URL(value);
  if (url.protocol !== 'https:' && url.protocol !== 'http:') {
    throw new Error(`${label} must use https: or http:`);
  }
  return url;
}

function repositoryUrl(pkg) {
  const url = pkg.repository && pkg.repository.url;
  if (typeof url !== 'string' || !url.startsWith('git+https://')) {
    throw new Error('package.json repository.url must be a git+https URL');
  }
  return url.replace(/^git\+/, '').replace(/\.git$/, '');
}

function build(timestamp) {
  const pkg = readJson('package.json');
  const zh = readMeta('zh');
  const en = readMeta('en');

  if (!/^(?:@[a-z0-9][a-z0-9._~-]*\/)?[a-z0-9][a-z0-9._~-]*$/u.test(pkg.name)) {
    throw new Error(`package name ${JSON.stringify(pkg.name)} is not a valid npm name`);
  }
  if (!/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/u.test(pkg.version)) {
    throw new Error(`package version ${JSON.stringify(pkg.version)} is not an exact SemVer version`);
  }
  const dshRange = pkg.engines && pkg.engines.dsh;
  if (typeof dshRange !== 'string' || dshRange.trim() === '') {
    throw new Error('package.json engines.dsh is required so readers can judge compatibility');
  }
  absoluteUrl(pkg.homepage, 'package.json homepage');

  const keywords = new Set([...(pkg.keywords || [])]);
  for (const word of ['splash', 'boot', 'startup', 'hud', 'deepseek', 'harness', 'theme', '启动屏', '启动界面', '黑白']) {
    keywords.add(word);
  }

  return {
    format: 1,
    title: { en: 'XHSecurity DSH plugins', zh: 'XHSecurity DSH 插件' },
    description: {
      en: 'Community DeepSeek Harness bundles maintained by XHSecurity.',
      zh: 'XHSecurity 维护的 DeepSeek Harness 社区插件。',
    },
    metadata: {
      categories: {
        [CATEGORY.id]: { title: CATEGORY.title },
      },
    },
    plugins: [
      {
        name: pkg.name,
        title: { en: en.title, zh: zh.title },
        description: { en: en.description, zh: zh.description },
        icon: '../icon.svg',
        author: typeof pkg.author === 'string' ? pkg.author : pkg.author && pkg.author.name,
        homepage: pkg.homepage,
        repository: { url: repositoryUrl(pkg) },
        metadata: {
          category: CATEGORY.id,
          keywords: [...keywords],
        },
        versions: [
          {
            version: pkg.version,
            publishTimestamp: timestamp,
            source: { type: 'npm' },
            engines: { dsh: dshRange },
          },
        ],
      },
    ],
  };
}

function parseArgs(argv) {
  const args = { check: false, timestamp: undefined };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--check') args.check = true;
    else if (arg === '--timestamp') {
      const value = Number(argv[i + 1]);
      if (!Number.isInteger(value) || value < 0) throw new Error('--timestamp needs a Unix seconds integer');
      args.timestamp = value;
      i += 1;
    } else if (arg === '--help' || arg === '-h') {
      console.log('usage: node scripts/make-market-index.mjs [--check] [--timestamp <unix-seconds>]');
      process.exit(0);
    } else {
      throw new Error(`unknown argument ${JSON.stringify(arg)}`);
    }
  }
  return args;
}

function main() {
  const args = parseArgs(process.argv.slice(2));

  let existing = null;
  try {
    existing = readJson('market/index.json');
  } catch (error) {
    existing = null;
  }

  const existingTimestamp =
    existing && existing.plugins && existing.plugins[0] && existing.plugins[0].versions && existing.plugins[0].versions[0]
      ? existing.plugins[0].versions[0].publishTimestamp
      : undefined;

  const now = Math.floor(Date.now() / 1000);
  const timestamp = args.timestamp === undefined ? (args.check && Number.isInteger(existingTimestamp) ? existingTimestamp : now) : args.timestamp;
  const document = build(timestamp);

  if (args.check) {
    if (existing === null) throw new Error('market/index.json is missing; run `npm run market:index`');
    if (JSON.stringify(existing) !== JSON.stringify(document)) {
      throw new Error(
        'market/index.json is stale relative to package.json or locale metadata; run `npm run market:index` and commit the result',
      );
    }
    console.log(`market index matches ${document.plugins[0].name}@${document.plugins[0].versions[0].version}`);
    return;
  }

  mkdirSync(path.dirname(INDEX_PATH), { recursive: true });
  writeFileSync(INDEX_PATH, `${JSON.stringify(document, null, 2)}\n`, 'utf8');
  console.log(`wrote market/index.json for ${document.plugins[0].name}@${document.plugins[0].versions[0].version}`);
}

try {
  main();
} catch (error) {
  console.error(`make-market-index: ${error instanceof Error ? error.message : String(error)}`);
  process.exit(1);
}
