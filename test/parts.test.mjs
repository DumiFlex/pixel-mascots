/* The website takes the player and each mascot as files of their own (player/parts.js). Together they have to be what
   everybody else gets in one file */
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import * as one from '../dist/pixel-mascots.mjs';
import * as all from '../dist/parts/all.mjs';

test('the parts are the whole', async () => {
  for (const name of Object.keys(one)) assert.ok(name in all, name);
  assert.deepEqual(
    all.packs.map(p => p.id),
    one.packs.map(p => p.id),
  );
  for (const [i, p] of one.packs.entries()) {
    const q = all.packs[i],
      k = Object.keys(p.anims)[0];
    assert.deepEqual(Object.keys(q), Object.keys(p), p.id);
    assert.deepEqual(q.achievements.length, p.achievements.length, p.id);
    assert.deepEqual([...q.draw(k, 5, q.dress(q.wear[1].id))], [...p.draw(k, 5, p.dress(p.wear[1].id))], p.id);
    assert.equal(await all.packOf(p.id), q, 'asked for twice, it is the same one');
  }
  await assert.rejects(all.packOf('nobody'));
});

/* It is ten times as much as most pages need */
test('no page of the website waits for the one big file', () => {
  const site = new URL('../site/', import.meta.url),
    read = f => readFileSync(new URL(f, site), 'utf8');
  for (const f of readdirSync(site).filter(f => /\.m?js$/.test(f)))
    assert.doesNotMatch(read(f), /(from|import\() ?'\.\.\/dist\/pixel-mascots\.mjs'/, f);
  for (const f of readdirSync(new URL('pages/', site)))
    assert.doesNotMatch(read(`pages/${f}`), /rel="modulepreload" href="dist\/pixel-mascots/, f);
});
