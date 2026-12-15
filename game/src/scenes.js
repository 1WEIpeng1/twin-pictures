// scenes.js — the six hand-authored picture pairs. One data model is the
// single source of truth: every object is drawn from this list, and every
// difference names an object id plus how the right-hand picture changes it
// (remove / add / recolor / move / resize). Hit-testing reads the same
// entries, so a marker can never disagree with the drawing.
// Panel space is 560x560 for both pictures.
export const PANEL = 560;
const o = (id, kind, x, y, s, c, extra) => Object.assign({ id, kind, x, y, s, c }, extra || {});

export const LEVELS = [
  {
    name: 'Harbor Dawn', place: 'the little harbor at first light', bg: 'harbor',
    time: 160, hints: 3, par: 75,
    objects: [
      o('sun', 'sun', 468, 78, 1, '#ffb340'),
      o('cloud1', 'cloud', 112, 70, 1, '#ffffff'), o('cloud2', 'cloud', 298, 50, 0.8, '#fdf3e3'),
      o('cloud3', 'cloud', 428, 148, 0.66, '#ffffff'),
      o('bird1', 'bird', 182, 122, 1, '#33526b'), o('bird2', 'bird', 234, 98, 0.85, '#33526b'),
      o('bird3', 'bird', 362, 112, 0.95, '#33526b'),
      o('lighthouse', 'lighthouse', 72, 318, 1, '#d64541'),
      o('house1', 'house', 172, 298, 0.9, '#f2c14e', { roof: '#b5542d' }),
      o('boat1', 'boat', 262, 408, 1, '#d64541'), o('boat2', 'boat', 428, 438, 0.9, '#f6ead2'),
      o('boat3', 'boat', 338, 492, 0.66, '#3e7cb1'),
      o('buoy', 'buoy', 502, 472, 1, '#e4572e'),
      o('crate1', 'crate', 118, 474, 1, '#b07a45'), o('crate2', 'crate', 162, 490, 0.8, '#96653a'),
      o('barrel', 'barrel', 88, 504, 1, '#7c5a36'),
      o('gull', 'gull', 210, 452, 1, '#ffffff'),
      o('lamp', 'lampPost', 516, 330, 1, '#ffd97a'),
      o('flag1', 'flag', 72, 196, 1, '#2a9d8f'),
      o('wave1', 'wave', 250, 528, 1, '#bfe6f2'), o('wave2', 'wave', 420, 522, 0.8, '#bfe6f2'),
      o('wave3', 'wave', 120, 532, 0.7, '#bfe6f2'),
      o('starfish', 'starfish', 300, 536, 1, '#f08a4b'),
    ],
    diffs: [
      { id: 'bird2', type: 'remove', r: 30, label: 'a gull is missing' },
      { id: 'boat1', type: 'recolor', c: '#7b4fa6', r: 44, label: 'the big sail changed colour' },
      { id: 'buoy', type: 'move', x: 452, y: 502, r: 34, label: 'the buoy drifted' },
      { id: 'lighthouse', type: 'recolor', c: '#2a9d8f', r: 46, label: 'the lighthouse stripes changed' },
      { id: 'fish1', type: 'add', r: 34, label: 'a fish jumped', obj: o('fish1', 'fish', 228, 502, 1, '#f2a541') },
    ],
  },
  {
    name: 'Cozy Kitchen', place: 'breakfast before anyone wakes', bg: 'kitchen',
    time: 170, hints: 3, par: 85,
    objects: [
      o('window', 'window', 120, 128, 1, '#bfe0ea'),
      o('curtain', 'curtain', 120, 92, 1, '#c95d63'),
      o('clock', 'clock', 452, 104, 1, '#f6ead2'),
      o('picture', 'picture', 300, 110, 1, '#7fb069'),
      o('shelf', 'shelf', 452, 216, 1, '#8a5a33'),
      o('bottle1', 'bottle', 408, 186, 1, '#5b8e7d'), o('bottle2', 'bottle', 448, 182, 0.9, '#bc4b51'),
      o('bottle3', 'bottle', 488, 188, 1.05, '#e0a458'),
      o('lamp', 'hangLamp', 282, 58, 1, '#ffd97a'),
      o('table', 'table', 282, 392, 1, '#a9713f'),
      o('chair1', 'chair', 150, 402, 1, '#7c5a36'), o('chair2', 'chair', 418, 402, 1, '#7c5a36', { flip: 1 }),
      o('teapot', 'teapot', 252, 330, 1, '#bc4b51'),
      o('cup1', 'cup', 322, 344, 1, '#3e7cb1'), o('cup2', 'cup', 196, 348, 0.9, '#e0a458'),
      o('bowl', 'fruitBowl', 362, 330, 1, '#8a5a33'),
      o('bread', 'bread', 150, 352, 1, '#d9a05b'),
      o('plant', 'plant', 500, 420, 1, '#4c956c'),
      o('cat', 'cat', 96, 468, 1, '#e08a3c'),
      o('rug', 'rug', 282, 498, 1, '#c95d63'),
      o('kettle', 'kettle', 470, 330, 0.9, '#9aa5b1'),
      o('book', 'book', 110, 300, 1, '#5b6abf'),
    ],
    diffs: [
      { id: 'curtain', type: 'recolor', c: '#3e7cb1', r: 42, label: 'the curtain changed colour' },
      { id: 'cup2', type: 'remove', r: 30, label: 'a cup vanished' },
      { id: 'plant', type: 'resize', s: 1.55, r: 44, label: 'the plant grew' },
      { id: 'clock', type: 'move', x: 452, y: 150, r: 40, label: 'the clock slid down' },
      { id: 'teapot', type: 'recolor', c: '#2a9d8f', r: 40, label: 'the teapot changed colour' },
      { id: 'mouse', type: 'add', r: 32, label: 'a mouse sneaked in', obj: o('mouse', 'mouse', 452, 492, 1, '#9aa5b1') },
    ],
  },
  {
    name: 'Garden Party', place: 'a picnic under the apple trees', bg: 'garden',
    time: 180, hints: 3, par: 95,
    objects: [
      o('sun', 'sun', 84, 76, 0.94, '#ffcf4d'),
      o('cloud1', 'cloud', 300, 64, 0.9, '#ffffff'), o('cloud2', 'cloud', 478, 104, 0.7, '#ffffff'),
      o('tree1', 'tree', 92, 300, 1.15, '#4c956c'), o('tree2', 'tree', 478, 292, 1, '#5da271'),
      o('tree3', 'tree', 286, 262, 0.8, '#3f7d52'),
      o('apples', 'apples', 92, 238, 1, '#d64541'),
      o('bench', 'bench', 282, 420, 1, '#8a5a33'),
      o('umbrella', 'umbrella', 150, 386, 1, '#e4572e'),
      o('blanket', 'blanket', 420, 478, 1, '#c95d63'),
      o('basket', 'basket', 392, 452, 1, '#b07a45'),
      o('dog', 'dog', 486, 452, 1, '#c98d54'),
      o('kite', 'kite', 392, 128, 1, '#bc4b51'),
      o('balloon1', 'balloon', 196, 150, 1, '#e4572e'), o('balloon2', 'balloon', 238, 118, 0.9, '#3e7cb1'),
      o('bfly1', 'butterfly', 180, 300, 1, '#7b4fa6'), o('bfly2', 'butterfly', 368, 330, 0.9, '#f2a541'),
      o('bee', 'bee', 330, 210, 1, '#ffcf4d'),
      o('can', 'wateringCan', 108, 478, 1, '#5b8e7d'),
      o('mushroom', 'mushroom', 516, 516, 1, '#d64541'),
      o('birdhouse', 'birdhouse', 478, 196, 0.9, '#e0a458'),
      o('flowers1', 'flowers', 210, 516, 1, '#e86a92'), o('flowers2', 'flowers', 330, 522, 0.9, '#f6ead2'),
      o('fence', 'fence', 282, 352, 1, '#e8dcc3'),
    ],
    diffs: [
      { id: 'apples', type: 'remove', r: 40, label: 'the apples were picked' },
      { id: 'kite', type: 'recolor', c: '#2a9d8f', r: 38, label: 'the kite changed colour' },
      { id: 'dog', type: 'move', x: 430, y: 500, r: 40, label: 'the dog moved to the blanket' },
      { id: 'balloon2', type: 'remove', r: 32, label: 'a balloon floated away' },
      { id: 'umbrella', type: 'recolor', c: '#f2c14e', r: 46, label: 'the umbrella changed colour' },
      { id: 'bfly1', type: 'resize', s: 1.42, r: 34, label: 'a butterfly grew' },
      { id: 'hedgehog', type: 'add', r: 32, label: 'a hedgehog arrived', obj: o('hedgehog', 'hedgehog', 262, 486, 1, '#8a6a4a') },
    ],
  },
  {
    name: 'Orbital Station', place: 'docking day above the blue marble', bg: 'space',
    time: 190, hints: 3, par: 105,
    objects: [
      o('planet', 'planet', 112, 452, 1, '#3e7cb1'),
      o('moon', 'moon', 478, 84, 1, '#e8e4d8'),
      o('rocket', 'rocket', 452, 330, 1, '#e4572e'),
      o('satellite', 'satellite', 140, 130, 1, '#9aa5b1'),
      o('station', 'station', 282, 250, 1, '#cfd8dc'),
      o('astro', 'astronaut', 392, 168, 1, '#f4f6f8'),
      o('comet', 'comet', 330, 84, 1, '#bfe6f2'),
      o('antenna', 'antenna', 282, 150, 1, '#e4572e'),
      o('flag1', 'flag', 214, 196, 0.9, '#f2c14e'),
      o('star1', 'star', 60, 60, 1, '#ffe9a3'), o('star2', 'star', 230, 60, 0.8, '#ffffff'),
      o('star3', 'star', 520, 210, 0.9, '#ffe9a3'), o('star4', 'star', 70, 260, 0.75, '#ffffff'),
      o('star5', 'star', 500, 478, 0.85, '#ffffff'), o('star6', 'star', 300, 470, 0.7, '#ffe9a3'),
      o('pod', 'pod', 150, 330, 0.9, '#5b8e7d'),
      o('crate', 'crate', 352, 420, 0.9, '#7c8a99'),
      o('telescope', 'telescope', 196, 420, 1, '#b5542d'),
      o('ring', 'ringPlanet', 96, 196, 0.8, '#e0a458'),
    ],
    diffs: [
      { id: 'moon', type: 'resize', s: 1.45, r: 42, label: 'the moon loomed larger' },
      { id: 'rocket', type: 'recolor', c: '#2a9d8f', r: 44, label: 'the rocket changed colour' },
      { id: 'star3', type: 'remove', r: 28, label: 'a star blinked out' },
      { id: 'astro', type: 'move', x: 330, y: 200, r: 40, label: 'the astronaut drifted' },
      { id: 'flag1', type: 'recolor', c: '#bc4b51', r: 34, label: 'the flag changed colour' },
      { id: 'comet', type: 'remove', r: 36, label: 'the comet passed' },
      { id: 'pod', type: 'recolor', c: '#e0a458', r: 40, label: 'the pod changed colour' },
      { id: 'ufo', type: 'add', r: 42, label: 'a visitor arrived', obj: o('ufo', 'ufo', 452, 452, 1, '#8fd0c5') },
    ],
  },
  {
    name: 'Night Market', place: 'lanterns, spices and late-night snacks', bg: 'market',
    time: 200, hints: 3, par: 115,
    objects: [
      o('moon', 'moon', 500, 66, 0.8, '#f6ead2'),
      o('stall1', 'stall', 118, 330, 1, '#bc4b51'), o('stall2', 'stall', 300, 330, 1, '#2a9d8f'),
      o('stall3', 'stall', 472, 330, 0.92, '#e0a458'),
      o('lantern1', 'lantern', 80, 150, 1, '#e4572e'), o('lantern2', 'lantern', 180, 118, 0.9, '#f2c14e'),
      o('lantern3', 'lantern', 282, 146, 1, '#e86a92'), o('lantern4', 'lantern', 386, 116, 0.9, '#5b8e7d'),
      o('lantern5', 'lantern', 478, 150, 1, '#bc4b51'),
      o('sign1', 'sign', 118, 222, 1, '#f2c14e'), o('sign2', 'sign', 300, 222, 1, '#f6ead2'),
      o('jars', 'jars', 118, 420, 1, '#e0a458'),
      o('fruit', 'fruitPile', 300, 424, 1, '#e4572e'),
      o('buns', 'buns', 472, 420, 1, '#f0d9b5'),
      o('cat', 'cat', 206, 500, 0.9, '#5a4a42'),
      o('bike', 'bike', 392, 500, 1, '#3e7cb1'),
      o('person1', 'person', 196, 408, 1, '#7b4fa6'), o('person2', 'person', 404, 402, 0.95, '#c95d63'),
      o('stringlights', 'stringLights', 282, 84, 1, '#ffd97a'),
      o('crate', 'crate', 66, 500, 0.9, '#96653a'),
      o('umbrella', 'umbrella', 506, 478, 0.8, '#5b6abf'),
    ],
    diffs: [
      { id: 'lantern3', type: 'recolor', c: '#3e7cb1', r: 34, label: 'a lantern changed colour' },
      { id: 'sign1', type: 'remove', r: 36, label: 'a sign came down' },
      { id: 'cat', type: 'move', x: 150, y: 512, r: 36, label: 'the cat padded off' },
      { id: 'stall2', type: 'recolor', c: '#e4572e', r: 48, label: 'an awning changed colour' },
      { id: 'lantern5', type: 'remove', r: 32, label: 'a lantern went out' },
      { id: 'bike', type: 'recolor', c: '#bc4b51', r: 42, label: 'the bicycle changed colour' },
      { id: 'fruit', type: 'resize', s: 1.4, r: 42, label: 'the fruit pile grew' },
      { id: 'person1', type: 'recolor', c: '#2a9d8f', r: 38, label: 'a coat changed colour' },
      { id: 'owl', type: 'add', r: 30, label: 'an owl is watching', obj: o('owl', 'owl', 60, 262, 1, '#a9713f') },
    ],
  },
  {
    name: 'Winter Cabin', place: 'snow hush and woodsmoke', bg: 'winter',
    time: 210, hints: 3, par: 125,
    objects: [
      o('moon', 'moon', 84, 74, 0.9, '#f6ead2'),
      o('star1', 'star', 220, 60, 0.9, '#ffffff'), o('star2', 'star', 336, 66, 0.8, '#ffe9a3'),
      o('star3', 'star', 500, 52, 0.85, '#ffffff'),
      o('cabin', 'cabin', 282, 330, 1, '#8a5a33'),
      o('smoke', 'smoke', 368, 168, 1, '#dfe6ea'),
      o('pine1', 'pine', 84, 330, 1.15, '#2f5d46'), o('pine2', 'pine', 484, 322, 1.05, '#35704f'),
      o('pine3', 'pine', 168, 280, 0.8, '#2f5d46'), o('pine4', 'pine', 420, 262, 0.75, '#3c7a55'),
      o('snowman', 'snowman', 138, 452, 1, '#ffffff'),
      o('scarf', 'scarf', 138, 420, 1, '#bc4b51'),
      o('sled', 'sled', 420, 486, 1, '#b5542d'),
      o('gift1', 'gift', 330, 500, 1, '#2a9d8f'), o('gift2', 'gift', 376, 514, 0.85, '#e86a92'),
      o('deer', 'deer', 488, 428, 0.95, '#a9713f'),
      o('lantern', 'lampPost', 228, 440, 0.95, '#ffd97a'),
      o('fence', 'fence', 282, 448, 0.9, '#cbb894'),
      o('snowballs', 'snowballs', 196, 516, 1, '#ffffff'),
      o('wreath', 'wreath', 282, 330, 1, '#35704f'),
      o('bird', 'bird', 320, 120, 0.9, '#e8e4d8'),
      o('icicles', 'icicles', 282, 238, 1, '#bfe6f2'),
    ],
    diffs: [
      { id: 'scarf', type: 'recolor', c: '#3e7cb1', r: 34, label: 'the scarf changed colour' },
      { id: 'smoke', type: 'remove', r: 40, label: 'the chimney smoke stopped' },
      { id: 'gift1', type: 'recolor', c: '#e4572e', r: 34, label: 'a gift changed colour' },
      { id: 'deer', type: 'move', x: 438, y: 398, r: 42, label: 'the deer stepped closer' },
      { id: 'star2', type: 'remove', r: 28, label: 'a star hid' },
      { id: 'snowman', type: 'resize', s: 1.3, r: 46, label: 'the snowman grew' },
      { id: 'wreath', type: 'remove', r: 34, label: 'the wreath came down' },
      { id: 'sled', type: 'recolor', c: '#2a9d8f', r: 42, label: 'the sled changed colour' },
      { id: 'bird', type: 'move', x: 380, y: 140, r: 32, label: 'the bird flew on' },
      { id: 'fox', type: 'add', r: 36, label: 'a fox slipped in', obj: o('fox', 'fox', 84, 516, 1, '#e07a3c') },
    ],
  },
];

// The objects as drawn on one side: left is the list itself; right applies
// every difference. Returns fresh copies so rendering never mutates data.
export function sceneObjects(level, side) {
  const byId = new Map(level.objects.map((ob) => [ob.id, Object.assign({}, ob)]));
  if (side === 'R') {
    for (const d of level.diffs) {
      if (d.type === 'remove') byId.delete(d.id);
      else if (d.type === 'add') byId.set(d.id, Object.assign({}, d.obj));
      else {
        const ob = byId.get(d.id);
        if (!ob) continue;
        if (d.type === 'recolor') ob.c = d.c;
        if (d.type === 'move') { ob.x = d.x; ob.y = d.y; }
        if (d.type === 'resize') ob.s = d.s;
      }
    }
  }
  // Preserve authored draw order; added objects draw last (on top).
  const out = [];
  for (const ob of level.objects) if (byId.has(ob.id)) out.push(byId.get(ob.id));
  for (const d of level.diffs) if (d.type === 'add' && byId.has(d.id)) out.push(byId.get(d.id));
  return out;
}

// Every point where a click counts for a difference, in panel space. A moved
// object can be clicked where it was or where it went.
export function diffHitPoints(level, diff) {
  if (diff.type === 'add') return [{ x: diff.obj.x, y: diff.obj.y }];
  const ob = level.objects.find((x) => x.id === diff.id);
  if (!ob) return [];
  if (diff.type === 'move') return [{ x: ob.x, y: ob.y }, { x: diff.x, y: diff.y }];
  return [{ x: ob.x, y: ob.y }];
}

export function validateLevels() {
  const problems = [];
  LEVELS.forEach((level, i) => {
    const ids = new Set();
    for (const ob of level.objects) {
      if (ids.has(ob.id)) problems.push(`level ${i} duplicate object ${ob.id}`);
      ids.add(ob.id);
      if (ob.x < 0 || ob.x > PANEL || ob.y < 0 || ob.y > PANEL) problems.push(`level ${i} ${ob.id} off panel`);
    }
    const diffIds = new Set();
    for (const d of level.diffs) {
      if (diffIds.has(d.id)) problems.push(`level ${i} duplicate diff ${d.id}`);
      diffIds.add(d.id);
      if (d.type !== 'add' && !ids.has(d.id)) problems.push(`level ${i} diff ${d.id} has no object`);
      if (d.type === 'add' && ids.has(d.id)) problems.push(`level ${i} add ${d.id} already exists`);
      if (!(d.r >= 24 && d.r <= 56)) problems.push(`level ${i} diff ${d.id} radius ${d.r}`);
      if (!diffHitPoints(level, d).length) problems.push(`level ${i} diff ${d.id} has no hit point`);
    }
    const left = sceneObjects(level, 'L').length;
    const right = sceneObjects(level, 'R').length;
    const removes = level.diffs.filter((d) => d.type === 'remove').length;
    const adds = level.diffs.filter((d) => d.type === 'add').length;
    if (left !== level.objects.length) problems.push(`level ${i} left count`);
    if (right !== left - removes + adds) problems.push(`level ${i} right count ${right}`);
  });
  return problems;
}
