// render.js — canvas drawing for the whole game: HUD with the remaining
// counter, the two pictures side by side, found rings on both, hint pulse,
// and the title / help / level-select / results screens.
import { LEVELS, PANEL, sceneObjects, diffHitPoints } from './scenes.js';
import { drawBackground, drawObject } from './art.js';
import { remaining, formatClock } from './engine.js';

export const W = 1280;
export const H = 800;
export const PANEL_L = { x: 48, y: 108 };
export const PANEL_R = { x: 672, y: 108 };

const INK = '#f4f1e6';
const DIM = '#b9c2d8';
const AMBER = '#ffb340';
const GREEN = '#43d17c';
const RED = '#ff6b5e';

function font(g, size, weight) {
  g.font = `${weight || 700} ${size}px "Trebuchet MS", Verdana, sans-serif`;
}
function text(g, str, x, y, size, color, align, weight) {
  font(g, size, weight);
  g.fillStyle = color;
  g.textAlign = align || 'left';
  g.textBaseline = 'middle';
  g.fillText(str, x, y);
}
function rrect(g, x, y, w, h, r, c) {
  g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill();
}

// Where a found/hint ring sits on each picture. A moved object is ringed
// where it was on the left and where it went on the right.
export function markerPoint(level, diff, side) {
  if (diff.type === 'move' && side === 'R') return { x: diff.x, y: diff.y };
  return diffHitPoints(level, diff)[0];
}

export function drawScene(g, level, side, ox, oy, scale) {
  g.save();
  g.translate(ox, oy);
  g.scale(scale, scale);
  g.beginPath(); g.roundRect(0, 0, PANEL, PANEL, 14 / scale); g.clip();
  drawBackground(g, level.bg);
  for (const ob of sceneObjects(level, side)) drawObject(g, ob);
  g.restore();
}

function ring(g, cx, cy, r, color, width, dashed) {
  g.save();
  g.strokeStyle = color;
  g.lineWidth = width;
  if (dashed) g.setLineDash([10, 8]);
  g.beginPath(); g.arc(cx, cy, r, 0, 7); g.stroke();
  g.restore();
}

function drawPanel(g, run, side, origin, now) {
  const { level } = run;
  g.save();
  g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 18; g.shadowOffsetY = 6;
  rrect(g, origin.x - 6, origin.y - 6, PANEL + 12, PANEL + 12, 18, '#f4f1e6');
  g.restore();
  drawScene(g, level, side, origin.x, origin.y, 1);
  // Found rings on both pictures.
  for (const diff of level.diffs) {
    if (!run.found.has(diff.id)) continue;
    const p = markerPoint(level, diff, side);
    ring(g, origin.x + p.x, origin.y + p.y, diff.r + 6, 'rgba(0,0,0,.35)', 9);
    ring(g, origin.x + p.x, origin.y + p.y, diff.r + 6, GREEN, 5);
    const bx = origin.x + p.x + (diff.r + 6) * 0.72;
    const by = origin.y + p.y - (diff.r + 6) * 0.72;
    g.fillStyle = GREEN; g.beginPath(); g.arc(bx, by, 13, 0, 7); g.fill();
    g.strokeStyle = '#fff'; g.lineWidth = 3.4; g.lineCap = 'round';
    g.beginPath(); g.moveTo(bx - 6, by); g.lineTo(bx - 1.5, by + 5); g.lineTo(bx + 7, by - 6); g.stroke();
  }
  // Hint pulse.
  if (run.hintId && run.status === 'playing') {
    const diff = level.diffs.find((d) => d.id === run.hintId);
    if (diff) {
      const p = markerPoint(level, diff, side);
      const pulse = diff.r + 16 + Math.sin(now * 6) * 7;
      ring(g, origin.x + p.x, origin.y + p.y, pulse, 'rgba(0,0,0,.3)', 10, true);
      ring(g, origin.x + p.x, origin.y + p.y, pulse, AMBER, 5.5, true);
    }
  }
  // Click ripples.
  for (const r of run.ripples) {
    if (r.side !== side) continue;
    const age = run.elapsed - r.at;
    if (age < 0 || age > 0.9) continue;
    ring(g, origin.x + r.x, origin.y + r.y, 10 + age * 46, r.good ? GREEN : RED, 4 - age * 3);
    if (!r.good) {
      const cx = origin.x + r.x, cy = origin.y + r.y;
      g.strokeStyle = RED; g.lineWidth = 5; g.lineCap = 'round';
      g.beginPath();
      g.moveTo(cx - 11, cy - 11); g.lineTo(cx + 11, cy + 11);
      g.moveTo(cx + 11, cy - 11); g.lineTo(cx - 11, cy + 11);
      g.stroke();
    }
  }
}

export function buttonsFor(app) {
  const b = [];
  if (app.screen === 'title') {
    b.push({ id: 'play', x: 490, y: 596, w: 300, h: 64, label: '▶  Start hunting' });
    b.push({ id: 'select', x: 490, y: 672, w: 300, h: 48, label: 'Choose a picture' });
    b.push({ id: 'help', x: 1052, y: 28, w: 180, h: 44, label: 'How to play' });
  } else if (app.screen === 'help') {
    b.push({ id: 'back', x: 490, y: 690, w: 300, h: 56, label: 'Back' });
  } else if (app.screen === 'select') {
    LEVELS.forEach((level, i) => {
      const col = i % 3, row = Math.floor(i / 3);
      b.push({
        id: `level${i}`, x: 90 + col * 380, y: 168 + row * 262, w: 340, h: 226,
        label: level.name, levelIndex: i,
      });
    });
    b.push({ id: 'back', x: 490, y: 712, w: 300, h: 52, label: 'Back' });
  } else if (app.screen === 'playing') {
    b.push({ id: 'hint', x: 964, y: 20, w: 150, h: 52, label: '' });
    b.push({ id: 'pause', x: 1128, y: 20, w: 52, h: 52, label: '❚❚' });
    b.push({ id: 'mute', x: 1192, y: 20, w: 52, h: 52, label: app.muted ? '✕♪' : '♪' });
    if (app.run.status === 'won') {
      const last = app.run.levelIndex >= LEVELS.length - 1;
      b.push({ id: last ? 'select' : 'next', x: 415, y: 596, w: 210, h: 58, label: last ? 'All pictures' : 'Next picture ▶' });
      b.push({ id: 'replay', x: 645, y: 596, w: 210, h: 58, label: 'Play again' });
    } else if (app.run.status === 'lost') {
      b.push({ id: 'replay', x: 415, y: 596, w: 210, h: 58, label: 'Try again' });
      b.push({ id: 'select', x: 645, y: 596, w: 210, h: 58, label: 'All pictures' });
    } else if (app.paused) {
      b.push({ id: 'resume', x: 490, y: 420, w: 300, h: 58, label: 'Resume' });
      b.push({ id: 'restart', x: 490, y: 492, w: 300, h: 52, label: 'Restart picture' });
      b.push({ id: 'select', x: 490, y: 558, w: 300, h: 52, label: 'All pictures' });
    }
  }
  return b;
}

function drawButtons(g, app) {
  for (const btn of buttonsFor(app)) {
    if (app.screen === 'select' && btn.levelIndex !== undefined) continue; // cards draw themselves
    const hover = app.hover === btn.id;
    const primary = ['play', 'next', 'resume', 'replay'].includes(btn.id)
      && !(app.screen === 'playing' && app.run.status === 'won' && btn.id === 'replay');
    rrect(g, btn.x, btn.y, btn.w, btn.h, 14, primary ? (hover ? '#ffc266' : AMBER) : (hover ? '#33436e' : '#27335a'));
    g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 2;
    g.beginPath(); g.roundRect(btn.x, btn.y, btn.w, btn.h, 14); g.stroke();
    let label = btn.label;
    if (btn.id === 'hint') label = `💡 Hint ×${app.run.hintsLeft}`;
    text(g, label, btn.x + btn.w / 2, btn.y + btn.h / 2 + 1, btn.h > 54 ? 26 : 21,
      primary ? '#3a2a08' : INK, 'center');
  }
}

function backdrop(g) {
  const gr = g.createLinearGradient(0, 0, 0, H);
  gr.addColorStop(0, '#1b2547'); gr.addColorStop(1, '#121a33');
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 60; i++) {
    g.fillStyle = 'rgba(255,255,255,.16)';
    g.beginPath(); g.arc((i * 173) % W, (i * 97) % H, 1.8, 0, 7); g.fill();
  }
}

function starsRow(g, cx, cy, earned, size) {
  for (let i = 0; i < 3; i++) {
    const x = cx + (i - 1) * size * 2.4;
    g.fillStyle = i < earned ? '#ffcf4d' : 'rgba(255,255,255,.22)';
    g.beginPath();
    for (let k = 0; k < 10; k++) {
      const a = -Math.PI / 2 + k * Math.PI / 5;
      const r = k % 2 ? size * 0.48 : size;
      const px = x + Math.cos(a) * r, py = cy + Math.sin(a) * r;
      k ? g.lineTo(px, py) : g.moveTo(px, py);
    }
    g.closePath(); g.fill();
  }
}

function drawTitle(g, app, now) {
  backdrop(g);
  text(g, 'TWIN PICTURES', W / 2, 74, 64, INK, 'center', 900);
  text(g, 'a spot-the-difference hunt in six hand-drawn scenes', W / 2, 122, 24, DIM, 'center', 600);
  // A live preview pair from the first scene, two differences ringed.
  const level = LEVELS[0];
  const scale = 0.62, pw = PANEL * scale;
  const lx = W / 2 - pw - 26, rx = W / 2 + 26, py = 152;
  for (const [side, ox] of [['L', lx], ['R', rx]]) {
    rrect(g, ox - 5, py - 5, pw + 10, pw + 10, 16, '#f4f1e6');
    drawScene(g, level, side, ox, py, scale);
    for (const id of ['boat1', 'lighthouse']) {
      const diff = level.diffs.find((d) => d.id === id);
      const p = markerPoint(level, diff, side);
      ring(g, ox + p.x * scale, py + p.y * scale, (diff.r + 6) * scale, GREEN, 4);
    }
  }
  text(g, 'Two ringed already — three more hide in this pair. Can you see them?', W / 2, 528, 21, DIM, 'center', 600);
  text(g, 'Click either picture where they differ. Wrong clicks cost 8 seconds.', W / 2, 560, 22, INK, 'center', 600);
  drawButtons(g, app);
}

function drawHelp(g, app) {
  backdrop(g);
  text(g, 'How to play', W / 2, 84, 48, INK, 'center', 900);
  const lines = [
    ['👀  Two pictures, almost the same', 'Each scene is drawn twice. The right-hand copy hides a handful of'],
    ['', 'changes: things missing, added, recoloured, moved or grown.'],
    ['🖱  Click either picture', 'Click the spot on the left OR the right picture. A green ring'],
    ['', 'marks it on both, and the counter up top ticks down.'],
    ['⏱  Beat the clock', 'Find them all before time runs out. A wrong click costs'],
    ['', '8 seconds and breaks your combo. Quick finds in a row'],
    ['', 'build a combo worth bonus points.'],
    ['💡  Hints', 'Three per picture. A hint pulses a ring around one unfound'],
    ['', 'difference for a few seconds, for 150 points.'],
    ['⌨  Keyboard', 'Arrow keys move the crosshair, Tab switches picture,'],
    ['', 'Enter clicks, H hints, P pauses, M mutes, Esc goes back.'],
    ['★  Stars', 'Finish for one star; clean, hint-free and fast earns three.'],
    ['', 'Six scenes unlock in order, each hiding more differences.'],
  ];
  lines.forEach(([head, body], i) => {
    const y = 150 + i * 37;
    if (head) text(g, head, 250, y, 25, AMBER, 'left', 800);
    if (body) text(g, body, 560, y, 22, INK, 'left', 500);
  });
  drawButtons(g, app);
}

function drawSelect(g, app) {
  backdrop(g);
  text(g, 'Choose a picture', W / 2, 74, 46, INK, 'center', 900);
  const totalStars = app.progress.stars.reduce((a, b) => a + b, 0);
  text(g, `${totalStars} of ${LEVELS.length * 3} stars · best total ${app.progress.totalScore} points`,
    W / 2, 118, 22, DIM, 'center', 600);
  for (const btn of buttonsFor(app)) {
    if (btn.levelIndex === undefined) continue;
    const i = btn.levelIndex;
    const level = LEVELS[i];
    const locked = i >= app.progress.unlocked;
    rrect(g, btn.x, btn.y, btn.w, btn.h, 16, app.hover === btn.id && !locked ? '#2e3c68' : '#222e52');
    g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = 2;
    g.beginPath(); g.roundRect(btn.x, btn.y, btn.w, btn.h, 16); g.stroke();
    const scale = 0.27, pw = PANEL * scale;
    drawScene(g, level, 'L', btn.x + 16, btn.y + 16, scale);
    drawScene(g, level, 'R', btn.x + 32 + pw, btn.y + 16, scale);
    if (locked) {
      rrect(g, btn.x, btn.y, btn.w, btn.h, 16, 'rgba(10,14,30,.62)');
      text(g, '🔒', btn.x + btn.w / 2, btn.y + 92, 44, INK, 'center');
    }
    text(g, `${i + 1}. ${level.name}`, btn.x + 18, btn.y + 190, 24, INK, 'left', 800);
    text(g, `${level.diffs.length} differences`, btn.x + 18, btn.y + 214, 19, DIM, 'left', 600);
    starsRow(g, btn.x + btn.w - 56, btn.y + 208, app.progress.stars[i], 13);
  }
  drawButtons(g, app);
}

function drawPlaying(g, app, now) {
  backdrop(g);
  const run = app.run;
  const left = remaining(run);
  // Top HUD.
  text(g, `${run.levelIndex + 1}. ${run.level.name}`, 48, 34, 30, INK, 'left', 900);
  text(g, run.level.place, 48, 66, 19, DIM, 'left', 500);
  // The counter the whole game is about.
  rrect(g, 448, 14, 332, 66, 16, '#27335a');
  text(g, `Found ${run.found.size} of ${run.level.diffs.length}`, 614, 36, 27, INK, 'center', 900);
  text(g, left === 1 ? '1 difference to go' : `${left} differences to go`, 614, 64, 20,
    left === 0 ? GREEN : AMBER, 'center', 800);
  // Clock + bar.
  const frac = Math.max(0, run.timeLeft / run.level.time);
  const clockColor = run.timeLeft <= 20 && run.status === 'playing' ? RED : INK;
  text(g, `⏱ ${formatClock(run.timeLeft)}`, 862, 36, 30, clockColor, 'center', 900);
  rrect(g, 792, 58, 140, 12, 6, 'rgba(255,255,255,.16)');
  rrect(g, 792, 58, 140 * frac, 12, 6, run.timeLeft <= 20 ? RED : GREEN);
  // Score block sits under the clock bar, clear of the buttons.
  text(g, run.combo > 1 ? `Score ${run.score} · combo ×${run.combo}` : `Score ${run.score}`,
    1244, 94, 20, run.combo > 1 ? AMBER : DIM, 'right', 700);
  // Pictures.
  drawPanel(g, run, 'L', PANEL_L, now);
  drawPanel(g, run, 'R', PANEL_R, now);
  // Keyboard crosshair.
  if (app.cursor.visible && run.status === 'playing' && !app.paused) {
    const origin = app.cursor.side === 'L' ? PANEL_L : PANEL_R;
    const cx = origin.x + app.cursor.x, cy = origin.y + app.cursor.y;
    ring(g, cx, cy, 20, 'rgba(0,0,0,.4)', 7);
    ring(g, cx, cy, 20, '#ffffff', 3.5);
    g.strokeStyle = '#ffffff'; g.lineWidth = 3; g.lineCap = 'round';
    g.beginPath();
    g.moveTo(cx - 30, cy); g.lineTo(cx - 12, cy);
    g.moveTo(cx + 12, cy); g.lineTo(cx + 30, cy);
    g.moveTo(cx, cy - 30); g.lineTo(cx, cy - 12);
    g.moveTo(cx, cy + 12); g.lineTo(cx, cy + 30);
    g.stroke();
  }
  // Bottom bar: progress dots + message + controls.
  const total = run.level.diffs.length;
  const dotGap = 34, dotsW = (total - 1) * dotGap;
  for (let i = 0; i < total; i++) {
    const x = W / 2 - dotsW / 2 + i * dotGap;
    g.fillStyle = i < run.found.size ? GREEN : 'rgba(255,255,255,.22)';
    g.beginPath(); g.arc(x, 706, 11, 0, 7); g.fill();
    if (i < run.found.size) {
      g.strokeStyle = '#0e2a1a'; g.lineWidth = 3; g.lineCap = 'round';
      g.beginPath(); g.moveTo(x - 5, 706); g.lineTo(x - 1, 710); g.lineTo(x + 6, 701); g.stroke();
    }
  }
  const msg = run.elapsed < run.messageUntil ? run.message : 'Click a spot where the two pictures differ.';
  text(g, msg, W / 2, 742, 24, INK, 'center', 700);
  text(g, 'H hint · P pause · arrows + Enter also work', W / 2, 774, 17, DIM, 'center', 500);
  drawButtons(g, app);
  if (app.paused && run.status === 'playing') drawPause(g, app);
  if (run.status === 'won') drawWon(g, app);
  if (run.status === 'lost') drawLost(g, app);
}

function overlay(g) {
  g.fillStyle = 'rgba(10,14,30,.68)';
  g.fillRect(0, 0, W, H);
  rrect(g, 340, 168, 600, 500, 24, '#222e52');
  g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 2;
  g.beginPath(); g.roundRect(340, 168, 600, 500, 24); g.stroke();
}

function drawPause(g, app) {
  overlay(g);
  text(g, 'Paused', W / 2, 262, 52, INK, 'center', 900);
  text(g, `${remaining(app.run)} differences still hiding in ${app.run.level.name}.`,
    W / 2, 322, 23, DIM, 'center', 600);
  drawButtons(g, app);
}

function drawWon(g, app) {
  const run = app.run;
  overlay(g);
  const last = run.levelIndex >= LEVELS.length - 1;
  text(g, last ? '🏆 Every picture solved!' : '🎉 Picture complete!', W / 2, 240, 46, INK, 'center', 900);
  starsRow(g, W / 2, 312, run.stars, 34);
  const rows = [
    [`Differences found`, `${run.found.size} of ${run.level.diffs.length}`],
    [`Time`, `${formatClock(run.elapsed)}  (par ${formatClock(run.level.par)})`],
    [`Time bonus`, `+${run.timeBonus}`],
    [`Best combo`, `×${Math.max(1, run.bestCombo)}`],
    [`Mistakes`, `${run.mistakes}`],
    [`Score`, `${run.score}`],
  ];
  rows.forEach(([k, v], i) => {
    const y = 372 + i * 36;
    text(g, k, 470, y, 23, DIM, 'left', 600);
    text(g, v, 810, y, 23, INK, 'right', 800);
  });
  drawButtons(g, app);
}

function drawLost(g, app) {
  const run = app.run;
  overlay(g);
  text(g, '⏰ Time up!', W / 2, 252, 52, INK, 'center', 900);
  text(g, `You found ${run.found.size} of ${run.level.diffs.length} in ${run.level.name}.`,
    W / 2, 322, 26, INK, 'center', 700);
  text(g, `${remaining(run)} ${remaining(run) === 1 ? 'difference was' : 'differences were'} still hiding.`,
    W / 2, 364, 23, DIM, 'center', 600);
  text(g, 'The rings stay where you put them — have another look,', W / 2, 428, 22, DIM, 'center', 500);
  text(g, 'then try again with fresh eyes.', W / 2, 460, 22, DIM, 'center', 500);
  text(g, `Score ${run.score}`, W / 2, 524, 28, AMBER, 'center', 900);
  drawButtons(g, app);
}

export function drawGame(g, app, now) {
  if (app.screen === 'title') drawTitle(g, app, now);
  else if (app.screen === 'help') drawHelp(g, app);
  else if (app.screen === 'select') drawSelect(g, app);
  else drawPlaying(g, app, now);
}
