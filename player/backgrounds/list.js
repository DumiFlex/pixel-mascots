/* Which backgrounds there are, and which of them a mascot stands in front of. No drawing in here: that is index.js. */
/* where each of them is at home */
export const OWN = {
  cobble: 'cave',
  rollo: 'rainforest',
  bruno: 'spring',
  gus: 'pond',
  moby: 'harbour',
  brick: 'site',
  nimbo: 'clouds',
  nook: 'street',
};
/* what they are called, by what is drawn; `room:<id>` is a room */
export const NAMES = {
  cave: 'Lava cave',
  rainforest: 'Rainforest',
  spring: 'Hot spring',
  pond: 'Village pond',
  harbour: 'Harbour',
  site: 'Building site',
  clouds: 'Above the clouds',
  street: 'Evening street',
  room: 'Room',
  meadow: 'Meadow',
  beach: 'Beach',
  city: 'City roof',
  desert: 'Desert',
  woods: 'Magic forest',
  cabin: 'Northern lights',
  seafloor: 'Sea floor',
  moon: 'Moon',
  throne: 'Throne room',
};
export const nameOf = scene => NAMES[scene.split(':')[0]];
/* Trips are for all of them, once somebody paid the fare */
export const TRIPS = [
  { id: 'beach', rarity: 'common' },
  { id: 'city', rarity: 'common' },
  { id: 'desert', rarity: 'uncommon' },
  { id: 'woods', rarity: 'uncommon' },
  { id: 'cabin', rarity: 'rare' },
  { id: 'seafloor', rarity: 'rare' },
  { id: 'moon', rarity: 'epic' },
];
/* And these come with an award (`reward`), like the clothes that do: they can't be had for coins, and store.js keeps them out of
   the list until the award is there */
export const REWARDS = [{ id: 'throne', reward: 'tip' }];
/* what a mascot can choose from: { id: what is saved, scene: what is drawn }. '' is what it starts with */
export const backsOf = pack => {
  const own = !pack.custom && Object.hasOwn(OWN, pack.id);
  return [
    ...(own
      ? [
          { id: '', kind: 'place', scene: OWN[pack.id] },
          { id: 'room', kind: 'room', scene: `room:${pack.id}` },
          { id: 'meadow', kind: 'meadow', scene: 'meadow' },
        ]
      : [{ id: '', kind: 'meadow', scene: 'meadow' }]),
    ...TRIPS.map(t => ({ ...t, kind: 'trip', scene: t.id })),
    ...REWARDS.map(t => ({ ...t, kind: 'reward', scene: t.id })),
  ];
};
