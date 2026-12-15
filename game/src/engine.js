// engine.js — pure game logic, no drawing. A run is one level: find every
// difference before the clock runs out. Clicking either picture counts;
// a wrong click costs time and breaks the combo; hints ring one unfound
// difference for a few seconds but cost score.
import { LEVELS, PANEL, diffHitPoints } from './scenes.js';

export const WRONG_TIME_PENALTY = 8;
export const HINT_SCORE_COST = 150;
export const FIND_BASE = 100;

export function createRun(levelIndex, carryScore) {
  const level = LEVELS[levelIndex];
  return {
    levelIndex,
    level,
    found: new Set(),
    timeLeft: level.time,
    elapsed: 0,
    score: carryScore || 0,
    combo: 0,
    bestCombo: 0,
    mistakes: 0,
    hintsLeft: level.hints,
    hintId: null,
    hintUntil: 0,
    status: 'playing', // playing | won | lost
    lastFindAt: -99,
    message: '',
    messageUntil: 0,
    ripples: [], // {side,x,y,at,good}
    stars: 0,
    timeBonus: 0,
  };
}

export function remaining(run) {
  return run.level.diffs.length - run.found.size;
}

// Which unfound difference (if any) a panel-space click lands on. The
// nearest hit point inside its radius wins, so overlapping rings resolve
// to the closest centre.
export function diffAt(run, x, y) {
  let best = null;
  let bestDist = Infinity;
  for (const diff of run.level.diffs) {
    if (run.found.has(diff.id)) continue;
    for (const p of diffHitPoints(run.level, diff)) {
      const d = Math.hypot(x - p.x, y - p.y);
      if (d <= diff.r && d < bestDist) { best = diff; bestDist = d; }
    }
  }
  return best;
}

export function alreadyFoundAt(run, x, y) {
  for (const diff of run.level.diffs) {
    if (!run.found.has(diff.id)) continue;
    for (const p of diffHitPoints(run.level, diff)) {
      if (Math.hypot(x - p.x, y - p.y) <= diff.r) return diff;
    }
  }
  return null;
}

function say(run, text, seconds) {
  run.message = text;
  run.messageUntil = run.elapsed + (seconds || 2.6);
}

// A click on either picture. Returns 'found' | 'wrong' | 'again' | 'over'.
export function clickAt(run, side, x, y) {
  if (run.status !== 'playing') return 'over';
  if (x < 0 || x > PANEL || y < 0 || y > PANEL) return 'over';
  const diff = diffAt(run, x, y);
  if (diff) {
    run.found.add(diff.id);
    const quick = run.elapsed - run.lastFindAt <= 12;
    run.combo = quick ? run.combo + 1 : 1;
    run.bestCombo = Math.max(run.bestCombo, run.combo);
    run.lastFindAt = run.elapsed;
    const gained = FIND_BASE + (run.combo - 1) * 25;
    run.score += gained;
    if (run.hintId === diff.id) run.hintId = null;
    run.ripples.push({ side, x, y, at: run.elapsed, good: true });
    say(run, `Found it — ${diff.label}. +${gained}${run.combo > 1 ? `  (combo x${run.combo})` : ''}`);
    if (remaining(run) === 0) finishWin(run);
    return 'found';
  }
  if (alreadyFoundAt(run, x, y)) {
    say(run, 'Already circled — keep hunting.');
    return 'again';
  }
  run.mistakes += 1;
  run.combo = 0;
  run.timeLeft = Math.max(0, run.timeLeft - WRONG_TIME_PENALTY);
  run.ripples.push({ side, x, y, at: run.elapsed, good: false });
  say(run, `Not a difference. −${WRONG_TIME_PENALTY}s`);
  if (run.timeLeft <= 0) finishLose(run);
  return 'wrong';
}

export function useHint(run) {
  if (run.status !== 'playing' || run.hintsLeft <= 0) return null;
  const unfound = run.level.diffs.filter((d) => !run.found.has(d.id));
  if (!unfound.length) return null;
  // Hint the difference whose centre is nearest the middle of the picture
  // first is unhelpful; hint the one unfound longest in authored order.
  const diff = unfound[0];
  run.hintsLeft -= 1;
  run.score = Math.max(0, run.score - HINT_SCORE_COST);
  run.hintId = diff.id;
  run.hintUntil = run.elapsed + 4;
  say(run, `Hint: watch the pulsing ring. −${HINT_SCORE_COST} points`, 3.4);
  return diff;
}

export function tick(run, dt) {
  if (run.status !== 'playing') return run.status;
  run.elapsed += dt;
  run.timeLeft -= dt;
  if (run.hintId && run.elapsed > run.hintUntil) run.hintId = null;
  run.ripples = run.ripples.filter((r) => run.elapsed - r.at < 0.9);
  if (run.timeLeft <= 0) {
    run.timeLeft = 0;
    finishLose(run);
  }
  return run.status;
}

function finishWin(run) {
  run.status = 'won';
  run.timeBonus = Math.round(run.timeLeft) * 5;
  run.score += run.timeBonus;
  const hintsUsed = run.level.hints - run.hintsLeft;
  run.stars = 1
    + (run.mistakes <= 2 && hintsUsed === 0 ? 1 : 0)
    + (run.elapsed <= run.level.par && run.mistakes <= 4 ? 1 : 0);
  say(run, 'Every difference found!', 99);
}

function finishLose(run) {
  run.status = 'lost';
  run.stars = 0;
  say(run, 'Time up!', 99);
}

export function formatClock(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

// Campaign progress: unlocked levels, best stars and best score per level.
export function freshProgress() {
  return { unlocked: 1, stars: LEVELS.map(() => 0), best: LEVELS.map(() => 0), totalScore: 0 };
}

export function recordWin(progress, run) {
  const i = run.levelIndex;
  progress.stars[i] = Math.max(progress.stars[i], run.stars);
  progress.best[i] = Math.max(progress.best[i], run.score);
  progress.unlocked = Math.max(progress.unlocked, Math.min(LEVELS.length, i + 2));
  progress.totalScore = progress.best.reduce((a, b) => a + b, 0);
  return progress;
}

export function campaignComplete(progress) {
  return progress.stars.every((s) => s > 0);
}
