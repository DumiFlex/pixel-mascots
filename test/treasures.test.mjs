/* What can't be bought, and comes with the snail post: when, for whom, and what happens where the plugin it is from is there */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { packs } from '../dist/pixel-mascots.mjs';
import { findOf } from '../player/finds.js';
import { FITTED, fitted } from '../player/guests.js';
import { PARCELS, pick, used } from '../player/parcels.js';
import { DEFAULTS, bought, cleanSave, mergeSaves, onShow, priceOf, rewards } from '../player/rules.js';
import { TREASURES, letGo, nextAt, treasures } from '../player/treasures.js';

const settings = { ...DEFAULTS },
  fresh = o => cleanSave({ snail: {}, ...o }, packs);
for (const p of packs) treasures(p);
const kept = p => TREASURES.map(x => p[x.kind].find(y => y.id === x.id));
/* opens n of them; gives what the special ones had in them, by their number */
function openMany(save, n, who = packs, set = settings) {
  const out = {};
  for (let i = 0; i < n; i++) {
    const x = pick(who, save, set),
      dry = save.snail.dry;
    used(save.snail, `2027-01-${i}`, x.award ? null : !!x.find);
    if (!x.award) continue;
    assert.equal(save.snail.dry, dry, 'it takes nothing away from what is due anyway');
    assert.ok(who.includes(x.find.pack));
    save.awards.push(x.award);
    for (const p of packs) rewards(p, save.pets[p.id], save.awards);
    out[save.snail.all] = x.find.thing.id;
  }
  return out;
}

test('all that is drawn for them is among it, and everybody has every one of them, once', () => {
  assert.deepEqual(TREASURES.map(x => x.id).sort(), [...FITTED].sort());
  assert.equal(new Set(TREASURES.map(x => x.reward)).size, TREASURES.length);
  assert.ok(TREASURES.every((x, i) => !i || x.at > TREASURES[i - 1].at));
  for (const p of packs) {
    treasures(p);
    for (const x of TREASURES) assert.equal(p[x.kind].filter(y => y.id === x.id).length, 1, `${p.id} ${x.id}`);
  }
});

test('nobody sees or buys them before', () => {
  const save = fresh();
  for (const p of packs)
    for (const [i, x] of kept(p).entries()) {
      const { kind } = TREASURES[i];
      assert.equal(priceOf(x), 0);
      assert.ok(!onShow(kind, x, save.pets[p.id]));
      assert.ok(!bought(kind, x, save.pets[p.id], { ...settings, unlocked: true }));
    }
});

test('no list and no scene has a snack in it that nobody has seen yet', () => {
  for (const dir of ['player', 'plugin/src', 'claude/src', 'opencode/src', 'desktop/src'])
    for (const f of readdirSync(new URL(`../${dir}/`, import.meta.url)).filter(x => x.endsWith('.js')))
      assert.doesNotMatch(
        readFileSync(new URL(`../${dir}/${f}`, import.meta.url), 'utf8'),
        /(one|byRarity)\([\w.]*pack\.foods\)/,
        f,
      );
});

test('they come with the bundles they are meant for, and everybody gets his', () => {
  const save = fresh();
  assert.equal(nextAt(packs, save), TREASURES[0].at);
  const got = openMany(save, 100);
  assert.deepEqual(got, Object.fromEntries(TREASURES.map(x => [x.at, x.id])));
  assert.equal(nextAt(packs, save), 0);
  for (const p of packs)
    for (const [i, x] of kept(p).entries()) assert.ok(bought(TREASURES[i].kind, x, save.pets[p.id], settings), `${p.id} ${x.id}`);
  /* also with everything open, where there is nothing else left to find */
  assert.equal(Object.keys(openMany(fresh(), 80, packs, { ...settings, unlocked: true })).length, TREASURES.length);
});

test('whoever had many bundles before gets them one by one', () => {
  const save = fresh();
  save.snail.all = 50;
  assert.equal(nextAt(packs, save), 51);
  assert.deepEqual(Object.keys(openMany(save, 7)), [51, 52, 53, 54, 55, 56, 57].map(String));
  assert.equal(nextAt(packs, save), 58);
});

test('starting over and another window take nothing away', () => {
  const save = fresh();
  openMany(save, 10);
  const other = mergeSaves(fresh({ anew: 3 }), save, packs);
  assert.ok(TREASURES.slice(0, 2).every(x => other.awards.includes(x.reward)));
  const hat = kept(packs[0])[1];
  assert.ok(bought('wear', hat, other.pets[packs[0].id], settings));
});

test('where the plugin is, its own are there, and the snail skips them', () => {
  const save = fresh();
  try {
    for (const p of packs) letGo(p, 'clean-paste:');
    assert.ok(packs.every(p => !p.wear.some(x => x.id === 'clean-paste:hat') && !p.slots.head.includes('clean-paste:hat')));
    assert.equal(nextAt(packs, save), 15);
    assert.ok(!Object.values(openMany(save, 80)).some(id => id.startsWith('clean-paste:')));
  } finally {
    for (const p of packs) treasures(p);
  }
  assert.equal(nextAt(packs, save), 81);
});

test('each of them can be seen, lying there and worn', () => {
  for (const p of packs)
    for (const [i, x] of kept(p).entries()) {
      const { kind } = TREASURES[i],
        pic = findOf(p, kind, x);
      assert.ok(pic.px.filter(Boolean).length > 20, `${p.id} ${x.id} lies there`);
      if (kind === 'wear') {
        /* by itself, with nothing of him under it, and up where he wears it */
        const own = fitted(x.id, p.id);
        assert.deepEqual([pic.w, pic.h], [own.w + 2, own.h + 2], `${p.id} ${x.id}`);
        if (p.slots.head.includes(x.id)) assert.ok(pic.at[1] > p.body.h * 0.45, `${p.id} ${x.id} at ${pic.at}`);
      }
      if (kind === 'foods') assert.ok(p.thing(x.id).px.some(Boolean), `${p.id} ${x.id}`);
    }
});

test('they fit in the time there is: five weeks with every bundle of every day', () => {
  assert.ok(TREASURES.at(-1).at / PARCELS.each.length <= 35);
});
