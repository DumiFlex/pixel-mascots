/* What the page About is made of: who signs the letter, its stamps, and links that open everywhere */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { createMascots, onShow, packs, sealed } from '../dist/pixel-mascots.mjs';
import { LINKS, STAMPS, TIPS, crewOf, partsOf } from '../plugin/src/tips.js';

import { menuOf as claudeMenu } from '../claude/src/menu.js';
import { menuOf as openMenu } from '../opencode/src/menu.js';

const read = p => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('the letter is signed by everybody who comes with the project, and by nobody somebody added', () => {
  assert.deepEqual(
    crewOf([...packs, { ...packs[0], id: 'mine', custom: true }, { ...packs[0], id: 'theirs', from: 'x' }]).map(x => x.id),
    packs.map(p => p.id),
  );
});

test('every way to leave a tip has its stamp, 12 by 11', () => {
  for (const { id } of TIPS) {
    assert.deepEqual(new Set(STAMPS[id].map(l => l.length)), new Set([12]), id);
    assert.equal(STAMPS[id].length, 11, id);
    assert.ok(
      partsOf(id).every(q => q[3]),
      id,
    );
  }
});

test('the Windows app opens every one of them in the browser, and nothing that only looks like one', () => {
  const main = read('desktop/main/main.js'),
    [ours, tip] = [/if \(\/(.+)\/\.test\(url\) \|\|/, /TIP = \/(.+)\/;/].map(r => new RegExp(r.exec(main)[1]));
  for (const url of [...TIPS.map(x => x.url), ...LINKS.map(x => x[1])]) assert.ok(ours.test(url) || tip.test(url), url);
  for (const url of [
    'https://ko-fi.com/somebody',
    'https://ko-fi.com/dumiflex.example.com',
    'https://paypal.me/somebody',
    'https://paypal.me/DumiFlex.example.com',
    'http://paypal.me/DumiFlex',
    'https://mascots.dumiflex.dev.example.com/',
  ])
    assert.ok(!ours.test(url) && !tip.test(url), url);
});

test('after a tip everybody who lives here wears his royal costume, once and for good, and the letter shows it', () => {
  globalThis.localStorage = { getItem: () => null, setItem() {} };
  const store = createMascots({ packs, key: 't', places: [{ id: 'floor' }], t: k => k, starter: true });
  store.edit(v => {
    v.met = ['gus', 'bruno'];
  });
  assert.equal(store.tipped, false);
  assert.equal(store.thank(), true);
  assert.equal(store.tipped, true);
  for (const p of packs) {
    const best = p.wear.find(x => x.reward === 'tip');
    assert.ok(store.owns(p.id, 'wear', best.id), p.id);
    assert.equal(store.wears(p) === best.id, ['gus', 'bruno'].includes(p.id), p.id);
  }
  assert.ok(crewOf(packs, store.tipped).every((x, i) => x.looks[0] === packs[i].wear.find(w => w.reward === 'tip').id));
  store.wear('gus', 'plain');
  assert.equal(store.thank(), false, 'a second press changes nothing');
  assert.equal(store.wears(packs.find(p => p.id === 'gus')), 'plain');
});

test('before the tip the royal costume hangs there under a seal, for no price, and coins cannot buy it', () => {
  globalThis.localStorage = { getItem: () => null, setItem() {} };
  const store = createMascots({ packs, key: 's', places: [{ id: 'floor' }], t: k => k, defaults: { pets: ['gus'] } });
  store.edit(v => {
    v.met = packs.map(p => p.id);
    v.coins = 999;
  });
  for (const p of packs) {
    const best = p.wear.find(x => x.reward === 'tip');
    assert.ok(sealed('wear', best, { bought: {} }) && !onShow('wear', best, { bought: {} }), p.id);
    assert.ok(!sealed('wear', best, { bought: { [`wear:${best.id}`]: 1 } }), p.id);
    store.buy(p.id, 'wear', best.id);
    assert.equal(store.owns(p.id, 'wear', best.id), false, `${p.id} has it without a tip`);
  }
  const hangs = () =>
    [claudeMenu, openMenu].map(menu => {
      const x = menu(store, 'gus')
        .pets.find(q => q.id === 'gus')
        .wear.find(w => w.id === 'court');
      return [!!x.sealed, !!x.price];
    });
  assert.deepEqual(hangs(), [
    [true, false],
    [true, false],
  ]);
  store.thank();
  assert.deepEqual(hangs(), [
    [false, false],
    [false, false],
  ]);
});
