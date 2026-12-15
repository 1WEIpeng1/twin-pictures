// main.js — wiring: canvas, input (mouse + keyboard), the frame loop,
// screen flow and saved progress. All rules live in engine.js.
import { LEVELS, PANEL } from './scenes.js';
import {
  createRun, clickAt, useHint, tick, freshProgress, recordWin, remaining,
} from './engine.js';
import { drawGame, buttonsFor, PANEL_L, PANEL_R, W, H } from './render.js';
import { sfx, setMuted, isMuted } from './audio.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const g = canvas.getContext('2d');

const app = {
  screen: 'title',
  run: null,
  progress: loadProgress(),
  paused: false,
  hover: null,
  muted: false,
  frozen: false,
  cursor: { side: 'L', x: PANEL / 2, y: PANEL / 2, visible: false },
  recordedWin: false,
  lastTickSecond: -1,
};

function loadProgress() {
  try {
    const raw = localStorage.getItem('twin-pictures-progress');
    if (!raw) return freshProgress();
    const p = JSON.parse(raw);
    const fresh = freshProgress();
    if (!Array.isArray(p.stars) || p.stars.length !== LEVELS.length) return fresh;
    return {
      unlocked: Math.min(LEVELS.length, Math.max(1, p.unlocked || 1)),
      stars: p.stars.map((s) => Math.min(3, Math.max(0, s | 0))),
      best: (p.best || fresh.best).map((s) => Math.max(0, s | 0)),
      totalScore: Math.max(0, p.totalScore | 0),
    };
  } catch { return freshProgress(); }
}

function saveProgress() {
  try { localStorage.setItem('twin-pictures-progress', JSON.stringify(app.progress)); } catch { /* private mode */ }
}

function startLevel(index) {
  app.run = createRun(index, 0);
  app.screen = 'playing';
  app.paused = false;
  app.recordedWin = false;
  app.lastTickSecond = -1;
  app.cursor = { side: 'L', x: PANEL / 2, y: PANEL / 2, visible: false };
}

function firstUnfinished() {
  const i = app.progress.stars.findIndex((s) => s === 0);
  return i === -1 ? 0 : Math.min(i, app.progress.unlocked - 1);
}

function doHint() {
  if (!app.run || app.paused) return;
  const diff = useHint(app.run);
  if (diff) sfx.hint();
  else sfx.wrong();
}

function panelClick(side, x, y) {
  if (!app.run || app.paused || app.run.status !== 'playing') return;
  const before = app.run.combo;
  const result = clickAt(app.run, side, x, y);
  if (result === 'found') {
    sfx.found(app.run.combo);
    if (app.run.status === 'won') onWin();
  } else if (result === 'wrong') {
    sfx.wrong();
    if (app.run.status === 'lost') sfx.lose();
  } else if (result === 'again') {
    sfx.click();
  }
  void before;
}

function onWin() {
  sfx.win();
  if (!app.recordedWin) {
    recordWin(app.progress, app.run);
    saveProgress();
    app.recordedWin = true;
  }
}

function pressButton(id) {
  sfx.click();
  if (id === 'play') startLevel(firstUnfinished());
  else if (id === 'select') { app.screen = 'select'; app.paused = false; }
  else if (id === 'help') app.screen = 'help';
  else if (id === 'back') app.screen = 'title';
  else if (id === 'hint') doHint();
  else if (id === 'pause') { if (app.run && app.run.status === 'playing') app.paused = !app.paused; }
  else if (id === 'mute') { app.muted = !app.muted; setMuted(app.muted); }
  else if (id === 'resume') app.paused = false;
  else if (id === 'restart' || id === 'replay') startLevel(app.run.levelIndex);
  else if (id === 'next') startLevel(Math.min(LEVELS.length - 1, app.run.levelIndex + 1));
  else if (id.startsWith('level')) {
    const i = Number(id.slice(5));
    if (i < app.progress.unlocked) startLevel(i);
  }
}

function toGameCoords(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * (W / rect.width),
    y: (event.clientY - rect.top) * (H / rect.height),
  };
}

function buttonAt(x, y) {
  for (const btn of buttonsFor(app)) {
    if (x >= btn.x && x <= btn.x + btn.w && y >= btn.y && y <= btn.y + btn.h) return btn;
  }
  return null;
}

canvas.addEventListener('pointermove', (event) => {
  const { x, y } = toGameCoords(event);
  const btn = buttonAt(x, y);
  app.hover = btn ? btn.id : null;
  canvas.style.cursor = btn ? 'pointer' : 'default';
});

canvas.addEventListener('pointerdown', (event) => {
  const { x, y } = toGameCoords(event);
  const btn = buttonAt(x, y);
  if (btn) { pressButton(btn.id); return; }
  if (app.screen !== 'playing') return;
  for (const [side, origin] of [['L', PANEL_L], ['R', PANEL_R]]) {
    const px = x - origin.x, py = y - origin.y;
    if (px >= 0 && px <= PANEL && py >= 0 && py <= PANEL) {
      app.cursor = { side, x: px, y: py, visible: false };
      panelClick(side, px, py);
      return;
    }
  }
});

window.addEventListener('keydown', (event) => {
  const key = event.key;
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab', ' '].includes(key)) event.preventDefault();
  if (key === 'm' || key === 'M') { pressButton('mute'); return; }
  if (app.screen === 'title' && (key === 'Enter' || key === ' ')) { pressButton('play'); return; }
  if (app.screen !== 'playing') {
    if (key === 'Escape') app.screen = 'title';
    return;
  }
  const step = event.shiftKey ? 6 : 22;
  const c = app.cursor;
  if (key === 'ArrowLeft') { c.x = Math.max(0, c.x - step); c.visible = true; }
  else if (key === 'ArrowRight') { c.x = Math.min(PANEL, c.x + step); c.visible = true; }
  else if (key === 'ArrowUp') { c.y = Math.max(0, c.y - step); c.visible = true; }
  else if (key === 'ArrowDown') { c.y = Math.min(PANEL, c.y + step); c.visible = true; }
  else if (key === 'Tab') { c.side = c.side === 'L' ? 'R' : 'L'; c.visible = true; }
  else if (key === 'Enter' || key === ' ') {
    if (app.run.status === 'won') pressButton(app.run.levelIndex >= LEVELS.length - 1 ? 'select' : 'next');
    else if (app.run.status === 'lost') pressButton('replay');
    else { c.visible = true; panelClick(c.side, c.x, c.y); }
  }
  else if (key === 'h' || key === 'H') doHint();
  else if (key === 'p' || key === 'P') pressButton('pause');
  else if (key === 'Escape') {
    if (app.paused) app.paused = false;
    else if (app.run.status === 'playing') app.paused = true;
    else app.screen = 'select';
  }
});

// Deterministic screenshot staging (?shot=cover|hint|hard|select&seed=7).
const params = new URLSearchParams(location.search);
if (params.has('shot')) stageShot(app, params.get('shot'));

let last = performance.now();
function frame(nowMs) {
  const dt = Math.min(0.1, (nowMs - last) / 1000);
  last = nowMs;
  if (!app.frozen && app.screen === 'playing' && app.run && !app.paused
      && app.run.status === 'playing') {
    const was = app.run.status;
    tick(app.run, dt);
    const sec = Math.ceil(app.run.timeLeft);
    if (app.run.timeLeft <= 10.5 && sec !== app.lastTickSecond && app.run.status === 'playing') {
      app.lastTickSecond = sec;
      sfx.tick();
    }
    if (was === 'playing' && app.run.status === 'lost') sfx.lose();
    void remaining;
  }
  drawGame(g, app, nowMs / 1000);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

void isMuted;
