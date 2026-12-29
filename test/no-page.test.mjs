/* In Claude and OpenCode there is no real page, only a small stand-in for one. Whatever the player asks of an element has to be in it, or
   a scene ends before it has begun: that is how the race went missing there */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { Element as Claude } from '../claude/src/page.js';
import { Element as OpenCode } from '../opencode/src/page.js';

const WAYS =
  'after animate append appendChild before cloneNode closest contains getAttribute getContext insertAdjacentElement insertBefore matches prepend remove removeChild replaceChild replaceChildren replaceWith setAttribute setPointerCapture'.split(
    ' ',
  );
test('the page of Claude and that of OpenCode can do all that the player asks of an element', () => {
  const at = new URL('../player/', import.meta.url),
    code = readdirSync(at)
      .filter(f => f.endsWith('.js'))
      .map(f => readFileSync(new URL(f, at), 'utf8'))
      .join('\n'),
    asked = WAYS.filter(w => new RegExp(`\\.${w}\\(`).test(code));
  assert.ok(asked.includes('appendChild'));
  for (const [name, Element] of Object.entries({ Claude, OpenCode }))
    assert.deepEqual(
      asked.filter(w => typeof Element.prototype[w] !== 'function'),
      [],
      name,
    );
});
test('what is put into an element comes back', () => {
  for (const Element of [Claude, OpenCode]) {
    const a = new Element('div'),
      b = new Element('div');
    assert.equal(a.appendChild(b), b);
    assert.equal(b.parentElement, a);
  }
});
