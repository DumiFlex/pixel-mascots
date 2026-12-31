/* What the player needs to know about Noodle the fennec. The drawing is in art.js, the longer secrets are in secrets.js. The format is described in ../README.md. */
const own = PIXEL_MASCOTS.noodle, { kit, COLOURS: FURS, FLOOR: GROUND, OX: LEFT, OY: TOP, FPS: RATE, A: ANIM } = own;
const WARM = ['beanie', 'scarf', 'earmuffs', 'santa', 'duvet', 'reindeer'], LOOKS = own.SLOTS, KIDS = ['sand', 'snow', 'red', 'ash', 'coal'];
Object.assign(own, {
  about: 'Our take on ComfyUI: a fennec who is about to lie down', basedOn: { what: 'ComfyUI, and on the fennec its users are fond of', owner: 'Comfy Org' }, feet: { x: 38 + LEFT, y: GROUND + 1 + TOP }, body: { seat: 5, w: 46, h: 40, over: 8, reach: 30, back: 18 }, turn: 'flip', faces: -1,
  anims: kit.infoOf(), draw: (id, f, o) => kit.frame(id, f, o), intro: kit.introOf, outro: kit.outroOf, undo: true, stands: id => ANIM[id]?.at && 38 - ANIM[id].at[0], fps: id => ANIM[id]?.fps || RATE,
  gaze: { speed: 4, patience: 14 }, // the ears turn to it first, see player/gaze.js
  peeks: .2, // how far his feet stay behind the edge of the page when he looks round the corner, in body widths
  states: {
    idle: ['idle', 'idle', 'doze', 'ears', 'tailrest', 'queue'], quiet: ['quiet', 'roof'], bedtime: ['off'], peek: ['peek'], over: ['over'],
    moment: ['jump', 'drink', 'shake', 'yawn', 'unfinished', 'wire', 'gaveup', 'chase', 'scratch', 'fly', 'plump', 'listen', 'sneeze', 'dig', 'develop', 'stack', 'sunbath', 'shadows', 'skid'], snowy: ['flakes', 'snowfox', 'muff'],
    thinking: ['think', 'pace', 'ponder'], writing: ['work', 'rush', 'scribe', 'boxes'], tool: ['read', 'connect', 'mend', 'sift'], subagents: ['tailrest', 'connect', 'boxes'], calling: ['wave'], thanks: ['proud'], compacting: ['load', 'pack'],
    waiting: ['wave', 'ask', 'knock', 'ring', 'sign'], done: ['party', 'dance', 'proud', 'drop'], failed: ['red', 'sorry', 'dizzy', 'faint', 'tangle', 'bonk'], asleep: ['sleep', 'sit', 'belly', 'chew'], waking: ['wake', 'stretch', 'snooze'], tap: ['hearts', 'nuzzle', 'paw'], tickle: ['tickle', 'hide'],
    hungry: ['hungry', 'tummy', 'plate', 'beg'], full: ['full'], kick: ['shake'], growing: ['grow'], hello: ['greet', 'wave'], coin: ['coin'], meet: ['greet', 'who'], give: ['give'], take: ['take'], drag: ['drag'], shaken: ['shaken'], woozy: ['woozy'], air: ['fall'], land: ['land'],
    music: ['harp'], listen: ['tunes'], nod: ['nod'], mind: ['mind'], types: ['types'], well: ['well'], ready: ['harp-wait'], scared: ['scared'], slip: ['slip'], sing: ['sing'], dine: ['dine'], homage: ['homage'], faint: ['ko'], revive: ['getup'], unmoved: ['barrier'], block: ['barrier'], snubbed: ['spat'], leap: ['leap'], party: ['cheer'], hero: ['hero'],
  },
  glide: [18, 56],
  pace: { id: 'pace', speed: ANIM.pace.speed },
  moves: Object.fromEntries([['walk'], ['run'], ['flee', { hidden: true }], ['carry'], ['sneak'], ['sleepwalk', { level: 2 }], ['skate', { wear: WARM, ice: true }]].map(([k, more]) => [k, { id: k, speed: ANIM[k].speed, ...more }])),
  mishap: { odds: .05, level: 2, play: MISHAP },
  cuts: { play: 'steal-wire', bites: [24, 40, 56], at: [33, 35], word: 'CHOP', tell: 'yawn' },
  pranks: { wiring: 5, pillow: 5, overhear: 4 }, // what he starts with the others, see player/drowsy.js
  insulated: true, // all that fur
  foods: [{ id: 'date', name: 'Date', eat: 'eat' }, { id: 'noodles', name: 'Noodles', eat: 'eat-noodles' }, { id: 'pancake', name: 'Pancakes', eat: 'eat-pancake' }, { id: 'cricket', name: 'Cricket', eat: 'eat-cricket' }, { id: 'melon', name: 'Melon', eat: 'eat-melon' }, { id: 'popcorn', name: 'Popcorn', eat: 'eat-popcorn', rarity: 'common' }, { id: 'pear', name: 'Prickly pear', eat: 'eat-pear', rarity: 'uncommon' }],
  things: [
    { id: 'musicbox', name: 'Music box', use: 'lullaby', quick: true }, { id: 'jigsaw', name: 'Jigsaw piece', use: 'puzzle', quick: true }, { id: 'tome', name: 'Bedtime story', use: 'story', quick: true, says: true }, { id: 'spool', name: 'Spool of wire', use: 'knit', quick: true }, { id: 'bucket', name: 'Bucket of sand', use: 'castle', quick: true }, { id: 'dice', name: 'Lucky number', use: 'seed', quick: true },
    { id: 'harp', name: 'Harp', use: 'harp', quick: true }, { id: 'ball', name: 'Ball', use: 'ball', quick: true }, { id: 'clock', name: 'Alarm clock', use: 'snooze', quick: true }, { id: 'gift', name: 'Present', use: 'party', gives: 'snack' }, { id: 'egg', name: 'An egg', gives: 'friend' },
  ],
  thing: id => kit.crop(l => kit.ITEMS[id](l, 30, 50)),
  /* a thing of his own that stays on the page (player/spot.js) */
  spot: { kind: 'wires', sits: ['sleep', 'plump', 'doze'], leads: ['plump'], unpacks: { in: 'nest', out: 'unnest' }, name: 'A nest of wires', moved: ['Mind the plug.', 'I was nearly asleep.', 'It is still loading.'] },
  games: { hand: 'stays', glad: 'party', bite: [16, 10, 14] }, // when it plays with you, see mascots/README.md
  wish: { act: 'harp', pic: 'harp-10' }, // what only he wishes for
  copies: { 'rollo:rocket': 'steal-rocket', 'bruno:zen': 'steal-zen', 'moby:orchestra': 'steal-orchestra', 'brick:qblock': 'steal-qblock' }, // whose easter egg he has a version of his own of, after he has watched it
  costume: 'hero', // what he wears among the heroes
  wear: [
    { id: 'plain', name: 'Just ears' },
    { id: 'court', name: 'Snoozing Beauty', rarity: 'legendary', reward: 'tip' },
    { id: 'pillow', name: 'Travel pillow', rarity: 'common' }, { id: 'bow', name: 'Bow', rarity: 'common' }, { id: 'bandana', name: 'Bandana', rarity: 'common' }, { id: 'bell', name: 'Bell', rarity: 'common' }, { id: 'phones', name: 'Headphones', rarity: 'common' }, { id: 'ticket', name: 'Number 407', rarity: 'common' }, { id: 'wires', name: 'Wires', rarity: 'uncommon' }, { id: 'scarf', name: 'Scarf', rarity: 'common', season: 'winter' }, { id: 'locket', name: 'Heart locket', rarity: 'uncommon', season: 'valentine' }, { id: 'lei', name: 'Flower chain', rarity: 'uncommon', season: 'summer' },
    { id: 'nightcap', name: 'Nightcap', rarity: 'common' }, { id: 'sleepmask', name: 'Sleep mask', rarity: 'common' }, { id: 'bowl', name: 'Noodle bowl', rarity: 'uncommon' }, { id: 'fez', name: 'Fez', rarity: 'uncommon' }, { id: 'chef', name: 'Chef\'s hat', rarity: 'uncommon' }, { id: 'goggles', name: 'Sand goggles', rarity: 'uncommon' }, { id: 'loader', name: 'Still loading', rarity: 'rare' }, { id: 'crown', name: 'Crown', rarity: 'rare' },
    { id: 'beanie', name: 'Woolly hat', rarity: 'common', season: 'winter' }, { id: 'earmuffs', name: 'Earmuffs, extra large', rarity: 'uncommon', season: 'winter' }, { id: 'santa', name: 'Santa hat', rarity: 'uncommon', season: 'christmas', auto: false }, { id: 'party', name: 'Party hat', rarity: 'common', season: 'newyear' }, { id: 'hearts', name: 'Hearts on springs', rarity: 'uncommon', season: 'valentine' }, { id: 'wreath', name: 'Flowers', rarity: 'uncommon', season: 'spring' },
    { id: 'bunny', name: 'Even more ears', rarity: 'uncommon', season: 'easter' }, { id: 'pith', name: 'Desert hat', rarity: 'uncommon', season: 'summer' }, { id: 'leaf', name: 'A leaf', rarity: 'uncommon', season: 'autumn' }, { id: 'witch', name: 'Witch hat', rarity: 'uncommon', season: 'halloween' },
    { id: 'cake', name: 'Cake with ears', rarity: 'epic', season: 'newyear' }, { id: 'rose', name: 'Rose', rarity: 'epic', season: 'valentine' }, { id: 'sunflower', name: 'Sunflower', rarity: 'epic', season: 'spring' }, { id: 'chick', name: 'Chick', rarity: 'epic', season: 'easter' }, { id: 'cactus', name: 'Cactus', rarity: 'epic', season: 'summer' }, { id: 'scarecrow', name: 'Scarecrow', rarity: 'epic', season: 'autumn' }, { id: 'bat', name: 'Bat, no changes needed', rarity: 'epic', season: 'halloween' }, { id: 'reindeer', name: 'Reindeer', rarity: 'legendary', season: 'christmas' },
    { id: 'duvet', name: 'Not getting up', rarity: 'legendary' }, { id: 'pyjamas', name: 'Pyjamas', rarity: 'epic' }, { id: 'noise', name: 'Step one of twenty', rarity: 'legendary' }, { id: 'node', name: 'A box with wires', rarity: 'legendary' }, { id: 'sushi', name: 'Sushi', rarity: 'epic' }, { id: 'dino', name: 'Dinosaur', rarity: 'epic' }, { id: 'pharaoh', name: 'Pharaoh', rarity: 'legendary' }, { id: 'hero', name: 'The Ears Without Fear', rarity: 'legendary' },
    { id: 'postie', name: 'Star postie', rarity: 'legendary', reward: 'shared' },
  ],
  colours: [{ id: 'sand', name: 'Sand' }, { id: 'snow', name: 'Snow', rarity: 'common' }, { id: 'red', name: 'Red fox', rarity: 'common' }, { id: 'ash', name: 'Ash', rarity: 'common' }, { id: 'coal', name: 'Coal', rarity: 'uncommon' }, { id: 'galaxy', name: 'Galaxy in a bottle', rarity: 'epic' }, { id: 'undecoded', name: 'Not decoded yet', rarity: 'epic' }].map(c => ({ swatch: FURS[c.id].F[1], ...c })),
  hands: { items: kit.ITEMS, rect: kit.rect, at: [-1, -4] }, // what he can carry, how a thing is drawn, and where his grip is from the spot his things are drawn at
  mouth: [16, 15], swim: { id: 'walk', deep: 14, say: 'I fell asleep in the bath again.' },
  watches: { notice: ['ears', 'I heard that.'], warn: ['listen', 'Something is coming!'], ouch: ['scared', 'That was loud.'], blame: ['spat', 'I was asleep.'], gotcha: ['well', 'I heard you coming.'], laugh: ['tickle'] }, // what he does while others are on stage
  onlooker: { wakes: 1.3, nosy: 0.3, shy: 0.5, own: ['yawn', 'doze', 'scratch'] }, // while others are on stage: he watches from where he lies, and nods off
  stages: { mirage: { scene: 'dunes', up: [0, 14], down: [158, 174] }, prince: { scene: 'wheat', up: [0, 14], down: [158, 174] }, signal: { scene: 'dishes', up: [2, 18], down: [158, 174] }, nine: { scene: 'maples', up: [0, 14], down: [158, 174] }, horse: { scene: 'moonland', up: [2, 18], down: [156, 172] }, anubis: { scene: 'temple', up: [0, 14], down: [166, 182] }, telemark: { scene: 'piste', up: [0, 14], down: [158, 174] } }, // the scenes behind his easter eggs, player/staged.js
  crowd: { alarm: 'scared', pin: 'laugh', twin: 'laugh', theremin: 'dance', say: 'laugh', anubis: 'scared', sandman: 'laugh', count: 'laugh', horse: 'laugh', harvest: 'dance' }, // how the others take his easter eggs
  shake: { bits: dress => { const c = FURS[dress?.colour] || FURS.sand; return [c.F[1], c.F[2], '#ffe9b8']; }, after: 'shake' },
  slots: LOOKS,
  dress: (outfit, colour) => ({ outfit, colour }),
  secrets: [
    { id: 'prince', name: 'Tame me', hint: 'A small prince met one like him, and was told a secret' }, { id: 'grapes', name: 'Sour, probably', hint: 'There is an old fable about somebody who couldn\'t reach' }, { id: 'genie', name: 'Three wishes', hint: 'Rub it. He only ever wants one thing' }, { id: 'feather', name: 'It has to be the feather', hint: 'An elephant with ears like that once held one' },
    { id: 'signal', name: 'Is this thing on?', hint: 'In 1977 something was heard for 72 seconds' }, { id: 'mirage', name: 'There was water', hint: 'It gets very hot where he comes from' }, { id: 'harvest', name: 'A good year for it', hint: 'It was on television on the first of April, in 1957' }, { id: 'count', name: 'Count them again', hint: 'Pictures made by a computer used to have this trouble with hands' },
    { id: 'plug', name: 'What was that one for?', hint: 'There is one wire too many. He is quite sure' }, { id: 'armchair', name: 'In the shape of an avocado', hint: 'One of the first things anybody asked a computer to draw' }, { id: 'horse', name: 'A photo of an astronaut', hint: 'On what, though?' }, { id: 'sandman', name: 'You are early', hint: 'Somebody comes by every evening, with a sack' },
    { id: 'dream', name: 'One level down', hint: 'He dreams that he is asleep' }, { id: 'nine', name: 'Nine of them', hint: 'In Japan a fox gets another one every hundred years' }, { id: 'twin', name: 'Two is enough to fly', hint: 'He is somebody\'s best friend, and never as fast' }, { id: 'globe', name: 'Once round, before bed', hint: 'A fox on a ball. You may have seen that before' },
    { id: 'say', name: 'And what do you say?', hint: 'The cow goes moo. Everybody knows that one' }, { id: 'tomb', name: 'A cousin of the family', hint: 'Somebody with the same ears was put away three thousand years ago' }, { id: 'alarm', name: 'Five more minutes', hint: 'It is seven o\'clock' }, { id: 'pin', name: 'You could hear it drop', hint: 'It has to be very, very quiet' },
    { id: 'theremin', name: 'Without touching it', hint: 'It is an instrument, and nobody lays a hand on it' }, { id: 'hourglass', name: 'It is only sand', hint: 'He would be on time, if he weren\'t so comfortable' }, { id: 'anubis', name: 'He sat for that one', hint: 'By the door of a temple there is always somebody lying about' },
    { id: 'wall', name: 'It is louder than it looks', hint: 'Throw him at the side of the window, hard', on: 'wall', play: SCENES.wall }, { id: 'space', name: 'Not a sound', hint: 'Throw him straight up, out of sight', on: 'space', play: SCENES.space },
    { id: 'flake', name: 'It landed on an ear', hint: 'He needs something warm to wear, and a moment', wear: WARM }, { id: 'snowglobe', name: 'A very small winter', hint: 'Something warm to wear. And then somebody shakes it', wear: WARM }, { id: 'telemark', name: 'With both ears', hint: 'Dress him for the snow, and look up', wear: WARM },
    { id: 'spindle', name: 'A hundred years', hint: 'Do not touch the needle', wear: ['court'], reward: 'tip' },
  ],
  achievements: [
    { id: 'noodles-10', name: 'He was named after it', how: 'Feed him noodles 10 times', when: { count: 'feed:noodles', of: 10 } }, { id: 'clock-5', name: 'He will hold it against you', how: 'Give him an alarm clock 5 times', when: { count: 'item:clock', of: 5 } }, { id: 'wires-10', name: 'It was only a wire', how: 'See him catch 10 wires', when: { count: 'anim:wire', of: 10 } }, { id: 'harp-10', name: 'Forty-seven strings', how: 'Have him play the harp 10 times', when: { count: 'anim:harp', of: 10 } },
    { id: 'thrown', name: 'What a noise', how: 'Throw him into the wall and into space', when: { secretsOf: ['wall', 'space'] } }, { id: 'prompts', name: 'Somebody typed it', how: 'See the armchair, the astronaut and the wrong number of ears', when: { secretsOf: ['armchair', 'horse', 'count'] } }, { id: 'hats', name: 'It doesn\'t fit over the ears', how: 'Try on every hat', when: { each: LOOKS.head.map(c => 'wear:' + c) } }, { id: 'furs', name: 'Another seed', how: 'Try on all of his colours', when: { each: Object.keys(FURS).map(c => 'colour:' + c) } },
  ],
  post: ['Here. I kept it warm for you.', 'It is under your pillow. It was under mine.'], // beside a parcel nobody has opened yet (player/post.js)
  sayings: ['I got to page two. It was a very good page two.', 'It is about somebody who can\'t sleep. I don\'t understand it.', 'The best part is the end. So I am told.', 'A quiet book. I could still hear it.', 'I used it as a pillow. Very moving.', 'Everybody lives happily ever after, lying down.'],
  /* the little fennecs */
  little: {
    names: KIDS, w: 28, h: 26, feet: { x: 14, y: 25 }, gap: 22, scale: 1, speed: 24, fps: RATE, total: (i, state) => (state === 'happy' ? 24 : 48),
    draw: (i, state, f, { dir } = {}) => ({ ...kit.picture(28, 26, l => { const air = state === 'jumping', glad = state === 'happy' || state === 'done'; kit.pup(l, 1, 0 - (state === 'happy' ? Math.round(3 * Math.abs(Math.sin(f / 3))) : 0), f, { kind: i % 5, walk: state === 'walking' || air, open: glad && f % 12 < 7, up: glad ? 2 : 0, wag: glad, shut: state === 'resting' && f % 48 > 30 }); if (state === 'working') kit.task(l, i, -9, 0, f); }), flip: dir > 0 }),
  },
});
