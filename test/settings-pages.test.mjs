/* Every page of the settings is drawn once, with what the book of moments adds to it. One unknown word in a page, and the host takes
   the whole panel away: that is how Behaviour went missing */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createMascots, packs } from '../dist/pixel-mascots.mjs';
import { createBook } from '../plugin/src/book.js';
import { createUi } from '../plugin/src/ui.js';
import { say } from '../plugin/src/words.js';

globalThis.localStorage = { getItem: () => null, setItem() {} };
globalThis.matchMedia = () => ({ matches: false });
const PAGES = ['who', 'where', 'does', 'sound', 'progress', 'app', 'about'];

test('every page of the settings can be drawn, also with everything unfolded', async () => {
  const store = createMascots({ packs, key: 's', places: [{ id: 'floor' }], t: k => k, defaults: { pets: ['gus'] } });
  store.save.met = ['gus'];
  store.known = true;
  const book = createBook({ React, store, desktop: { book: async () => ({ moments: [], days: {} }) }, t: say });
  await new Promise(r => setTimeout(r)); // the host has answered: there is a book
  let kit;
  const ui = createUi(
    React,
    store,
    {},
    () => {},
    k => book.extra((kit = k)),
  );
  const draw = View => renderToStaticMarkup(React.createElement(View));
  for (const id of PAGES) kit.picked.folds[`more ${id}`] = true;
  kit.picked.folds.book = true;
  for (const id of ['', ...PAGES]) {
    kit.settings(id);
    assert.ok(draw(ui.Dock).includes('pxm-settings'), id);
  }
  kit.settings('does');
  const html = draw(ui.Dock);
  for (const word of ['photos', 'keeping']) assert.ok(html.includes(say(word)), `${word} is on the page`);
  for (const tab of ['care', 'looks', 'finds']) {
    store.tab = tab;
    assert.ok(draw(ui.Dock).includes('pxm-tabs'), tab);
  }
  assert.ok(draw(ui.Card).includes('pxm-settings'));
});
