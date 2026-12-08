/* Behaviour checks for the new crayons and parts. */
const CC = require('./load')(false);
let failed = 0;
function expect(name, cond) { if (!cond) { failed++; console.log('  FAIL', name); } }
const { Sim, geom } = CC;
const F = 8.7;
const pos = b => { const p = b.getPosition(); return `(${p.x.toFixed(2)},${p.y.toFixed(2)})`; };
function run(level, strokes, T, every, watch) {
  const s = new Sim(level, strokes || []);
  s.quiet = true; s.start();
  const out = [];
  while (s.t < T && !s.won && !s.stalled) { s.step(); if (watch && Math.round(s.t * 120) % Math.round(every * 120) === 0) out.push(watch(s)); }
  return { s, out };
}
const ball = s => s.parts.find(p => p.type === 'ball');

// bouncy: drop a rubber ball on a flat green line
let r = run({ parts: [{ type: 'ball', style: 'rubber', x: 3, y: 2 }] }, [{ kind: 'bouncy', pts: [[2, 6], [4, 6]] }], 3, 0.25, s => pos(ball(s).bodies[0]));
console.log('bouncy:', r.out.join(' '));

// floaty rising alone and lifting a tennis ball resting on it
r = run({ parts: [{ type: 'ball', style: 'tennis', x: 5, y: 6.6 }] }, [{ kind: 'floaty', pts: [[4.4, 7], [5.6, 7], [4.4, 7.2], [5.6, 7.2]] }], 3, 0.5,
  s => 'blob' + pos(s.strokes[0].body) + ' ball' + pos(ball(s).bodies[0]));
console.log('floaty lift tennis:', r.out.join(' '));
r = run({ parts: [{ type: 'ball', style: 'bowling', x: 5, y: 6.5 }] }, [{ kind: 'floaty', pts: [[4.4, 7], [5.6, 7], [4.4, 7.2], [5.6, 7.2]] }], 2, 0.5,
  s => 'ball' + pos(ball(s).bodies[0]));
console.log('floaty vs bowling:', r.out.join(' '));

// hinge: horizontal arm pinned at left swings down and whacks a ball on a shelf
r = run({ parts: [{ type: 'plank', x1: 4, y1: 5, x2: 7, y2: 5 }, { type: 'ball', style: 'rubber', x: 6.3, y: 4.76 }] },
  [{ kind: 'hinge', pts: [[4.6, 2.5], [6.9, 2.5]] }], 3, 0.25, s => 'arm' + s.strokes[0].body.getAngle().toFixed(2) + ' ball' + pos(ball(s).bodies[0]));
console.log('hinge hammer:', r.out.join(' '));

// zoom: ball on the floor, red line rising to the right
r = run({ parts: [{ type: 'ball', style: 'rubber', x: 2, y: F - 0.3 }] }, [{ kind: 'zoom', pts: [[1.5, 8.62], [4, 8.3], [7, 6.5]] }], 3, 0.25, s => pos(ball(s).bodies[0]));
console.log('zoom uphill:', r.out.join(' '));

// magnet: steel ball rolls off a shelf; magnet to the right
r = run({ parts: [{ type: 'plank', x1: 1, y1: 3, x2: 4, y2: 3 }, { type: 'ball', style: 'steel', x: 2, y: 2.8, v: [2.5, 0] }] }, [{ kind: 'magnet', pts: [[7, 4], [7, 6]] }], 3, 0.25, s => pos(ball(s).bodies[0]));
console.log('magnet pull:', r.out.join(' '));

// dispenser + lava + counting cup
r = run({ goal: { need: 2, of: 3 }, live: { lava: true, time: 30 }, parts: [
  { type: 'dispenser', x: 3, y: 1, every: 1.5, count: 3, xs: [0, 0, 4] },
  { type: 'cup', x: 6, y: 7, w: 1.4, h: 0.8 },
  { type: 'block', x: 5.2, y: 7, w: 1.6, h: F - 7 }
] }, [{ kind: 'solid', pts: [[2.4, 3], [5.6, 6.2]] }], 20, 1, s => `d${s.delivered} l${s.lost}`);
console.log('dispenser/count:', r.out.join(' '), 'won', r.s.won, 'fail', r.s.failReason);

// boss takes hits
r = run({ parts: [{ type: 'dispenser', x: 3, y: 1, every: 1, count: 4 }, { type: 'boss', x: 8, y: F, w: 1.6, h: 1.8, hp: 3 }] },
  [{ kind: 'solid', pts: [[2.4, 3], [6.8, 6.5]] }], 15, 1, s => 'hp' + s.parts[1].st.hp);
console.log('boss:', r.out.join(' '), 'won', r.s.won);

// egg splat from a high drop vs gentle ramp
r = run({ goal: { need: 1, of: 1 }, parts: [{ type: 'ball', style: 'egg', x: 5, y: 1 }] }, [], 3, 0.5, s => `l${s.lost}`);
console.log('egg drop:', r.out.join(' '));

// erase split
console.log('eraseSplit:', JSON.stringify(geom.eraseSplit([[0, 0], [4, 0]], [2, 0], 0.3).map(p => p.map(q => q.map(v => +v.toFixed(2))))));

// meet: two tagged animals roll together and win; an empty sheet does not
r = run({ goal: { meet: ['puppy', 'kitten'] }, parts: [
  { type: 'ball', style: 'puppy', tag: 'puppy', x: 3, y: 2 },
  { type: 'ball', style: 'kitten', tag: 'kitten', x: 8, y: 2 }
] }, [{ kind: 'solid', pts: [[2.2, 2.6], [8, 6.2], [13, 2.6]] }], 6, 1, s => (s._met ? 'met' : 'no') + pos(s.parts[0].bodies[0]));
console.log('meet:', r.out.join(' '), 'won', r.s.won);
expect('meet', r.s.won);
r = run({ goal: { meet: ['puppy', 'kitten'] }, parts: [
  { type: 'ball', style: 'puppy', tag: 'puppy', x: 3, y: 3 },
  { type: 'block', x: 5, y: 2, w: 0.4, h: F - 2 },
  { type: 'ball', style: 'kitten', tag: 'kitten', x: 10, y: 3 }
] }, [], 4, 1, s => s.failReason || 'run');
console.log('meet empty:', 'won', r.s.won, 'fail', r.s.failReason);
expect('meet empty', !r.s.won);

// survive: a wall keeps the bee off the puppy; no wall and the bee hits
r = run({ goal: { survive: 3, protect: 'puppy' }, timeout: 8, parts: [
  { type: 'ball', style: 'puppy', tag: 'puppy', protect: true, x: 11, y: F - 0.28 },
  { type: 'ball', style: 'bee', x: 2, y: F - 0.45, v: [4, 0] }
] }, [{ kind: 'solid', pts: [[6, 6.2], [6, 8.65]] }], 6, 1, s => s.won ? 'won' : 't' + s.t.toFixed(1));
console.log('survive shield:', r.out.join(' '), 'won', r.s.won, 'fail', r.s.failReason);
expect('survive shield', r.s.won);
r = run({ goal: { survive: 3, protect: 'puppy' }, timeout: 8, parts: [
  { type: 'ball', style: 'puppy', tag: 'puppy', protect: true, x: 11, y: F - 0.28 },
  { type: 'ball', style: 'bee', x: 2, y: F - 0.45, v: [4, 0] }
] }, [], 6, 0.5, s => s.failReason || 't' + s.t.toFixed(1));
console.log('survive empty:', 'won', r.s.won, 'fail', r.s.failReason);
expect('survive empty', !r.s.won && r.s.failReason === 'hurt');

// upside-down gravity pulls an unfixed ball toward the ceiling
r = run({ gravity: [0, -10], timeout: 6, parts: [{ type: 'ball', style: 'rubber', x: 4, y: 6 }] }, [], 2, 0.5, s => pos(ball(s).bodies[0]));
console.log('flip gravity:', r.out.join(' '));
expect('flip gravity', ball(r.s).bodies[0].getPosition().y < 2);

// zero-g pocket clears gravityScale, and leaving restores it
r = run({ timeout: 8, parts: [
  { type: 'grav-zone', x: 4, y: 0, w: 3, h: 9, scale: 0 },
  { type: 'ball', style: 'marble', x: 2, y: 4, v: [3.2, 0] }
] }, [], 3, 0.25, s => {
  const b = ball(s).bodies[0];
  return pos(b) + ' g' + b.getGravityScale().toFixed(2);
});
console.log('grav zone:', r.out.join(' '));
expect('grav zone', r.out.some(line => line.includes('g0.00')) && r.out.some(line => /g1\.00/.test(line) && line.startsWith('(7')));

// a flip button drops the ball up into a ceiling basket
r = run({ timeout: 10, parts: [
  { type: 'plank', x1: 0.6, y1: 3.4, x2: 4.2, y2: 5.6, t: 0.18 },
  { type: 'plank', x1: 4.2, y1: 5.6, x2: 7.2, y2: 5.6, t: 0.18 },
  { type: 'ball', style: 'rubber', x: 1.3, y: 3.0 },
  { type: 'button', x: 6.2, y: 5.6, w: 0.9, fires: 'flip' },
  { type: 'block', x: 7.3, y: 4.4, w: 0.35, h: 1.4 },
  { type: 'grav-flip', when: 'flip' },
  { type: 'cup', x: 6.2, y: 0.4, w: 1.8, h: 1.0, angle: Math.PI, back: 'right', backH: 1.6 }
] }, [], 8, 1, s => (s.flipped ? 'up' : 'down') + pos(ball(s).bodies[0]));
console.log('grav flip cup:', r.out.join(' '), 'won', r.s.won);
expect('grav flip cup', r.s.won);

// portal: ball leaves ring A and comes out of ring B along B's arrow,
// and does not bounce straight back within the cooldown
{
  const level = { timeout: 6, parts: [
    { type: 'plank', x1: 0.4, y1: 3.2, x2: 3.4, y2: 5.0, t: 0.18 },
    { type: 'ball', style: 'rubber', x: 1.1, y: 2.8 },
    { type: 'portal', x: 4.4, y: 6.0, pair: 'a', dir: 'down', r: 0.48 },
    { type: 'portal', x: 11.2, y: 3.2, pair: 'a', dir: 'up', r: 0.48 }
  ] };
  const s = new Sim(level, [{ kind: 'solid', pts: [[2.8, 4.85], [4.5, 6.3]] }]);
  s.quiet = true; s.start();
  let appeared = null, back = false, prev = null;
  while (s.t < 4 && !s.stalled) {
    s.step();
    const b = ball(s).bodies[0], q = b.getPosition(), v = b.getLinearVelocity();
    if (!appeared && q.x > 8) appeared = { x: q.x, y: q.y, vx: v.x, vy: v.y, t: s.t };
    if (appeared && s.t < appeared.t + 0.25 && q.x < 6) back = true;
    prev = q;
  }
  console.log('portal:', appeared ? `out (${appeared.x.toFixed(2)},${appeared.y.toFixed(2)}) v(${appeared.vx.toFixed(2)},${appeared.vy.toFixed(2)})` : 'never', 'back', back);
  expect('portal exit', appeared && appeared.x > 10 && appeared.vy < -0.5);
  expect('portal cooldown', appeared && !back);
}

// a static blue line is not teleported
r = run({ timeout: 3, parts: [
  { type: 'portal', x: 3, y: 5, pair: 'a', dir: 'right' },
  { type: 'portal', x: 12, y: 5, pair: 'a', dir: 'right' }
] }, [{ kind: 'solid', pts: [[2.2, 5], [3.6, 5]] }], 1.5, 0.5, s => 'line' + s.strokes[0].body.getPosition().x.toFixed(2));
console.log('portal ignores line:', r.out.join(' '));
expect('portal ignores line', r.s.strokes[0].body.isStatic() && r.s.strokes[0].stroke.pts[0][0] < 3);

// moving slab + ice friction exist
r = run({ timeout: 4, parts: [
  { type: 'block', x: 2, y: 6, w: 2, h: 0.3, move: { dx: 2, period: 2 }, friction: 0.05, style: 'ice' },
  { type: 'ball', style: 'marble', x: 3, y: 5.5 }
] }, [], 1.2, 0.4, s => pos(ball(s).bodies[0]) + ' slab' + s.parts[0].bodies[0].getPosition().x.toFixed(2));
console.log('moving ice:', r.out.join(' '));
expect('moving ice', r.out[0].includes('slab') && r.out[0] !== r.out[r.out.length - 1]);
// bubble: a pin pops it and the pearl falls in; an empty sheet leaves the pearl on the ceiling
r = run({ timeout: 10, parts: [
  { type: 'block', x: 6.4, y: 0.2, w: 0.28, h: 5.2 },
  { type: 'block', x: 9.0, y: 0.2, w: 0.28, h: 5.2 },
  { type: 'bubble', x: 7.85, y: 7.5, carry: 'pearl' },
  { type: 'cup', x: 7.85, y: F, w: 1.8, h: 0.75, accept: 'pearl' }
] }, [{ kind: 'solid', pts: [[6.9, 3.3], [8.8, 3.3]] }], 8, 1, s => s.won ? 'won' : 't' + s.t.toFixed(1));
console.log('bubble pin:', r.out.join(' '), 'won', r.s.won);
expect('bubble pin', r.s.won);
r = run({ timeout: 8, parts: [
  { type: 'block', x: 6.4, y: 0.2, w: 0.28, h: 5.2 },
  { type: 'block', x: 9.0, y: 0.2, w: 0.28, h: 5.2 },
  { type: 'bubble', x: 7.85, y: 7.5, carry: 'pearl' },
  { type: 'cup', x: 7.85, y: F, w: 1.8, h: 0.75, accept: 'pearl' }
] }, [], 6, 1, s => s.failReason || 't');
console.log('bubble empty:', 'won', r.s.won, 'fail', r.s.failReason);
expect('bubble empty', !r.s.won);

// honey stops a ball; a bridge over it still delivers
r = run({ timeout: 8, parts: [
  { type: 'plank', x1: 0.4, y1: 3, x2: 2.4, y2: 5.2, t: 0.18 },
  { type: 'ball', style: 'marble', x: 1, y: 2.6, hold: 'start' },
  { type: 'glue', x: 2.6, y: 5.4, w: 3, h: 1.2, drag: 8 }
] }, [], 4, 0.5, s => pos(ball(s).bodies[0]));
console.log('glue sticks:', r.out.join(' '));
expect('glue sticks', ball(r.s).bodies[0].getPosition().x < 4.2);

// a spinning wheel throws the ball to the right
r = run({ timeout: 4, parts: [
  { type: 'wheel', x: 7, y: 5.5, r: 1.25, speed: 2.2 },
  { type: 'ball', style: 'rubber', x: 6.2, y: 2.4 }
] }, [], 3, 0.5, s => pos(ball(s).bodies[0]));
console.log('wheel fling:', r.out.join(' '));
expect('wheel fling', ball(r.s).bodies[0].getPosition().x > 9);

// firefly on its path meets a ball that was rolled up to wait
r = run({ timeout: 10, goal: { meet: ['seeker', 'firefly'] }, parts: [
  { type: 'plank', x1: 0.2, y1: 2.2, x2: 3.2, y2: 2.2, t: 0.2 },
  { type: 'pusher', x: 0.75, y: 2.02, dir: 1, reach: 0.7, speed: 2.4, when: 'start' },
  { type: 'ball', style: 'rubber', tag: 'seeker', x: 1.3, y: 1.96 },
  { type: 'firefly', x: 8.2, y: 4.6, rx: 3, period: 5, pull: 14, r: 0.32 },
  { type: 'block', x: 10.4, y: 4.3, w: 0.35, h: 1.2 }
] }, [{ kind: 'solid', pts: [[3.3, 2.6], [9.6, 4.55]] }], 8, 1, s => s._met ? 'met' : 'no');
console.log('firefly meet:', r.out.join(' '), 'won', r.s.won);
expect('firefly meet', r.s.won);
r = run({ timeout: 6, goal: { meet: ['seeker', 'firefly'] }, parts: [
  { type: 'ball', style: 'rubber', tag: 'seeker', x: 1.3, y: 2 },
  { type: 'plank', x1: 0.4, y1: 2.3, x2: 2.4, y2: 2.3, t: 0.16 },
  { type: 'firefly', x: 8.2, y: 4.6, rx: 3, period: 5, pull: 14, r: 0.32 }
] }, [], 4, 1, s => s.failReason || 'fly');
console.log('firefly empty:', 'won', r.s.won);
expect('firefly empty', !r.s.won);

if (failed) { console.log(failed + ' check(s) failed'); process.exitCode = 1; }
else console.log('new mechanics ok');
