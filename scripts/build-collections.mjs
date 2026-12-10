// Builds collections.json: how many playable games each collection under archive.org's emulation collection holds; run node scripts/build-collections.mjs.

import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const API = 'https://archive.org/advancedsearch.php';
/** Must match PLAYABLE in index.html. */
const PLAYABLE = 'mediatype:software AND emulator:*';
const PARALLEL = 4;

function loadFilter() {
  const context = {};
  vm.createContext(context);
  vm.runInContext(`${readFileSync(join(ROOT, 'filter.js'), 'utf8')}\nthis.blockedClauses = blockedClauses;`, context);
  return context;
}

async function search(params) {
  for (let attempt = 0; attempt < 4; attempt++) {
    const res = await fetch(`${API}?${new URLSearchParams({ ...params, output: 'json' })}`);
    if (res.ok) return (await res.json()).response;
    await new Promise((r) => setTimeout(r, 2000 * (attempt + 1)));
  }
  throw new Error(`archive.org search failed for ${params.q}`);
}

async function main() {
  const clauses = loadFilter().blockedClauses();
  const counts = {};
  const children = {};
  const seen = new Set(['emulation']);
  let queue = ['emulation'];
  while (queue.length) {
    const next = [];
    for (let i = 0; i < queue.length; i += PARALLEL) {
      await Promise.all(queue.slice(i, i + PARALLEL).map(async (parent) => {
        const found = await search({ q: `collection:${parent} AND mediatype:collection`, 'fl[]': 'identifier', rows: 1000 });
        children[parent] = found.docs.map((d) => d.identifier);
        for (const { identifier } of found.docs) if (!seen.has(identifier)) { seen.add(identifier); next.push(identifier); }
      }));
    }
    for (let i = 0; i < next.length; i += PARALLEL) {
      await Promise.all(next.slice(i, i + PARALLEL).map(async (id) => {
        counts[id] = (await search({ q: `collection:${id} AND ${PLAYABLE}${clauses}`, rows: 0 })).numFound;
      }));
      process.stderr.write(`counted ${Object.keys(counts).length} collections\r`);
    }
    queue = next.filter((id) => counts[id] > 0);
  }
  for (const id of queue.concat(Object.keys(children))) if (!(id in children)) children[id] = [];
  const sorted = Object.fromEntries(Object.entries(counts).sort(([a], [b]) => a.localeCompare(b)));
  // How many collections with games sit inside each collection, so the app can hold space for that row before it loads.
  const inside = Object.fromEntries(Object.entries(children).sort(([a], [b]) => a.localeCompare(b)).map(([id, kids]) => [id, kids.filter((k) => counts[k] > 0).length]));
  writeFileSync(join(ROOT, 'collections.json'), `${JSON.stringify({ updated: new Date().toISOString().slice(0, 10), playable: PLAYABLE, games: sorted, inside })}\n`);
  const empty = Object.values(counts).filter((n) => n === 0).length;
  process.stderr.write(`\ncollections.json: ${Object.keys(counts).length} collections, ${empty} with no playable games\n`);
}

main().catch((err) => { console.error(err.message); process.exit(1); });
