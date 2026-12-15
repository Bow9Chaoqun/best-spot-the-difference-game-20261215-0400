// Double Take — game state, input, HUD and feedback.
// Two canvases show the same painted scene; picture B carries the level's
// declared differences. Clicking either picture marks a spot on both.
import { LEVELS, SCENE_W, SCENE_H, TOTAL_DIFFS } from './levels.js';
import { paintScene } from './painters.js';
import * as sfx from './audio.js';

const $ = (id) => document.getElementById(id);
const canvasA = $('canvasA'), canvasB = $('canvasB');
const ctxA = canvasA.getContext('2d'), ctxB = canvasB.getContext('2d');
const foundPill = $('foundPill'), timePill = $('timePill'), scorePill = $('scorePill');
const streakPill = $('streakPill'), timerFill = $('timerFill'), toast = $('toast');
const levelName = $('levelName'), levelDots = $('levelDots'), hintBtn = $('hintBtn');
const overlay = $('overlay');

const HINTS_PER_LEVEL = 3;
const state = {
  levelIndex: 0,
  found: new Set(),
  score: 0,
  levelScore: 0,
  streak: 0,
  bestStreak: 0,
  mistakes: 0,
  hintsLeft: HINTS_PER_LEVEL,
  hintsUsed: 0,
  timeLeft: LEVELS[0].time,
  playing: true,
  paused: false,
  finished: false,
  totalStars: 0,
  starsByLevel: [],
  wrongMarks: [],      // {x,y,until} red crosses, shown on both panels
  particles: [],       // celebratory sparks at a find
  hintMark: null,      // {x,y,until}
  cursor: { x: SCENE_W / 2, y: SCENE_H / 2, panel: 'A', visible: false },
  lastTickSecond: -1,
  toastTimer: 0,
};

const level = () => LEVELS[state.levelIndex];
const remaining = () => level().diffs.length - state.found.size;

function fmtTime(sec) {
  const s = Math.max(0, Math.ceil(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function showToast(text, bad = false) {
  toast.textContent = text;
  toast.classList.toggle('bad', bad);
  toast.classList.add('show');
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => toast.classList.remove('show'), 1700);
}

function updateHud() {
  const total = level().diffs.length;
  foundPill.textContent = `Found ${state.found.size}/${total} · ${remaining()} left`;
  timePill.textContent = `⏱ ${fmtTime(state.timeLeft)}`;
  timePill.classList.toggle('danger', state.playing && state.timeLeft <= 20);
  scorePill.textContent = `★ ${state.score.toLocaleString('en-US')}`;
  streakPill.textContent = state.streak >= 2 ? `🔥 Streak ×${state.streak}` : `Streak ×${state.streak}`;
  const frac = Math.max(0, state.timeLeft / level().time);
  timerFill.style.width = `${frac * 100}%`;
  timerFill.classList.toggle('low', frac <= 0.15);
  levelName.textContent = `Level ${state.levelIndex + 1} · ${level().name}`;
  $('hintCount').textContent = `(${state.hintsLeft})`;
  hintBtn.disabled = !state.playing || state.paused || state.hintsLeft <= 0 || remaining() === 0;
  levelDots.innerHTML = LEVELS.map((_, i) => {
    const cls = i < state.levelIndex || state.starsByLevel[i] ? 'done' : i === state.levelIndex ? 'now' : '';
    return `<i class="${cls}"></i>`;
  }).join('');
}

function startLevel(index, keepScore = true) {
  state.levelIndex = index;
  state.found = new Set();
  state.streak = 0;
  state.mistakes = 0;
  state.hintsLeft = HINTS_PER_LEVEL;
  state.hintsUsed = 0;
  state.levelScore = 0;
  state.timeLeft = level().time;
  state.playing = true;
  state.paused = false;
  state.finished = false;
  state.wrongMarks = [];
  state.particles = [];
  state.hintMark = null;
  state.lastTickSecond = -1;
  if (!keepScore) { state.score = 0; state.totalStars = 0; state.starsByLevel = []; state.bestStreak = 0; }
  overlay.hidden = true;
  $('pauseBtn').innerHTML = '⏸ Pause <kbd>P</kbd>';
  updateHud();
}

function burst(x, y) {
  const colors = ['#ffb703', '#7ee8d8', '#ef476f', '#ffffff'];
  for (let i = 0; i < 22; i++) {
    const a = Math.random() * Math.PI * 2;
    const speed = 40 + Math.random() * 110;
    state.particles.push({
      x, y,
      vx: Math.cos(a) * speed, vy: Math.sin(a) * speed - 46,
      born: performance.now(), life: 620 + Math.random() * 320,
      color: colors[i % colors.length], r: 2 + Math.random() * 3,
    });
  }
}

function markSpot(x, y) {
  if (!state.playing || state.paused || state.finished) return;
  const hit = level().diffs.find((d) =>
    !state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r + 8);
  if (hit) {
    state.found.add(hit.id);
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const points = 100 + (state.streak - 1) * 25;
    state.score += points;
    state.levelScore += points;
    if (state.hintMark && Math.hypot(state.hintMark.x - hit.x, state.hintMark.y - hit.y) < 4) state.hintMark = null;
    burst(hit.x, hit.y);
    sfx.playFound(state.streak);
    showToast(state.streak >= 3 ? `+${points} · ${hit.label} — streak ×${state.streak}!`
      : `+${points} · ${hit.label}`);
    updateHud();
    if (remaining() === 0) completeLevel();
  } else {
    // Tapping an already-found ring is forgiven; anything else costs.
    const already = level().diffs.some((d) =>
      state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r + 8);
    if (already) { showToast('Already found that one'); return; }
    state.mistakes += 1;
    state.streak = 0;
    state.score = Math.max(0, state.score - 25);
    state.levelScore = Math.max(0, state.levelScore - 25);
    state.timeLeft = Math.max(0, state.timeLeft - 3);
    state.wrongMarks.push({ x, y, until: performance.now() + 750 });
    for (const panel of [$('panelA'), $('panelB')]) {
      panel.classList.remove('shake');
      void panel.offsetWidth;
      panel.classList.add('shake');
    }
    sfx.playWrong();
    showToast('Not there · −25 pts · −3s', true);
    updateHud();
    if (state.timeLeft <= 0) timeUp();
  }
}

function useHint() {
  if (!state.playing || state.paused || state.finished || state.hintsLeft <= 0) return;
  const open = level().diffs.filter((d) => !state.found.has(d.id));
  if (!open.length) return;
  const pick = open[Math.floor(Math.random() * open.length)];
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.streak = 0;
  state.score = Math.max(0, state.score - 50);
  state.levelScore = Math.max(0, state.levelScore - 50);
  state.hintMark = { x: pick.x, y: pick.y, until: performance.now() + 2400 };
  sfx.playHint();
  showToast('Hint −50 pts · look inside the pulsing ring');
  updateHud();
}

function starsForLevel() {
  const timeFrac = state.timeLeft / level().time;
  let stars = 1;
  if (state.mistakes <= 3 && state.hintsUsed <= 1) stars = 2;
  if (state.mistakes <= 1 && state.hintsUsed === 0 && timeFrac >= 0.3) stars = 3;
  return stars;
}

function showCard({ kicker, title, stars, line, stats, primary, secondary, onPrimary, onSecondary }) {
  $('cardKicker').textContent = kicker;
  $('cardTitle').textContent = title;
  $('cardStars').innerHTML = [1, 2, 3]
    .map((i) => `<span class="${i <= stars ? '' : 'dim'}">★</span>`).join('');
  $('cardLine').textContent = line;
  $('cardStats').innerHTML = stats
    .map(([value, label]) => `<div><b>${value}</b><span>${label}</span></div>`).join('');
  const primaryBtn = $('cardPrimary'), secondaryBtn = $('cardSecondary');
  primaryBtn.textContent = primary;
  secondaryBtn.textContent = secondary;
  primaryBtn.onclick = () => { sfx.playClick(); onPrimary(); };
  secondaryBtn.onclick = () => { sfx.playClick(); onSecondary(); };
  overlay.hidden = false;
  primaryBtn.focus();
}

function completeLevel() {
  state.playing = false;
  toast.classList.remove('show');
  const timeBonus = Math.round(state.timeLeft) * 5;
  state.score += timeBonus;
  state.levelScore += timeBonus;
  const stars = starsForLevel();
  state.starsByLevel[state.levelIndex] = stars;
  state.totalStars = state.starsByLevel.reduce((a, b) => a + (b || 0), 0);
  sfx.playLevelClear();
  updateHud();
  const last = state.levelIndex === LEVELS.length - 1;
  setTimeout(() => {
    if (last) {
      state.finished = true;
      showCard({
        kicker: 'All scenes cleared',
        title: 'Eagle Eyes!',
        stars: Math.max(1, Math.round(state.totalStars / LEVELS.length)),
        line: `You found all ${TOTAL_DIFFS} differences across ${LEVELS.length} scenes.`,
        stats: [
          [state.score.toLocaleString('en-US'), 'final score'],
          [`${state.totalStars}/${LEVELS.length * 3}`, 'stars'],
          [`×${state.bestStreak}`, 'best streak'],
        ],
        primary: 'Play again ↺',
        secondary: 'Replay last scene',
        onPrimary: () => startLevel(0, false),
        onSecondary: () => startLevel(state.levelIndex),
      });
    } else {
      showCard({
        kicker: `Level ${state.levelIndex + 1} complete`,
        title: level().name,
        stars,
        line: `${level().blurb} Time bonus +${timeBonus}.`,
        stats: [
          [state.levelScore.toLocaleString('en-US'), 'level score'],
          [fmtTime(level().time - state.timeLeft), 'time taken'],
          [`${state.mistakes}`, state.mistakes === 1 ? 'wrong tap' : 'wrong taps'],
        ],
        primary: `Next: ${LEVELS[state.levelIndex + 1].name} →`,
        secondary: 'Replay level',
        onPrimary: () => startLevel(state.levelIndex + 1),
        onSecondary: () => startLevel(state.levelIndex),
      });
    }
  }, 650);
}

function timeUp() {
  if (!state.playing) return;
  state.playing = false;
  state.timeLeft = 0;
  toast.classList.remove('show');
  sfx.playTimeUp();
  updateHud();
  showCard({
    kicker: 'Time up',
    title: level().name,
    stars: 0,
    line: `${remaining()} ${remaining() === 1 ? 'difference is' : 'differences are'} still hiding. The rings show what you found.`,
    stats: [
      [`${state.found.size}/${level().diffs.length}`, 'found'],
      [state.score.toLocaleString('en-US'), 'score'],
      [`×${state.bestStreak}`, 'best streak'],
    ],
    primary: 'Try again ↺',
    secondary: state.levelIndex < LEVELS.length - 1 ? 'Skip scene →' : 'Back to scene 1',
    onPrimary: () => startLevel(state.levelIndex),
    onSecondary: () => startLevel((state.levelIndex + 1) % LEVELS.length),
  });
}

function togglePause() {
  if (!state.playing || state.finished) return;
  state.paused = !state.paused;
  $('pauseBtn').innerHTML = state.paused ? '▶ Resume <kbd>P</kbd>' : '⏸ Pause <kbd>P</kbd>';
  if (state.paused) {
    showCard({
      kicker: 'Paused',
      title: level().name,
      stars: 0,
      line: `${remaining()} left to find. Take a breath — the clock is stopped.`,
      stats: [[fmtTime(state.timeLeft), 'time left'], [state.score.toLocaleString('en-US'), 'score']],
      primary: 'Resume ▶',
      secondary: 'Restart level',
      onPrimary: togglePause,
      onSecondary: () => startLevel(state.levelIndex),
    });
  } else {
    overlay.hidden = true;
  }
  updateHud();
}

// ---------- drawing overlays ----------
function drawOverlays(ctx, panel, now) {
  for (const d of level().diffs) {
    if (!state.found.has(d.id)) continue;
    ctx.strokeStyle = '#12b76a';
    ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r * 0.82, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.9)';
    ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r * 0.82 + 4, 0, Math.PI * 2); ctx.stroke();
    // tick badge at the ring's top-right
    const bx = d.x + d.r * 0.62, by = d.y - d.r * 0.62;
    ctx.fillStyle = '#12b76a';
    ctx.beginPath(); ctx.arc(bx, by, 10, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(bx - 4.5, by); ctx.lineTo(bx - 1.2, by + 3.6); ctx.lineTo(bx + 5, by - 3.8);
    ctx.stroke();
  }
  if (state.hintMark && now < state.hintMark.until) {
    const pulse = 30 + Math.sin(now / 130) * 7;
    ctx.strokeStyle = '#ffb703'; ctx.lineWidth = 4;
    ctx.setLineDash([9, 7]);
    ctx.beginPath(); ctx.arc(state.hintMark.x, state.hintMark.y, pulse, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#ffb703';
    ctx.beginPath(); ctx.arc(state.hintMark.x, state.hintMark.y - pulse - 4, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#4a2f00';
    ctx.font = '900 15px system-ui, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('?', state.hintMark.x, state.hintMark.y - pulse - 3);
  }
  state.wrongMarks = state.wrongMarks.filter((m) => now < m.until);
  for (const m of state.wrongMarks) {
    ctx.strokeStyle = '#e63946'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    const r = 13;
    ctx.beginPath();
    ctx.moveTo(m.x - r, m.y - r); ctx.lineTo(m.x + r, m.y + r);
    ctx.moveTo(m.x + r, m.y - r); ctx.lineTo(m.x - r, m.y + r);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(230,57,70,.55)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(m.x, m.y, 20, 0, Math.PI * 2); ctx.stroke();
  }
  state.particles = state.particles.filter((p) => now - p.born < p.life);
  for (const p of state.particles) {
    const t = (now - p.born) / 1000;
    const x = p.x + p.vx * t;
    const y = p.y + p.vy * t + 190 * t * t;
    ctx.globalAlpha = Math.max(0, 1 - (now - p.born) / p.life);
    ctx.fillStyle = p.color;
    ctx.beginPath(); ctx.arc(x, y, p.r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  if (state.cursor.visible && state.cursor.panel === panel && state.playing && !state.paused) {
    const { x, y } = state.cursor;
    ctx.strokeStyle = '#ffb703'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(x, y, 17, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 24, y); ctx.lineTo(x - 9, y);
    ctx.moveTo(x + 9, y); ctx.lineTo(x + 24, y);
    ctx.moveTo(x, y - 24); ctx.lineTo(x, y - 9);
    ctx.moveTo(x, y + 9); ctx.lineTo(x, y + 24);
    ctx.stroke();
    ctx.fillStyle = '#ffb703';
    ctx.beginPath(); ctx.arc(x, y, 2.6, 0, Math.PI * 2); ctx.fill();
  }
}

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (state.playing && !state.paused) {
    state.timeLeft -= dt;
    const sec = Math.ceil(state.timeLeft);
    if (sec !== state.lastTickSecond) {
      state.lastTickSecond = sec;
      if (sec <= 10 && sec > 0) sfx.playTick();
      updateHud();
    }
    if (state.timeLeft <= 0) timeUp();
  }
  paintScene(ctxA, level(), 'A');
  drawOverlays(ctxA, 'A', now);
  paintScene(ctxB, level(), 'B');
  drawOverlays(ctxB, 'B', now);
  requestAnimationFrame(frame);
}

// ---------- input ----------
function canvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * SCENE_W,
    y: ((event.clientY - rect.top) / rect.height) * SCENE_H,
  };
}
for (const [canvas, panel] of [[canvasA, 'A'], [canvasB, 'B']]) {
  canvas.addEventListener('pointerdown', (event) => {
    const p = canvasPoint(canvas, event);
    state.cursor = { ...p, panel, visible: false };
    markSpot(p.x, p.y);
  });
  canvas.addEventListener('focus', () => {
    state.cursor.panel = panel;
  });
}

hintBtn.addEventListener('click', useHint);
$('pauseBtn').addEventListener('click', togglePause);
$('restartBtn').addEventListener('click', () => { sfx.playClick(); startLevel(state.levelIndex); });
$('soundBtn').addEventListener('click', toggleSound);
function toggleSound() {
  sfx.setMuted(!sfx.isMuted());
  $('soundBtn').innerHTML = sfx.isMuted() ? '🔇 Muted <kbd>M</kbd>' : '🔊 Sound <kbd>M</kbd>';
  if (!sfx.isMuted()) sfx.playClick();
}

document.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'h') { useHint(); return; }
  if (key === 'p') { togglePause(); return; }
  if (key === 'r') { startLevel(state.levelIndex); return; }
  if (key === 'm') { toggleSound(); return; }
  if (key === 'q') {
    state.cursor.panel = state.cursor.panel === 'A' ? 'B' : 'A';
    state.cursor.visible = true;
    (state.cursor.panel === 'A' ? canvasA : canvasB).focus();
    return;
  }
  const step = event.shiftKey ? 26 : 11;
  const moves = { arrowleft: [-step, 0], arrowright: [step, 0], arrowup: [0, -step], arrowdown: [0, step] };
  if (moves[key]) {
    event.preventDefault();
    state.cursor.visible = true;
    state.cursor.x = Math.min(SCENE_W - 6, Math.max(6, state.cursor.x + moves[key][0]));
    state.cursor.y = Math.min(SCENE_H - 6, Math.max(6, state.cursor.y + moves[key][1]));
  } else if ((key === 'enter' || key === ' ') && state.cursor.visible &&
             document.activeElement !== document.body &&
             (document.activeElement === canvasA || document.activeElement === canvasB)) {
    event.preventDefault();
    markSpot(state.cursor.x, state.cursor.y);
  }
});

// Small read-only hook so automated smoke tests can aim real mouse clicks at
// real differences and read back the scoreboard. It cannot change the game.
window.__spotGame = {
  snapshot: () => ({
    level: state.levelIndex + 1,
    levelName: level().name,
    found: state.found.size,
    total: level().diffs.length,
    remaining: remaining(),
    score: state.score,
    streak: state.streak,
    mistakes: state.mistakes,
    hintsLeft: state.hintsLeft,
    timeLeft: Math.round(state.timeLeft),
    playing: state.playing,
    paused: state.paused,
    finished: state.finished,
    overlayVisible: !overlay.hidden,
    foundText: foundPill.textContent,
  }),
  diffs: () => level().diffs.map((d) => ({ ...d, found: state.found.has(d.id) })),
  levels: () => LEVELS.map((l) => ({ name: l.name, diffs: l.diffs.length })),
};

startLevel(0, false);
showToast('Find 7 differences in Harbor Morning!');
requestAnimationFrame(frame);
