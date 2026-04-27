#!/usr/bin/env node
/**
 * Downloads public OpenAPI documents from Bit2Me.
 * gateway.json is NOT overwritten unless BIT2ME_OVERWRITE_GATEWAY=1 (use a reviewed export for gateway).
 */
import { writeFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const outDir = join(root, 'openapi');

const BASE = process.env.BIT2ME_OPENAPI_BASE?.replace(/\/$/, '') || 'https://api.bit2me.com';

const FILES = [
  ['trading-spot-rest.json', '/openapi/trading-spot-rest.json'],
  ['trading-spot-websockets.json', '/openapi/trading-spot-websockets.json'],
  ['embed.json', '/openapi/embed.json'],
  ['money-flow.json', '/openapi/money-flow.json'],
];

async function download(relPath, destName) {
  const url = `${BASE}${relPath}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url} -> HTTP ${res.status}`);
  const text = await res.text();
  let json;
  try {
    json = JSON.parse(text);
  } catch {
    throw new Error(`${url} returned non-JSON`);
  }
  if (destName === 'money-flow.json' && json.paths === null) {
    json.paths = {};
  }
  const target = join(outDir, destName);
  await writeFile(target, JSON.stringify(json, null, 2) + '\n', 'utf8');
  console.log('wrote', target, `(${Buffer.byteLength(JSON.stringify(json))} bytes)`);
}

async function main() {
  await mkdir(outDir, { recursive: true });
  for (const [name, rel] of FILES) {
    await download(rel, name);
  }
  if (process.env.BIT2ME_OVERWRITE_GATEWAY === '1') {
    await download('/openapi.json', 'gateway.json');
    console.log('gateway.json overwritten from', BASE);
  } else {
    console.log('skip gateway.json (set BIT2ME_OVERWRITE_GATEWAY=1 to fetch from network)');
  }
  console.log('done');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
