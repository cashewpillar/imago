// Unit test for the camera rep counter in exercises.html, on synthetic landmark streams.
// No browser, no camera. The counter is extracted from <script id="rep-counter"> in the page.
// Run: node verify/rep-counter.test.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const html = fs.readFileSync(path.join(here, '..', 'exercises.html'), 'utf8');
const m = /<script id="rep-counter">([\s\S]*?)<\/script>/.exec(html);
if (!m) { console.error('rep-counter script block not found in exercises.html'); process.exit(2); }
const { RepCounter, REP_CFG } = new Function(`${m[1]}\nreturn { RepCounter, REP_CFG };`)();

// ── synthetic body ──────────────────────────────────────────────────────────
// Image-normalized coordinates, aspect 1. Torso (shoulder-mid to hip-mid) is 0.25 of the frame.
const TORSO = 0.25;
const BASE = {
  11: [0.42, 0.30], 12: [0.58, 0.30], 13: [0.38, 0.40], 14: [0.62, 0.40], 15: [0.36, 0.50], 16: [0.64, 0.50],
  23: [0.45, 0.55], 24: [0.55, 0.55], 25: [0.46, 0.75], 26: [0.54, 0.75], 27: [0.46, 0.92], 28: [0.54, 0.92],
};
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function gauss(r) { return Math.sqrt(-2 * Math.log(r() || 1e-9)) * Math.cos(2 * Math.PI * r()); }

// opts:
//   dur      seconds
//   period   seconds per rep (s) or fn(tMoving) -> period
//   amp      swing in torso lengths of the moving joints (peak to peak). Number or fn(rep index) -> number
//   dir      unit-ish [dx, dy] direction of motion
//   who      'all' joints move | 'wrists' only wrists move
//   noise    gaussian sigma, in torso lengths, per coordinate
//   pauses   [[t0, t1], ...] motion frozen in these intervals
//   delay    seconds still at the start position before the first rep
//   fps, seed, visDrop (probability a wrist goes low-visibility in a frame), drift (torso lengths/s body slide)
function frames(o) {
  const fps = o.fps || 30, r = rng(o.seed || 1);
  const dir = o.dir || [0, 1], dn = Math.hypot(...dir);
  const out = [];
  let phase = 0;                      // in reps
  const n = Math.round(o.dur * fps);
  for (let i = 0; i < n; i++) {
    const t = i / fps;
    const still = t < (o.delay || 0) || (o.pauses || []).some(([a, b]) => t >= a && t < b);
    if (!still) phase += 1 / fps / (typeof o.period === 'function' ? o.period(t) : o.period);
    const rep = Math.floor(phase);
    const A = typeof o.amp === 'function' ? o.amp(rep) : o.amp;
    const disp = A * (1 - Math.cos(2 * Math.PI * phase)) / 2 * TORSO;   // starts at the "top" (0), goes to A and back
    const slide = (o.drift || 0) * t * TORSO;
    const lm = Array.from({ length: 33 }, () => ({ x: 0.5, y: 0.5, visibility: 0 }));
    for (const [k, [x, y]] of Object.entries(BASE)) {
      const moves = o.who !== 'wrists' || k === '15' || k === '16';
      const dx = moves ? disp * dir[0] / dn : 0, dy = moves ? disp * dir[1] / dn : 0;
      let vis = 0.95 + 0.05 * r();
      if ((k === '15' || k === '16') && r() < (o.visDrop || 0)) vis = 0.2;
      lm[+k] = {
        x: x + dx + slide + (o.noise ? gauss(r) * o.noise * TORSO : 0),
        y: y + dy + (o.noise ? gauss(r) * o.noise * TORSO : 0),
        visibility: vis,
      };
    }
    out.push({ t, landmarks: lm, aspect: 1 });
  }
  return out;
}
function run(fr, cfg) {
  const rc = new RepCounter(cfg);
  const hist = [];
  for (const f of fr) hist.push([f.t, rc.push(f).count]);
  return { count: rc.count, hist, rc };
}
const countAt = (hist, t) => { let c = 0; for (const [tt, n] of hist) { if (tt > t) break; c = n; } return c; };

// ── tests ───────────────────────────────────────────────────────────────────
const results = [];
function test(name, fn) {
  try { const msg = fn(); results.push({ name, ok: true, msg }); }
  catch (e) { results.push({ name, ok: false, msg: e.message }); }
}
function eq(got, want, what = 'count') { if (got !== want) throw new Error(`${what}: got ${got}, want ${want}`); return `${what}=${got}`; }

for (const [period, reps] of [[1, 12], [2, 10], [4, 6]]) {
  test(`clean sine, ${period}s per rep, ${reps} reps`, () => eq(run(frames({ dur: reps * period + 0.4, period, amp: 0.6 })).count, reps));
}
test('clean sine, fast 0.8s per rep, 15 reps', () => eq(run(frames({ dur: 15 * 0.8 + 0.3, period: 0.8, amp: 0.6 })).count, 15));
test('start delay of 3s before the first rep', () => eq(run(frames({ dur: 3 + 10 * 2 + 0.4, period: 2, amp: 0.6, delay: 3 })).count, 10));
test('slow tempo (3s down, uneven) via varying period', () => eq(run(frames({ dur: 40, period: t => 2 + 0.5 * Math.sin(t / 3), amp: 0.7 })).count > 0, true, 'counted something'));

for (const [name, noise] of [['noise sigma 1.5% torso', 0.015], ['noise sigma 3% torso', 0.03]]) {
  for (const seed of [1, 2, 3]) {
    test(`${name}, seed ${seed}, 10 reps at 2s`, () => eq(run(frames({ dur: 20.4, period: 2, amp: 0.6, noise, seed })).count, 10));
  }
}
test('noise 3% torso at 1s per rep, 12 reps', () => eq(run(frames({ dur: 12.4, period: 1, amp: 0.6, noise: 0.03, seed: 4 })).count, 12));
test('wrists drop to low visibility 30% of frames', () => eq(run(frames({ dur: 20.4, period: 2, amp: 0.6, noise: 0.01, visDrop: 0.3, seed: 5 })).count, 10));

// Pauses: 10 reps of 2s, 8s frozen at top / bottom / mid. Phase at t is t/2 minus pause time, so reps stay 10.
for (const [label, at] of [['at the top', 6], ['at the bottom', 5], ['mid-swing', 5.5]]) {
  test(`mid-set pause ${at}s, 8s long (${label}), no phantom reps`, () => eq(run(frames({ dur: 20.4 + 8, period: 2, amp: 0.6, pauses: [[at, at + 8]], noise: 0.01, seed: 7 })).count, 10));
}
test('pause then resume: count holds during the pause', () => {
  const r = run(frames({ dur: 20.4 + 8, period: 2, amp: 0.6, pauses: [[9, 17]], noise: 0.01, seed: 8 }));
  const before = countAt(r.hist, 9.05), during = countAt(r.hist, 16.9);
  eq(before, during, 'count before pause vs end of pause');
  return eq(r.count, 10);
});

// Fidget and breathing must never count. Amplitudes are peak to peak in torso lengths.
for (const [what, amp, period] of [['breathing 4% at 4s', 0.04, 4], ['breathing 6% at 3s', 0.06, 3], ['fidget 10% at 1.5s', 0.10, 1.5], ['fidget 12% at 0.8s', 0.12, 0.8]]) {
  test(`${what} counts 0`, () => eq(run(frames({ dur: 60, period, amp, noise: 0.015, seed: 9 })).count, 0));
}
test('standing still with noise counts 0', () => eq(run(frames({ dur: 60, period: 2, amp: 0, noise: 0.02, seed: 10 })).count, 0));

for (const [name, dir] of [['vertical', [0, 1]], ['horizontal', [1, 0]], ['diagonal', [1, 1]], ['up-slope', [1, -0.4]]]) {
  test(`${name} motion, 10 reps at 2s`, () => eq(run(frames({ dur: 20.4, period: 2, amp: 0.6, dir, noise: 0.01, seed: 11 })).count, 10));
}
test('only wrists move (curl-like), 10 reps', () => eq(run(frames({ dur: 20.4, period: 2, amp: 0.8, who: 'wrists', noise: 0.01, seed: 12 })).count, 10));
test('small-range reps still count (25% torso swing), 10 reps', () => eq(run(frames({ dur: 20.4, period: 2, amp: 0.25, noise: 0.008, seed: 13 })).count, 10));
test('body sliding sideways 0.01 torso/s, 10 reps', () => eq(run(frames({ dur: 20.4, period: 2, amp: 0.6, drift: 0.01, noise: 0.01, seed: 14 })).count, 10));
test('15 fps camera, 10 reps at 2s', () => eq(run(frames({ dur: 20.4, period: 2, amp: 0.6, fps: 15, noise: 0.01, seed: 15 })).count, 10));

// First rep is counted retroactively once calibration confirms a full cycle, i.e. right when rep 1 completes.
test('first rep counted as soon as it completes (2s reps)', () => {
  const r = run(frames({ dur: 20.4, period: 2, amp: 0.6, noise: 0.01, seed: 16 }));
  eq(countAt(r.hist, 1.5), 0, 'count at 1.5s');
  eq(countAt(r.hist, 2.3), 1, 'count at 2.3s');
  eq(countAt(r.hist, 4.3), 2, 'count at 4.3s');
  return eq(r.count, 10);
});

// Partial reps after calibration. Documented behavior: a rep must reach about 65% of the established range at both ends.
test('6 full reps then 4 reps at 75% range: all 10 count', () => eq(run(frames({ dur: 20.4, period: 2, amp: r => r < 6 ? 0.6 : 0.45, noise: 0.008, seed: 17 })).count, 10));
test('6 full reps then 4 reps at 50% range: the half reps do NOT count (6)', () => eq(run(frames({ dur: 20.4, period: 2, amp: r => r < 6 ? 0.6 : 0.3, noise: 0.008, seed: 18 })).count, 6));
test('reps tapering 100% to 70% over 12 reps: all count', () => eq(run(frames({ dur: 24.4, period: 2, amp: r => 0.6 * (1 - 0.3 * r / 11), noise: 0.008, seed: 19 })).count, 12));
test('half reps from the very start never calibrate to full: still counted as the range (10)', () => eq(run(frames({ dur: 20.4, period: 2, amp: 0.3, noise: 0.008, seed: 20 })).count, 10));

// Direction changes mid-set (new exercise without reset): recalibrates, keeps the count.
test('axis changes after 5 reps (vertical to horizontal): keeps counting', () => {
  const a = frames({ dur: 10.4, period: 2, amp: 0.6, noise: 0.008, seed: 21 });
  const b = frames({ dur: 20.4, period: 2, amp: 0.6, dir: [1, 0], noise: 0.008, seed: 22 }).map(f => ({ ...f, t: f.t + 10.4 }));
  const r = run([...a, ...b]);
  if (r.count < 12 || r.count > 15) throw new Error(`count ${r.count}, want 12..15 (5 + 10 minus up to 3 lost while recalibrating)`);
  return `count=${r.count}`;
});

test('reset() starts a new set from zero', () => {
  const rc = new RepCounter();
  for (const f of frames({ dur: 10.4, period: 2, amp: 0.6 })) rc.push(f);
  eq(rc.count, 5, 'set 1');
  rc.reset();
  eq(rc.count, 0, 'after reset');
  for (const f of frames({ dur: 6.4, period: 2, amp: 0.6 })) rc.push(f);
  return eq(rc.count, 3, 'set 2');
});
test('bad frames are ignored (null landmarks, repeated timestamps, NaN)', () => {
  const rc = new RepCounter();
  const fr = frames({ dur: 10.4, period: 2, amp: 0.6 });
  for (const f of fr) { rc.push({ t: f.t, landmarks: null }); rc.push(f); rc.push(f); rc.push({ t: f.t + 1e-4, landmarks: f.landmarks.map(p => ({ ...p, x: NaN })) }); }
  return eq(rc.count, 5);
});
test('body out of frame (all low visibility) for 5s mid-set, no phantom reps', () => {
  const fr = frames({ dur: 25.4, period: 2, amp: 0.6, noise: 0.008, seed: 23 }).map(f => (f.t >= 10 && f.t < 15) ? { ...f, landmarks: f.landmarks.map(p => ({ ...p, visibility: 0.1 })) } : f);
  // body "moves on" during the gap: 2.5 reps happen unseen; the counter should not invent any and should resume after.
  const r = run(fr);
  const lost = countAt(r.hist, 15);
  eq(lost, countAt(r.hist, 10.2), 'count during gap');
  if (r.count < 9 || r.count > 12) throw new Error(`final count ${r.count}, want 9..12`);
  return `final=${r.count}`;
});

// Setup movement must not become the learned range: walk in from far and off-center for 3s, then do the set.
// The first rep may be lost while the walk-in leaves the calibration tail.
test('walking into position before the first rep does not block counting', () => {
  const set = frames({ dur: 3 + 20.4, period: 2, amp: 0.25, delay: 3, noise: 0.008, seed: 24 });
  const fr = set.map(f => {
    if (f.t >= 3) return f;
    const a = 1 - f.t / 3, at = (v, off) => 0.5 + (v - 0.5) * (1 - 0.5 * a) + off * a;
    return { ...f, landmarks: f.landmarks.map(p => ({ ...p, x: at(p.x, 0.3), y: at(p.y, 0) })) };
  });
  const r = run(fr);
  if (r.count < 9 || r.count > 10) throw new Error(`count ${r.count}, want 9..10`);
  return `count=${r.count}`;
});

// ── report ──────────────────────────────────────────────────────────────────
let failed = 0;
for (const r of results) {
  if (!r.ok) failed++;
  console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.msg ? `  (${r.msg})` : ''}`);
}
console.log(`\n${results.length - failed} passed, ${failed} failed. Config: ${JSON.stringify(REP_CFG)}`);
process.exit(failed ? 1 : 0);
