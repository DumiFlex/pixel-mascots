/* Settings and progress for one page: kept in this browser right away and, when the host has a place for them, there too.

   createMascots({ packs, places, key, defaults, t, line, homeSide, onOpen, onPanel, still, quakes, lands, screens, heard }) gives a store:
     mount(layer)  starts the mascots on an element, returns a function that stops them
     link(remote)  a second place to keep things: { write(kind, value) }; then call receive(kind, value) with what it sends
     still()       says whether to hold still; without it the browser's own setting counts
     onMenu(id, keys)  what the three dots and a right-click open instead of the panel; return true when you did
     onPanel(id, tab)  shows a mascot's panel your own way; return true when you did, otherwise show() runs
     coins, owns(pet, kind, id), priceOf(thing), buy(pet, kind, id)   the purse; kind is 'wear', 'colours' or 'foods'
     backs(pet)  the backgrounds it can stand in front of: { id, kind, scene, open }, and for a trip name and rarity. scene(pet) is
               the one it has, back(pet, id) picks another, travel(id) pays for a trip, for all of them
     award(id)  gives every mascot what its pack has with `reward: id`, for good; true when that was new
     emojis    whether the host has the pictures of their emojis: then emojis(pet) are what one can hold up, and buyEmoji(pet, id)
     starter   you begin with one mascot of your choice, and the others move in later: met, choose(id), room, next
     cast      more mascots who can't be had here, but may drop by in a scene of somebody else
     line(text)  another language for what is said in bubbles and is written down here or in a pack, in English
     quakes()  the element that shakes when something heavy lands (the setting "shake"). It is told { on, force }: the
               key of the place it came down on, and how hard, from 0 to 1
     lands()   is told the same of every heavy landing, whatever that setting says, for a host with something of its own to stand on
     screens(), heard()  for a layer over several screens, see world.js
     naps()        while nobody moves no step is taken, see nap.js, and a page notices by itself when what they stand on does.
                   A host where that can't be noticed calls store.world.wake() then, and says here how many ms it takes there
                   from asking for a frame to getting one, or false for a step in every frame
     glides        false: walking, they are only moved with every new drawing, for a host that fills in the way itself
     points, invites()  the small games, see games.js: false where nobody says where the pointer is, and may somebody ask you for
               one by itself now. Without it nobody asks
     version, asks   what runs here, and who is asked for a newer one, for the settings; both are up to the host
     offer(news)  there is a newer version of what they live in: { version, notes, update, key } or null. notes is an address,
               update() starts it, and without a version `key` names it. newer: that, with `hid` when you closed the line about
               it, or null; dismiss() closes it. Off with the setting `updates`, see post.js
     extend(description)  what another plugin brings, see addons.js; gives { react, say, remove }. addons: what there is
     avoid()   more elements nobody should stand on or in front of, besides what other plugins ask for
     taken(x0, y0, x1, y1)   for a host with very many elements: is something of its own in this box of the window? They look
               for a free spot with it, and ask the page itself only about the few that are left
     elsewhere { ids(), hand(id) } some of them are in another window right now, which plays them: they stay in the settings and
               in the panel, but not on this page. Call retune() when that changes. hand(id) of the store is whoever does what you
               ask in the panel: the mascot itself, or what the host gives for one that is elsewhere
     snail     { runsOn, hush } where the snail post comes, see parcels.js: how many seconds you count as active after you last did
               something. hush() is true while nobody is to open its bundle by himself. The rarest things cost more there. store.snail: how far it is, or null
     stories   { hush, told } where a story is told in small parts, see story.js: hush() is true while it has to wait, and told(part, scene) says that
               one has just been shown. store.story: how far it is, or null
     hush()    true while nobody is to begin a birthday by himself, during a focus timer for example. See birthday.js and party.js
     hush(how), hushed    quiet for a while; look(id), putLook, keepLook, dropLook, dealLook   whole looks, see looks.js
     settings, set(change)   save, edit(fn)   open, show(id, tab)   subscribe(fn)   world */
import {
  KINDS,
  MASCOT_PRICE,
  bought,
  cleanSave,
  coloured,
  cleanSettings,
  coinsOf,
  dayOf,
  gifts,
  isAward,
  greet,
  isOn,
  keyOf,
  levelsOf,
  mergeSaves,
  moveIn,
  pieces,
  priceOf,
  purse,
  putOn,
  rewards,
  roomAt,
  roomFor,
  wearing,
  quietMode,
  hushedNow,
} from './rules.js';
import { LOOKS, dealt, hushUntil, nextLook, sameLook } from './looks.js';
import { TRIPS, backsOf } from './backgrounds/list.js';
import { createAddons } from './addons.js';
import { due, hatOf, hats, tidyHat } from './birthday.js';
import { emojisOf, hasEmoji } from './emojis.js';
import { cleanSnail, gather, owned, pick, topUp, used, wayTo } from './parcels.js';
import { COINS, PARTS, awardOf, mapOf, cleanStory, far, latest, maps, nextPart, tell, waitsFor } from './story.js';
import { nextAt, treasures } from './treasures.js';
import { Sounds } from './sound.js';
import { World } from './world.js';
import { DAY } from './util.js';
import { plain } from './words.js';

const SLOW = 45000,
  same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
export function createMascots({
  packs,
  places,
  key = 'pixel-mascots',
  defaults = {},
  t = plain,
  line,
  homeSide,
  onOpen,
  onPanel,
  onMenu,
  points,
  invites,
  still,
  quakes,
  lands,
  screens,
  heard,
  naps,
  glides,
  avoid,
  taken,
  elsewhere = null,
  clouds,
  snail = null,
  hush,
  emojis = false,
  stories = null,
  starter = false,
  cast = [],
}) {
  packs = [...packs];
  for (const p of packs) {
    treasures(p);
    hats(p);
  }
  places = [...places];
  defaults = { ...defaults, ...(defaults.places && { places: [...defaults.places] }) };
  /* the ones people added themselves live here without waiting for room */
  const home = () => packs.filter(p => !p.custom),
    moved = () => home().filter(p => s.met.includes(p.id)).length;
  const ears = new Set(),
    rules = {
      ids: packs.map(p => p.id),
      places: places.map(p => p.id),
      fresh: places.filter(p => p.fresh).map(p => p.id),
      defaults,
    };
  const read = k => {
      try {
        return JSON.parse(localStorage.getItem(`${key}.${k}`));
      } catch {
        return null;
      }
    },
    write = (k, v) => {
      try {
        localStorage.setItem(`${key}.${k}`, JSON.stringify(v));
      } catch {
        /* full or blocked: a linked store still has it */
      }
    };
  const save0 = cleanSave(read('save'), packs);
  if (snail) {
    save0.snail ||= cleanSnail();
    topUp(save0, coinsOf(save0));
  }
  let remote = null,
    alone = null, // the voices while there is no world
    soon = 0,
    slow = 0,
    dirty = false;
  const s = {
    packs,
    places,
    open: null,
    tab: 'care',
    offered: null,
    newest: false, // the host has looked, and there is none
    world: null,
    writable: true,
    settings: null,
    save: save0,
    line,
    subscribe: fn => {
      ears.add(fn);
      return () => ears.delete(fn);
    },
    tell: () => {
      for (const fn of [...ears]) fn();
    },
    /* who has moved in, and whether somebody else may */
    get met() {
      return starter && !s.settings.unlocked
        ? packs.filter(p => p.custom || s.save.met.includes(p.id)).map(p => p.id)
        : rules.ids;
    },
    get room() {
      return moved() < Math.min(home().length, roomFor(s.save));
    },
    /* what somebody new costs right now: nothing when there is room, null when everybody is here */
    get roomPrice() {
      return moved() >= home().length ? null : s.room ? 0 : MASCOT_PRICE;
    },
    get coins() {
      return coinsOf(s.save);
    },
    /* the snail post: { k how far it has come, 0 to 1, ready, left: active seconds to go, done: no more today,
       had: how many there were, next: the one with something in it that can't be bought, or 0 }. null: it doesn't
       come here */
    get snail() {
      if (!snail || !s.settings.snail) return null;
      const way = wayTo(s.save.snail, dayOf(new Date()));
      return {
        ...(way ? { ...way, done: false } : { k: 0, ready: false, left: 0, done: true }),
        had: s.save.snail.all,
        next: nextAt(packs, s.save),
      };
    },
    /* the story: what cleanStory gives, or null where none is told */
    get story() {
      return stories ? s.save.story || cleanStory() : null;
    },
    /* you have looked at all that has been told of this map, one of story.js `maps` */
    readStory(i) {
      const { story } = s.save;
      const m = story && s.writable && maps(story)[i];
      if (!m || m.seen === far(m)) return;
      m.seen = far(m);
      s.keep();
      s.push();
    },
    priceOf: x => priceOf(x, !!snail),
    owns(id, kind, what) {
      const x = s.pack(id)[kind].find(y => y.id === what);
      return !!x && bought(kind, x, s.save.pets[id], s.settings);
    },
    /* false when it is theirs already, or there are not enough coins */
    buy(id, kind, what) {
      const x = KINDS.includes(kind) && s.pack(id)?.[kind].find(y => y.id === what);
      if (!x || x.reward || !s.writable || s.owns(id, kind, what) || s.priceOf(x) > s.coins) return false;
      s.edit(v => {
        v.pets[id].bought[keyOf(kind, what)] = s.priceOf(x);
      });
      s.push();
      return true;
    },
    /* what it can hold up: { id, name, price, level, eggs, open }. None where the host has no pictures of them */
    emojis(id) {
      const own = s.save.pets[id];
      return emojis && own ? emojisOf(id).map(x => ({ ...x, open: hasEmoji(x, own, s.settings) })) : [];
    },
    buyEmoji(id, what) {
      const x = s.emojis(id).find(y => y.id === what);
      if (!x || x.open || !x.price || !s.writable || x.price > s.coins) return false;
      s.edit(v => {
        v.pets[id].bought[keyOf('emojis', what)] = x.price;
      });
      s.push();
      return true;
    },
    backs(id) {
      const { unlocked } = s.settings,
        paid = s.save.purse.trips;
      /* what comes with an award is there to be seen before, but only the award opens it */
      return backsOf(s.pack(id)).map(x => ({
        ...x,
        open: x.reward ? s.save.awards.includes(x.reward) : x.kind !== 'trip' || unlocked || x.id in paid || !s.priceOf(x),
      }));
    },
    /* a trip nobody paid for any more, and it is back at home */
    scene(id) {
      const l = s.backs(id);
      return l.find(x => x.id === s.save.pets[id]?.back && x.open) || l[0];
    },
    back(id, back) {
      if (!s.writable || !s.backs(id).some(x => x.id === back && x.open)) return false;
      s.edit(v => {
        v.pets[id].back = back;
      });
      return true;
    },
    travel(id) {
      const x = TRIPS.find(y => y.id === id);
      if (!x || !s.writable || s.settings.unlocked || id in s.save.purse.trips || s.priceOf(x) > s.coins) return false;
      s.edit(v => {
        v.purse.trips[id] = s.priceOf(x);
      });
      s.push();
      return true;
    },
    /* Something you did on this page, once and for good: also for those who move in later or get their reward drawn later.
       One of those on the page shows what it got */
    award(id) {
      if (!isAward(id) || s.save.awards.includes(id)) return false;
      const got = new Map();
      s.edit(v => {
        v.awards.push(id);
        for (const p of packs) got.set(p.id, rewards(p, v.pets[p.id], v.awards));
      });
      s.push();
      const p = s.world?.pets.find(q => got.get(q.id)?.length);
      if (p)
        s.world.news(
          p,
          t('rewardNew', {
            what: got
              .get(p.id)
              .map(x => x.name)
              .join(', '),
          }),
          'looks',
        );
      return [...got.values()].some(l => l.length);
    },
    /* "I left a tip", on trust: whoever lives here puts on what comes with it, and they celebrate. False when it was known */
    get tipped() {
      return s.save.awards.includes('tip');
    },
    thank() {
      if (s.tipped) return false;
      s.award('tip');
      for (const p of packs) {
        const best = p.wear.find(x => x.reward === 'tip');
        if (best && s.met.includes(p.id)) s.wear(p.id, best.id);
      }
      for (const p of s.world?.pets || [])
        if (!p.gone && !p.held)
          p.go(async () => {
            await p.down();
            await p.act('party');
          });
      return true;
    },
    /* the levels there are, and how many the next one waits for; null when everybody is here */
    get next() {
      return moved() < home().length ? { n: levelsOf(s.save), of: roomAt(Math.max(1, moved())) } : null;
    },
    choose(id) {
      const price = s.roomPrice;
      if (price === null || price > s.coins || s.met.includes(id) || !s.pack(id)) return;
      s.edit(v => {
        if (price) v.purse.rooms[id] = price;
        v.met.push(id);
      });
      s.set({ pets: [...s.settings.pets, id] });
      s.hello(id);
      today();
      s.push();
    },
    set(change) {
      /* one that isn't there yet keeps its place */
      const later = (k, known) => [...(change[k] || s.settings[k]), ...wish[k].filter(id => !known.includes(id))];
      if ('ears' in change) change = { ...change, ownEars: true };
      wish = cleanSettings({ ...wish, ...change, pets: later('pets', rules.ids), places: later('places', rules.places) }, rules);
      write('settings', wish);
      remote?.write('settings', wish);
      fit();
      if (!s.settings.sound) alone?.close();
      if ('sound' in change || 'volume' in change || 'ears' in change) s.world?.sounds.sample();
      /* when the last one goes out its panel stays: that is where they come back in */
      if (s.open && !s.settings.pets.includes(s.open)) s.open = s.settings.pets[0] || s.open;
      s.tell();
    },
    /* What a mascot sounds like, for when somebody picks it. Also works with no mascots on the page */
    hello(id) {
      const w = s.world;
      if (!w)
        alone ||= new Sounds({
          get settings() {
            return s.settings;
          },
          calm: () => quietMode(s.settings) !== 'off',
          pets: [],
          packs,
        });
      (w?.sounds || alone).hello(s.pack(id));
    },
    /* A mascot from a file, made by custom(). One with the same id takes the place of the old one, and keeps its level.
       out: puts it on the page, otherwise it is where it was */
    add(pack, out = false) {
      const old = s.pack(pack.id);
      if (old && !old.custom) return false;
      if (old) lift(pack.id);
      packs.push(pack);
      rules.ids.push(pack.id);
      hats(pack);
      addons.fit(pack);
      const known = cleanSave(s.save, packs);
      s.save.pets[pack.id] = known.pets[pack.id];
      delete s.save.away[pack.id];
      s.world?.know();
      if (out && !wish.pets.includes(pack.id)) s.set({ pets: [...s.settings.pets, pack.id] });
      else {
        fit();
        s.tell();
      }
      today();
      return true;
    },
    /* it goes, and what it learned waits in case it comes back. gone: it is taken out for good, not only to be replaced */
    remove(id, gone = true) {
      if (!s.pack(id)?.custom) return;
      lift(id);
      if (gone) {
        wish = { ...wish, pets: wish.pets.filter(x => x !== id) };
        write('settings', wish);
        remote?.write('settings', wish);
        s.keep();
      }
      fit();
      if (s.open === id) s.open = s.settings.pets[0] || null;
      s.tell();
    },
    /* one secret, by itself or only when asked for */
    mute(pet, secret, off = true) {
      const k = `${pet}:${secret}`,
        l = s.settings.muted.filter(x => x !== k);
      s.set({ muted: off ? [...l, k] : l });
    },
    /* progress starts over, for one mascot or for all of them; your settings stay */
    restart(id) {
      const blank = cleanSave(null, packs);
      s.edit(v => {
        if (!id) v.away = {};
        if (!id) v.purse = { ...blank.purse, day: v.purse.day, lucky: v.purse.lucky };
        for (const p of packs)
          if (!id || p.id === id)
            v.pets[p.id] = {
              ...blank.pets[p.id],
              name: v.pets[p.id].name,
              again: v.pets[p.id].again + 1,
              bare: dayOf(new Date()),
            };
        if (!id) delete v.story;
        for (const l of [v.bonds, v.ties]) for (const k of Object.keys(l)) if (!id || k.split('|').includes(id)) delete l[k];
        for (const p of packs) rewards(p, v.pets[p.id], v.awards);
        /* what the others wear was paid with its levels too, so nobody ends up owing anything */
        v.purse.made += Math.max(0, -purse(v));
      });
      if (id || !starter) settle();
      for (const p of s.world?.pets || []) if (!id || p.id === id) p.renew();
      if (starter && !id) {
        s.save.met = [];
        s.save.anew++;
        dirty = true;
        fit();
        s.tell();
      }
      s.push();
    },
    reset() {
      /* unlocked stays with them: without it, those who never moved in would have to leave */
      const { pets, unlocked, rival, post, looks, daily, groups, favs } = s.settings;
      s.set({ ...cleanSettings({}, rules), pets, unlocked, rival, post, looks, daily, groups, favs });
    },
    /* quiet for so many minutes, until 'tomorrow', until you say so (true), or no longer (0) */
    hush: how => s.set({ quiet: how === true ? 'peek' : 'off', hushTill: how && how !== true ? hushUntil(how) : 0 }),
    get hushed() {
      return hushedNow(s.settings);
    },
    /* a whole look: outfit, colour and background as one */
    look: id => ({ wear: s.wears(s.pack(id)), colour: coloured(s.pack(id), s.save.pets[id], s.settings), back: s.scene(id).id }),
    putLook(id, { wear, colour, back }) {
      s.wear(id, wear);
      if (colour) s.colour(id, colour);
      if (back) s.back(id, back);
    },
    keepLook(id) {
      const l = s.settings.looks[id] || [];
      s.set({ looks: { ...s.settings.looks, [id]: [s.look(id), ...l].slice(0, LOOKS) } });
    },
    dropLook(id, look) {
      s.set({ looks: { ...s.settings.looks, [id]: (s.settings.looks[id] || []).filter(x => !sameLook(x, look)) } });
    },
    dealLook(id) {
      const open = s.backs(id).filter(x => x.open);
      s.putLook(id, dealt(s.pack(id), s.save.pets[id], s.settings, open));
    },
    offer(news) {
      const x = news && { ...news, key: news.version || news.key };
      if (same(x, s.offered) && s.newest === !x) return;
      s.newest = !x;
      s.offered = x;
      s.tell();
    },
    get newer() {
      const x = s.settings.updates ? s.offered : null;
      return x && { ...x, hid: about(x).hid };
    },
    dismiss() {
      s.set({ post: { ...about(s.offered), done: true, hid: true } });
    },
    edit(fn) {
      fn(s.save);
      for (const p of s.world?.pets || []) p.dressUp();
      s.keep();
      s.tell();
    },
    keep() {
      dirty = true;
      soon ||= setTimeout(() => {
        soon = 0;
        write('save', s.save);
        s.tell();
      }, 400);
      slow ||= setTimeout(() => {
        slow = 0;
        s.push();
      }, SLOW);
    },
    push() {
      if (!dirty) return;
      write('save', s.save);
      if (remote) {
        dirty = false;
        remote.write('save', s.save);
      }
    },
    pet: id => s.world?.pets.find(p => p.id === id),
    hand: id => s.pet(id) || elsewhere?.hand(id),
    /* also of a friend's mascot, whose id is `gus@…` */
    pack: id => packs.find(p => p.id === id) || (id?.includes('@') ? packs.find(p => p.id === id.split('@')[0]) : undefined),
    wears: p => wearing(p, s.save.pets[p.id], s.settings),
    nameOf: id => s.world?.friends.get(id)?.own.name || s.save.pets[id]?.name || s.pack(id)?.name || '',
    show(id, tab) {
      s.open = id;
      if (tab) s.tab = tab;
      s.tell();
    },
    /* one piece on or off; a hat and a scarf can go together */
    putOn(id, piece) {
      const p = s.pack(id);
      s.wear(id, putOn(p, s.wears(p), piece));
    },
    isOn: (id, piece) => isOn(s.pack(id), s.wears(s.pack(id)), piece),
    wear(id, wear) {
      s.edit(v => {
        v.pets[id].wear = wear;
      });
      const p = s.pet(id);
      if (p) for (const x of pieces(wear)) s.world.count(p, 'wear:' + x);
    },
    colour(id, colour) {
      s.edit(v => {
        v.pets[id].colour = colour;
      });
      const p = s.pet(id);
      if (p) s.world.count(p, 'colour:' + colour);
    },
    goHome() {
      s.edit(v => {
        for (const p of Object.values(v.pets)) {
          p.at = null;
          p.place = '';
        }
      });
      for (const p of s.world?.pets || [])
        if (!p.held) {
          const f = p.fallback();
          p.go(() => p.jump(f, p.free(p.homeX(f), f)));
        }
    },
    mount(layer) {
      layer.classList.add('pxm-layer');
      alone?.close();
      alone = null;
      const w = (s.world = new World({
        layer,
        packs,
        cast,
        places,
        settings: here(),
        save: s.save,
        t,
        line,
        homeSide,
        still,
        onOpen,
        onSave: s.keep,
        onLevel: p => {
          if (starter && s.room) w.news(p, t('room'), 'care');
        },
        onPanel: (id, tab) => {
          if (!onPanel?.(id, tab)) s.show(id, tab);
        },
        onMenu,
        points,
        invites,
        quakes,
        lands,
        screens,
        heard,
        avoid: avoid ? () => [...addons.avoid(), ...avoid()] : addons.avoid,
        mail,
        naps,
        taken,
        glides,
        clouds,
        parcels,
        tale,
        birthdays,
      }));
      today();
      const day = setInterval(today, 600000),
        go = () => {
          if (w.pets.length && w.odds.pause()) dirty = true;
          s.push();
        },
        leave = () => {
          if (document.visibilityState === 'hidden') go();
        };
      addEventListener('storage', other);
      addEventListener('pagehide', go);
      document.addEventListener('visibilitychange', leave);
      s.tell();
      return () => {
        clearInterval(day);
        removeEventListener('storage', other);
        removeEventListener('pagehide', go);
        document.removeEventListener('visibilitychange', leave);
        clearTimeout(soon);
        clearTimeout(slow);
        soon = slow = 0;
        go();
        w.dispose();
        if (s.world === w) s.world = null;
      };
    },
    link(r) {
      remote = r;
    },
    get addons() {
      return addons.list.filter(x => !x.d.made);
    },
    extend: d => addons.extend(d),
    dress: c => addons.dress(c),
    /* another plugin came or went */
    retune() {
      wish = cleanSettings(wish, rules);
      fit();
      s.tell();
    },
    receive(kind, value) {
      if (kind === 'settings') {
        const next = cleanSettings(value, rules);
        if (same(next, wish)) return;
        wish = next;
        write('settings', next);
        fit();
      } else {
        const other = cleanSave(value, packs);
        if (snail) {
          other.snail ||= cleanSnail();
          topUp(other, coinsOf(other));
        }
        const next = mergeSaves(s.save, other, packs);
        if (same(next, s.save)) return;
        for (const p of packs) s.save.pets[p.id] = next.pets[p.id];
        s.save.met = next.met;
        s.save.awards = next.awards;
        s.save.anew = next.anew;
        s.save.bonds = next.bonds;
        s.save.ties = next.ties;
        s.save.purse = next.purse;
        if (next.pace) s.save.pace = next.pace;
        if (next.snail) s.save.snail = next.snail;
        if (next.wish) s.save.wish = next.wish;
        if (next.story) s.save.story = next.story;
        s.save.away = next.away;
        fit();
      }
      s.tell();
    },
  };
  /* what you did with the news so far: another version starts anew */
  const about = ({ key: v }) => (s.settings.post?.v === v ? s.settings.post : { v, at: 0, done: false, hid: false });
  const mail = {
    /* it comes for a day, and once unpacked not again */
    due() {
      const x = s.settings.updates && s.writable && s.offered,
        p = x && about(x);
      return x && !p.done && !p.hid && (!p.at || Date.now() - p.at < DAY) ? x : null;
    },
    brought() {
      const p = about(s.offered);
      if (!p.at) s.set({ post: { ...p, at: Date.now() } });
    },
    opened() {
      s.set({ post: { ...about(s.offered), done: true, hid: false } });
    },
  };
  /* what the birthdays ask for, see party.js */
  const birthdays = {
    hush: hush || (() => false),
    due: id => (s.save.pets[id] ? due(s.save.pets[id], dayOf(new Date())) : null),
    /* The candle is out. What it gets for that is its own from now on, and gives its id */
    held(id, step) {
      const own = s.save.pets[id];
      s.edit(() => {
        own.feted = Math.max(own.feted, step);
        tidyHat(own);
      });
      s.push();
      return s.pack(id).wear.some(x => x.id === hatOf(own)) ? hatOf(own) : '';
    },
    wear: (id, hat) => s.isOn(id, hat) || s.putOn(id, hat),
  };
  /* what the snail post asks for, see snailpost.js */
  const parcels = snail && {
    runsOn: snail.runsOn,
    hush: snail.hush || (() => false),
    due: () => (s.snail?.done ? null : s.snail),
    /* so many active seconds more */
    gather(sec) {
      const had = s.save.snail.since;
      gather(s.save.snail, sec, dayOf(new Date()));
      s.keep();
      if (s.save.snail.since !== had) s.push();
    },
    /* What is in it. All of it is theirs from now on, whatever happens while it is being opened. who(pack) says who opens it */
    open(who) {
      const { save, settings } = s,
        out = pick(
          s.world.family.map(p => p.pack),
          save,
          settings,
          Math.random,
          emojis,
        ),
        date = dayOf(new Date()),
        day = save.snail.since || date,
        first = used(save.snail, date, out.award ? null : !!out.find);
      /* the coin of the day, unless it turned up by itself because the snail wasn't there yet */
      if (first && !settings.unlocked && save.purse.day < day) {
        out.coins++;
        Object.assign(save.purse, { day, lucky: 0 });
      }
      save.purse.found += out.coins;
      if (out.award) {
        /* everybody has one of his own from now on, and of a snack there is one to begin with */
        save.awards.push(out.award);
        for (const p of packs)
          for (const x of rewards(p, save.pets[p.id], save.awards))
            if (p.foods.includes(x)) save.pets[p.id].snacks[x.id] = Math.max(1, save.pets[p.id].snacks[x.id] || 0);
      } else if (out.find) owned(save, out.find);
      const pet = who(out.find?.pack);
      out.snacks = Array.from({ length: out.snacks }, () => {
        const f = s.world.treat(pet);
        s.world.snack(pet, f);
        return f;
      });
      if (out.coins) s.world.count(pet, 'coin');
      s.keep();
      s.push();
      s.tell();
      return { ...out, pet };
    },
    /* What they look like with it on, [outfit, colour], or null: a snack isn't worn, and nobody would see a colour under a costume */
    look({ pack, kind, thing }) {
      const own = s.save.pets[pack.id],
        wear = wearing(pack, own, s.settings);
      if (kind === 'wear') return [putOn(pack, wear, thing.id), coloured(pack, own, s.settings)];
      return kind === 'colours' && !pieces(wear).some(x => pack.slots?.full?.includes(x)) ? [wear, thing.id] : null;
    },
    wear({ pack, kind, thing }) {
      if (kind === 'colours') s.colour(pack.id, thing.id);
      else s.putOn(pack.id, thing.id);
    },
  };
  /* what the story asks for, see storytelling.js */
  let passed = { day: '', n: 0 }; // easter eggs of today that were left to somebody else
  const tale = stories && {
    due(pet) {
      if (!s.settings.stories || pet.friend || !s.writable || stories.hush?.()) return 0;
      const day = dayOf(new Date()),
        n = nextPart(s.story, day, s.world.eggs().found);
      if (!n) return 0;
      if (passed.day !== day) passed = { day, n: 0 };
      const others = s.world.pets.filter(p => p !== pet && !p.parting && !p.friend).map(p => p.id);
      if (!waitsFor(s.story, pet.id, others, passed.n)) return n;
      passed.n++;
      return 0;
    },
    get map() {
      return mapOf(s.story);
    },
    get parts() {
      return latest(s.story).parts;
    },
    get coins() {
      return !s.settings.unlocked;
    },
    /* it was seen: from now on it counts, whatever happens to the rest of the scene */
    tell(pet, egg, scene) {
      s.save.story = s.story;
      tell(s.save.story, { by: pet.id, egg, day: dayOf(new Date()) });
      const { end, parts } = latest(s.save.story);
      if (end) {
        s.save.purse.found += COINS;
        s.award(awardOf(s.save.story));
      }
      s.keep();
      s.push();
      s.tell();
      stories.told?.(end ? PARTS + 1 : parts.length, scene);
    },
    hat(id) {
      const award = awardOf(s.story);
      return s.pack(id)?.wear.find(x => x.reward === award || x.gift === award)?.id;
    },
    /* a friend's mascot has it on until it goes home */
    wear(pet, outfit) {
      if (!pet.friend) return s.wear(pet.id, outfit);
      pet.friend.own.wear = outfit;
      pet.dressUp();
    },
  };
  const lift = id => {
    const pack = s.pack(id);
    s.save.away[id] = { ...s.save.pets[id], here: false };
    s.world?.apply({ ...here(), pets: here().pets.filter(x => x !== id) });
    packs.splice(packs.indexOf(pack), 1);
    addons.strip(pack);
    rules.ids.splice(rules.ids.indexOf(id), 1);
    delete s.save.pets[id];
    s.world?.know();
  };
  /* Who lives here has a day it moved in, also from before that was written down. With everything unlocked nobody had to move in, so
     only those who are out count */
  const settle = () => {
    const l = s.met.filter(id => !starter || s.pack(id).custom || s.save.met.includes(id) || s.settings.pets.includes(id));
    let any = false;
    for (const id of l) any = moveIn(s.save.pets[id]) || any;
    if (any) s.keep();
  };
  /* the first time they see you on a day: that is worth a coin, and a season that has begun brings its clothes */
  const today = () => {
    const w = s.world,
      date = dayOf(new Date());
    settle();
    if (!w) return;
    for (const p of w.pets) if (greet(p.own)) w.check(p);
    /* something else every day. The day you switch it on is one already */
    const { daily } = s.settings,
      others = w.family.filter(p => p.id in daily && daily[p.id] !== date);
    if (others.length && s.writable) {
      s.set({ daily: { ...daily, ...Object.fromEntries(others.map(p => [p.id, date])) } });
      for (const { id } of others) {
        const open = s.backs(id).filter(x => x.open);
        s.putLook(id, nextLook(s.pack(id), s.save.pets[id], s.settings, open));
      }
    }
    if (s.settings.unlocked) return;
    for (const id of s.met) {
      const l = gifts(s.pack(id), s.save.pets[id]);
      if (!l.length) continue;
      w.store();
      const p = s.pet(id);
      if (p)
        w.news(
          p,
          t('seasonNew', {
            what:
              l
                .slice(0, 3)
                .map(x => x.name)
                .join(', ') + (l.length > 3 ? ' …' : ''),
          }),
          'looks',
        );
    }
    for (const p of w.pets) p.dressUp();
    /* where the snail post comes, the coin of the day is in its first parcel */
    if (s.save.purse.day === date || !w.pets.length || s.snail) return;
    Object.assign(s.save.purse, { day: date, lucky: 0 });
    w.coin(w.family[Math.floor(Math.random() * w.family.length)], t('coinToday'));
  };
  /* your settings as they can be right now: only those who live here can be out */
  let wish = cleanSettings(read('settings'), rules);
  const addons = createAddons({ store: s, places, rules });
  const fit = () => {
    if (addons.tune(wish.without)) wish = cleanSettings(wish, rules);
    s.settings = wish;
    const l = wish.places.filter(id => rules.places.includes(id));
    s.settings = {
      ...wish,
      pets: wish.pets.filter(id => s.met.includes(id)),
      places: l.length ? l : rules.places.slice(0, 1),
    };
    s.world?.apply(here());
  };
  /* those of them who are on this page */
  const here = () => {
    const l = elsewhere?.ids() || [];
    return l.length ? { ...s.settings, pets: s.settings.pets.filter(id => !l.includes(id)) } : s.settings;
  };
  fit();
  const other = e => {
    for (const k of ['save', 'settings']) if (e.key === `${key}.${k}` && e.newValue) s.receive(k, read(k));
  };
  return s;
}
