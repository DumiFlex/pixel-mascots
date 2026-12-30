/* What the app writes down when something broke: never who your friends are, nor where your files lie. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createLog } from '../desktop/main/log.js';

test('no friend codes, no user names, and the same thing only once', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'log-'));
  t.after(() => fs.rmSync(dir, { recursive: true }));
  const log = createLog(dir, () => new Date(0));
  log.note('line lost to E2AY-4RY7-HXP9');
  log.note('gus@fn4n-85yv-2cnk: C:\\Users\\Alex\\AppData\\x.js and /home/alex/x.js\n at file:///C:/Some/where/src/pet.js:3');
  for (let i = 0; i < 4; i++) log.note('again');
  log.note('done');
  const s = fs.readFileSync(log.file, 'utf8');
  assert.doesNotMatch(s, /E2AY|fn4n|alex|Some/i);
  assert.match(s, /src\/pet\.js:3/);
  assert.equal(s.trim().split('\n').length, 5);
  assert.match(s, /\(3 more of that\)/);
});
test('it never gets large, and a folder that isn’t there breaks nothing', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'log-'));
  t.after(() => fs.rmSync(dir, { recursive: true }));
  const log = createLog(dir);
  for (let i = 0; i < 900; i++) log.note(`${i} ${'x'.repeat(590)}`);
  assert.ok(fs.statSync(log.file).size < 210_000);
  assert.deepEqual(fs.readdirSync(dir).sort(), ['log.txt', 'log.txt.old']);
  createLog(path.join(dir, 'gone')).note('x');
});
