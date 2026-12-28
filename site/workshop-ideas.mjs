/* What a mascot can be given with one press, each a piece of a mascot.json that works as it is and can be changed afterwards.
   `art` names pictures from below that come along with it. */
const INK = {
  k: '#2b2433', r: '#e2495b', R: '#a82c47', p: '#ff8fa8', y: '#ffd45e', Y: '#d99526', w: '#ffffff', c: '#f1e3c4', d: '#c9b48c', g: '#6fbf5a', G: '#3f8449', b: '#5b9dff', B: '#345fb4', o: '#c98647', O: '#8a5428', v: '#9a78d6', V: '#5f479f', s: '#c3cbdc', S: '#8790a8', n: '#3b3550', N: '#57507a', }; // prettier-ignore
const pic = (...rows) => {
  const w = Math.max(...rows.map(r => r.length)),
    data = new Uint8ClampedArray(w * rows.length * 4);
  rows.forEach((r, y) => [...r].forEach((k, x) => INK[k] && data.set([1, 3, 5].map(i => parseInt(INK[k].slice(i, i + 2), 16)).concat(255), (y * w + x) * 4))); // prettier-ignore
  return { w, h: rows.length, data };
};
export const ART = {
  'party-hat': pic('......y......', '.....yYy.....', '......k......', '.....kbk.....', '.....kbk.....', '....kyybk....', '....kbyyk....', '...kbbbyyk...', '...kybbbbk...', '..kyyybbbbk..', '..kbyyybbbk..', '.kkkkkkkkkkk.'),
  'top-hat': pic('...kkkkkkkkk...', '..kNNnnnnnnnk..', '..kNnnnnnnnnk..', '..kNnnnnnnnnk..', '..kNnnnnnnnnk..', '..kNnnnnnnnnk..', '..krrrrrrrrRk..', '..kRRRRRRRRRk..', 'kkkkkkkkkkkkkkk', 'kNNnnnnnnnnnnnk', '.kkkkkkkkkkkkk.'),
  crown: pic('.k...k...k.', 'kyk.kyk.kyk', 'kyykyyykyyk', 'kyyyyyyyyYk', 'kyryybyyrYk', 'kyyyyyyyYYk', 'kYYYYYYYYYk', '.kkkkkkkkk.'),
  bow: pic('.kk.....kk.', 'kprk...krRk', 'kprrkkkrrRk', 'kprrrpRrrRk', 'krrrrRRrrRk', 'krRkkkkkrRk', '.kk.....kk.'),
  scarf: pic('.kkkkkkkkkkkkk.', 'kgggGggggGggggk', 'kGgggGgggGgggGk', '.kkkkkkkkkGggkk', '.........kggGk.', '.........kGggk.', '.........kgkgk.', '..........k.k..'),
  tie: pic('.kkkkk.', 'kbbbbBk', '.kbbBk.', '.kbBBk.', '.kbbBk.', 'kbbbBBk', 'kbbbBBk', '.kbBBk.', '..kBk..', '...k...'),
  wings: pic('...kkk.............kkk...', '..kwwwk...........kwwwk..', '.kwwwwwk.........kwwwwwk.', 'kwwwwwwwk.......kwwwwwwwk', 'kwwwwwwswk.....kwswwwwwwk', 'kwwwwwswwwk...kwwwswwwwwk', '.kwwwswwwwk...kwwwwswwwk.', '.kwwswwwwwk...kwwwwwswwk.', '..kswwwwwk.....kwwwwwsk..', '...kkwwwk.......kwwwkk...', '.....kkk.........kkk.....'),
  cape: pic('......kkkkkkkkkk......', '.....krrrrrrrrRRk.....', '....krrrrrrrrrRRRk....', '...krrrrrrrrrrrRRRk...', '..krrrrRrrrrrrRrRRRk..', '..krrrrRrrrrrrRrRRRk..', '.krrrrRrrrrrrrrRrRRRk.', '.krrrrRrrrrrrrrRrRRRk.', 'krrrrrRrrrrrrrrRrRRRRk', 'krrrrRrrrrrrrrrrRrRRRk', 'kRRRRRRRRRRRRRRRRRRRRk', '.kkkkkkkkkkkkkkkkkkkk.'),
  balloon: pic('..kkkkk..', '.kprrrrk.', 'kpwrrrrRk', 'kpwrrrrRk', 'krrrrrrRk', 'krrrrrRRk', '.krrrRRk.', '..kRRRk..', '...kkk...', '....k....', '....k....', '...k.....', '...k.....', '....k....', '....k....', '....k....', '...k.....'),
  wand: pic('...k...', '..kyk..', 'kkyyykk', 'kyyyyyk', '.kyYyk.', '.kYkYk.', '..kwk..', '..kOk..', '..kOk..', '..kOk..', '..kOk..', '...k...'),
  flag: pic('kk........', 'kokkkkkkk.', 'kowrwrwrk.', 'korwrwrwk.', 'kowrwrwrk.', 'kokkkkkkk.', 'kok.......', 'kok.......', 'kok.......', 'kok.......', 'kok.......', '.k........'),
  cake: pic('....kk.....', '...krrk....', '.kkkkkkkkk.', 'kwwwwwwwwwk', 'kwpwwpwwpwk', 'kddddddddOk', 'krrrrrrrrRk', 'kddddddddOk', '.kkkkkkkkk.'),
  fish: pic('...kkkk...k', '.kkbbbbkkbk', 'kwbbbbbbbBk', 'kkbbbbbbBBk', 'kbbbbbbBkBk', '.kkBBBkk.kk', '...kkk.....'),
  carrot: pic('......kGk.', '.....kGgGk', '....kkgGk.', '...kooookk', '..kooYook.', '.koYoook..', '.koooYk...', 'kooook....', 'kookk.....', '.kk.......'),
  cheese: pic('......kkkk.', '....kkyyyyk', '..kkyyyyyyk', 'kkyyyyyyyyk', 'kYYYYYYYYYk', 'kyyyYyyyyyk', 'kyyyyyyYyyk', 'kyYyyyyyyyk', 'kkkkkkkkkkk'),
  ball: pic('..kkkkk..', '.kwwrrrk.', 'kwwwrrrRk', 'kwwwrrrRk', 'kbbbyyyYk', 'kbbbyyyYk', 'kBbbyyYYk', '.kBbyYYk.', '..kkkkk..'),
  book: pic('.kkkkkkkkk.', 'kbbbbbbbbBk', 'kbbyyyyybBk', 'kbbbbbbbbBk', 'kbbbyyybbBk', 'kbbbbbbbbBk', 'kBBBBBBBBBk', 'kwwwwwwwwck', '.kkkkkkkkk.'),
  mug: pic('..w...w....', '...w...w...', '..w...w....', 'kkkkkkkk...', 'kwOOOOwkkk.', 'krrrrrRk.kk', 'krwrrrRk..k', 'krwrrrRk.kk', 'krrrrrRkkk.', 'kRRRRRRk...', '.kkkkkk....'),
  lamp: pic('...kkkkk...', '..kvvvvVk..', '.kvvvvvVVk.', '.kvvvvvVVk.', 'kvvvvvvvVVk', 'kkkkkkkkkkk', '..yykdkyy..', '....kdk....', '....kdk....', '...kddOk...', '..kkkkkkk..'),
}; // prettier-ignore

const on = (id, name, where, more = {}) => ({ says: '', art: [id], it: { id, name, on: where, picture: id, ...more } }),
  things = (id, name, more = {}) => ({ says: '', art: [id], it: { id, name, picture: id, ...more } });

export const IDEAS = {
  outfits: [
    on('party-hat', 'Party hat', 'head'),
    on('top-hat', 'Top hat', 'head'),
    on('crown', 'Crown', 'head', { rarity: 'rare' }),
    on('bow', 'Bow', 'neck', { pin: [5, 2] }),
    on('scarf', 'Scarf', 'neck', { pin: [7, 1] }),
    on('tie', 'Tie', 'neck', { pin: [3, 0] }),
    on('cape', 'Cape', 'neck', { behind: true, pin: [11, 1], hero: true }),
    on('wings', 'Wings', 'neck', { behind: true, pin: [12, 5] }),
    on('balloon', 'Balloon', 'hand', { pin: [3, 16] }),
    on('wand', 'Magic wand', 'hand', { pin: [3, 10] }),
    on('flag', 'Flag', 'hand', { pin: [1, 10] }),
  ],
  foods: [things('cake', 'Cake'), things('fish', 'Fish'), things('carrot', 'Carrot'), things('cheese', 'Cheese')],
  things: [
    things('ball', 'Ball', { steps: [{ do: 'throw', picture: 'ball', at: 'up' }, { do: 'jump', high: 24 }, { do: 'play', what: 'happy' }] }), // prettier-ignore
    things('book', 'Book', { use: 'tool' }),
    things('mug', 'Hot chocolate', { steps: [{ do: 'play', what: 'eat', times: 2 }, { do: 'say', text: 'Ahh.' }, { do: 'play', what: 'happy' }] }), // prettier-ignore
    things('lamp', 'Lamp', { steps: [{ do: 'dark', how: 0.6 }, { do: 'wait', ms: 1500 }, { do: 'dark', how: 0 }, { do: 'play', what: 'happy' }] }), // prettier-ignore
    { says: 'You get a snack out of it', it: { id: 'gift', name: 'Present', picture: 'gift', use: 'happy', gives: 'snack' } },
    { says: 'A little one comes out', it: { id: 'egg', name: 'Egg', picture: 'egg', gives: 'friend' } },
  ],
  tricks: [
    { says: 'Turns over in the air', it: { id: 'somersault', name: 'Somersault', steps: [{ do: 'play', what: 'leap' }, { do: 'play', what: 'idle', move: 'spin', times: 2 }, { do: 'play', what: 'done' }] } },
    { says: 'To one end, to the other and back', it: { id: 'lap', name: 'Run a lap', steps: [{ do: 'run', to: 'right' }, { do: 'jump', high: 30 }, { do: 'run', to: 'left' }, { do: 'run', to: 'start' }, { do: 'play', what: 'done' }] } },
    { says: 'Bigger and bigger, then a pop', it: { id: 'balloon', name: 'Puff up', steps: [{ do: 'grow', size: 1.8, ms: 1200 }, { do: 'wait', ms: 400 }, { do: 'sound', what: 'pop' }, { do: 'burst', colours: ['#ffd45e', '#ffffff', '#ff8fa8'], from: 'middle', count: 24 }, { do: 'grow', size: 1, ms: 120 }, { do: 'play', what: 'scared' }] } },
    { says: 'Another line every time', it: { id: 'joke', name: 'Tell a joke', steps: [{ do: 'say', text: ['Knock, knock.', 'I would tell you a pixel joke, but it is too small.', 'Why don’t mascots use the lift? They are drawn to stairs.'], ms: 3200 }, { do: 'play', what: 'happy' }] } },
    { says: 'Bows, and gets flowers', it: { id: 'bow', name: 'Take a bow', steps: [{ do: 'play', what: 'idle', move: 'lean', times: 2 }, { do: 'sound', what: 'crowd' }, { do: 'show', picture: 'flower', at: 'front', ms: 2500 }, { do: 'play', what: 'done' }] } },
    { says: 'Stars all round', it: { id: 'magic', name: 'Magic', steps: [{ do: 'dark', how: 0.5 }, { do: 'sound', what: 'twinkle' }, { do: 'repeat', times: 3, steps: [{ do: 'burst', colours: ['#ffd45e', '#ffffff', '#9a78d6'], from: 'head', count: 16 }, { do: 'wait', ms: 350 }] }, { do: 'dark', how: 0 }, { do: 'play', what: 'hero' }] } },
  ],
  secrets: [
    { says: 'Walks off, comes back with a flower', it: { id: 'flower', name: 'I found this', hint: 'It wasn’t gone for long', steps: [{ do: 'leave' }, { do: 'wait', ms: 1500 }, { do: 'return' }, { do: 'show', picture: 'flower', at: 'front' }, { do: 'say', text: 'For you.' }, { do: 'play', what: 'happy' }] } },
    { says: 'So large that everything shakes', it: { id: 'giant', name: 'Giant', hint: 'It ate something odd', others: 'scared', steps: [{ do: 'play', what: 'full' }, { do: 'grow', size: 2.4, ms: 900 }, { do: 'repeat', times: 3, steps: [{ do: 'jump', high: 12 }, { do: 'sound', what: 'thump' }, { do: 'shake', force: 5 }] }, { do: 'grow', size: 1, ms: 500 }, { do: 'play', what: 'slip' }] } },
    { says: 'A whole party with little ones', it: { id: 'party', name: 'It is my birthday', hint: 'Once a year. Or more often', others: 'dance', steps: [{ do: 'sound', what: 'fanfare' }, { do: 'say', text: 'It’s my birthday!' }, { do: 'all', steps: [{ do: 'little', count: 4, act: 'happy', ms: 4500 }, { do: 'play', what: 'party', times: 4 }, { do: 'burst', colours: ['#ffd45e', '#ff8fa8', '#5b9dff', '#6fbf5a'], from: 'head', count: 30 }] }] } },
    { says: 'Only at night', it: { id: 'night', name: 'Good night', hint: 'Come back late', steps: [{ do: 'if', is: { hour: [21, 6] }, then: [{ do: 'dark', how: 0.6 }, { do: 'say', text: 'Shouldn’t you be asleep?' }, { do: 'play', what: 'asleep', times: 2 }, { do: 'dark', how: 0 }], else: [{ do: 'say', text: 'Too bright for this.' }] }] } },
    { says: 'When you throw it against the side', it: { id: 'bump', name: 'Ouch', hint: 'The window is harder than it looks', on: 'wall', steps: [{ do: 'play', what: 'faint' }, { do: 'say', text: 'That was the wall.' }, { do: 'play', what: 'revive' }] } },
    { says: 'When you throw it out at the top', it: { id: 'space', name: 'Been to space', hint: 'Up, up and out', on: 'space', steps: [{ do: 'show', picture: 'star', at: 'above', ms: 2500 }, { do: 'say', text: 'I touched one!' }, { do: 'play', what: 'happy' }] } },
  ],
  when: [
    { name: 'Greets whoever arrives', says: 'Turns round and waves', it: { on: 'arrives', often: 0.7, steps: [{ do: 'turn', to: 'them' }, { do: 'say', text: ['Hello there!', 'Oh, it’s you!'] }, { do: 'play', what: 'hello' }] } },
    { name: 'Celebrates an answer', says: 'Confetti, now and then', it: { on: 'done', often: 0.4, steps: [{ do: 'burst', colours: ['#ffd45e', '#ff8fa8', '#5b9dff'], from: 'head', count: 20 }, { do: 'play', what: 'done', times: 2 }] } },
    { name: 'Hides when something fails', says: 'Walks off, and asks whether it is over', it: { on: 'failed', often: 0.5, steps: [{ do: 'leave' }, { do: 'wait', ms: 900 }, { do: 'return' }, { do: 'say', text: 'Is it gone?' }] } },
    { name: 'Has had enough', says: 'When you click it many times', it: { on: 'tickle', often: 0.6, steps: [{ do: 'say', text: ['Stop it!', 'That tickles!'] }, { do: 'jump', to: -40, high: 20 }, { do: 'play', what: 'snubbed' }] } },
    { name: 'Is bored', says: 'When nothing is going on', it: { on: 'idle', often: 0.2, steps: [{ do: 'say', text: ['Hm.', 'So. Quiet.', 'Shall we do something?'] }, { do: 'play', what: 'moment' }] } },
  ],
  together: [
    { says: 'They jump on each other', it: { id: 'leapfrog', name: 'Leapfrog', with: 'anyone', often: 3, mood: 2, steps: [{ do: 'run', to: 'them' }, { do: 'jump', to: 'past-them', high: 40 }, { do: 'turn', to: 'them' }, { who: 'them', do: 'jump', to: 'past-me', high: 40 }, { do: 'all', steps: [{ do: 'play', what: 'happy' }, { who: 'them', do: 'play', what: 'done' }] }] } },
    { says: 'Hands over a flower', it: { id: 'present', name: 'A flower for you', with: 'anyone', often: 2, mood: 3, steps: [{ do: 'walk', to: 'them' }, { do: 'turn', to: 'them' }, { do: 'play', what: 'give' }, { do: 'show', picture: 'flower', at: 'front' }, { who: 'them', do: 'play', what: 'thanks' }, { do: 'show', picture: 'heart', at: 'above', ms: 1500 }, { do: 'wait', ms: 1200 }] } },
    { says: 'One throws, the other throws back', it: { id: 'snowballs', name: 'Snowballs', with: 'anyone', often: 2, mood: -1, steps: [{ do: 'turn', to: 'them' }, { do: 'throw', picture: 'snowball', at: 'them', count: 2 }, { who: 'them', do: 'play', what: 'snubbed' }, { who: 'them', do: 'throw', picture: 'snowball', at: 'me', count: 3 }, { do: 'play', what: 'slip' }, { do: 'play', what: 'revive' }] } },
    { says: 'They dance, side by side', it: { id: 'dance', name: 'Dance', with: 'anyone', often: 3, mood: 2, steps: [{ do: 'walk', to: 'them' }, { do: 'sound', what: 'disco' }, { do: 'all', steps: [{ do: 'play', what: 'party', times: 4 }, { who: 'them', do: 'play', what: 'party', times: 4 }] }] } },
  ],
}; // prettier-ignore
