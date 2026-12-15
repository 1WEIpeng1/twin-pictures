// shots.js — deterministic screenshot staging. Each shot builds a real game
// state through the same engine the player uses (finds are clicked, the
// hint is spent), then freezes the clock so the render is reproducible.
//   ?shot=cover|hint|hard|select&seed=7
import { createRun, clickAt, useHint, freshProgress } from './engine.js';
import { diffHitPoints } from './scenes.js';

function findByClick(run, id) {
  const diff = run.level.diffs.find((d) => d.id === id);
  const p = diffHitPoints(run.level, diff)[0];
  return clickAt(run, 'R', p.x, p.y);
}

export function stageShot(app, shot) {
  app.frozen = true;
  const done = () => { if (app.run) app.run.ripples = []; return true; };
  if (shot === 'cover') {
    // Harbor Dawn mid-hunt: two ringed, three still hiding, combo running.
    const run = createRun(0, 0);
    run.elapsed = 41; run.timeLeft = 119;
    findByClick(run, 'boat1');
    run.elapsed = 49; run.timeLeft = 111;
    findByClick(run, 'lighthouse');
    run.message = 'Found it — the lighthouse stripes changed. +125  (combo x2)';
    run.messageUntil = 9999;
    app.screen = 'playing'; app.run = run;
    return done();
  }
  if (shot === 'hint') {
    // Garden Party with a hint pulsing around the umbrella.
    const run = createRun(2, 0);
    run.elapsed = 58; run.timeLeft = 122;
    findByClick(run, 'apples');
    run.elapsed = 67; run.timeLeft = 113;
    findByClick(run, 'kite');
    // Spend hints until the umbrella is the one ringed (authored order).
    run.hintsLeft = 3;
    let guard = 0;
    while (run.hintId !== 'umbrella' && guard++ < 8) {
      const diff = useHint(run);
      if (!diff) break;
      if (diff.id !== 'umbrella') { findByClick(run, diff.id); run.hintsLeft = 3; }
    }
    run.hintsLeft = 2;
    run.score = 320;
    run.message = 'Hint: watch the pulsing ring. −150 points';
    run.messageUntil = 9999;
    app.screen = 'playing'; app.run = run;
    return done();
  }
  if (shot === 'hard') {
    // Winter Cabin, the last and densest picture, four of ten found.
    const run = createRun(5, 0);
    run.elapsed = 96; run.timeLeft = 114;
    for (const id of ['scarf', 'smoke', 'gift1', 'star2']) {
      run.elapsed += 9; run.timeLeft -= 9;
      findByClick(run, id);
    }
    run.message = 'Found it — a star hid. +175  (combo x4)';
    run.messageUntil = 9999;
    app.screen = 'playing'; app.run = run;
    return done();
  }
  if (shot === 'select') {
    // All six scenes with stars earned — the campaign at a glance.
    app.progress = freshProgress();
    app.progress.unlocked = 6;
    app.progress.stars = [3, 3, 2, 2, 1, 0];
    app.progress.best = [720, 690, 640, 610, 540, 0];
    app.progress.totalScore = 3200;
    app.screen = 'select';
    return done();
  }
  return false;
}
