// Scene painters. Each level is drawn by ONE function for both pictures;
// `alt(id)` is true only in picture B at a declared difference, so the two
// panels are identical everywhere else by construction. All art is vector
// shapes painted in code — no images, fonts or network assets.
import { SCENE_W, SCENE_H } from './levels.js';

function sky(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, SCENE_H);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, SCENE_W, SCENE_H);
}
function circle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}
function ellipse(ctx, x, y, rx, ry, color, rot = 0) {
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); ctx.fill();
}
function rect(ctx, x, y, w, h, color) { ctx.fillStyle = color; ctx.fillRect(x, y, w, h); }
function rrect(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill();
}
function poly(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath(); ctx.fill();
}
function line(ctx, x1, y1, x2, y2, color, width = 2) {
  ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}
function cloud(ctx, x, y, s, color = 'rgba(255,255,255,.92)') {
  ellipse(ctx, x, y, 34 * s, 15 * s, color);
  ellipse(ctx, x - 24 * s, y + 5 * s, 24 * s, 11 * s, color);
  ellipse(ctx, x + 26 * s, y + 5 * s, 26 * s, 12 * s, color);
  ellipse(ctx, x + 2 * s, y - 9 * s, 22 * s, 13 * s, color);
}
function gull(ctx, x, y, s, color = '#33566b') {
  ctx.strokeStyle = color; ctx.lineWidth = 2.4 * s; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 13 * s, y);
  ctx.quadraticCurveTo(x - 5 * s, y - 8 * s, x, y);
  ctx.quadraticCurveTo(x + 5 * s, y - 8 * s, x + 13 * s, y);
  ctx.stroke();
}
function pine(ctx, x, y, h, dark = '#1d5c46', light = '#2a7d5c', snow = false) {
  rect(ctx, x - 3, y - h * 0.14, 6, h * 0.16, '#6b4632');
  for (let i = 0; i < 3; i++) {
    const w = h * (0.42 - i * 0.1), top = y - h * (0.32 + i * 0.26);
    poly(ctx, [[x - w / 2, top + h * 0.3], [x + w / 2, top + h * 0.3], [x, top]], i % 2 ? light : dark);
    if (snow) poly(ctx, [[x - w * 0.22, top + h * 0.16], [x + w * 0.22, top + h * 0.16], [x, top]], 'rgba(255,255,255,.9)');
  }
}
function roundTree(ctx, x, y, r, trunkH = 44, greens = ['#2e7d4f', '#3d995f', '#57b877']) {
  rect(ctx, x - 5, y - trunkH, 10, trunkH, '#7a5238');
  line(ctx, x, y - trunkH + 8, x - r * 0.55, y - trunkH - r * 0.4, '#7a5238', 6);
  line(ctx, x, y - trunkH + 4, x + r * 0.6, y - trunkH - r * 0.45, '#7a5238', 6);
  const cy = y - trunkH - r * 0.55;
  circle(ctx, x - r * 0.55, cy + r * 0.25, r * 0.62, greens[0]);
  circle(ctx, x + r * 0.55, cy + r * 0.25, r * 0.62, greens[0]);
  circle(ctx, x, cy, r * 0.85, greens[1]);
  circle(ctx, x - r * 0.3, cy - r * 0.3, r * 0.45, greens[2]);
  circle(ctx, x + r * 0.38, cy - r * 0.22, r * 0.4, greens[2]);
  return cy;
}
function flower(ctx, x, y, petal, center = '#ffd166', s = 1) {
  line(ctx, x, y, x, y - 12 * s, '#2e7d4f', 2.2 * s);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    circle(ctx, x + Math.cos(a) * 5.5 * s, y - 14 * s + Math.sin(a) * 5.5 * s, 4.6 * s, petal);
  }
  circle(ctx, x, y - 14 * s, 3.6 * s, center);
}
function star(ctx, x, y, r, color = '#ffe9a8') {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? r * 0.45 : r;
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath(); ctx.fill();
}
function cat(ctx, x, y, s, body = '#3b3b4f', belly = '#f4f1ea') {
  ellipse(ctx, x, y, 15 * s, 11 * s, body);                       // haunch
  circle(ctx, x + 11 * s, y - 12 * s, 9 * s, body);               // head
  poly(ctx, [[x + 4 * s, y - 18 * s], [x + 8 * s, y - 27 * s], [x + 12 * s, y - 18 * s]], body);
  poly(ctx, [[x + 13 * s, y - 18 * s], [x + 18 * s, y - 26 * s], [x + 20 * s, y - 16 * s]], body);
  ellipse(ctx, x + 9 * s, y - 1 * s, 5.5 * s, 6.5 * s, belly);    // chest
  ctx.strokeStyle = body; ctx.lineWidth = 4.5 * s; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 13 * s, y + 4 * s);
  ctx.quadraticCurveTo(x - 26 * s, y - 2 * s, x - 22 * s, y - 16 * s); ctx.stroke(); // tail
  circle(ctx, x + 14 * s, y - 13 * s, 1.7 * s, '#ffd166');       // eye
}
function lampPost(ctx, x, y, h, glow = 'rgba(255,209,102,.28)') {
  rect(ctx, x - 2.5, y - h, 5, h, '#274156');
  circle(ctx, x, y - h - 8, 17, glow);
  circle(ctx, x, y - h - 8, 8, '#ffd166');
  poly(ctx, [[x - 11, y - h - 14], [x + 11, y - h - 14], [x, y - h - 26]], '#274156');
}
function waveRow(ctx, y, color, amp = 3, step = 46, offset = 0) {
  ctx.strokeStyle = color; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  for (let x = -10 + offset; x < SCENE_W + 10; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + step * 0.25, y - amp, x + step * 0.5, y);
    ctx.quadraticCurveTo(x + step * 0.75, y + amp, x + step, y);
    ctx.stroke();
  }
}

// ---------- Level 1: Harbor Morning ----------
function paintHarbor(ctx, alt) {
  sky(ctx, [[0, '#8fd0ee'], [0.45, '#cdeffb'], [0.72, '#ffe8c2'], [1, '#ffd9a0']]);
  circle(ctx, 84, 66, 30, '#ffd166');
  circle(ctx, 84, 66, 42, 'rgba(255,209,102,.3)');
  cloud(ctx, 190, 56, 0.9); cloud(ctx, 356, 40, 0.7); cloud(ctx, 508, 92, 0.8);
  gull(ctx, 300, 84, 1); gull(ctx, 356, 66, 0.8);
  if (!alt('gull')) gull(ctx, 452, 58, 1.05);
  gull(ctx, 492, 128, 0.7);
  // distant headland + sea
  poly(ctx, [[0, 236], [120, 196], [260, 226], [420, 200], [560, 232], [560, 400], [0, 400]], '#7fb6c9');
  rect(ctx, 0, 252, SCENE_W, 148, '#2a9dB8'.toLowerCase());
  const sea = ctx.createLinearGradient(0, 252, 0, 400);
  sea.addColorStop(0, '#35b5c9'); sea.addColorStop(1, '#177e9c');
  ctx.fillStyle = sea; ctx.fillRect(0, 252, SCENE_W, 148);
  waveRow(ctx, 286, 'rgba(255,255,255,.5)', 3, 52, 6);
  waveRow(ctx, 330, 'rgba(255,255,255,.4)', 3, 62, 26);
  waveRow(ctx, 368, 'rgba(255,255,255,.35)', 3, 72, 12);
  ellipse(ctx, 90, 300, 46, 6, 'rgba(255,209,102,.45)'); // sun glitter
  ellipse(ctx, 96, 326, 34, 5, 'rgba(255,209,102,.35)');
  // quay
  rect(ctx, 0, 238, 372, 26, '#c9a87c');
  rect(ctx, 0, 238, 372, 6, '#e3c491');
  for (let x = 8; x < 372; x += 30) line(ctx, x, 244, x, 262, 'rgba(120,84,50,.45)', 2);
  // harbor houses
  const house = (x, w, h, wall, roof) => {
    rect(ctx, x, 240 - h, w, h, wall);
    poly(ctx, [[x - 6, 240 - h], [x + w + 6, 240 - h], [x + w / 2, 240 - h - 26]], roof);
  };
  house(24, 74, 78, '#fdf3e3', '#d95d5d');
  house(104, 66, 62, '#ffe3ec', '#7a5ea8');
  house(282, 84, 70, '#e8f6ff', '#2a7d8c');
  // windows; the diff window is on the pink house
  const win = (x, y, lit) => { rrect(ctx, x, y, 16, 20, 3, lit ? '#ffd166' : '#33566b'); line(ctx, x + 8, y, x + 8, y + 20, '#fdf3e3', 2); };
  win(40, 186, true); win(66, 186, false); win(52, 214, false);
  win(104, 178, !alt('window')); win(138, 178, true); win(122, 206, false);
  win(296, 196, false); win(344, 196, true);
  rrect(ctx, 52, 216, 18, 24, 4, '#8a5a3b'); // door
  // shop awning over the blue house front
  const awning = alt('awning') ? ['#3a86ff', '#ffffff'] : ['#ef476f', '#ffffff'];
  for (let i = 0; i < 6; i++) {
    poly(ctx, [[300 + i * 13, 224], [313 + i * 13, 224], [309 + i * 13, 240], [296 + i * 13, 240]], awning[i % 2]);
  }
  // lighthouse
  poly(ctx, [[228, 240], [236, 148], [262, 148], [270, 240]], '#ffffff');
  poly(ctx, [[232, 204], [266, 204], [268, 228], [230, 228]], '#ef476f');
  poly(ctx, [[235, 166], [263, 166], [264, 184], [234, 184]], '#ef476f');
  rect(ctx, 234, 128, 30, 22, '#33566b');
  circle(ctx, 249, 139, 7, '#ffd166');
  poly(ctx, [[230, 128], [268, 128], [249, 108]], '#33566b');
  line(ctx, 249, 108, 249, 84, '#33566b', 3);
  poly(ctx, [[249, 84], [249, 100], [272, 92]], alt('flag') ? '#12b5a5' : '#ef476f');
  rrect(ctx, 242, 214, 14, 26, 6, '#33566b');
  lampPost(ctx, 196, 244, 52, 'rgba(255,209,102,.16)');
  // crates, barrels, rope on the quay
  rrect(ctx, 140, 216, 26, 24, 3, '#b07d4f'); line(ctx, 140, 216, 166, 240, '#8a5a3b', 3); line(ctx, 166, 216, 140, 240, '#8a5a3b', 3);
  rrect(ctx, 170, 222, 22, 18, 3, '#c98f5a');
  ellipse(ctx, 322, 252, 12, 5, '#8a5a3b'); rrect(ctx, 310, 230, 24, 22, 6, '#a06a42');
  // dock planks into the water
  poly(ctx, [[96, 264], [250, 264], [286, 352], [60, 352]], '#a97c50');
  for (let i = 0; i < 6; i++) line(ctx, 84 + i * 4, 282 + i * 13, 262 - i * 2, 282 + i * 13, 'rgba(90,58,32,.5)', 2.5);
  rect(ctx, 78, 300, 8, 44, '#7a5238'); rect(ctx, 252, 300, 8, 44, '#7a5238');
  if (!alt('cat')) cat(ctx, 168, 330, 1.05);
  // sailboat (the sail is a difference)
  line(ctx, 404, 196, 404, 292, '#6b4632', 4);
  poly(ctx, [[410, 204], [410, 282], [458, 282]], alt('sail') ? '#ff8c69' : '#ffffff');
  poly(ctx, [[398, 216], [398, 282], [362, 282]], '#ffe8c2');
  if (!alt('sail')) line(ctx, 410, 240, 436, 240, '#ef476f', 5);
  poly(ctx, [[356, 292], [466, 292], [446, 316], [374, 316]], '#d95d5d');
  rect(ctx, 356, 292, 110, 7, '#a63d3d');
  ellipse(ctx, 410, 324, 58, 6, 'rgba(255,255,255,.35)');
  // little rowboat
  poly(ctx, [[452, 352], [528, 352], [512, 370], [466, 370]], '#2a7d8c');
  line(ctx, 486, 350, 470, 332, '#8a5a3b', 4);
  // buoy
  if (!alt('buoy')) {
    poly(ctx, [[490, 344], [514, 344], [502, 316]], '#ef476f');
    rect(ctx, 493, 332, 18, 7, '#ffffff');
    circle(ctx, 502, 312, 5, '#ffd166');
    ellipse(ctx, 502, 348, 20, 4, 'rgba(255,255,255,.4)');
  }
}

// ---------- Level 2: Forest Picnic ----------
function paintPicnic(ctx, alt) {
  sky(ctx, [[0, '#aee3f5'], [0.5, '#e6f9e8'], [1, '#fdf6d8']]);
  circle(ctx, 500, 58, 26, '#ffd166'); circle(ctx, 500, 58, 38, 'rgba(255,209,102,.3)');
  cloud(ctx, 130, 48, 0.8); cloud(ctx, 330, 36, 0.65);
  // far treeline
  for (const [x, h] of [[30, 120], [86, 150], [150, 118], [420, 132], [486, 156], [540, 118]]) {
    pine(ctx, x, 252, h, '#2a7d5c', '#3d995f');
  }
  rect(ctx, 0, 240, SCENE_W, 160, '#79c26a');
  const grass = ctx.createLinearGradient(0, 240, 0, 400);
  grass.addColorStop(0, '#8fd07c'); grass.addColorStop(1, '#5da653');
  ctx.fillStyle = grass; ctx.fillRect(0, 240, SCENE_W, 160);
  ellipse(ctx, 280, 356, 240, 42, 'rgba(255,255,220,.35)'); // sunny clearing
  // big shade trees
  roundTree(ctx, 96, 268, 62, 74);
  roundTree(ctx, 478, 262, 56, 66, ['#256b45', '#33855a', '#4da873']);
  roundTree(ctx, 250, 246, 40, 48);
  // owl on the left tree branch
  if (!alt('owl')) {
    ellipse(ctx, 96, 116, 15, 19, '#8a5a3b');
    ellipse(ctx, 96, 122, 10, 13, '#e8cfa8');
    circle(ctx, 90, 104, 6.5, '#ffffff'); circle(ctx, 102, 104, 6.5, '#ffffff');
    circle(ctx, 90, 104, 3, '#22303c'); circle(ctx, 102, 104, 3, '#22303c');
    poly(ctx, [[93, 110], [99, 110], [96, 115]], '#ffb703');
    poly(ctx, [[84, 92], [88, 82], [93, 91]], '#8a5a3b');
    poly(ctx, [[99, 91], [104, 82], [108, 92]], '#8a5a3b');
  }
  // butterfly (colour difference)
  const wing = alt('butterfly') ? '#9b5de5' : '#ff9f1c';
  ellipse(ctx, 436, 112, 13, 9, wing, -0.6);
  ellipse(ctx, 460, 112, 13, 9, wing, 0.6);
  ellipse(ctx, 438, 126, 10, 7, wing, 0.5);
  ellipse(ctx, 458, 126, 10, 7, wing, -0.5);
  ellipse(ctx, 448, 119, 3.4, 11, '#3b3b4f');
  line(ctx, 448, 108, 440, 98, '#3b3b4f', 2); line(ctx, 448, 108, 456, 98, '#3b3b4f', 2);
  // bushes + flowers
  for (const [x, y, r] of [[36, 330, 30], [524, 318, 34], [404, 282, 24], [158, 300, 22]]) {
    circle(ctx, x - r * 0.5, y, r * 0.65, '#2e7d4f');
    circle(ctx, x + r * 0.5, y, r * 0.65, '#2e7d4f');
    circle(ctx, x, y - r * 0.35, r * 0.75, '#3d995f');
  }
  const petals = ['#ef476f', '#ffd166', '#ffffff', '#ff9f1c', '#f78cbf'];
  [[58, 368], [118, 382], [452, 374], [520, 360], [366, 386], [206, 388], [30, 300], [536, 282]]
    .forEach(([x, y], i) => flower(ctx, x, y, petals[i % petals.length], '#fff3b0', 1.05));
  // sunflowers; one head is a difference
  const sunflower = (x, y, head) => {
    line(ctx, x, y, x, y - 44, '#2e7d4f', 4);
    ellipse(ctx, x - 10, y - 24, 11, 5, '#3d995f', -0.6);
    if (head) {
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        ellipse(ctx, x + Math.cos(a) * 13, y - 52 + Math.sin(a) * 13, 8, 4.5, '#ffb703', a);
      }
      circle(ctx, x, y - 52, 10, '#7a4a21');
      circle(ctx, x - 3, y - 55, 2, '#5d3717'); circle(ctx, x + 4, y - 50, 2, '#5d3717');
    }
  };
  sunflower(392, 306, !alt('sunflower'));
  sunflower(428, 316, true);
  // picnic blanket (check colour difference)
  const check = alt('blanket') ? '#3a86ff' : '#ef476f';
  poly(ctx, [[196, 306], [368, 306], [392, 362], [172, 362]], '#ffffff');
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(196, 306); ctx.lineTo(368, 306); ctx.lineTo(392, 362); ctx.lineTo(172, 362);
  ctx.closePath(); ctx.clip();
  for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) {
    if ((i + j) % 2 === 0) rect(ctx, 172 + i * 28, 302 + j * 21, 28, 21, check);
  }
  ctx.restore();
  poly(ctx, [[196, 306], [368, 306], [392, 362], [172, 362]], 'rgba(0,0,0,0)');
  // basket + apples (one apple eaten in B)
  rrect(ctx, 176, 284, 44, 30, 6, '#b07d4f');
  rect(ctx, 176, 284, 44, 9, '#8a5a3b');
  ctx.strokeStyle = '#8a5a3b'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(198, 286, 17, Math.PI, 0); ctx.stroke();
  const apple = (x, y) => { circle(ctx, x, y, 8, '#e63946'); line(ctx, x, y - 7, x + 3, y - 13, '#5d3717', 2.4); ellipse(ctx, x + 7, y - 11, 5, 2.6, '#3d995f', -0.5); };
  apple(240, 330); apple(262, 338);
  if (!alt('apples')) apple(196, 276);
  // plates, cake, lemonade
  ellipse(ctx, 308, 330, 20, 8, '#ffffff'); ellipse(ctx, 308, 328, 14, 5.5, '#ffe3ec');
  poly(ctx, [[296, 326], [320, 326], [308, 308]], '#f78cbf');
  circle(ctx, 308, 307, 5, '#e63946');
  ellipse(ctx, 344, 344, 17, 7, '#ffffff');
  circle(ctx, 338, 340, 6, '#ffd166'); circle(ctx, 350, 341, 6, '#ff9f1c');
  rrect(ctx, 282, 292, 15, 26, 4, 'rgba(255,240,170,.9)');
  rect(ctx, 282, 302, 15, 16, '#ffd166');
  line(ctx, 294, 292, 302, 278, '#ef476f', 3.4);
  // rabbit watching from the grass
  ellipse(ctx, 470, 352, 17, 12, '#e8e4da');
  circle(ctx, 486, 342, 10, '#f4f1ea');
  ellipse(ctx, 482, 322, 4.5, 13, '#f4f1ea', -0.18);
  ellipse(ctx, 491, 322, 4.5, 13, '#f4f1ea', 0.18);
  ellipse(ctx, 482, 324, 2, 8, '#f7b6c8', -0.18);
  circle(ctx, 489, 341, 1.8, '#22303c');
  circle(ctx, 455, 348, 6, '#ffffff');
  // mushrooms (count difference)
  const mushroom = (x, y, s) => {
    rrect(ctx, x - 4 * s, y - 12 * s, 8 * s, 13 * s, 3 * s, '#fdf3e3');
    ctx.fillStyle = '#e63946';
    ctx.beginPath(); ctx.arc(x, y - 11 * s, 12 * s, Math.PI, 0); ctx.fill();
    circle(ctx, x - 5 * s, y - 16 * s, 2.4 * s, '#ffffff');
    circle(ctx, x + 4 * s, y - 19 * s, 2 * s, '#ffffff');
  };
  mushroom(474, 344, 1);
  mushroom(512, 350, 0.8);
  if (!alt('mushrooms')) mushroom(492, 336, 1.15);
}

// ---------- Level 3: Night Market ----------
function paintMarket(ctx, alt) {
  sky(ctx, [[0, '#141b3d'], [0.55, '#2b2a5e'], [1, '#4a3566']]);
  circle(ctx, 506, 52, 22, '#fdf6d8');
  circle(ctx, 496, 46, 19, '#1d2150');
  const starsAt = [[40, 40], [110, 66], [200, 34], [268, 58], [348, 30], [420, 66], [70, 118], [470, 118], [310, 92]];
  for (const [x, y] of starsAt) star(ctx, x, y, 4.5, 'rgba(255,233,168,.9)');
  // rooftops silhouette
  poly(ctx, [[0, 168], [70, 118], [150, 168], [150, 400], [0, 400]], '#23204a');
  poly(ctx, [[410, 400], [410, 176], [488, 128], [560, 176], [560, 400]], '#262254');
  rect(ctx, 150, 196, 260, 204, '#2e2a63');
  for (const [x, y] of [[36, 206], [92, 240], [448, 214], [506, 252], [196, 226], [330, 220]]) {
    rrect(ctx, x, y, 18, 24, 3, 'rgba(255,209,102,.85)');
  }
  if (!alt('roofcat')) cat(ctx, 122, 104, 0.95, '#17142f', '#2e2a63');
  // string lights across the street (one bulb dark in B)
  const stringLights = (x1, y1, x2, y2, sag, darkIndex = -1) => {
    ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2); ctx.stroke();
    const colors = ['#ffd166', '#ef476f', '#7ee8d8', '#ff9f1c', '#f78cbf'];
    for (let i = 1; i < 9; i++) {
      const t = i / 9;
      const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
      const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
      if (i === darkIndex) { circle(ctx, x, y + 7, 5, '#3a3766'); continue; }
      circle(ctx, x, y + 7, 11, 'rgba(255,209,102,.22)');
      circle(ctx, x, y + 7, 5, colors[i % colors.length]);
    }
  };
  stringLights(6, 84, 300, 70, 44);
  stringLights(300, 70, 554, 88, 40, alt('bulb') ? 5 : -1);
  // hanging paper lanterns (one colour difference)
  const lantern = (x, y, color, s = 1) => {
    line(ctx, x, y - 34 * s, x, y - 16 * s, 'rgba(255,255,255,.6)', 2);
    circle(ctx, x, y, 24 * s, 'rgba(255,180,84,.2)');
    ellipse(ctx, x, y, 17 * s, 15 * s, color);
    ctx.strokeStyle = 'rgba(0,0,0,.18)'; ctx.lineWidth = 1.6;
    for (const dx of [-9, 0, 9]) {
      ctx.beginPath(); ctx.ellipse(x + dx * s, y, 5 * s, 15 * s, 0, 0, Math.PI * 2); ctx.stroke();
    }
    rect(ctx, x - 6 * s, y - 18 * s, 12 * s, 5 * s, '#8a5a3b');
    line(ctx, x, y + 15 * s, x, y + 26 * s, '#ffd166', 2.6);
  };
  lantern(212, 128, '#ef476f');
  lantern(292, 128, alt('lantern') ? '#12b5a5' : '#ffb703', 1.12);
  lantern(372, 128, '#f78cbf');
  // ground
  rect(ctx, 0, 344, SCENE_W, 56, '#3a2f5e');
  ellipse(ctx, 280, 372, 260, 26, 'rgba(255,209,102,.14)');
  for (let x = 10; x < 560; x += 44) line(ctx, x, 352, x + 22, 352, 'rgba(255,255,255,.14)', 3);
  // left stall with sign (star/moon difference)
  const stall = (x, awningA, awningB) => {
    rect(ctx, x, 252, 8, 96, '#6b4632'); rect(ctx, x + 128, 252, 8, 96, '#6b4632');
    rrect(ctx, x - 6, 318, 148, 14, 4, '#8a5a3b');
    rect(ctx, x - 2, 332, 140, 18, '#6b4632');
    for (let i = 0; i < 7; i++) {
      poly(ctx, [[x - 10 + i * 22, 252], [x + 12 + i * 22, 252], [x + 6 + i * 22, 224], [x - 16 + i * 22, 224]], i % 2 ? awningA : awningB);
    }
  };
  stall(56, '#ef476f', '#fdf3e3');
  stall(300, '#12b5a5', '#fdf3e3');
  rrect(ctx, 146, 184, 64, 44, 8, '#fdf3e3');
  rect(ctx, 146, 184, 64, 10, '#ffb703');
  if (alt('sign')) {
    circle(ctx, 178, 210, 12, '#3a86ff');
    circle(ctx, 184, 206, 10, '#fdf3e3');
  } else {
    star(ctx, 178, 210, 14, '#ffb703');
  }
  line(ctx, 160, 184, 156, 168, 'rgba(255,255,255,.6)', 2);
  line(ctx, 196, 184, 200, 168, 'rgba(255,255,255,.6)', 2);
  // jars on the left counter (one colour difference)
  const jar = (x, color) => {
    rrect(ctx, x, 292, 22, 28, 6, 'rgba(255,255,255,.28)');
    rrect(ctx, x + 2, 300, 18, 18, 5, color);
    rect(ctx, x + 2, 288, 18, 6, '#ffb703');
    circle(ctx, x + 8, 307, 3.4, 'rgba(255,255,255,.55)');
    circle(ctx, x + 15, 312, 3, 'rgba(255,255,255,.45)');
  };
  jar(70, '#7bc950');
  jar(98, alt('jars') ? '#e63946' : '#7bc950');
  jar(126, '#ffb703');
  // fruit pyramid + vendor behind right stall (feather difference)
  for (let row = 0; row < 3; row++) {
    for (let i = 0; i < 4 - row; i++) circle(ctx, 330 + i * 17 + row * 8, 312 - row * 14, 8.5, row % 2 ? '#ff9f1c' : '#ffb703');
  }
  circle(ctx, 356, 252, 17, '#f2c29b');                    // vendor head
  poly(ctx, [[336, 244], [376, 244], [366, 222], [346, 222]], '#7a5ea8'); // hat
  rect(ctx, 334, 242, 44, 6, '#5e4785');
  if (!alt('hat')) {
    ctx.strokeStyle = '#7ee8d8'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(370, 228); ctx.quadraticCurveTo(388, 210, 384, 192); ctx.stroke();
  }
  circle(ctx, 350, 252, 2.2, '#22303c'); circle(ctx, 362, 252, 2.2, '#22303c');
  ctx.strokeStyle = '#b0613c'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(356, 258, 6, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  rrect(ctx, 338, 268, 36, 34, 8, '#ef476f');              // apron
  // shopper silhouette with basket
  circle(ctx, 238, 282, 13, '#f2c29b');
  poly(ctx, [[222, 296], [254, 296], [262, 348], [214, 348]], '#3a86ff');
  rrect(ctx, 256, 316, 26, 20, 5, '#b07d4f');
  circle(ctx, 264, 314, 6, '#e63946'); circle(ctx, 276, 314, 6, '#ffd166');
  // balloons (count difference)
  const balloon = (x, y, color) => {
    ellipse(ctx, x, y, 16, 19, color);
    ellipse(ctx, x - 5, y - 7, 5, 8, 'rgba(255,255,255,.5)');
    poly(ctx, [[x - 3, y + 19], [x + 3, y + 19], [x, y + 25]], color);
    ctx.strokeStyle = 'rgba(255,255,255,.65)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(x, y + 25);
    ctx.quadraticCurveTo(x - 6, y + 52, x + 2, y + 84); ctx.stroke();
  };
  balloon(478, 206, '#ef476f');
  balloon(522, 228, '#3a86ff');
  if (!alt('balloons')) balloon(500, 196, '#ffd166');
  // crates + stools
  rrect(ctx, 452, 322, 34, 26, 4, '#8a5a3b');
  line(ctx, 452, 322, 486, 348, '#6b4632', 3); line(ctx, 486, 322, 452, 348, '#6b4632', 3);
  rrect(ctx, 196, 336, 30, 10, 4, '#d95d5d'); rect(ctx, 202, 346, 6, 14, '#6b4632'); rect(ctx, 216, 346, 6, 14, '#6b4632');
}

// ---------- Level 4: Snow Cabin ----------
function paintCabin(ctx, alt) {
  sky(ctx, [[0, '#2c3e70'], [0.5, '#7d9cc4'], [0.8, '#f2c9a4'], [1, '#ffe3c2']]);
  circle(ctx, 66, 54, 20, '#fdf6d8'); circle(ctx, 58, 48, 17, '#33477a');
  for (const [x, y] of [[150, 40], [240, 62], [340, 34], [452, 56], [520, 96], [110, 104]]) {
    star(ctx, x, y, 4, 'rgba(255,255,255,.9)');
  }
  // mountains
  poly(ctx, [[0, 240], [110, 120], [220, 240]], '#5d7ba6');
  poly(ctx, [[84, 150], [110, 120], [138, 152], [122, 160], [110, 148], [98, 160]], '#ffffff');
  poly(ctx, [[330, 240], [462, 104], [560, 220], [560, 240]], '#54719c');
  poly(ctx, [[432, 138], [462, 104], [494, 140], [476, 148], [462, 134], [448, 148]], '#ffffff');
  // snowfield
  rect(ctx, 0, 238, SCENE_W, 162, '#eef6fb');
  ellipse(ctx, 140, 330, 190, 52, '#ffffff');
  ellipse(ctx, 450, 356, 200, 48, '#f7fbfe');
  ellipse(ctx, 290, 300, 150, 30, 'rgba(190,220,240,.5)');
  // pines with snow
  pine(ctx, 44, 300, 128, '#1d5c46', '#2a7d5c', true);
  pine(ctx, 516, 306, 140, '#1d5c46', '#2a7d5c', true);
  pine(ctx, 478, 282, 96, '#256b45', '#33855a', true);
  pine(ctx, 96, 272, 84, '#256b45', '#33855a', true);
  // robin on a branch (presence difference)
  line(ctx, 64, 168, 142, 156, '#6b4632', 6);
  line(ctx, 104, 162, 122, 140, '#6b4632', 4);
  if (!alt('bird')) {
    ellipse(ctx, 108, 146, 13, 10, '#8a6a4f', -0.3);
    circle(ctx, 119, 138, 8, '#a67c52');
    ellipse(ctx, 116, 146, 7, 8, '#e63946');
    poly(ctx, [[126, 137], [136, 140], [126, 143]], '#ffb703');
    circle(ctx, 121, 136, 1.8, '#22303c');
    poly(ctx, [[96, 152], [80, 162], [98, 160]], '#6b4632');
  }
  // cabin
  rect(ctx, 168, 208, 224, 118, '#9c6644');
  for (let y = 222; y < 326; y += 16) line(ctx, 168, y, 392, y, 'rgba(90,52,28,.5)', 2.4);
  poly(ctx, [[150, 212], [410, 212], [368, 152], [192, 152]], '#7a4a2e');
  poly(ctx, [[150, 212], [410, 212], [392, 188], [168, 188]], '#ffffff'); // snow on roof edge
  poly(ctx, [[192, 152], [368, 152], [356, 168], [204, 168]], '#ffffff');
  // chimney + smoke (puff count difference)
  rect(ctx, 356, 118, 26, 44, '#8d8d99');
  rect(ctx, 352, 112, 34, 10, '#6e6e7a');
  circle(ctx, 372, 96, 11, 'rgba(255,255,255,.85)');
  circle(ctx, 384, 78, 14, 'rgba(255,255,255,.7)');
  if (!alt('smoke')) circle(ctx, 402, 58, 17, 'rgba(255,255,255,.55)');
  // windows; left one has curtains difference
  const cabinWin = (x, curtains) => {
    rrect(ctx, x, 204, 40, 40, 5, '#5d3a22');
    rrect(ctx, x + 4, 208, 32, 32, 3, '#ffd166');
    if (curtains) {
      poly(ctx, [[x + 4, 208], [x + 20, 208], [x + 12, 240], [x + 4, 240]], '#ef476f');
      poly(ctx, [[x + 36, 208], [x + 20, 208], [x + 28, 240], [x + 36, 240]], '#ef476f');
    }
    line(ctx, x + 20, 208, x + 20, 240, '#5d3a22', 3);
  };
  cabinWin(176, alt('curtain'));
  cabinWin(332, false);
  // door + wreath (presence difference)
  rrect(ctx, 262, 232, 42, 94, 8, '#6b3f24');
  circle(ctx, 296, 282, 4, '#ffd166');
  if (!alt('wreath')) {
    ctx.strokeStyle = '#2a7d5c'; ctx.lineWidth = 9;
    ctx.beginPath(); ctx.arc(283, 254, 14, 0, Math.PI * 2); ctx.stroke();
    for (const [dx, dy] of [[-12, -8], [12, -8], [-14, 6], [14, 6], [0, 15]]) {
      circle(ctx, 283 + dx, 254 + dy, 3.4, '#e63946');
    }
    poly(ctx, [[283, 268], [272, 278], [283, 274]], '#ffb703');
    poly(ctx, [[283, 268], [294, 278], [283, 274]], '#ffb703');
  }
  // porch lantern + woodpile
  lampPost(ctx, 244, 330, 56);
  for (let i = 0; i < 4; i++) {
    circle(ctx, 356 + (i % 2) * 20, 318 - Math.floor(i / 2) * 18, 10, '#c98f5a');
    circle(ctx, 356 + (i % 2) * 20, 318 - Math.floor(i / 2) * 18, 5, '#e8cfa8');
  }
  // snowman (scarf colour difference)
  for (const [cy, r] of [[330, 34], [282, 24], [246, 17]]) {
    circle(ctx, 452, cy, r, '#ffffff');
    ctx.strokeStyle = '#bcd9ee'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(452, cy, r - 1.4, 0, Math.PI * 2); ctx.stroke();
    ellipse(ctx, 452 + r * 0.42, cy + r * 0.4, r * 0.4, r * 0.24, 'rgba(178,214,240,.55)');
  }
  ellipse(ctx, 452, 360, 40, 8, 'rgba(160,200,230,.5)');
  circle(ctx, 446, 242, 2.4, '#22303c'); circle(ctx, 458, 242, 2.4, '#22303c');
  poly(ctx, [[452, 246], [476, 251], [452, 253]], '#ff8c42');
  for (const y of [274, 290]) circle(ctx, 452, y, 3, '#22303c');
  line(ctx, 430, 278, 398, 256, '#7a5238', 4.5);
  line(ctx, 474, 278, 504, 252, '#7a5238', 4.5);
  line(ctx, 404, 262, 394, 250, '#7a5238', 3.4);
  const scarf = alt('scarf') ? '#3a86ff' : '#e63946';
  rrect(ctx, 434, 256, 36, 11, 5, scarf);
  rrect(ctx, 460, 264, 12, 30, 5, scarf);
  line(ctx, 460, 288, 472, 288, '#ffffff', 3);
  // sled leaning by the fence (presence difference)
  rect(ctx, 40, 322, 150, 7, '#8a6a4f');
  for (const x of [52, 96, 140, 178]) rect(ctx, x, 306, 8, 42, '#9c7a56');
  if (!alt('sled')) {
    ctx.strokeStyle = '#d95d5d'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(94, 342); ctx.lineTo(152, 342);
    ctx.quadraticCurveTo(172, 342, 169, 326); ctx.stroke();
    for (let i = 0; i < 4; i++) line(ctx, 102 + i * 15, 342, 102 + i * 15, 324, '#d95d5d', 5);
    line(ctx, 98, 324, 162, 324, '#b07d4f', 5);
    line(ctx, 98, 333, 160, 333, '#c98f5a', 4);
  }
  // footprints + falling snow dots
  for (const [x, y] of [[268, 344], [284, 358], [266, 372], [284, 386]]) {
    ellipse(ctx, x, y, 6, 3.4, 'rgba(160,200,230,.65)', 0.4);
  }
  for (const [x, y] of [[60, 200], [140, 120], [300, 96], [420, 180], [500, 150], [210, 70], [36, 90]]) {
    circle(ctx, x, y, 2.6, 'rgba(255,255,255,.85)');
  }
}

// ---------- Level 5: Garden Tea Party ----------
function paintGarden(ctx, alt) {
  sky(ctx, [[0, '#9fdcf2'], [0.55, '#e8fbe9'], [1, '#fff6d8']]);
  circle(ctx, 72, 58, 27, '#ffd166'); circle(ctx, 72, 58, 40, 'rgba(255,209,102,.3)');
  cloud(ctx, 250, 46, 0.85); cloud(ctx, 452, 64, 0.7);
  gull(ctx, 356, 92, 0.8);
  // picket fence
  rect(ctx, 0, 196, SCENE_W, 8, '#f4ead8');
  rect(ctx, 0, 228, SCENE_W, 8, '#f4ead8');
  for (let x = 6; x < SCENE_W; x += 34) {
    poly(ctx, [[x, 252], [x, 182], [x + 9, 172], [x + 18, 182], [x + 18, 252]], '#fdf8ec');
  }
  rect(ctx, 0, 248, SCENE_W, 152, '#7cc46a');
  const lawn = ctx.createLinearGradient(0, 248, 0, 400);
  lawn.addColorStop(0, '#93d67f'); lawn.addColorStop(1, '#5da653');
  ctx.fillStyle = lawn; ctx.fillRect(0, 248, SCENE_W, 152);
  ellipse(ctx, 280, 360, 230, 40, 'rgba(255,255,220,.3)');
  // apple tree left, round tree right
  roundTree(ctx, 96, 268, 58, 70);
  for (const [x, y] of [[62, 168], [104, 148], [128, 186], [82, 202], [120, 214]]) {
    circle(ctx, x, y, 7, '#e63946');
    ellipse(ctx, x + 6, y - 7, 5, 2.6, '#3d995f', -0.5);
  }
  roundTree(ctx, 498, 258, 46, 58, ['#256b45', '#33855a', '#4da873']);
  // birdhouse on a post (roof colour difference)
  rect(ctx, 466, 150, 8, 96, '#8a6a4f');
  rrect(ctx, 448, 104, 44, 48, 6, '#ffe3ec');
  poly(ctx, [[442, 106], [498, 106], [470, 78]], alt('birdhouse') ? '#3a86ff' : '#ef476f');
  circle(ctx, 470, 124, 9, '#5d3a22');
  line(ctx, 458, 140, 482, 140, '#8a6a4f', 4);
  circle(ctx, 470, 116, 5, '#7ee8d8'); // little bird peeking
  poly(ctx, [[474, 115], [482, 117], [474, 120]], '#ffb703');
  // bee by the roses (presence difference)
  const roses = (x, y) => {
    circle(ctx, x - 22, y, 20, '#2e7d4f'); circle(ctx, x + 22, y, 20, '#2e7d4f');
    circle(ctx, x, y - 14, 24, '#3d995f');
    for (const [dx, dy, c] of [[-18, -8, '#ef476f'], [4, -20, '#f78cbf'], [20, -4, '#ef476f'], [-4, 2, '#ffd166']]) {
      circle(ctx, x + dx, y + dy, 7, c);
      circle(ctx, x + dx, y + dy, 3, '#fff3b0');
    }
  };
  roses(150, 262); roses(420, 276);
  if (!alt('bee')) {
    ellipse(ctx, 150, 168, 11, 8, '#ffd166', -0.3);
    line(ctx, 146, 161, 144, 175, '#3b3b4f', 3.4);
    line(ctx, 153, 160, 152, 174, '#3b3b4f', 3.4);
    ellipse(ctx, 146, 156, 8, 4.6, 'rgba(255,255,255,.8)', -0.6);
    ellipse(ctx, 157, 155, 8, 4.6, 'rgba(255,255,255,.8)', 0.6);
    ctx.strokeStyle = 'rgba(60,90,110,.55)'; ctx.lineWidth = 2; ctx.setLineDash([4, 5]);
    ctx.beginPath(); ctx.moveTo(112, 196);
    ctx.quadraticCurveTo(128, 172, 140, 174); ctx.stroke();
    ctx.setLineDash([]);
  }
  // tall sunflower left (petal colour difference)
  const bigSunflower = (x, y, petal) => {
    line(ctx, x, y, x, y - 58, '#2e7d4f', 5);
    ellipse(ctx, x - 13, y - 30, 13, 6, '#3d995f', -0.6);
    ellipse(ctx, x + 13, y - 42, 13, 6, '#3d995f', 0.6);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ellipse(ctx, x + Math.cos(a) * 16, y - 72 + Math.sin(a) * 16, 10, 5.5, petal, a);
    }
    circle(ctx, x, y - 72, 13, '#7a4a21');
    circle(ctx, x - 4, y - 76, 2.4, '#5d3717'); circle(ctx, x + 5, y - 69, 2.4, '#5d3717');
    circle(ctx, x + 1, y - 65, 2, '#5d3717');
  };
  bigSunflower(84, 334, alt('sunflower') ? '#f78cbf' : '#ffb703');
  bigSunflower(520, 344, '#ffb703');
  // tea table
  ellipse(ctx, 300, 352, 118, 14, 'rgba(46,90,60,.25)');
  rect(ctx, 292, 286, 10, 58, '#8a6a4f');
  poly(ctx, [[252, 344], [348, 344], [336, 356], [264, 356]], '#6b4a30');
  ellipse(ctx, 300, 282, 104, 20, '#ffffff');
  ellipse(ctx, 300, 278, 104, 20, '#fdf3e3');
  // tablecloth scallops
  for (let i = 0; i < 9; i++) {
    ctx.fillStyle = i % 2 ? '#f78cbf' : '#ffffff';
    ctx.beginPath();
    ctx.arc(212 + i * 22, 288, 11, 0, Math.PI);
    ctx.fill();
  }
  // teapot (colour difference)
  const pot = alt('teapot') ? '#3a86ff' : '#ef476f';
  ellipse(ctx, 268, 254, 27, 21, pot);
  ellipse(ctx, 268, 238, 14, 7, pot);
  circle(ctx, 268, 232, 5, '#ffd166');
  poly(ctx, [[244, 248], [222, 236], [240, 262]], pot);            // spout
  ctx.strokeStyle = pot; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(298, 254, 13, -1.1, 1.1); ctx.stroke(); // handle
  circle(ctx, 258, 250, 4, 'rgba(255,255,255,.75)');
  circle(ctx, 274, 260, 3.2, 'rgba(255,255,255,.75)');
  // cups (extra cup difference)
  const cup = (x, y, color) => {
    poly(ctx, [[x - 13, y - 10], [x + 13, y - 10], [x + 9, y + 8], [x - 9, y + 8]], color);
    ellipse(ctx, x, y - 10, 13, 4, '#c97b4a');
    ctx.strokeStyle = color; ctx.lineWidth = 3.6;
    ctx.beginPath(); ctx.arc(x + 15, y - 2, 6, -1.2, 1.2); ctx.stroke();
    ellipse(ctx, x, y + 12, 17, 4.4, '#ffffff');
  };
  cup(330, 264, '#7ee8d8');
  if (alt('cup')) cup(362, 258, '#ffd166');
  // cake stand + strawberries
  ellipse(ctx, 238, 282, 24, 6, '#ffffff');
  rect(ctx, 234, 266, 8, 14, '#d8dee2');
  rrect(ctx, 216, 244, 44, 22, 6, '#fff1f6');
  rect(ctx, 216, 244, 44, 8, '#f78cbf');
  for (const dx of [-14, 0, 14]) {
    poly(ctx, [[238 + dx - 5, 240], [238 + dx + 5, 240], [238 + dx, 252]], '#e63946');
    ellipse(ctx, 238 + dx, 239, 5, 2.6, '#3d995f');
  }
  // chairs
  const chair = (x, flip) => {
    rrect(ctx, x, 262, 10, 62, 4, '#ffffff');
    rrect(ctx, x + (flip ? -34 : 10), 300, 44, 10, 4, '#ffffff');
    rect(ctx, x + (flip ? -30 : 14), 310, 8, 36, '#e8e0cc');
    rect(ctx, x + (flip ? 2 : 40), 310, 8, 36, '#e8e0cc');
    circle(ctx, x + 5, 256, 7, '#f78cbf');
  };
  chair(176, false);
  chair(414, true);
  // watering can (presence difference)
  if (!alt('can')) {
    rrect(ctx, 434, 326, 36, 26, 7, '#12b5a5');
    poly(ctx, [[434, 334], [410, 318], [416, 310], [436, 326]], '#0e8f83');
    circle(ctx, 412, 312, 7, '#0e8f83');
    ctx.strokeStyle = '#0e8f83'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(452, 324, 15, Math.PI, 0); ctx.stroke();
    for (const [dx, dy] of [[-8, 14], [-16, 22], [-2, 24]]) {
      circle(ctx, 410 + dx, 318 + dy, 2.6, 'rgba(58,134,255,.75)');
    }
  }
  // flower beds + stepping stones
  const petals = ['#ef476f', '#ffd166', '#ffffff', '#9b5de5', '#ff9f1c'];
  [[40, 384], [140, 390], [240, 386], [360, 390], [470, 386], [540, 378], [196, 366], [404, 368]]
    .forEach(([x, y], i) => flower(ctx, x, y, petals[i % petals.length], '#fff3b0', 1.1));
  for (const [x, y] of [[268, 378], [300, 390], [332, 378]]) {
    ellipse(ctx, x, y, 20, 7, '#d8dee2');
  }
}

// ---------- Level 6: Mountain Lake Camp ----------
function paintCamp(ctx, alt) {
  sky(ctx, [[0, '#1d2a5e'], [0.45, '#5e4a8a'], [0.72, '#e8846b'], [1, '#ffb37a']]);
  // moon (phase difference)
  circle(ctx, 478, 62, 34, 'rgba(253,246,216,.22)');
  circle(ctx, 478, 62, 23, '#fdf6d8');
  if (alt('moon')) circle(ctx, 489, 55, 20, '#2a3468');
  else { circle(ctx, 470, 56, 4, '#e8dcb8'); circle(ctx, 486, 70, 3, '#e8dcb8'); }
  for (const [x, y] of [[52, 44], [120, 78], [210, 40], [300, 66], [380, 38], [90, 120], [420, 108]]) {
    star(ctx, x, y, 4, 'rgba(255,255,255,.9)');
  }
  if (alt('shooting')) {
    const g = ctx.createLinearGradient(104, 96, 196, 44);
    g.addColorStop(0, 'rgba(255,255,255,0)');
    g.addColorStop(1, '#ffffff');
    ctx.strokeStyle = g; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(104, 96); ctx.lineTo(188, 50); ctx.stroke();
    star(ctx, 192, 48, 7, '#ffffff');
  }
  // mountain ranges
  poly(ctx, [[0, 258], [96, 138], [190, 258]], '#4a4a86');
  poly(ctx, [[72, 170], [96, 138], [122, 172], [106, 180], [96, 166], [86, 180]], '#f2e9f5');
  poly(ctx, [[150, 258], [292, 116], [430, 258]], '#3d3d78');
  poly(ctx, [[258, 152], [292, 116], [328, 154], [308, 164], [292, 148], [276, 164]], '#ffffff');
  poly(ctx, [[380, 258], [478, 156], [560, 240], [560, 258]], '#4a4a86');
  poly(ctx, [[456, 182], [478, 156], [500, 184], [486, 190], [478, 178], [468, 190]], '#f2e9f5');
  // lake
  rect(ctx, 0, 252, SCENE_W, 148, '#2a4a7a');
  const lake = ctx.createLinearGradient(0, 252, 0, 400);
  lake.addColorStop(0, '#e8846b');
  lake.addColorStop(0.18, '#7a5a9c');
  lake.addColorStop(1, '#22386e');
  ctx.fillStyle = lake; ctx.fillRect(0, 252, SCENE_W, 148);
  waveRow(ctx, 282, 'rgba(255,220,190,.55)', 2.6, 56, 10);
  waveRow(ctx, 318, 'rgba(255,255,255,.35)', 2.6, 66, 30);
  waveRow(ctx, 360, 'rgba(255,255,255,.28)', 2.6, 76, 16);
  ellipse(ctx, 478, 292, 30, 5, 'rgba(253,246,216,.5)'); // moon glitter
  ellipse(ctx, 478, 312, 20, 4, 'rgba(253,246,216,.35)');
  // shore strip where the camp sits
  poly(ctx, [[0, 400], [0, 322], [210, 300], [420, 318], [560, 344], [560, 400]], '#2e4a3e');
  poly(ctx, [[0, 400], [0, 336], [210, 314], [420, 332], [560, 356], [560, 400]], '#38604e');
  // pines framing the camp
  pine(ctx, 36, 340, 150, '#173d2e', '#215c42');
  pine(ctx, 532, 352, 132, '#173d2e', '#215c42');
  pine(ctx, 492, 330, 92, '#1d5c46', '#2a7d5c');
  // tent (flag colour difference)
  poly(ctx, [[84, 316], [150, 212], [216, 316]], '#ff9f1c');
  poly(ctx, [[150, 212], [216, 316], [178, 316]], '#f08a12');
  poly(ctx, [[126, 316], [150, 262], [174, 316]], '#7a3b12');
  poly(ctx, [[138, 316], [150, 282], [162, 316]], '#ffb37a');
  line(ctx, 84, 316, 58, 332, 'rgba(255,255,255,.7)', 2);
  line(ctx, 216, 316, 242, 332, 'rgba(255,255,255,.7)', 2);
  line(ctx, 150, 212, 150, 186, '#fdf3e3', 3);
  poly(ctx, [[150, 186], [150, 202], [174, 194]], alt('tentflag') ? '#12b5a5' : '#ef476f');
  // backpack by the tent (presence difference)
  if (!alt('backpack')) {
    rrect(ctx, 224, 282, 30, 38, 10, '#3a86ff');
    rrect(ctx, 230, 300, 18, 16, 6, '#2b6cb0');
    ctx.strokeStyle = '#2b6cb0'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(239, 282, 9, Math.PI, 0); ctx.stroke();
    rrect(ctx, 252, 292, 9, 22, 4, '#ffd166'); // rolled mat
  }
  // campfire with logs, stones and glow
  circle(ctx, 340, 300, 52, 'rgba(255,160,60,.2)');
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    ellipse(ctx, 340 + Math.cos(a) * 34, 322 + Math.sin(a) * 9, 9, 6, '#8d8d99');
  }
  line(ctx, 316, 322, 364, 310, '#7a4a2e', 8);
  line(ctx, 364, 322, 316, 310, '#8a5a3b', 8);
  const flame = (x, y, w, h, color) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x - w, y);
    ctx.quadraticCurveTo(x - w * 0.7, y - h * 0.55, x, y - h);
    ctx.quadraticCurveTo(x + w * 0.7, y - h * 0.55, x + w, y);
    ctx.quadraticCurveTo(x, y + h * 0.14, x - w, y);
    ctx.fill();
  };
  flame(340, 318, 21, 56, '#f26430');
  flame(340, 318, 14, 42, '#ff9f1c');
  flame(340, 318, 8, 28, '#ffd166');
  for (const [x, y] of [[322, 252], [352, 238], [340, 222]]) circle(ctx, x, y, 2.6, '#ffb37a');
  // marshmallow stick (presence difference)
  if (alt('marsh')) {
    line(ctx, 396, 306, 356, 282, '#c98f5a', 3.4);
    rrect(ctx, 344, 268, 16, 15, 6, '#ffffff');
    ellipse(ctx, 352, 282, 8, 3.4, '#e8b07a');
  }
  // log bench + mug
  rrect(ctx, 392, 322, 64, 16, 8, '#8a5a3b');
  circle(ctx, 456, 330, 8, '#c98f5a');
  rrect(ctx, 420, 304, 15, 17, 4, '#ef476f');
  ctx.strokeStyle = '#ef476f'; ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.arc(438, 312, 6, -1.2, 1.2); ctx.stroke();
  // canoe at the shore (colour difference)
  const hull = alt('canoe') ? '#12b5a5' : '#d95d5d';
  poly(ctx, [[404, 352], [520, 352], [498, 374], [426, 374]], hull);
  poly(ctx, [[404, 352], [520, 352], [512, 360], [412, 360]], 'rgba(0,0,0,.22)');
  line(ctx, 470, 350, 446, 322, '#c98f5a', 4.4);
  ellipse(ctx, 442, 318, 8, 12, '#c98f5a', 0.6);
  ellipse(ctx, 462, 382, 56, 6, 'rgba(255,255,255,.3)');
  // jumping fish (presence difference)
  if (alt('fish')) {
    ctx.save();
    ctx.translate(96, 336);
    ctx.rotate(-0.7);
    ellipse(ctx, 0, 0, 19, 8, '#7ee8d8');
    poly(ctx, [[16, 0], [28, -9], [28, 9]], '#12b5a5');
    circle(ctx, -11, -2, 2.4, '#22303c');
    ctx.restore();
    for (const [dx, dy] of [[-22, 16], [-8, 22], [8, 20], [20, 14]]) {
      circle(ctx, 96 + dx, 336 + dy, 2.8, 'rgba(255,255,255,.8)');
    }
    ellipse(ctx, 96, 360, 30, 5, 'rgba(255,255,255,.45)');
  }
  // fireflies
  for (const [x, y] of [[70, 262], [262, 250], [440, 262], [120, 352], [500, 300]]) {
    circle(ctx, x, y, 6, 'rgba(255,233,168,.3)');
    circle(ctx, x, y, 2.4, '#ffe9a8');
  }
}

const PAINTERS = {
  harbor: paintHarbor,
  picnic: paintPicnic,
  market: paintMarket,
  cabin: paintCabin,
  garden: paintGarden,
  camp: paintCamp,
};

// Paint one picture of a level: variant 'A' is the original, 'B' carries the
// declared differences. The game overlays rings and feedback on top.
export function paintScene(ctx, level, variant) {
  const ids = new Set(level.diffs.map((d) => d.id));
  const alt = (id) => variant === 'B' && ids.has(id);
  ctx.clearRect(0, 0, SCENE_W, SCENE_H);
  PAINTERS[level.id](ctx, alt);
}
