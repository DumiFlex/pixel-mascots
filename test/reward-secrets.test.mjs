/* What comes with a thank-you: only who has the costume hears of its easter egg, and nobody misses one. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { packs, secretsOf } from '../dist/pixel-mascots.mjs';
import { reach } from '../player/book.js';

const fresh = over => ({ n: {}, secrets: [], badges: [], bought: {}, xp: 0, days: 0, ...over });

for (const p of packs)
  test(p.id, () => {
    const egg = p.secrets.filter(s => s.reward);
    assert.equal(egg.length, 1);
    const [s] = egg,
      plain = p.secrets.length - 1,
      coat = p.wear.find(w => w.reward === s.reward);
    assert.deepEqual(s.wear, [coat.id]);
    assert.ok(p.anims[s.play || s.id], 'there is an animation');

    // without the costume: not in the list, and not in any number
    assert.ok(!secretsOf(p, fresh()).some(x => x.id === s.id));
    assert.equal(secretsOf(p, fresh()).length, plain);
    // with it: in the list
    const theirs = fresh({ bought: { [`wear:${coat.id}`]: 0 } });
    assert.ok(secretsOf(p, theirs).some(x => x.id === s.id));
    // "find every secret" is the same for everybody, and this one doesn't stand in for another
    assert.deepEqual(reach(p, theirs, { secrets: 'all' }), [0, plain]);
    assert.deepEqual(reach(p, { ...theirs, secrets: [s.id] }, { secrets: 'all' }), [0, plain]);
    const rest = p.secrets.filter(x => !x.reward).map(x => x.id);
    assert.deepEqual(reach(p, fresh({ secrets: rest }), { secrets: 'all' }), [plain, plain]);
  });
