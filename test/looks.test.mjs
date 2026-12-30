/* Whole looks, groups, favourites and quiet for a while (player/looks.js). */
import test from 'node:test';
import assert from 'node:assert/strict';
import { packs, cleanSave, cleanSettings } from '../dist/pixel-mascots.mjs';
import { cleanKept, dealt, hushUntil, nextLook, wearable } from '../player/looks.js';
import { hushedNow, quietMode } from '../player/rules.js';
import { fits } from '../player/wear.js';

const bruno = packs.find(p => p.id === 'bruno'),
  own = () => cleanSave(null, packs).pets.bruno,
  here = { ids: ['bruno'], places: ['floor'] };

test('odd things that were kept are left out', () => {
  const x = cleanKept({
    looks: {
      bruno: [{ wear: 'a+b', colour: 7, back: 'home' }, { wear: 'a+b', colour: '', back: 'home' }, { wear: 5 }, null],
      '!': [{ wear: 'a' }],
    },
    daily: { bruno: '2026-12-30', gus: 'soon' },
    groups: [{ name: '  Work ', pets: ['bruno', 'bruno', 3] }, { name: 'Work', pets: ['gus'] }, { name: '', pets: ['gus'] }, 7],
    favs: ['do:trick', 'do:trick', 'rm -rf', 'all:race'],
  });
  assert.deepEqual(x.looks, { bruno: [{ wear: 'a+b', colour: '', back: 'home' }] });
  assert.deepEqual(x.daily, { bruno: '2026-12-30', gus: '' });
  assert.deepEqual(x.groups, [{ name: 'Work', pets: ['bruno'] }]);
  assert.deepEqual(x.favs, ['do:trick', 'all:race']);
  for (const odd of [{ looks: 3, daily: [], groups: 'x', favs: {} }, {}])
    assert.deepEqual(cleanKept(odd), { looks: {}, daily: {}, groups: [], favs: [] });
});

test('a surprise is always something of its own that goes together', () => {
  const settings = cleanSettings({}, here),
    all = cleanSettings({ unlocked: true }, here),
    seen = new Set();
  for (let i = 0; i < 300; i++) {
    const poor = dealt(bruno, own(), settings, [{ id: 'home' }]),
      rich = dealt(bruno, own(), all, [{ id: 'home' }]);
    assert.ok(wearable(bruno, own(), settings, poor), poor.wear);
    assert.ok(fits(bruno, rich.wear) && wearable(bruno, own(), all, rich), rich.wear);
    seen.add(rich.wear);
  }
  assert.ok(seen.size > 20);
});

test('on a new day it is another one of your looks', () => {
  const [a, b] = bruno.colours,
    look = colour => ({ wear: bruno.wear[0].id, colour, back: 'home' }),
    settings = l => cleanSettings({ unlocked: true, looks: { bruno: l } }, here),
    me = { ...own(), ...look(a.id) };
  for (let i = 0; i < 20; i++)
    assert.equal(nextLook(bruno, me, settings([look(a.id), look(b.id)]), [{ id: 'home' }]).colour, b.id);
});

test('quiet for a while ends by itself', () => {
  const at = new Date(2026, 11, 30, 22, 0),
    s = { ...cleanSettings({}, here), hushTill: hushUntil(30, at) };
  assert.equal(quietMode(s, new Date(2026, 11, 30, 22, 29)), 'peek');
  assert.ok(hushedNow(s, at));
  assert.equal(quietMode(s, new Date(2026, 11, 30, 22, 31)), 'off');
  assert.equal(new Date(hushUntil('tomorrow', at)).toString(), new Date(2026, 11, 31, 6, 0).toString());
  assert.equal(new Date(hushUntil('tomorrow', new Date(2026, 11, 31, 1, 0))).toString(), new Date(2026, 11, 31, 6, 0).toString());
});
