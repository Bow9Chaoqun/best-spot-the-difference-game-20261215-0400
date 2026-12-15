// Level catalogue. Scene coordinates are in the shared 560x400 picture space;
// both panels are painted by the same painter, and `diffs` is the single source
// of truth for where picture B departs from picture A (id + click target).
export const SCENE_W = 560;
export const SCENE_H = 400;

export const LEVELS = [
  {
    id: 'harbor',
    name: 'Harbor Morning',
    blurb: 'Gulls, sails and one very smug dock cat.',
    time: 150,
    diffs: [
      { id: 'gull',    x: 452, y: 58,  r: 30, label: 'a gull went missing' },
      { id: 'flag',    x: 252, y: 96,  r: 26, label: 'the lighthouse flag changed colour' },
      { id: 'awning',  x: 337, y: 232, r: 32, label: 'the shop awning was repainted' },
      { id: 'window',  x: 112, y: 188, r: 24, label: 'a window went dark' },
      { id: 'sail',    x: 404, y: 252, r: 34, label: 'the sail turned coral' },
      { id: 'cat',     x: 168, y: 326, r: 28, label: 'the dock cat slipped away' },
      { id: 'buoy',    x: 502, y: 338, r: 26, label: 'the buoy drifted off' },
    ],
  },
  {
    id: 'picnic',
    name: 'Forest Picnic',
    blurb: 'Owl, mushrooms and a blanket with opinions.',
    time: 140,
    diffs: [
      { id: 'owl',       x: 96,  y: 108, r: 30, label: 'the owl left its branch' },
      { id: 'butterfly', x: 448, y: 118, r: 28, label: 'the butterfly changed colour' },
      { id: 'blanket',   x: 282, y: 322, r: 40, label: 'the blanket checks changed colour' },
      { id: 'mushrooms', x: 492, y: 330, r: 30, label: 'one mushroom vanished' },
      { id: 'apples',    x: 196, y: 282, r: 28, label: 'an apple was eaten' },
      { id: 'sunflower', x: 392, y: 252, r: 28, label: 'a sunflower lost its head' },
    ],
  },
  {
    id: 'market',
    name: 'Night Market',
    blurb: 'Lanterns, balloons and a rooftop cat.',
    time: 150,
    diffs: [
      { id: 'roofcat',   x: 128, y: 98,  r: 28, label: 'the rooftop cat is gone' },
      { id: 'lantern',   x: 292, y: 128, r: 28, label: 'one lantern changed colour' },
      { id: 'bulb',      x: 448, y: 104, r: 26, label: 'a string bulb went dark' },
      { id: 'sign',      x: 178, y: 206, r: 30, label: 'the stall sign swapped star for moon' },
      { id: 'hat',       x: 368, y: 216, r: 28, label: 'the vendor lost the feather' },
      { id: 'balloons',  x: 500, y: 206, r: 30, label: 'a balloon floated away' },
      { id: 'jars',      x: 109, y: 306, r: 30, label: 'the pickle jar changed colour' },
    ],
  },
  {
    id: 'cabin',
    name: 'Snow Cabin',
    blurb: 'Woodsmoke, a wreath and a proud snowman.',
    time: 140,
    diffs: [
      { id: 'smoke',   x: 398, y: 64,  r: 30, label: 'a puff of woodsmoke is missing' },
      { id: 'bird',    x: 108, y: 150, r: 26, label: 'the robin flew off' },
      { id: 'wreath',  x: 282, y: 252, r: 28, label: 'the door wreath came down' },
      { id: 'curtain', x: 196, y: 222, r: 26, label: 'the curtains were drawn' },
      { id: 'scarf',   x: 452, y: 262, r: 28, label: 'the snowman changed scarf' },
      { id: 'sled',    x: 128, y: 330, r: 32, label: 'the sled was taken out' },
    ],
  },
  {
    id: 'garden',
    name: 'Garden Tea Party',
    blurb: 'Teapots, bees and a very tidy birdhouse.',
    time: 140,
    diffs: [
      { id: 'birdhouse', x: 470, y: 100, r: 30, label: 'the birdhouse roof was repainted' },
      { id: 'bee',       x: 150, y: 168, r: 26, label: 'the bee buzzed off' },
      { id: 'teapot',    x: 268, y: 248, r: 30, label: 'the teapot changed colour' },
      { id: 'cup',       x: 362, y: 260, r: 26, label: 'an extra cup appeared' },
      { id: 'sunflower', x: 84,  y: 262, r: 30, label: 'a sunflower changed its petals' },
      { id: 'can',       x: 452, y: 338, r: 30, label: 'the watering can moved out' },
    ],
  },
  {
    id: 'camp',
    name: 'Mountain Lake Camp',
    blurb: 'Last light, a campfire and one jumping fish.',
    time: 160,
    diffs: [
      { id: 'moon',     x: 478, y: 62,  r: 30, label: 'the moon changed phase' },
      { id: 'shooting', x: 150, y: 70,  r: 34, label: 'a shooting star streaked by' },
      { id: 'tentflag', x: 150, y: 196, r: 28, label: 'the tent flag changed colour' },
      { id: 'backpack', x: 238, y: 292, r: 28, label: 'the backpack was unpacked' },
      { id: 'marsh',    x: 350, y: 278, r: 30, label: 'the marshmallow stick appeared' },
      { id: 'canoe',    x: 462, y: 360, r: 34, label: 'the canoe was repainted' },
      { id: 'fish',     x: 96,  y: 338, r: 28, label: 'a fish jumped' },
    ],
  },
];

export const TOTAL_DIFFS = LEVELS.reduce((sum, level) => sum + level.diffs.length, 0);
