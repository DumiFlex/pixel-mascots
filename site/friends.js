/* What each mascot's page says and does. The page itself is friend.js and works the same for all of them. */
import { setup as knock } from './columns.js?v=137';

export const FRIENDS = {
  cobble: {
    setup: knock,
    part: { moonride: 'moon', 'fish-bite': 'fishing', 'fish-show': 'fishing', 'fish-robbed': 'fishing' },
    after: { stone: 'charge' },
    hello: 'Hello! What are we running today?',
    helpers: 'The pebble crew is on it',
    answers: [
      'Basalt is what lava becomes when it cools down quickly. I am still working on the cooling part.',
      'I looked it up, thought about it twice, and set fire to only one scroll.',
      'Here is your answer. The hat helped.',
      'Done! I kept all four sparks in the air this time.',
      'It was under a rock. So was I.',
    ],
    oops: 'Something went wrong. My fire went out.',
  },
  rollo: {
    branch: true,
    /* pieces of something you can ask him for */
    part: { 'fish-catch': 'fish', 'fish-boot': 'fish', 'fish-huff': 'fish', 'fish-show': 'fish', 'fish-robbed': 'fish' },
    hello: 'Hello! What are we rolling today?',
    helpers: 'Asking the little ones',
    answers: [
      'I looked at it with one eye, and at the other half with the other.',
      'Done. I changed colour twice, which is a good sign.',
      'It was hiding in plain sight. I respect that.',
      'Rolled it a few times. This is the best one.',
      'All finished. My tail did most of the work.',
    ],
  },
  bruno: {
    part: { swim: 'flood', float: 'flood' },
    hello: 'Oh, hello. Come in, the water is warm.',
    helpers: 'Giving the little ones a lift',
    answers: [
      'Done. I did not hurry, and it still got done.',
      'The bird typed it. I supervised, lying down.',
      'I sat with the problem until it went away.',
      'It works. Would you like a yuzu?',
      'All finished. Nobody had to get up.',
    ],
  },
  gus: {
    part: { fly: 'lap', glide: 'lap', splat: 'pane' },
    hello: 'Honk. State your business.',
    helpers: 'Shouting for the goslings',
    answers: [
      'Honk. (It is done.)',
      'I fixed it. I also took a shoe. The two are not connected.',
      'Found it at the bottom of the pond, where I put it.',
      'Finished. You owe me bread.',
      'It was broken when I got here. Now it is broken differently. Better, I mean.',
    ],
  },
  moby: {
    hello: 'Hello. Have you lost something? I may have eaten it.',
    helpers: 'Calling the pod',
    answers: [
      'I looked into it, deeply. It is deep.',
      'Done. I found it next to a shoe and a small boat.',
      'Finished. I held my breath the whole time.',
      'It works. I would celebrate, but the ceiling gets wet.',
      'Solved. If anything is missing, ask me again tomorrow.',
    ],
  },
  brick: {
    hello: 'Hello. I am a brick. That is most of it.',
    helpers: 'Calling the small blocks',
    answers: [
      'Done. I put it down where it belongs, and it is straight.',
      'I built it. Then I leaned on it. It holds.',
      'One brick after another. That was the whole trick.',
      'It was crooked. It is not crooked now.',
      'Finished. If it falls over, it was not me. If it stands, it was.',
    ],
  },
  nimbo: {
    hello: 'Hello. Everything you own is in me. No pressure.',
    helpers: 'Splitting into smaller clouds',
    answers: [
      'Done, with a chance of light bugs towards the evening.',
      'I ran it. On whose computer is a long story.',
      'Uploaded. It is up here with me now.',
      'It works. I turned it off and on again, and then it was scared of me.',
      'All clear. Fifteen degrees, and no errors from the west.',
    ],
  },
  nook: {
    hello: 'Hello. Come in, if you fit.',
    helpers: 'Asking the neighbours',
    answers: [
      'Done. It was in the cellar the whole time.',
      'I had it here somewhere. Yes. Here.',
      'Finished. I moved one wall, you will not notice.',
      'It works. Please wipe your feet before you try it.',
      'Solved. The door is open, so you can look for yourself.',
    ],
  },
  dunk: {
    hello: 'Good day. I hope I am not in the way?',
    helpers: 'Asking the ducklings, politely',
    answers: [
      'Done. No, no, it was a pleasure.',
      'It is fixed. I also gave back a shoe. It was yours, I believe.',
      'All finished. I took the liberty of tidying up behind me.',
      'There you are. If it breaks again, it was my cousin.',
      'I beg your pardon, that took a while. There was a queue, and I let everybody go first.',
    ],
  },
  mop: {
    hello: 'Hello! Lovely to see you. You are over there, are you not?',
    helpers: 'Asking the small ones what it looks like',
    answers: [
      'Done. I had a good look at it, and it looks brown and woolly.',
      'It is fixed. I walked into it three times, so I know it well.',
      'All finished. I did it here at home, nobody else has seen it. Nor have I.',
      'Found it! It was right in front of me. Everything is.',
      'That is that. Whoever you are: you are welcome, Carl.',
    ],
  },
  lump: {
    hello: 'You may come closer. Bring the good tin.',
    helpers: 'Ringing for the staff',
    answers: [
      'Done. I supervised.',
      'It is finished. The mice send their regards, and a bill.',
      'I had somebody look into it. They are lying down now, and so am I.',
      'It works. I lay on it for a while, and that helped.',
      'There. Three of us worked very hard, and I was the fourth.',
    ],
  },
  noodle: {
    hello: 'I heard you coming. Hello.',
    helpers: 'Asking the little ones, quietly',
    answers: [
      'Done. I had a nap in the middle. You did not notice.',
      'It works. It was a wire. It wriggled, so I caught it.',
      'Finished. All red now. No, wait. All green.',
      'Found it. I could hear it from here.',
      'Ready. It took four hundred and seven tries, but I was lying down.',
    ],
  },
};
