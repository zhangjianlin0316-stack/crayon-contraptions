/* Harder back halves for worlds 11–20.
   Each layout was checked headless: the stored strokes win, a blank sheet
   does not, and the strokes stay outside every red no-draw zone.
   Worlds 1–10 and each world's first two lessons are left as they are. */
(function (root) {
  'use strict';
  const CC = root.CC || (root.CC = {});
  const L = CC.HAND || (CC.HAND = []);
  const F = 8.7;

  function put(lv) {
    const num = +String(lv.id).split('-').pop();
    if (!(num >= 151)) return;
    const i = L.findIndex(function (x) { return x.id === lv.id; });
    if (i < 0) throw new Error('no level to replace: ' + lv.id);
    L[i] = lv;
  }

  function cupAt(x, y, o) {
    o = o || {};
    const w = o.w || 1.5, h = o.h || 0.8;
    const cup = { type: 'cup', x: x, y: y, w: w, h: h, back: 'right', backH: o.backH || 1.4, label: o.label };
    if (o.accept) cup.accept = o.accept;
    if (o.style) cup.style = o.style;
    const parts = [];
    if (y < F - 0.05) parts.push({ type: 'block', x: +(x - w / 2 - 0.4).toFixed(2), y: y, w: +(w + 0.8).toFixed(2), h: +(F - y).toFixed(2), style: o.stand || 'books', text: o.text });
    parts.push(cup);
    return { parts: parts, end: [+(x - 1.05).toFixed(2), +(y - h - 0.4).toFixed(2)] };
  }

  function shaft(cx, h) {
    return [
      { type: 'block', x: +(cx - 1.45).toFixed(2), y: 0.2, w: 0.28, h: h, style: 'wood' },
      { type: 'block', x: +(cx + 1.45).toFixed(2), y: 0.2, w: 0.28, h: h, style: 'wood' }
    ];
  }

  function pearl(cx) {
    return { type: 'cup', x: cx, y: F, w: 1.7, h: 0.72, accept: 'pearl' };
  }

  function push(y) {
    return [
      { type: 'plank', x1: 0.2, y1: y, x2: 3.6, y2: y, t: 0.22 },
      { type: 'pusher', x: 0.75, y: +(y - 0.18).toFixed(2), dir: 1, reach: 0.7, speed: 3, when: 'start', label: 'A' },
      { type: 'ball', style: 'rubber', x: 1.3, y: +(y - 0.24).toFixed(2), label: 'B' }
    ];
  }

  const GAP = { type: 'nodraw', x: 5.4, y: 3.3, w: 1.6, h: 0.9 };
  const SHELF = { type: 'plank', x1: 4.8, y1: 3.6, x2: 7.4, y2: 3.6, t: 0.18 };

  function tube(o) {
    o = o || {};
    const d = { type: 'dispenser', x: 1.8, y: 0.8, every: o.every || 1.5, count: o.count || 6, first: o.first || 0.3, style: o.style || 'rubber', label: 'A' };
    if (o.cloud) d.kind = 'cloud';
    return [d, SHELF, GAP];
  }

  const TUBE_STROKES = [
    { kind: 'solid', pts: [[1.6, 1.5], [4.9, 3.4]] },
    { kind: 'solid', pts: [[7.3, 3.8], [12.2, 6.8]] }
  ];

  function boss(x, look, name, o) {
    o = o || {};
    return {
      type: 'boss', x: x, y: F, w: o.w || 2, h: o.h || 2, hp: o.hp || 4,
      swallow: o.swallow !== false, minHit: o.minHit == null ? 0.6 : o.minHit,
      look: look, name: name, label: 'B', stomp: o.stomp
    };
  }

  function base(o) {
    const lv = {
      id: o.id, name: o.name, verb: o.verb || '成了！',
      story: o.story, tip: o.tip,
      crayons: o.crayons || ['solid', 'bouncy'],
      ink: o.ink || 20, par: o.par || [10, 16],
      timeout: o.timeout || 14,
      parts: o.parts, solution: o.solution
    };
    if (o.goal) lv.goal = o.goal;
    if (o.gravity) lv.gravity = o.gravity;
    if (o.boss) lv.boss = o.boss;
    return lv;
  }

  function clock(o) {
    put(base(Object.assign({ crayons: ['solid'], timeout: o.timeout || 12 }, o)));
  }

  /* ---------- 11 风之岛：103–110 ---------- */
  put(base({
    id: 'wind-103', name: '拱线扎气球', verb: '嘭！',
    story: '风 (A) 推着沙滩球 (B)。直线够不着气球 (D)。先把线抬起来，再伸到气球面前。',
    tip: '线可以拐弯。先接住球，再送到气球前面。',
    parts: [
      { type: 'plank', x1: 0.2, y1: 4.6, x2: 3.4, y2: 4.6, t: 0.2 },
      { type: 'ball', style: 'beach', x: 2.0, y: 4.1, label: 'B' },
      { type: 'fan', x: 0.5, y: 4.0, dir: 'right', on: true, power: 0.9, reach: 6, width: 1.4, label: 'A' },
      { type: 'fan', x: 15.2, y: 6.4, dir: 'left', on: true, power: 0.35, reach: 3, width: 1.2 },
      { type: 'balloon', x: 12.8, y: 3.2, r: 0.48, tie: [12.6, 7.5], label: 'D' },
      { type: 'block', x: 8.5, y: 5.2, w: 0.5, h: F - 5.2, style: 'wood' },
      { type: 'deco', kind: 'palm', x: 15.4, y: F, s: 0.75 },
      { type: 'label', x: 6.2, y: 3.6, text: 'C', you: true }
    ],
    solution: [{ kind: 'solid', pts: [[3.6, 4.4], [7.2, 3.4], [11.2, 3.3]] }]
  }));

  put(base({
    id: 'wind-104', name: '从云下绕上去', verb: '嘭！',
    story: '红云挡住了高高的捷径。风 (A) 推着沙滩球。从红云下面绕过去，再抬起来扎破气球 (D)。',
    tip: '红区不能画。先向下绕开它，再把线送回气球前面。',
    parts: [
      { type: 'plank', x1: 0.2, y1: 5.4, x2: 3.2, y2: 5.4, t: 0.2 },
      { type: 'ball', style: 'beach', x: 1.8, y: 4.9, label: 'B' },
      { type: 'fan', x: 0.45, y: 4.8, dir: 'right', on: true, power: 0.95, reach: 7, width: 1.4, label: 'A' },
      { type: 'balloon', x: 11.4, y: 4.4, r: 0.48, tie: [11.2, 7.6], label: 'D' },
      { type: 'block', x: 7.6, y: 6.0, w: 0.45, h: F - 6.0, style: 'wood' },
      { type: 'nodraw', x: 4.6, y: 3.6, w: 2.2, h: 1.6 },
      { type: 'deco', kind: 'cloud', x: 5.6, y: 1.2 }
    ],
    solution: [{ kind: 'solid', pts: [[3.3, 5.2], [6.2, 6.2], [9.4, 5.6], [11.0, 4.6]] }]
  }));

  put(base({
    id: 'wind-105', name: '远处那只才算', verb: '嘭！',
    story: '近处的气球是幌子，扎破它也不算赢。风 (A) 要把沙滩球 (B) 送去扎破最右边那只 (D)。',
    tip: '线要够到远处。中间那只碰破了也还会继续。',
    parts: [
      { type: 'plank', x1: 0.2, y1: 4.2, x2: 3.2, y2: 4.2, t: 0.2 },
      { type: 'ball', style: 'beach', x: 1.8, y: 3.7, label: 'B' },
      { type: 'fan', x: 0.45, y: 3.6, dir: 'right', on: true, power: 1.0, reach: 8, width: 1.5, label: 'A' },
      { type: 'balloon', x: 8.2, y: 3.6, r: 0.42, tie: [8.0, 7.4], goal: false },
      { type: 'balloon', x: 12.6, y: 4.6, r: 0.42, tie: [12.4, 7.6], label: 'D' },
      { type: 'block', x: 10.2, y: 5.6, w: 0.4, h: F - 5.6, style: 'wood' }
    ],
    solution: [{ kind: 'solid', pts: [[3.4, 4.0], [6.4, 3.4], [9.2, 4.2], [11.6, 4.8]] }]
  }));

  put(base({
    id: 'wind-106', name: '绕开红牌子', verb: '灯亮了！',
    story: '红牌子挡着直路。手套 (A) 推出小球 (B)，你的线要绕到按钮 (C)，灯才会亮。',
    tip: '不能穿进红区。先沉下去，再把球送到按钮上。',
    crayons: ['solid'],
    parts: [
      { type: 'plank', x1: 0.2, y1: 2.6, x2: 3.6, y2: 2.6, t: 0.22 },
      { type: 'pusher', x: 0.75, y: 2.42, dir: 1, reach: 0.7, speed: 3, when: 'start', label: 'A' },
      { type: 'ball', style: 'rubber', x: 1.3, y: 2.36, label: 'B' },
      { type: 'nodraw', x: 5.4, y: 3.2, w: 2.6, h: 2.0 },
      { type: 'block', x: 9.2, y: 6.5, w: 6.2, h: F - 6.5, style: 'box', text: '灯座' },
      { type: 'button', x: 12.0, y: 6.5, w: 1.3, fires: 'L', label: 'C' },
      { type: 'lamp', id: 'L', x: 14.4, y: 6.5, when: 'L', label: 'D' }
    ],
    solution: [{ kind: 'solid', pts: [[3.8, 3.1], [5.2, 5.4], [8.2, 5.6], [11.2, 6.3]] }]
  }));

  (function () {
    const c = cupAt(13.2, 6.6, { w: 1.8, h: 0.95, label: 'D' });
    put(base({
      id: 'wind-107', name: '开门再吹', verb: '飞出去了！',
      story: '沙滩球被一扇门关着，风扇已经在吹。先用小球按下开关 (C)，门才开，再画一条路把沙滩球送进篮子 (D)。',
      tip: '要画两笔：一笔去按开关，一笔接住被风吹出来的大球。',
      parts: [
        { type: 'plank', x1: 0.2, y1: 2.2, x2: 3.4, y2: 2.2, t: 0.2 },
        { type: 'pusher', x: 0.75, y: 2.02, dir: 1, reach: 0.7, speed: 3, when: 'start', label: 'A' },
        { type: 'ball', style: 'marble', x: 1.3, y: 2.03, label: 'B' },
        { type: 'button', x: 6.4, y: 4.6, w: 0.8, fires: 'g1', label: 'C' },
        { type: 'plank', x1: 5.2, y1: 4.6, x2: 7.6, y2: 4.6, t: 0.16 },
        { type: 'gate', x1: 4.6, y1: 6.3, x2: 4.6, y2: 7.6, t: 0.16, when: 'g1' },
        { type: 'plank', x1: 0.3, y1: 6.7, x2: 4.4, y2: 6.7, t: 0.18 },
        { type: 'ball', style: 'beach', x: 2.2, y: 6.2 },
        { type: 'fan', x: 0.4, y: 6.1, dir: 'right', on: true, power: 1.05, reach: 8, width: 1.5 },
        { type: 'deco', kind: 'palm', x: 15.3, y: F, s: 0.7 }
      ].concat(c.parts),
      solution: [
        { kind: 'solid', pts: [[3.5, 2.7], [6.2, 4.4]] },
        { kind: 'solid', pts: [[4.5, 6.5], c.end] }
      ]
    }));
  })();

  (function () {
    const c = cupAt(13.2, 7.15, { label: 'C' });
    put(base({
      id: 'wind-108', name: '管子分两段', verb: '接住了！',
      story: '管子 (A) 往下掉球。红块挡住一口气画到头的路。先把球接到平台上，再画第二段送进篮子 (C)。',
      tip: '两笔分开画。第一笔只接到平台，第二笔从平台连到篮子。',
      parts: tube({ count: 4 }).concat(c.parts),
      solution: [
        { kind: 'solid', pts: [[1.6, 1.5], [4.9, 3.4]] },
        { kind: 'solid', pts: [[7.3, 3.8], c.end] }
      ]
    }));
  })();

  (function () {
    const c = cupAt(12.8, 6.4, { label: 'D' });
    put(base({
      id: 'wind-109', name: '岩浆上的两段桥', verb: '没掉下去！',
      story: '手套 (A) 推出小球 (B)。红区挡在半空，下面是岩浆。先接到中间的平台，再画第二段进篮子 (D)。掉下去就没了。',
      tip: '直直的一条会穿进红区。绕到红区下面，分两笔走。',
      parts: push(2.6).concat([
        { type: 'lava', x: 3.8, y: 8.35, w: 7.2, h: 0.4 },
        { type: 'nodraw', x: 5.6, y: 2.4, w: 2.4, h: 2.6 },
        { type: 'plank', x1: 6.6, y1: 5.2, x2: 8.8, y2: 5.2, t: 0.16 },
        { type: 'deco', kind: 'palm', x: 15.2, y: F, s: 0.65 }
      ], c.parts),
      solution: [
        { kind: 'solid', pts: [[3.8, 3.2], [5.45, 5.2], [6.9, 5.15]] },
        { kind: 'solid', pts: [[8.6, 5.3], c.end] }
      ]
    }));
  })();

  put(base({
    id: 'wind-110', name: '风暴巨鸟', verb: '刮跑了！', boss: '风暴巨鸟',
    story: '风暴巨鸟 (B) 要打中四次。红块挡住了从管子 (A) 直接滑过去的路。先接到平台，再把球送上它的身子。',
    tip: '和上一关一样要分两段，不过这次要连续打中。轻轻碰上不算。',
    timeout: 22,
    parts: tube().concat([
      boss(13.2, 'bird', '风暴巨鸟'),
      { type: 'block', x: 10.6, y: 6.6, w: 0.45, h: F - 6.6, style: 'wood' },
      { type: 'deco', kind: 'palm', x: 15.3, y: F, s: 0.7 }
    ]),
    solution: TUBE_STROKES
  }));

  /* ---------- 12 积木工坊 ---------- */
  (function () {
    const c = cupAt(13, 6.6, { accept: 'bowling', label: 'D' });
    put(base({
      id: 'crate-114', name: '先按再放球', verb: '送到了！',
      story: '大门关着保龄球。先让玻璃珠按下开关 (C)，门打开，再画一条路把保龄球送进篮子 (D)。',
      tip: '两笔都要画。只按开关、或只画后面的路，都到不了。',
      crayons: ['solid'],
      parts: [
        { type: 'plank', x1: 0.2, y1: 2.2, x2: 3.4, y2: 2.2, t: 0.2 },
        { type: 'pusher', x: 0.75, y: 2.02, dir: 1, reach: 0.7, speed: 3, when: 'start', label: 'A' },
        { type: 'ball', style: 'marble', x: 1.3, y: 2.03, label: 'B' },
        { type: 'button', x: 6.4, y: 4.6, w: 0.8, fires: 'g1', label: 'C' },
        { type: 'plank', x1: 5.2, y1: 4.6, x2: 7.6, y2: 4.6, t: 0.16 },
        { type: 'plank', x1: 9.2, y1: 2.0, x2: 10.6, y2: 2.0, t: 0.16 },
        { type: 'gate', x1: 11.8, y1: 2.0, x2: 10.6, y2: 2.0, t: 0.14, when: 'g1' },
        { type: 'ball', style: 'bowling', x: 11.2, y: 1.66 }
      ].concat(c.parts),
      solution: [
        { kind: 'solid', pts: [[3.5, 2.7], [6.2, 4.4]] },
        { kind: 'solid', pts: [[10.8, 2.6], c.end] }
      ]
    }));
  })();

  (function () {
    const c = cupAt(12.8, 6.4, { label: 'C' });
    put(base({
      id: 'crate-116', name: '传送带转个弯', verb: '下班！',
      story: '传送带 (A) 把网球送出来。红块挡着直槽，下面是岩浆。先接到平台，再画第二段进篮子 (C)。',
      tip: '球会自己走到带子尽头。你的第一笔从那儿开始，别穿进红区。',
      parts: [
        { type: 'conveyor', x1: 0.3, x2: 5.2, y: 2.8, speed: 2.4, label: 'A' },
        { type: 'ball', style: 'tennis', x: 1.8, y: 2.6, label: 'B' },
        { type: 'nodraw', x: 7.3, y: 3.6, w: 1.1, h: 1.2 },
        { type: 'plank', x1: 6.8, y1: 5.0, x2: 8.8, y2: 5.0, t: 0.16 },
        { type: 'lava', x: 4.6, y: 8.35, w: 6, h: 0.35 }
      ].concat(c.parts),
      solution: [
        { kind: 'solid', pts: [[5.2, 3.3], [7.0, 4.85]] },
        { kind: 'solid', pts: [[8.6, 5.15], c.end] }
      ]
    }));
  })();

  (function () {
    const c = cupAt(12.6, 7.05, { label: 'C' });
    put(base({
      id: 'crate-118', name: '贴着红区走', verb: '好险！',
      story: '红区悬在半空，下面是岩浆。手套 (A) 推出小球 (B)。线要贴着红区的下沿绕过去，再进篮子 (C)。',
      tip: '不能从红区里面穿。先在红区左边沉下去，再从它脚下连到篮子。',
      parts: push(2.6).concat([
        { type: 'lava', x: 4, y: 8.35, w: 6.2, h: 0.4 },
        { type: 'nodraw', x: 5.2, y: 2.8, w: 4.2, h: 2.2 }
      ], c.parts),
      solution: [{ kind: 'solid', pts: [[3.9, 3.2], [5.05, 5.15], [6.4, 5.5], [10.6, 5.9], c.end] }]
    }));
  })();

  put(base({
    id: 'crate-120', name: '装箱工头', verb: '收工！', boss: '装箱工头',
    story: '工头 (B) 要挨四下。红块不让你从管子 (A) 一笔画过去。先接到平台，再把球送上去。',
    tip: '分两段。没接住的球会掉在台子下面，打不着。',
    timeout: 22, crayons: ['solid', 'loose'],
    parts: tube().concat([
      boss(13.2, 'foreman', '装箱工头'),
      { type: 'block', x: 10.6, y: 6.6, w: 0.45, h: F - 6.6, style: 'box', text: '台' },
      { type: 'crate', x: 15.1, y: 2.2, w: 0.7, h: 0.7, letter: '箱' },
      { type: 'plank', x1: 14.4, y1: 2.6, x2: 15.8, y2: 2.6, t: 0.12 }
    ]),
    solution: TUBE_STROKES
  }));

  /* ---------- 13 动物 ---------- */
  put(base({
    id: 'paw-127', name: '左右都有蜂', verb: '两边都挡住了！',
    story: '蜜蜂从左右两边一起飞向中间的小狗。一边一堵墙，它才能安稳待够 5 秒。',
    tip: '两堵墙都要够到地面。只挡一边，另一边的蜜蜂还是会过来。',
    timeout: 12, crayons: ['solid'], ink: 16, par: [6, 12],
    goal: { survive: 5, protect: 'puppy' },
    parts: [
      { type: 'ball', style: 'puppy', tag: 'puppy', protect: true, x: 8, y: F - 0.28, label: 'A' },
      { type: 'dispenser', kind: 'hive', x: 1.4, y: 8.15, every: 1.1, count: 4, first: 0.3, style: 'bee', v: [3.5, 0] },
      { type: 'dispenser', kind: 'hive', x: 14.6, y: 8.15, every: 1.1, count: 4, first: 0.5, style: 'bee', v: [-3.5, 0] },
      { type: 'label', x: 8, y: 5.6, text: 'B', you: true }
    ],
    solution: [
      { kind: 'solid', pts: [[4.2, 6.6], [4.2, 8.65]] },
      { kind: 'solid', pts: [[11.8, 6.6], [11.8, 8.65]] }
    ]
  }));

  put(base({
    id: 'paw-128', name: '屋顶和墙', verb: '都挡住了！',
    story: '左边的蜜蜂贴着地飞，上面还有蜜蜂往下掉。小狗需要一堵墙，还需要一片屋顶。',
    tip: '墙挡住横着飞的，屋顶挡住往下掉的。两笔都要够长。',
    timeout: 12, crayons: ['solid'], ink: 18, par: [8, 14],
    goal: { survive: 5, protect: 'puppy' },
    parts: [
      { type: 'ball', style: 'puppy', tag: 'puppy', protect: true, x: 8, y: F - 0.28, label: 'A' },
      { type: 'dispenser', kind: 'hive', x: 1.2, y: 8.15, every: 1.0, count: 4, first: 0.3, style: 'bee', v: [3.4, 0] },
      { type: 'dispenser', x: 8, y: 0.55, every: 1.1, count: 4, first: 0.6, style: 'bee', v: [0, 3.2], label: 'B' }
    ],
    solution: [
      { kind: 'solid', pts: [[4.6, 6.8], [4.6, 8.65]] },
      { kind: 'solid', pts: [[5.4, 6.6], [10.6, 6.6]] }
    ]
  }));

  put(base({
    id: 'paw-130', name: '大灰狼', verb: '赶走了！', boss: '大灰狼',
    story: '大灰狼 (B) 要打中四次。红块挡住直路。先把管子 (A) 里的球接到平台，再送上去。小狗已经躲在角落，别让球砸到它。',
    tip: '分两段打狼。小狗在左上角，斜坡不要朝它。',
    timeout: 22,
    goal: { protect: 'puppy' },
    parts: tube().concat([
      boss(13.2, 'wolf', '大灰狼', { stomp: true }),
      { type: 'block', x: 10.6, y: 6.6, w: 0.45, h: F - 6.6, style: 'wood' },
      { type: 'plank', x1: 0.2, y1: 1.2, x2: 1.6, y2: 1.2, t: 0.12 },
      { type: 'ball', style: 'puppy', tag: 'puppy', protect: true, x: 0.7, y: 0.92, label: 'C' }
    ]),
    solution: TUBE_STROKES
  }));

  /* ---------- 14 太空 ---------- */
  (function () {
    const c = cupAt(12.6, 7.05, { label: 'C' });
    put(base({
      id: 'moon-134', name: '轻轻绕过红区', verb: '飘过去了！',
      story: '这里更轻，球会飞得远。红区挡着直路，下面是岩浆。把线贴着红区下沿送进篮子 (C)，别让它飘过头。',
      tip: '轻，所以线不要做太陡。先沉到红区下面，再慢慢连到篮子。',
      timeout: 16, gravity: [0, 4.5],
      parts: [
        { type: 'plank', x1: 0.2, y1: 2.6, x2: 3.6, y2: 2.6, t: 0.22 },
        { type: 'pusher', x: 0.75, y: 2.42, dir: 1, reach: 0.7, speed: 2.4, when: 'start', label: 'A' },
        { type: 'ball', style: 'rubber', x: 1.3, y: 2.36, label: 'B' },
        { type: 'lava', x: 4, y: 8.3, w: 6.5, h: 0.4 },
        { type: 'nodraw', x: 5.2, y: 2.8, w: 4.2, h: 2.2 },
        { type: 'deco', kind: 'moon', x: 14.6, y: 1.3, s: 0.7 }
      ].concat(c.parts),
      solution: [{ kind: 'solid', pts: [[3.9, 3.2], [5.05, 5.15], [6.4, 5.5], [10.6, 5.9], c.end] }]
    }));
  })();

  put(base({
    id: 'moon-136', name: '过岩浆再翻转', verb: '倒过来了！',
    story: '按钮 (B) 在岩浆对面。先把球 (A) 接过岩浆，停在按钮上。房间一翻，球会掉进天花板的篮子 (C)。',
    tip: '先过河，再按。球要停在头顶篮子的下面。',
    timeout: 14, crayons: ['solid'], ink: 16, par: [8, 13],
    parts: [
      { type: 'plank', x1: 0.4, y1: 2.8, x2: 2.6, y2: 4.2, t: 0.18 },
      { type: 'ball', style: 'rubber', x: 1.0, y: 2.5, label: 'A' },
      { type: 'lava', x: 3.2, y: 8.35, w: 4.2, h: 0.4 },
      { type: 'plank', x1: 8.2, y1: 5.8, x2: 11.2, y2: 5.8, t: 0.18 },
      { type: 'button', x: 10.2, y: 5.8, w: 1, fires: 'fl', label: 'B' },
      { type: 'block', x: 11.3, y: 4.6, w: 0.35, h: 1.4 },
      { type: 'grav-flip', when: 'fl', x: 12.4, y: 4.2 },
      { type: 'cup', x: 10.2, y: 0.42, w: 1.9, h: 1.05, angle: Math.PI, back: 'right', backH: 1.5, label: 'C' },
      { type: 'deco', kind: 'moon', x: 14.4, y: 4.6, s: 0.7 }
    ],
    solution: [{ kind: 'solid', pts: [[2.4, 4.3], [8.4, 5.7]] }]
  }));

  put(base({
    id: 'moon-137', name: '桥更长', verb: '又倒过来了！',
    story: '岩浆更宽，按钮 (B) 更远。桥要够长，球才会停在头顶篮子 (C) 的正下方，再把房间翻过来。',
    tip: '和上一关是同一个办法，只是河更宽。桥画短了，球会掉进岩浆。',
    timeout: 14, crayons: ['solid'], ink: 18, par: [10, 15],
    parts: [
      { type: 'plank', x1: 0.4, y1: 2.8, x2: 2.6, y2: 4.2, t: 0.18 },
      { type: 'ball', style: 'rubber', x: 1.0, y: 2.5, label: 'A' },
      { type: 'lava', x: 3.0, y: 8.35, w: 6.2, h: 0.4 },
      { type: 'plank', x1: 9.6, y1: 5.8, x2: 12.6, y2: 5.8, t: 0.18 },
      { type: 'button', x: 11.5, y: 5.8, w: 1, fires: 'fl', label: 'B' },
      { type: 'block', x: 12.7, y: 4.6, w: 0.35, h: 1.4 },
      { type: 'grav-flip', when: 'fl', x: 14.2, y: 3.2 },
      { type: 'cup', x: 11.5, y: 0.42, w: 1.9, h: 1.05, angle: Math.PI, back: 'right', backH: 1.5, label: 'C' }
    ],
    solution: [{ kind: 'solid', pts: [[2.4, 4.3], [9.8, 5.7]] }]
  }));

  (function () {
    const c = cupAt(13.4, 7.2, { label: 'C' });
    put(base({
      id: 'moon-138', name: '失重两段槽', verb: '飘进篮子了！',
      story: '重力很轻。管子 (A) 慢慢掉球，红块不让你一笔画完。先接到平台，再把第二段送进篮子 (C)。',
      tip: '轻，球飞得慢，也飞得远。两段都画得缓一点。',
      timeout: 18, gravity: [0, 4],
      parts: [
        { type: 'dispenser', x: 1.8, y: 0.8, every: 1.6, count: 4, first: 0.3, style: 'rubber', label: 'A' },
        SHELF, GAP,
        { type: 'deco', kind: 'moon', x: 14.6, y: 1.2, s: 0.7 }
      ].concat(c.parts),
      solution: [
        { kind: 'solid', pts: [[1.6, 1.5], [4.9, 3.4]] },
        { kind: 'solid', pts: [[7.3, 3.8], c.end] }
      ]
    }));
  })();

  put(base({
    id: 'moon-140', name: '月亮巨蟹', verb: '退潮！', boss: '月亮巨蟹',
    story: '月亮上很轻。巨蟹 (B) 要打中四次。红块挡住直路，先接到平台，再把球慢慢送进它的钳子。',
    tip: '还是两段。轻，所以每一下都慢，斜坡要对准巨蟹的身子。',
    timeout: 28, gravity: [0, 4],
    parts: [
      { type: 'dispenser', x: 1.8, y: 0.8, every: 1.7, count: 6, first: 0.35, style: 'rubber', label: 'A' },
      SHELF, GAP,
      boss(13.2, 'crab', '月亮巨蟹', { minHit: 0.45 }),
      { type: 'block', x: 10.6, y: 6.6, w: 0.45, h: F - 6.6 },
      { type: 'deco', kind: 'moon', x: 0.8, y: 1.3, s: 0.6 }
    ],
    solution: TUBE_STROKES
  }));

  /* ---------- 15 传送门 ---------- */
  put(base({
    id: 'door-143', name: '出门就按到', verb: '灯亮了！',
    story: '墙挡住了直路。把球送进彩虹门，它会从另一扇门往下掉，正好砸中按钮 (C)。',
    tip: '看清两扇门是同一对。你只要把球送进第一扇。',
    crayons: ['solid'], ink: 14, par: [6, 11],
    parts: [
      { type: 'plank', x1: 0.2, y1: 2.6, x2: 3.2, y2: 2.6, t: 0.2 },
      { type: 'pusher', x: 0.75, y: 2.42, dir: 1, reach: 0.7, speed: 3, when: 'start', label: 'A' },
      { type: 'ball', style: 'rubber', x: 1.3, y: 2.36, label: 'B' },
      { type: 'block', x: 5.4, y: 4.8, w: 1.6, h: F - 4.8, style: 'wood' },
      { type: 'portal', x: 6.4, y: 3.6, pair: 'a', dir: 'down', r: 0.44, label: '门' },
      { type: 'portal', x: 11.6, y: 3.4, pair: 'a', dir: 'down', r: 0.44 },
      { type: 'block', x: 10.2, y: 6.6, w: 4.8, h: F - 6.6, style: 'box', text: '灯' },
      { type: 'button', x: 11.6, y: 6.6, w: 1.2, fires: 'L', label: 'C' },
      { type: 'lamp', id: 'L', x: 14.2, y: 6.6, when: 'L' }
    ],
    solution: [{ kind: 'solid', pts: [[3.4, 3.1], [6.3, 3.85]] }]
  }));

  (function () {
    const c = cupAt(13.4, 6.6, { label: 'D' });
    put(base({
      id: 'door-144', name: '进门再自己接', verb: '接住了！',
      story: '进门之后没有现成的滑梯。球 (B) 从第二扇门出来，你还要再画一笔，把它接进篮子 (D)。中间是岩浆。',
      tip: '两笔：一笔送进门，一笔在出口接住。少一笔就会掉下去。',
      crayons: ['solid'],
      parts: [
        { type: 'plank', x1: 0.2, y1: 2.6, x2: 3.2, y2: 2.6, t: 0.2 },
        { type: 'pusher', x: 0.75, y: 2.42, dir: 1, reach: 0.7, speed: 2.6, when: 'start', label: 'A' },
        { type: 'ball', style: 'rubber', x: 1.3, y: 2.36, label: 'B' },
        { type: 'block', x: 4.8, y: 1.0, w: 0.55, h: F - 1.0 },
        { type: 'lava', x: 5.5, y: 8.35, w: 2.2, h: 0.4 },
        { type: 'portal', x: 4.2, y: 3.6, pair: 'a', dir: 'down', r: 0.42 },
        { type: 'portal', x: 7.2, y: 3.0, pair: 'a', dir: 'right', r: 0.42 }
      ].concat(c.parts),
      solution: [
        { kind: 'solid', pts: [[3.3, 3.1], [4.15, 3.8]] },
        { kind: 'solid', pts: [[7.8, 3.2], c.end] }
      ]
    }));
  })();

  put(base({
    id: 'door-145', name: '箱子寄过去', verb: '签收！',
    story: '木箱 (B) 掉下来之后，墙挡住了去按钮的路。把滑梯送进彩虹门，箱子会从另一扇门掉到按钮 (D) 上。',
    tip: '箱子要陡坡。坡的尽头对准门，不要对准墙。',
    crayons: ['solid'], ink: 16, par: [8, 13],
    parts: [
      { type: 'gate', x1: 5.0, y1: 2.0, x2: 3.0, y2: 2.0, t: 0.16, when: 'start', label: 'A' },
      { type: 'crate', x: 4.0, y: 1.55, w: 0.8, h: 0.8, friction: 0.15, letter: 'B', label: 'B' },
      { type: 'block', x: 8.6, y: 3.2, w: 0.5, h: F - 3.2, style: 'wood' },
      { type: 'portal', x: 7.6, y: 4.8, pair: 'a', dir: 'down', r: 0.46 },
      { type: 'portal', x: 12.2, y: 4.2, pair: 'a', dir: 'down', r: 0.46 },
      { type: 'block', x: 10.8, y: 7.0, w: 5.2, h: F - 7.0, style: 'box', text: '收件' },
      { type: 'button', x: 12.6, y: 7.0, w: 1.4, fires: 'L', label: 'D' },
      { type: 'lamp', id: 'L', x: 14.6, y: 7.0, when: 'L', label: 'E' }
    ],
    solution: [{ kind: 'solid', pts: [[3.2, 2.8], [7.4, 5.0]] }]
  }));

  put(base({
    id: 'door-146', name: '进门再摘星', verb: '摘到了！',
    story: '三颗星星在墙的另一边。先把球送进门，出来之后再画一条线，把星星串起来。',
    tip: '两笔。星星要碰到球才算，线从它们边上擦过去。',
    timeout: 14, gravity: [0, 5], crayons: ['solid'],
    goal: { stars: 3 },
    parts: [
      { type: 'plank', x1: 0.2, y1: 2.6, x2: 3.2, y2: 2.6, t: 0.2 },
      { type: 'pusher', x: 0.75, y: 2.42, dir: 1, reach: 0.7, speed: 2.6, when: 'start', label: 'A' },
      { type: 'ball', style: 'rubber', x: 1.3, y: 2.36, label: 'B' },
      { type: 'block', x: 4.8, y: 1.0, w: 0.55, h: F - 1.0 },
      { type: 'portal', x: 4.2, y: 3.6, pair: 'a', dir: 'down', r: 0.42 },
      { type: 'portal', x: 7.2, y: 3.0, pair: 'a', dir: 'right', r: 0.42 },
      { type: 'star', x: 8.6, y: 3.5 },
      { type: 'star', x: 10.4, y: 4.4 },
      { type: 'star', x: 12.2, y: 5.3 }
    ],
    solution: [
      { kind: 'solid', pts: [[3.3, 3.1], [4.15, 3.8]] },
      { kind: 'solid', pts: [[7.8, 3.2], [9.2, 3.7], [11.0, 4.6], [12.8, 5.5]] }
    ]
  }));

  (function () {
    const c = cupAt(14.2, 6.8, { label: 'D' });
    const doors = [
      { type: 'plank', x1: 0.2, y1: 2.6, x2: 3.2, y2: 2.6, t: 0.2 },
      { type: 'pusher', x: 0.75, y: 2.42, dir: 1, reach: 0.7, speed: 3, when: 'start', label: 'A' },
      { type: 'ball', style: 'rubber', x: 1.3, y: 2.36, label: 'B' },
      { type: 'block', x: 5.2, y: 4.6, w: 1.6, h: F - 4.6 },
      { type: 'portal', x: 6.2, y: 3.5, pair: 'a', dir: 'down', r: 0.42 },
      { type: 'portal', x: 9.2, y: 3.2, pair: 'a', dir: 'right', r: 0.42 },
      { type: 'portal', x: 11.6, y: 4.6, pair: 'b', dir: 'down', r: 0.42 },
      { type: 'portal', x: 13.4, y: 3.4, pair: 'b', dir: 'right', r: 0.42 }
    ];
    put(base({
      id: 'door-147', name: '两扇门连着', verb: '出来了！',
      story: '一条路要过两对彩虹门。先送进第一对，出来后再送进第二对，出口的滑梯会把球放进篮子 (D)。',
      tip: '看颜色配对。两笔：一笔进第一扇，一笔从第一扇的出口连到第二扇。',
      crayons: ['solid'], ink: 16, par: [8, 13],
      parts: doors.concat([{ type: 'plank', x1: 13.9, y1: 3.6, x2: c.end[0], y2: c.end[1], t: 0.16 }], c.parts),
      solution: [
        { kind: 'solid', pts: [[3.3, 3.1], [6.2, 3.8]] },
        { kind: 'solid', pts: [[9.8, 3.4], [11.5, 4.8]] }
      ]
    }));
    put(base({
      id: 'door-148', name: '最后一段自己画', verb: '三步走到了！',
      story: '还是两对门，可出口没有滑梯了。第三笔要你自己画：把从最后一扇门出来的球接进篮子 (D)。',
      tip: '三笔，按顺序。少画出口那段，球会掉在门外。',
      crayons: ['solid'], ink: 18, par: [10, 16],
      parts: doors.concat(c.parts),
      solution: [
        { kind: 'solid', pts: [[3.3, 3.1], [6.2, 3.8]] },
        { kind: 'solid', pts: [[9.8, 3.4], [11.5, 4.8]] },
        { kind: 'solid', pts: [[13.9, 3.6], c.end] }
      ]
    }));
  })();

  (function () {
    const c = cupAt(13.6, 6.8, { label: 'C' });
    put(base({
      id: 'door-149', name: '管子隔着墙', verb: '寄到了！',
      story: '一整面墙挡住管子 (A)。球只能先进彩虹门，出来之后你再画一笔，送进篮子 (C)。会掉好几个球，接住一个就行。',
      tip: '墙是实心的，绕不过去。第一笔对准门，第二笔从出口开始。',
      timeout: 16, crayons: ['solid'],
      parts: [
        { type: 'dispenser', x: 2.0, y: 0.8, every: 1.5, count: 4, first: 0.35, style: 'rubber', label: 'A' },
        { type: 'block', x: 6.4, y: 2.0, w: 0.7, h: F - 2.0 },
        { type: 'portal', x: 5.6, y: 4.2, pair: 'a', dir: 'down', r: 0.44 },
        { type: 'portal', x: 10.4, y: 4.6, pair: 'a', dir: 'right', r: 0.44 }
      ].concat(c.parts),
      solution: [
        { kind: 'solid', pts: [[1.8, 1.6], [5.5, 4.4]] },
        { kind: 'solid', pts: [[11.0, 4.8], c.end] }
      ]
    }));
  })();

  put(base({
    id: 'door-150', name: '彩虹巨龙', verb: '通关！', boss: '彩虹巨龙',
    story: '巨龙 (B) 躲在墙后面，要打中四次。管子 (A) 的球必须先过彩虹门，出来后再画一笔送上去。',
    tip: '没有门就碰不到龙。出口那段要对着龙的身子。',
    timeout: 24, ink: 18, par: [10, 15],
    parts: [
      { type: 'dispenser', x: 2.0, y: 0.8, every: 1.5, count: 6, first: 0.35, style: 'rubber', label: 'A' },
      { type: 'block', x: 6.4, y: 2.0, w: 0.7, h: F - 2.0 },
      { type: 'portal', x: 5.6, y: 4.2, pair: 'a', dir: 'down', r: 0.44 },
      { type: 'portal', x: 10.4, y: 4.6, pair: 'a', dir: 'right', r: 0.44 },
      boss(13.4, 'rainbow', '彩虹巨龙', { minHit: 0.5 }),
      { type: 'block', x: 11.2, y: 6.5, w: 0.4, h: F - 6.5, style: 'wood' }
    ],
    solution: [
      { kind: 'solid', pts: [[1.8, 1.6], [5.5, 4.4]] },
      { kind: 'solid', pts: [[11.0, 4.8], [12.4, 6.3]] }
    ]
  }));

  /* ---------- 16 海底 ---------- */
  function sea(o) {
    put(base({
      id: o.id, name: o.name, verb: o.verb || '亮晶晶！',
      story: o.story, tip: o.tip,
      crayons: ['solid'], ink: o.ink || 12, par: o.par || [3, 8],
      timeout: o.timeout || 12, goal: o.goal, boss: o.boss,
      parts: o.parts.concat([
        { type: 'deco', kind: 'fish', x: o.fish || 1.6, y: 2.2, s: 0.75 },
        { type: 'deco', kind: 'coral', x: 14.6, y: F, s: 0.8 }
      ]),
      solution: o.solution
    }));
  }

  sea({
    id: 'sea-152', name: '斜着扎', fish: 13.4,
    story: '这根针不能横着。泡泡 (A) 沿着斜线才会破，珍珠才掉进正下方的贝壳。',
    tip: '从左下往右上斜着画，挡住泡泡上升的路。',
    parts: shaft(8, 6.2).concat([{ type: 'bubble', x: 8, y: 7.4, carry: 'pearl', label: 'A' }, pearl(8)]),
    solution: [{ kind: 'solid', pts: [[6.9, 2.4], [9.1, 4.2]] }]
  });
  sea({
    id: 'sea-153', name: '只留一条缝',
    story: '管道两边的红框会裁掉太长的针。只在中间那条缝里画一根短针，珍珠才落进贝壳。',
    tip: '针要短，并且正好在两根柱子中间。伸到红框里就画不下去。',
    parts: shaft(8, 6.2).concat([
      { type: 'nodraw', x: 5.6, y: 2.6, w: 1.5, h: 1.6 },
      { type: 'nodraw', x: 8.9, y: 2.6, w: 1.5, h: 1.6 },
      { type: 'bubble', x: 8, y: 7.4, carry: 'pearl', label: 'A' }, pearl(8)
    ]),
    solution: [{ kind: 'solid', pts: [[7.15, 3.4], [8.85, 3.4]] }]
  });
  sea({
    id: 'sea-154', name: '两颗一起',
    story: '两根管道、两颗珍珠。左边的针低一些，右边的针高一些。两颗都掉进贝壳才算。',
    tip: '画两笔。高度不用一样，每根针挡住自己那颗泡泡就行。',
    ink: 14, par: [5, 10], goal: { need: 2, of: 2 },
    parts: shaft(5.2, 6).concat(shaft(10.8, 6), [
      { type: 'bubble', x: 5.2, y: 7.3, carry: 'pearl', label: 'A' }, pearl(5.2),
      { type: 'bubble', x: 10.8, y: 7.3, carry: 'pearl' }, pearl(10.8)
    ]),
    solution: [
      { kind: 'solid', pts: [[4.1, 3.2], [6.3, 3.2]] },
      { kind: 'solid', pts: [[9.7, 4.4], [11.9, 4.4]] }
    ]
  });
  sea({
    id: 'sea-155', name: '针扎在下面',
    story: '管道上半截是红区。针只能画在红区下面，泡泡一破，珍珠照样掉进贝壳。',
    tip: '别往上画。在红区的下沿下面横着扎一针。',
    parts: shaft(8, 6.4).concat([
      { type: 'nodraw', x: 6.7, y: 1.8, w: 2.6, h: 2.4 },
      { type: 'bubble', x: 8, y: 7.4, carry: 'pearl', label: 'A' }, pearl(8)
    ]),
    solution: [{ kind: 'solid', pts: [[6.95, 4.9], [9.05, 4.9]] }]
  });
  sea({
    id: 'sea-156', name: '针扎在上面',
    story: '这回红区在下面。针要画在红区上面，趁泡泡还没升出管道就扎破它。',
    tip: '看红区的上沿。针横在它头顶的那一截管道里。',
    parts: shaft(8, 6.6).concat([
      { type: 'nodraw', x: 6.7, y: 3.6, w: 2.6, h: 2.8 },
      { type: 'bubble', x: 8, y: 7.4, carry: 'pearl', label: 'A' }, pearl(8)
    ]),
    solution: [{ kind: 'solid', pts: [[6.95, 2.7], [9.05, 2.7]] }]
  });
  sea({
    id: 'sea-157', name: '一高一低',
    story: '左边的红区在上面，针要低；右边的红区在下面，针要高。两颗珍珠都要落到贝壳里。',
    tip: '先看每根管道的红区在哪，针就画在没有红色的那一截。',
    ink: 14, par: [5, 10], goal: { need: 2, of: 2 },
    parts: shaft(5.2, 6.2).concat(shaft(10.8, 6.4), [
      { type: 'nodraw', x: 4.0, y: 1.6, w: 2.5, h: 2.2 },
      { type: 'bubble', x: 5.2, y: 7.3, carry: 'pearl', label: 'A' }, pearl(5.2),
      { type: 'nodraw', x: 9.6, y: 3.5, w: 2.5, h: 2.6 },
      { type: 'bubble', x: 10.8, y: 7.3, carry: 'pearl' }, pearl(10.8)
    ]),
    solution: [
      { kind: 'solid', pts: [[4.15, 4.6], [6.25, 4.6]] },
      { kind: 'solid', pts: [[9.75, 2.6], [11.85, 2.6]] }
    ]
  });
  sea({
    id: 'sea-158', name: '一斜一短',
    story: '左边要一根斜针，右边只留一条窄缝，针必须又短又正。两颗珍珠都要回家。',
    tip: '两笔不一样。左边斜着挡，右边只画缝里面那一小段。',
    ink: 14, par: [5, 10], goal: { need: 2, of: 2 },
    parts: shaft(5, 6.2).concat(shaft(11, 6.2), [
      { type: 'bubble', x: 5, y: 7.3, carry: 'pearl', label: 'A' }, pearl(5),
      { type: 'nodraw', x: 9.2, y: 2.5, w: 1.3, h: 1.5 },
      { type: 'nodraw', x: 11.6, y: 2.5, w: 1.3, h: 1.5 },
      { type: 'bubble', x: 11, y: 7.3, carry: 'pearl' }, pearl(11)
    ]),
    solution: [
      { kind: 'solid', pts: [[3.9, 2.3], [6.1, 4.3]] },
      { kind: 'solid', pts: [[10.6, 3.3], [11.5, 3.3]] }
    ]
  });
  sea({
    id: 'sea-159', name: '斜的和窄缝',
    story: '左边要一根斜针。右边的红区把窗口挤得很窄，而且只能画在上面。两颗珍珠都要落到贝壳里。',
    tip: '两笔不一样。右边的针又短又高，伸进红框就画不了。',
    ink: 14, par: [5, 10], goal: { need: 2, of: 2 },
    parts: shaft(5, 6.2).concat(shaft(11, 6.6), [
      { type: 'bubble', x: 5, y: 7.3, carry: 'pearl', label: 'A' }, pearl(5),
      { type: 'nodraw', x: 9.7, y: 3.6, w: 2.6, h: 2.8 },
      { type: 'nodraw', x: 8.5, y: 1.8, w: 1.5, h: 1.6 },
      { type: 'nodraw', x: 12.0, y: 1.8, w: 1.5, h: 1.6 },
      { type: 'bubble', x: 11, y: 7.4, carry: 'pearl' }, pearl(11)
    ]),
    solution: [
      { kind: 'solid', pts: [[3.9, 2.3], [6.1, 4.3]] },
      { kind: 'solid', pts: [[10.25, 2.7], [11.75, 2.7]] }
    ]
  });
  put(base({
    id: 'sea-160', name: '泡泡鲸', verb: '喷水啦！', boss: '泡泡鲸',
    story: '泡泡鲸 (B) 要吃到两颗珍珠。一根管道里有两只泡泡，两根针一高一低。两颗都要砸中它。',
    tip: '画两笔，高度错开。只扎破一只要打不倒鲸鱼。',
    timeout: 12, crayons: ['solid'], ink: 14, par: [5, 10],
    parts: [
      { type: 'block', x: 5.6, y: 0.2, w: 0.28, h: 5.4, style: 'wood' },
      { type: 'block', x: 10.4, y: 0.2, w: 0.28, h: 5.4, style: 'wood' },
      { type: 'bubble', x: 7.0, y: 5.8, carry: 'pearl', label: 'A' },
      { type: 'bubble', x: 9.0, y: 5.8, carry: 'pearl' },
      boss(8.0, 'whale', '泡泡鲸', { w: 3.8, h: 1.15, hp: 2, minHit: 0.5, swallow: false }),
      { type: 'deco', kind: 'fish', x: 13.6, y: 2.0 },
      { type: 'deco', kind: 'coral', x: 1.4, y: F }
    ],
    solution: [
      { kind: 'solid', pts: [[6.2, 2.6], [8.0, 2.6]] },
      { kind: 'solid', pts: [[8.2, 4.0], [9.9, 4.0]] }
    ]
  }));

  /* ---------- 17 糖果 ---------- */
  (function () {
    const c = cupAt(12.6, 7.05, { label: 'D', style: 'basket', text: '罐' });
    put(base({
      id: 'candy-162', name: '从红糖下面绕', verb: '没粘住！',
      story: '红糖牌挡着直桥，下面是蜂蜜。手套 (A) 推出小球 (B)。桥要贴着红牌的下沿绕过去，再进罐子 (D)。',
      tip: '掉进蜂蜜就会停住。线从红区左边沉下去，再从它脚下连过去。',
      parts: push(2.6).concat([
        { type: 'glue', x: 4, y: 7.5, w: 6, h: 1.2, drag: 8, label: 'C' },
        { type: 'nodraw', x: 5.2, y: 2.8, w: 4.2, h: 2.2 }
      ], c.parts),
      solution: [{ kind: 'solid', pts: [[3.9, 3.2], [5.05, 5.15], [6.4, 5.5], [10.6, 5.9], c.end] }]
    }));
  })();

  (function () {
    const c = cupAt(12.8, 6.4, { label: 'D' });
    put(base({
      id: 'candy-163', name: '糖岛两段桥', verb: '过去了！',
      story: '蜂蜜 (C) 很宽，半空还有一块红牌。先把球接到中间的糖岛上，再画第二段进罐子 (D)。',
      tip: '两笔。直直的一条会穿进红区，或者掉进蜂蜜。',
      parts: push(2.6).concat([
        { type: 'glue', x: 3.8, y: 7.2, w: 7.2, h: 1.5, drag: 8, label: 'C' },
        { type: 'nodraw', x: 5.6, y: 2.4, w: 2.4, h: 2.6 },
        { type: 'plank', x1: 6.6, y1: 5.2, x2: 8.8, y2: 5.2, t: 0.16 }
      ], c.parts),
      solution: [
        { kind: 'solid', pts: [[3.8, 3.2], [5.45, 5.2], [6.9, 5.15]] },
        { kind: 'solid', pts: [[8.6, 5.3], c.end] }
      ]
    }));
  })();

  (function () {
    const c = cupAt(13, 6.6, { accept: 'bowling', label: 'D' });
    put(base({
      id: 'candy-164', name: '先按开关再滚', verb: '罐子满了！',
      story: '保龄球关在门后。地上是蜂蜜，掉下去就粘住。先按开关 (C)，再把保龄球送进罐子 (D)。',
      tip: '两笔。蜂蜜会留下没接住的球，所以两段都要架在上面。',
      crayons: ['solid'],
      parts: [
        { type: 'plank', x1: 0.2, y1: 2.2, x2: 3.4, y2: 2.2, t: 0.2 },
        { type: 'pusher', x: 0.75, y: 2.02, dir: 1, reach: 0.7, speed: 3, when: 'start', label: 'A' },
        { type: 'ball', style: 'marble', x: 1.3, y: 2.03, label: 'B' },
        { type: 'button', x: 6.4, y: 4.6, w: 0.8, fires: 'g1', label: 'C' },
        { type: 'plank', x1: 5.2, y1: 4.6, x2: 7.6, y2: 4.6, t: 0.16 },
        { type: 'plank', x1: 9.2, y1: 2.0, x2: 10.6, y2: 2.0, t: 0.16 },
        { type: 'gate', x1: 11.8, y1: 2.0, x2: 10.6, y2: 2.0, t: 0.14, when: 'g1' },
        { type: 'ball', style: 'bowling', x: 11.2, y: 1.66 },
        { type: 'glue', x: 3.6, y: 7.2, w: 5.2, h: 1.5, drag: 8 }
      ].concat(c.parts),
      solution: [
        { kind: 'solid', pts: [[3.5, 2.7], [6.2, 4.4]] },
        { kind: 'solid', pts: [[10.8, 2.6], c.end] }
      ]
    }));
  })();

  (function () {
    const c = cupAt(13.2, 6.6, { w: 1.8, h: 0.95, label: 'D' });
    put(base({
      id: 'candy-165', name: '开门吹风别粘', verb: '飞过糖河！',
      story: '风扇在吹，可沙滩球被门关着，地上全是蜂蜜。先按开关，门开了，再把大球接过蜂蜜，送进罐子 (D)。',
      tip: '两笔。风只会往前推，不会把掉进蜂蜜的球拉出来。',
      parts: [
        { type: 'plank', x1: 0.2, y1: 2.2, x2: 3.4, y2: 2.2, t: 0.2 },
        { type: 'pusher', x: 0.75, y: 2.02, dir: 1, reach: 0.7, speed: 3, when: 'start', label: 'A' },
        { type: 'ball', style: 'marble', x: 1.3, y: 2.03 },
        { type: 'button', x: 6.4, y: 4.6, w: 0.8, fires: 'g1', label: 'C' },
        { type: 'plank', x1: 5.2, y1: 4.6, x2: 7.6, y2: 4.6, t: 0.16 },
        { type: 'gate', x1: 4.6, y1: 6.3, x2: 4.6, y2: 7.6, t: 0.16, when: 'g1' },
        { type: 'plank', x1: 0.3, y1: 6.7, x2: 4.4, y2: 6.7, t: 0.18 },
        { type: 'ball', style: 'beach', x: 2.2, y: 6.2, label: 'B' },
        { type: 'fan', x: 0.4, y: 6.1, dir: 'right', on: true, power: 1.05, reach: 8, width: 1.5 },
        { type: 'glue', x: 4.8, y: 7.6, w: 6.5, h: 1.1, drag: 8 }
      ].concat(c.parts),
      solution: [
        { kind: 'solid', pts: [[3.5, 2.7], [6.2, 4.4]] },
        { kind: 'solid', pts: [[4.5, 6.5], c.end] }
      ]
    }));
  })();

  (function () {
    const c = cupAt(13.4, 6.6, { label: 'D' });
    put(base({
      id: 'candy-166', name: '门后还有蜂蜜', verb: '没粘住！',
      story: '墙和彩虹门你已经见过。这一回门口的地上铺了蜂蜜。进门，再在出口接住，别让球掉进糖里。',
      tip: '两笔。掉下去就会粘住，所以出口的槽要架在蜂蜜上面。',
      crayons: ['solid'],
      parts: [
        { type: 'plank', x1: 0.2, y1: 2.6, x2: 3.2, y2: 2.6, t: 0.2 },
        { type: 'pusher', x: 0.75, y: 2.42, dir: 1, reach: 0.7, speed: 2.6, when: 'start', label: 'A' },
        { type: 'ball', style: 'rubber', x: 1.3, y: 2.36, label: 'B' },
        { type: 'block', x: 4.8, y: 1.0, w: 0.55, h: F - 1.0 },
        { type: 'lava', x: 5.5, y: 8.35, w: 2.2, h: 0.4 },
        { type: 'glue', x: 8.2, y: 7.45, w: 6.2, h: 1.25, drag: 8, label: 'C' },
        { type: 'portal', x: 4.2, y: 3.6, pair: 'a', dir: 'down', r: 0.42 },
        { type: 'portal', x: 7.2, y: 3.0, pair: 'a', dir: 'right', r: 0.42 }
      ].concat(c.parts),
      solution: [
        { kind: 'solid', pts: [[3.3, 3.1], [4.15, 3.8]] },
        { kind: 'solid', pts: [[7.8, 3.2], c.end] }
      ]
    }));
  })();

  (function () {
    const c = cupAt(14.2, 6.8, { label: 'D' });
    put(base({
      id: 'candy-167', name: '三笔过两扇门', verb: '穿过去了！',
      story: '两对彩虹门，出口要自己接，而且整片地板都是蜂蜜。三笔都要架在糖的上面。',
      tip: '少一笔，球就会掉进蜂蜜。按门的顺序画。',
      crayons: ['solid'], ink: 20, par: [12, 18],
      parts: [
        { type: 'plank', x1: 0.2, y1: 2.6, x2: 3.2, y2: 2.6, t: 0.2 },
        { type: 'pusher', x: 0.75, y: 2.42, dir: 1, reach: 0.7, speed: 3, when: 'start', label: 'A' },
        { type: 'ball', style: 'rubber', x: 1.3, y: 2.36, label: 'B' },
        { type: 'block', x: 5.2, y: 4.6, w: 1.6, h: F - 4.6 },
        { type: 'portal', x: 6.2, y: 3.5, pair: 'a', dir: 'down', r: 0.42 },
        { type: 'portal', x: 9.2, y: 3.2, pair: 'a', dir: 'right', r: 0.42 },
        { type: 'portal', x: 11.6, y: 4.6, pair: 'b', dir: 'down', r: 0.42 },
        { type: 'portal', x: 13.4, y: 3.4, pair: 'b', dir: 'right', r: 0.42 },
        { type: 'glue', x: 3.4, y: 7.5, w: 10, h: 1.2, drag: 8, label: 'C' }
      ].concat(c.parts),
      solution: [
        { kind: 'solid', pts: [[3.3, 3.1], [6.2, 3.8]] },
        { kind: 'solid', pts: [[9.8, 3.4], [11.5, 4.8]] },
        { kind: 'solid', pts: [[13.9, 3.6], c.end] }
      ]
    }));
  })();

  (function () {
    const c = cupAt(13.6, 6.8, { label: 'C' });
    put(base({
      id: 'candy-168', name: '隔墙送果', verb: '送到了！',
      story: '墙后的罐子 (C) 在等。管子 (A) 的球要先过门，出来再接一笔。没接住的会掉进蜂蜜。',
      tip: '墙过不去。门是唯一的口，出口的线要接到罐子边上。',
      timeout: 16, crayons: ['solid'],
      parts: [
        { type: 'dispenser', x: 2.0, y: 0.8, every: 1.5, count: 4, first: 0.35, style: 'rubber', label: 'A' },
        { type: 'block', x: 6.4, y: 2.0, w: 0.7, h: F - 2.0 },
        { type: 'portal', x: 5.6, y: 4.2, pair: 'a', dir: 'down', r: 0.44 },
        { type: 'portal', x: 10.4, y: 4.6, pair: 'a', dir: 'right', r: 0.44 },
        { type: 'glue', x: 7.6, y: 7.5, w: 6.4, h: 1.2, drag: 8 }
      ].concat(c.parts),
      solution: [
        { kind: 'solid', pts: [[1.8, 1.6], [5.5, 4.4]] },
        { kind: 'solid', pts: [[11.0, 4.8], c.end] }
      ]
    }));
  })();

  (function () {
    const c = cupAt(13.2, 7.15, { label: 'C' });
    put(base({
      id: 'candy-169', name: '两段槽下面是糖', verb: '没粘住！',
      story: '管子 (A) 不停掉糖球。红块挡住直槽，下面是蜂蜜。先接到平台，再送进罐子 (C)。',
      tip: '这是国王那关的练习。两笔都要在蜂蜜上面。',
      parts: tube({ count: 4 }).concat([{ type: 'glue', x: 3.2, y: 7.55, w: 8, h: 1.15, drag: 8 }], c.parts),
      solution: [
        { kind: 'solid', pts: [[1.6, 1.5], [4.9, 3.4]] },
        { kind: 'solid', pts: [[7.3, 3.8], c.end] }
      ]
    }));
  })();

  put(base({
    id: 'candy-170', name: '糖霜国王', verb: '融化了！', boss: '糖霜国王',
    story: '糖霜国王 (B) 要挨四下。红块不让你一笔画到他面前，没接住的糖球会陷进蜂蜜。',
    tip: '先接到平台，再送上去。掉进蜂蜜的球再也爬不起来。',
    timeout: 24,
    parts: tube().concat([
      { type: 'glue', x: 3.2, y: 7.55, w: 6.5, h: 1.15, drag: 8 },
      boss(13.2, 'cake', '糖霜国王'),
      { type: 'block', x: 10.6, y: 6.6, w: 0.45, h: F - 6.6, style: 'box', text: '蛋糕' }
    ]),
    solution: TUBE_STROKES
  }));

  /* ---------- 18 齿轮 ---------- */
  clock({
    id: 'clock-172', name: '串起三颗星', verb: '都碰到了！',
    story: '齿轮 (A) 把球抛起来。平平的一条接不住星星。让槽先沉下去，擦过三颗星星。',
    tip: '看球飞过的弧线。槽贴在弧线下面，并且经过每一颗星。',
    goal: { stars: 3 }, ink: 16, par: [8, 13],
    parts: [
      { type: 'wheel', x: 7, y: 5.5, r: 1.25, speed: 2.2, label: 'A' },
      { type: 'ball', style: 'rubber', x: 6.2, y: 2.4, label: 'B' },
      { type: 'star', x: 9.0, y: 6.15 },
      { type: 'star', x: 10.2, y: 6.55 },
      { type: 'star', x: 11.3, y: 6.35 }
    ],
    solution: [{ kind: 'solid', pts: [[8.2, 5.2], [9.2, 6.25], [10.4, 6.7], [11.6, 6.5]] }]
  });
  (function () {
    const c = cupAt(13.2, 7.4, { label: 'C' });
    clock({
      id: 'clock-173', name: '接住再往下', verb: '落进篮子！',
      story: '红块挡住了平着接的那条路。齿轮 (A) 抛出球之后，槽要先往下沉，再送进低处的篮子 (C)。',
      tip: '别在红块里面画。接住之后让球继续往下滚。',
      parts: [
        { type: 'wheel', x: 7, y: 5.5, r: 1.25, speed: 2.2, label: 'A' },
        { type: 'ball', style: 'rubber', x: 6.2, y: 2.4, label: 'B' },
        { type: 'nodraw', x: 9.2, y: 4.6, w: 2.6, h: 1.1 }
      ].concat(c.parts),
      solution: [{ kind: 'solid', pts: [[8.2, 5.2], [10.0, 6.5], c.end] }]
    });
  })();
  clock({
    id: 'clock-174', name: '抛到按钮上', verb: '当！',
    story: '这次没有篮子。齿轮 (A) 把球抛向按钮 (C)。槽要对准按钮，灯才会亮。',
    tip: '接住抛起来的球，让它滚到按钮上停下。',
    parts: [
      { type: 'wheel', x: 7, y: 5.5, r: 1.25, speed: 2.2, label: 'A' },
      { type: 'ball', style: 'rubber', x: 6.2, y: 2.4, label: 'B' },
      { type: 'block', x: 10.4, y: 6.2, w: 4.4, h: F - 6.2, style: 'box', text: '钟' },
      { type: 'button', x: 12.4, y: 6.2, w: 1.3, fires: 'L', label: 'C' },
      { type: 'lamp', id: 'L', x: 14.4, y: 6.2, when: 'L' }
    ],
    solution: [{ kind: 'solid', pts: [[8.2, 5.2], [11.6, 6.0]] }]
  });
  clock({
    id: 'clock-175', name: '抛低一点按灯', verb: '灯亮了！',
    story: '平着接会被红块挡住。让槽沉下去，把球送到更低的按钮 (C) 上。',
    tip: '先往下，再滚到按钮。高高的一条画进红区里，画不成。',
    parts: [
      { type: 'wheel', x: 7, y: 5.5, r: 1.25, speed: 2.2, label: 'A' },
      { type: 'ball', style: 'rubber', x: 6.2, y: 2.4, label: 'B' },
      { type: 'nodraw', x: 9.2, y: 4.6, w: 2.4, h: 1.0 },
      { type: 'block', x: 11.2, y: 7.15, w: 4.4, h: F - 7.15, style: 'box' },
      { type: 'button', x: 13.0, y: 7.15, w: 1.3, fires: 'L', label: 'C' },
      { type: 'lamp', id: 'L', x: 15.1, y: 7.15, when: 'L' }
    ],
    solution: [{ kind: 'solid', pts: [[8.2, 5.2], [10.2, 6.6], [12.2, 6.95]] }]
  });
  (function () {
    const c = cupAt(5.4, 6.4, { accept: 'bowling', label: 'D' });
    clock({
      id: 'clock-176', name: '按下去球才出来', verb: '两步都成了！',
      story: '齿轮 (A) 先把一只球抛到右边的按钮上。按钮打开左边的门，保龄球才滚出来。你还要把保龄球送进篮子 (D)。',
      tip: '两笔，两件事。只按按钮，保龄球没有路；只画左边，门不会开。',
      ink: 18, par: [10, 16],
      parts: [
        { type: 'wheel', x: 10.2, y: 5.4, r: 1.15, speed: 2.2, label: 'A' },
        { type: 'ball', style: 'rubber', x: 9.4, y: 2.3, label: 'B' },
        { type: 'block', x: 12.6, y: 6.15, w: 3.2, h: F - 6.15, style: 'box' },
        { type: 'button', x: 13.8, y: 6.15, w: 1.1, fires: 'g1', label: 'C' },
        { type: 'plank', x1: 0.3, y1: 1.8, x2: 2.4, y2: 1.8, t: 0.16 },
        { type: 'gate', x1: 3.2, y1: 1.8, x2: 2.4, y2: 1.8, t: 0.14, when: 'g1' },
        { type: 'ball', style: 'bowling', x: 2.7, y: 1.46 }
      ].concat(c.parts),
      solution: [
        { kind: 'solid', pts: [[11.4, 5.15], [13.2, 5.95]] },
        { kind: 'solid', pts: [[2.5, 2.3], c.end] }
      ]
    });
  })();

  function cornerGear() { return { type: 'wheel', x: 15.15, y: 1.35, r: 0.48, speed: 1.15 }; }

  (function () {
    const c = cupAt(14.2, 6.8, { label: 'D' });
    clock({
      id: 'clock-177', name: '两扇门的钟厅', verb: '三步！',
      story: '钟厅深处有两对彩虹门，出口没有滑梯。三笔走完，球才进篮子 (D)。角落的小齿轮只是在报时。',
      tip: '小齿轮不用管。按门的顺序画三笔。',
      ink: 18, par: [10, 16],
      parts: [
        cornerGear(),
        { type: 'plank', x1: 0.2, y1: 2.6, x2: 3.2, y2: 2.6, t: 0.2 },
        { type: 'pusher', x: 0.75, y: 2.42, dir: 1, reach: 0.7, speed: 3, when: 'start', label: 'A' },
        { type: 'ball', style: 'rubber', x: 1.3, y: 2.36, label: 'B' },
        { type: 'block', x: 5.2, y: 4.6, w: 1.6, h: F - 4.6 },
        { type: 'portal', x: 6.2, y: 3.5, pair: 'a', dir: 'down', r: 0.42 },
        { type: 'portal', x: 9.2, y: 3.2, pair: 'a', dir: 'right', r: 0.42 },
        { type: 'portal', x: 11.6, y: 4.6, pair: 'b', dir: 'down', r: 0.42 },
        { type: 'portal', x: 13.4, y: 3.4, pair: 'b', dir: 'right', r: 0.42 }
      ].concat(c.parts),
      solution: [
        { kind: 'solid', pts: [[3.3, 3.1], [6.2, 3.8]] },
        { kind: 'solid', pts: [[9.8, 3.4], [11.5, 4.8]] },
        { kind: 'solid', pts: [[13.9, 3.6], c.end] }
      ]
    });
  })();

  (function () {
    const c = cupAt(12.8, 6.4, { label: 'D' });
    clock({
      id: 'clock-178', name: '蜂蜜钟摆', verb: '没粘住！',
      story: '钟摆下面淌着蜂蜜，红牌挡着直桥。先接到中间的平台，再进篮子 (D)。角落的齿轮只负责滴答。',
      tip: '两笔，都在蜂蜜上面。直桥会穿进红区。',
      parts: [cornerGear()].concat(push(2.6), [
        { type: 'glue', x: 3.8, y: 7.2, w: 7.2, h: 1.5, drag: 8, label: 'C' },
        { type: 'nodraw', x: 5.6, y: 2.4, w: 2.4, h: 2.6 },
        { type: 'plank', x1: 6.6, y1: 5.2, x2: 8.8, y2: 5.2, t: 0.16 }
      ], c.parts),
      solution: [
        { kind: 'solid', pts: [[3.8, 3.2], [5.45, 5.2], [6.9, 5.15]] },
        { kind: 'solid', pts: [[8.6, 5.3], c.end] }
      ]
    });
  })();

  (function () {
    const c = cupAt(13.4, 6.6, { label: 'D' });
    clock({
      id: 'clock-179', name: '隔墙的果子', verb: '接住了！',
      story: '钟楼的墙后才是篮子。球要先过彩虹门，出来后再接一笔。墙前面是岩浆。',
      tip: '两笔。小齿轮不用碰。先找门，再在出口画槽。',
      parts: [
        cornerGear(),
        { type: 'plank', x1: 0.2, y1: 2.6, x2: 3.2, y2: 2.6, t: 0.2 },
        { type: 'pusher', x: 0.75, y: 2.42, dir: 1, reach: 0.7, speed: 2.6, when: 'start', label: 'A' },
        { type: 'ball', style: 'rubber', x: 1.3, y: 2.36, label: 'B' },
        { type: 'block', x: 4.8, y: 1.0, w: 0.55, h: F - 1.0 },
        { type: 'lava', x: 5.5, y: 8.35, w: 2.2, h: 0.4 },
        { type: 'portal', x: 4.2, y: 3.6, pair: 'a', dir: 'down', r: 0.42 },
        { type: 'portal', x: 7.2, y: 3.0, pair: 'a', dir: 'right', r: 0.42 }
      ].concat(c.parts),
      solution: [
        { kind: 'solid', pts: [[3.3, 3.1], [4.15, 3.8]] },
        { kind: 'solid', pts: [[7.8, 3.2], c.end] }
      ]
    });
  })();

  /* ---------- 19 花园 ---------- */
  (function () {
    const c = cupAt(8.2, 6.8, { style: 'pot', accept: 'drop', w: 1.8, h: 0.7, label: 'C', text: '花' });
    put(base({
      id: 'garden-182', name: '两朵云', verb: '两边都浇到了！',
      story: '左右各有一朵云。花盆 (C) 在中间。两条水槽都要画，接住 5 滴才开花。',
      tip: '一朵云一条槽。少画一边，水就不够。',
      timeout: 16, crayons: ['solid'], ink: 20, par: [12, 18],
      goal: { need: 5, of: 8 },
      parts: [
        { type: 'dispenser', kind: 'cloud', x: 2.2, y: 0.8, every: 1.1, count: 4, first: 0.3, style: 'drop', label: 'A' },
        { type: 'dispenser', kind: 'cloud', x: 13.6, y: 0.8, every: 1.1, count: 4, first: 0.7, style: 'drop' }
      ].concat(c.parts),
      solution: [
        { kind: 'solid', pts: [[2.0, 1.6], c.end] },
        { kind: 'solid', pts: [[13.8, 1.6], [c.end[0] + 1.2, c.end[1]]] }
      ]
    }));
  })();

  put(base({
    id: 'garden-183', name: '出门浇到灯', verb: '灯亮了！',
    story: '花园的灯在墙后面。把球送进彩虹门，它会从另一扇门掉下去，正好按亮灯。',
    tip: '雨先歇一歇。这一关看的是门。球对准第一扇就好。',
    crayons: ['solid'], ink: 14, par: [6, 11],
    parts: [
      { type: 'plank', x1: 0.2, y1: 2.6, x2: 3.2, y2: 2.6, t: 0.2 },
      { type: 'pusher', x: 0.75, y: 2.42, dir: 1, reach: 0.7, speed: 3, when: 'start', label: 'A' },
      { type: 'ball', style: 'rubber', x: 1.3, y: 2.36, label: 'B' },
      { type: 'block', x: 5.4, y: 4.8, w: 1.6, h: F - 4.8, style: 'wood' },
      { type: 'portal', x: 6.4, y: 3.6, pair: 'a', dir: 'down', r: 0.44 },
      { type: 'portal', x: 11.6, y: 3.4, pair: 'a', dir: 'down', r: 0.44 },
      { type: 'block', x: 10.2, y: 6.6, w: 4.8, h: F - 6.6, style: 'box', text: '灯' },
      { type: 'button', x: 11.6, y: 6.6, w: 1.2, fires: 'L', label: 'C' },
      { type: 'lamp', id: 'L', x: 14.2, y: 6.6, when: 'L' },
      { type: 'deco', kind: 'flower', x: 15.2, y: 2.2, s: 0.7 }
    ],
    solution: [{ kind: 'solid', pts: [[3.4, 3.1], [6.3, 3.85]] }]
  }));

  (function () {
    const c = cupAt(11.5, 6.6, { style: 'pot', accept: 'drop', w: 1.7, h: 0.7, label: 'C', text: '花' });
    put(base({
      id: 'garden-184', name: '雨要拐弯', verb: '浇到了！',
      story: '云 (A) 和花盆 (C) 之间有一块红牌。先把雨接到平台上，再从平台连到花盆。接住 4 滴就开花。',
      tip: '一条直槽会穿进红区。分两笔，中间借一下平台。',
      timeout: 16, crayons: ['solid'],
      goal: { need: 4, of: 6 },
      parts: [
        { type: 'dispenser', kind: 'cloud', x: 2.2, y: 0.8, every: 0.85, count: 6, first: 0.25, style: 'drop', label: 'A' },
        { type: 'nodraw', x: 6.0, y: 2.6, w: 1.1, h: 1.5 },
        { type: 'plank', x1: 5.6, y1: 3.4, x2: 7.4, y2: 3.4, t: 0.14 },
        { type: 'deco', kind: 'flower', x: 14.4, y: 2.0, s: 0.7 }
      ].concat(c.parts),
      solution: [
        { kind: 'solid', pts: [[2.0, 1.6], [5.8, 3.2]] },
        { kind: 'solid', pts: [[7.2, 3.5], c.end] }
      ]
    }));
  })();

  (function () {
    const c = cupAt(8.2, 6.8, { style: 'pot', accept: 'drop', w: 1.8, h: 0.7, label: 'C', text: '花' });
    put(base({
      id: 'garden-185', name: '三朵云', verb: '下透了！',
      story: '三朵云一起下雨，花盆在中间。三条水槽都要画，接住 6 滴才开花。',
      tip: '左、中、右各一条。少一条，水就凑不齐。',
      timeout: 18, crayons: ['solid'], ink: 22, par: [14, 20],
      goal: { need: 6, of: 9 },
      parts: [
        { type: 'dispenser', kind: 'cloud', x: 1.6, y: 0.7, every: 1.2, count: 3, first: 0.25, style: 'drop', label: 'A' },
        { type: 'dispenser', kind: 'cloud', x: 8.2, y: 0.7, every: 1.2, count: 3, first: 0.55, style: 'drop' },
        { type: 'dispenser', kind: 'cloud', x: 14.4, y: 0.7, every: 1.2, count: 3, first: 0.85, style: 'drop' }
      ].concat(c.parts),
      solution: [
        { kind: 'solid', pts: [[1.4, 1.5], c.end] },
        { kind: 'solid', pts: [[8.2, 1.6], [8.2, c.end[1]]] },
        { kind: 'solid', pts: [[14.6, 1.5], [c.end[0] + 1.4, c.end[1]]] }
      ]
    }));
  })();

  (function () {
    const c = cupAt(13.2, 7.15, { label: 'C', style: 'pot', text: '果' });
    put(base({
      id: 'garden-186', name: '云朵投果子', verb: '接住了！',
      story: '云 (A) 不再掉小雨，改掉圆圆的果子。红块挡住直槽。先接到平台，再送进花盆 (C)。',
      tip: '果子比雨滴重。两段槽，先接到平台上再转一次。',
      timeout: 16, crayons: ['solid'],
      parts: tube({ cloud: true, count: 4 }).concat([
        { type: 'deco', kind: 'flower', x: 15.2, y: 1.8, s: 0.75 }
      ], c.parts),
      solution: [
        { kind: 'solid', pts: [[1.6, 1.5], [4.9, 3.4]] },
        { kind: 'solid', pts: [[7.3, 3.8], c.end] }
      ]
    }));
  })();

  (function () {
    const c = cupAt(14.2, 6.8, { label: 'D' });
    put(base({
      id: 'garden-187', name: '三笔过园门', verb: '走到了！',
      story: '花园尽头有两对彩虹门，最后一段滑梯要自己画。三笔都画上，球才进篮子 (D)。',
      tip: '按门的顺序。出口那一笔别忘。',
      crayons: ['solid'], ink: 18, par: [10, 16],
      parts: [
        { type: 'plank', x1: 0.2, y1: 2.6, x2: 3.2, y2: 2.6, t: 0.2 },
        { type: 'pusher', x: 0.75, y: 2.42, dir: 1, reach: 0.7, speed: 3, when: 'start', label: 'A' },
        { type: 'ball', style: 'rubber', x: 1.3, y: 2.36, label: 'B' },
        { type: 'block', x: 5.2, y: 4.6, w: 1.6, h: F - 4.6 },
        { type: 'portal', x: 6.2, y: 3.5, pair: 'a', dir: 'down', r: 0.42 },
        { type: 'portal', x: 9.2, y: 3.2, pair: 'a', dir: 'right', r: 0.42 },
        { type: 'portal', x: 11.6, y: 4.6, pair: 'b', dir: 'down', r: 0.42 },
        { type: 'portal', x: 13.4, y: 3.4, pair: 'b', dir: 'right', r: 0.42 },
        { type: 'deco', kind: 'flower', x: 15.3, y: 1.6, s: 0.6 }
      ].concat(c.parts),
      solution: [
        { kind: 'solid', pts: [[3.3, 3.1], [6.2, 3.8]] },
        { kind: 'solid', pts: [[9.8, 3.4], [11.5, 4.8]] },
        { kind: 'solid', pts: [[13.9, 3.6], c.end] }
      ]
    }));
  })();

  (function () {
    const c = cupAt(13.2, 6.6, { w: 1.8, h: 0.95, label: 'D', style: 'pot', text: '花' });
    put(base({
      id: 'garden-188', name: '先按再吹进盆', verb: '吹到了！',
      story: '花盆只要沙滩球。风扇已经在吹，可球被门关着，地上是泥。先按开关，再把球接过泥地。',
      tip: '两笔。泥会粘住掉下去的东西，所以第二笔要架在上面。',
      parts: [
        { type: 'plank', x1: 0.2, y1: 2.2, x2: 3.4, y2: 2.2, t: 0.2 },
        { type: 'pusher', x: 0.75, y: 2.02, dir: 1, reach: 0.7, speed: 3, when: 'start', label: 'A' },
        { type: 'ball', style: 'marble', x: 1.3, y: 2.03 },
        { type: 'button', x: 6.4, y: 4.6, w: 0.8, fires: 'g1', label: 'C' },
        { type: 'plank', x1: 5.2, y1: 4.6, x2: 7.6, y2: 4.6, t: 0.16 },
        { type: 'gate', x1: 4.6, y1: 6.3, x2: 4.6, y2: 7.6, t: 0.16, when: 'g1' },
        { type: 'plank', x1: 0.3, y1: 6.7, x2: 4.4, y2: 6.7, t: 0.18 },
        { type: 'ball', style: 'beach', x: 2.2, y: 6.2, label: 'B' },
        { type: 'fan', x: 0.4, y: 6.1, dir: 'right', on: true, power: 1.05, reach: 8, width: 1.5 },
        { type: 'glue', x: 4.8, y: 7.6, w: 6.5, h: 1.1, drag: 8 },
        { type: 'deco', kind: 'flower', x: 15.2, y: 1.5, s: 0.7 }
      ].concat(c.parts),
      solution: [
        { kind: 'solid', pts: [[3.5, 2.7], [6.2, 4.4]] },
        { kind: 'solid', pts: [[4.5, 6.5], c.end] }
      ]
    }));
  })();

  (function () {
    const c = cupAt(13.6, 6.8, { label: 'C', style: 'pot', text: '果' });
    put(base({
      id: 'garden-189', name: '隔墙的果子', verb: '送进盆了！',
      story: '花盆在墙的另一边。云 (A) 掉下果子，只能先过彩虹门，出来后再画一笔接住。',
      tip: '墙过不去。第一笔对准门，第二笔从出口连到花盆。',
      timeout: 16, crayons: ['solid'],
      parts: [
        { type: 'dispenser', kind: 'cloud', x: 2.0, y: 0.8, every: 1.5, count: 4, first: 0.35, style: 'rubber', label: 'A' },
        { type: 'block', x: 6.4, y: 2.0, w: 0.7, h: F - 2.0 },
        { type: 'portal', x: 5.6, y: 4.2, pair: 'a', dir: 'down', r: 0.44 },
        { type: 'portal', x: 10.4, y: 4.6, pair: 'a', dir: 'right', r: 0.44 },
        { type: 'deco', kind: 'flower', x: 15.3, y: 1.4, s: 0.65 }
      ].concat(c.parts),
      solution: [
        { kind: 'solid', pts: [[1.8, 1.6], [5.5, 4.4]] },
        { kind: 'solid', pts: [[11.0, 4.8], c.end] }
      ]
    }));
  })();

  put(base({
    id: 'garden-190', name: '害羞的向日葵', verb: '低头了！', boss: '害羞的向日葵',
    story: '大向日葵 (B) 要被果子打中四次才会低头。云 (A) 在掉果子，红块挡住直路。先接到平台，再送上去。',
    tip: '两段槽。没接住的果子打不着花脸。',
    timeout: 24, crayons: ['solid'],
    parts: tube({ cloud: true }).concat([
      boss(13.2, 'bloom', '害羞的向日葵'),
      { type: 'block', x: 10.6, y: 6.6, w: 0.45, h: F - 6.6, style: 'wood' },
      { type: 'deco', kind: 'flower', x: 15.2, y: 1.6, s: 0.7 }
    ]),
    solution: TUBE_STROKES
  }));

  /* ---------- 20 星夜 ---------- */
  put(base({
    id: 'night-192', name: '自己画挡板', verb: '抓住了！',
    story: '这回没有小木块帮你停球。手套 (A) 推出球 (B)，你要画一条路，再在尽头竖一块挡板，让球停在萤火虫 (C) 飞过的地方。',
    tip: '两笔：一路，一挡。挡板要竖在路的尽头，球才不会冲过去。',
    timeout: 12, crayons: ['solid'], ink: 16, par: [8, 13],
    goal: { meet: ['seeker', 'firefly'] },
    parts: [
      { type: 'plank', x1: 0.2, y1: 2.2, x2: 3.2, y2: 2.2, t: 0.2 },
      { type: 'pusher', x: 0.75, y: 2.02, dir: 1, reach: 0.7, speed: 2.2, when: 'start', label: 'A' },
      { type: 'ball', style: 'rubber', tag: 'seeker', x: 1.3, y: 1.96, label: 'B' },
      { type: 'firefly', x: 8.2, y: 4.6, rx: 2.6, ry: 0, period: 6, pull: 14, r: 0.34, label: 'C' },
      { type: 'deco', kind: 'moon', x: 14.5, y: 1.4, s: 0.8 }
    ],
    solution: [
      { kind: 'solid', pts: [[3.3, 2.6], [8.8, 4.5]] },
      { kind: 'solid', pts: [[9.3, 3.6], [9.3, 5.2]] }
    ]
  }));

  put(base({
    id: 'night-193', name: '左右夜蜂', verb: '两边都挡住了！',
    story: '萤火虫先别管。蜜蜂从左右两边飞向中间的小狗。一边画一堵墙，守够 5 秒。',
    tip: '两堵墙都要碰到地面。只挡一边，另一边的蜜蜂还是会过来。',
    timeout: 12, crayons: ['solid'], ink: 16, par: [6, 12],
    goal: { survive: 5, protect: 'puppy' },
    parts: [
      { type: 'ball', style: 'puppy', tag: 'puppy', protect: true, x: 8, y: F - 0.28, label: 'A' },
      { type: 'dispenser', kind: 'hive', x: 1.4, y: 8.15, every: 1.1, count: 4, first: 0.3, style: 'bee', v: [3.5, 0] },
      { type: 'dispenser', kind: 'hive', x: 14.6, y: 8.15, every: 1.1, count: 4, first: 0.5, style: 'bee', v: [-3.5, 0] },
      { type: 'firefly', x: 8, y: 2.2, rx: 1.6, ry: 0.2, period: 6, pull: 8, r: 0.22 },
      { type: 'deco', kind: 'moon', x: 14.5, y: 1.3, s: 0.7 }
    ],
    solution: [
      { kind: 'solid', pts: [[4.2, 6.6], [4.2, 8.65]] },
      { kind: 'solid', pts: [[11.8, 6.6], [11.8, 8.65]] }
    ]
  }));

  put(base({
    id: 'night-194', name: '飞得更远', verb: '等到了！',
    story: '萤火虫 (C) 飞得更远、也更高。路要送到它新的路线上，挡板也要竖在新的尽头。下面是岩浆。',
    tip: '先看它飞到哪一头再停。挡板跟着路走，不要还画在老地方。',
    timeout: 14, crayons: ['solid'], ink: 18, par: [9, 14],
    goal: { meet: ['seeker', 'firefly'] },
    parts: [
      { type: 'plank', x1: 0.2, y1: 2.2, x2: 3.2, y2: 2.2, t: 0.2 },
      { type: 'pusher', x: 0.75, y: 2.02, dir: 1, reach: 0.7, speed: 2.0, when: 'start', label: 'A' },
      { type: 'ball', style: 'rubber', tag: 'seeker', x: 1.3, y: 1.96, label: 'B' },
      { type: 'firefly', x: 9.6, y: 5.1, rx: 2.2, ry: 0, period: 5.5, pull: 16, r: 0.34, label: 'C' },
      { type: 'lava', x: 3.4, y: 8.35, w: 9, h: 0.35 },
      { type: 'deco', kind: 'moon', x: 14.6, y: 1.3, s: 0.75 }
    ],
    solution: [
      { kind: 'solid', pts: [[3.3, 2.6], [9.2, 4.95]] },
      { kind: 'solid', pts: [[9.8, 4.1], [9.8, 5.8]] }
    ]
  }));

  put(base({
    id: 'night-195', name: '屋顶和墙', verb: '守住了！',
    story: '夜里两边和头顶都有蜜蜂。萤火虫只是在照路，先别追它。给中间的小狗一堵墙和一片屋顶，守够 5 秒。',
    tip: '墙挡横飞的，屋顶挡往下掉的。萤火虫碰不到小狗。',
    timeout: 12, crayons: ['solid'], ink: 18, par: [8, 14],
    goal: { survive: 5, protect: 'puppy' },
    parts: [
      { type: 'ball', style: 'puppy', tag: 'puppy', protect: true, x: 8, y: F - 0.28, label: 'A' },
      { type: 'dispenser', kind: 'hive', x: 1.2, y: 8.15, every: 1.0, count: 4, first: 0.3, style: 'bee', v: [3.4, 0] },
      { type: 'dispenser', x: 8, y: 0.55, every: 1.1, count: 4, first: 0.6, style: 'bee', v: [0, 3.2] },
      { type: 'firefly', x: 12.4, y: 2.2, rx: 1.4, ry: 0.3, period: 6, pull: 8, r: 0.22 },
      { type: 'deco', kind: 'moon', x: 14.6, y: 1.2, s: 0.7 }
    ],
    solution: [
      { kind: 'solid', pts: [[4.6, 6.8], [4.6, 8.65]] },
      { kind: 'solid', pts: [[5.4, 6.6], [10.6, 6.6]] }
    ]
  }));

  put(base({
    id: 'night-196', name: '进门摘星星', verb: '摘到了！',
    story: '三颗夜星在墙后面。先把球送进彩虹门，出来后再画一条线把它们串起来。萤火虫只负责照亮。',
    tip: '两笔。星星要碰到球。门的出口朝右。',
    timeout: 14, gravity: [0, 5], crayons: ['solid'],
    goal: { stars: 3 },
    parts: [
      { type: 'plank', x1: 0.2, y1: 2.6, x2: 3.2, y2: 2.6, t: 0.2 },
      { type: 'pusher', x: 0.75, y: 2.42, dir: 1, reach: 0.7, speed: 2.6, when: 'start', label: 'A' },
      { type: 'ball', style: 'rubber', x: 1.3, y: 2.36, label: 'B' },
      { type: 'block', x: 4.8, y: 1.0, w: 0.55, h: F - 1.0 },
      { type: 'portal', x: 4.2, y: 3.6, pair: 'a', dir: 'down', r: 0.42 },
      { type: 'portal', x: 7.2, y: 3.0, pair: 'a', dir: 'right', r: 0.42 },
      { type: 'star', x: 8.6, y: 3.5 },
      { type: 'star', x: 10.4, y: 4.4 },
      { type: 'star', x: 12.2, y: 5.3 },
      { type: 'firefly', x: 14.2, y: 2.4, rx: 0.8, ry: 0.25, period: 6, pull: 8, r: 0.2 },
      { type: 'deco', kind: 'moon', x: 14.8, y: 1.15, s: 0.55 }
    ],
    solution: [
      { kind: 'solid', pts: [[3.3, 3.1], [4.15, 3.8]] },
      { kind: 'solid', pts: [[7.8, 3.2], [9.2, 3.7], [11.0, 4.6], [12.8, 5.5]] }
    ]
  }));

  clock({
    id: 'night-197', name: '夜色里的低按钮', verb: '灯亮了！',
    story: '钟楼的齿轮跟到了夜里。红块挡住平着接的路。让槽沉下去，把球送到低处的按钮上。',
    tip: '先看球被抛到哪，再往下画。高的那条会撞上红块。',
    parts: [
      { type: 'wheel', x: 7, y: 5.5, r: 1.25, speed: 2.2, label: 'A' },
      { type: 'ball', style: 'rubber', x: 6.2, y: 2.4, label: 'B' },
      { type: 'nodraw', x: 9.2, y: 4.6, w: 2.4, h: 1.0 },
      { type: 'block', x: 11.2, y: 7.15, w: 4.4, h: F - 7.15, style: 'box' },
      { type: 'button', x: 13.0, y: 7.15, w: 1.3, fires: 'L', label: 'C' },
      { type: 'lamp', id: 'L', x: 15.1, y: 7.15, when: 'L' },
      { type: 'firefly', x: 2.4, y: 1.6, rx: 1.2, ry: 0.2, period: 6, pull: 8, r: 0.2 },
      { type: 'deco', kind: 'moon', x: 1.2, y: 1.2, s: 0.55 }
    ],
    solution: [{ kind: 'solid', pts: [[8.2, 5.2], [10.2, 6.6], [12.2, 6.95]] }]
  });

  (function () {
    const c = cupAt(13, 6.6, { accept: 'bowling', label: 'D' });
    put(base({
      id: 'night-198', name: '先按再放果', verb: '放出来了！',
      story: '果子关在门后。先让玻璃珠按下开关，门开了，再把果子送进夜碗 (D)。萤火虫只是在旁边飞。',
      tip: '两笔。萤火虫不用抓。开关和后面的路都要有。',
      crayons: ['solid'],
      parts: [
        { type: 'plank', x1: 0.2, y1: 2.2, x2: 3.4, y2: 2.2, t: 0.2 },
        { type: 'pusher', x: 0.75, y: 2.02, dir: 1, reach: 0.7, speed: 3, when: 'start', label: 'A' },
        { type: 'ball', style: 'marble', x: 1.3, y: 2.03, label: 'B' },
        { type: 'button', x: 6.4, y: 4.6, w: 0.8, fires: 'g1', label: 'C' },
        { type: 'plank', x1: 5.2, y1: 4.6, x2: 7.6, y2: 4.6, t: 0.16 },
        { type: 'plank', x1: 9.2, y1: 2.0, x2: 10.6, y2: 2.0, t: 0.16 },
        { type: 'gate', x1: 11.8, y1: 2.0, x2: 10.6, y2: 2.0, t: 0.14, when: 'g1' },
        { type: 'ball', style: 'bowling', x: 11.2, y: 1.66 },
        { type: 'firefly', x: 4.2, y: 1.4, rx: 1.1, ry: 0.2, period: 6, pull: 8, r: 0.2 },
        { type: 'deco', kind: 'moon', x: 14.6, y: 1.3, s: 0.7 }
      ].concat(c.parts),
      solution: [
        { kind: 'solid', pts: [[3.5, 2.7], [6.2, 4.4]] },
        { kind: 'solid', pts: [[10.8, 2.6], c.end] }
      ]
    }));
  })();

  (function () {
    const c = cupAt(12.8, 6.4, { label: 'D' });
    put(base({
      id: 'night-199', name: '糖上两段桥', verb: '没粘住！',
      story: '夜路上有一滩甜甜的黏液，红牌挡着直桥。先接到平台，再进篮子 (D)。萤火虫在高处看，不用抓。',
      tip: '两笔都要在黏液上面。直桥会穿进红区。',
      parts: push(2.6).concat([
        { type: 'glue', x: 3.8, y: 7.2, w: 7.2, h: 1.5, drag: 8, label: 'C' },
        { type: 'nodraw', x: 5.6, y: 2.4, w: 2.4, h: 2.6 },
        { type: 'plank', x1: 6.6, y1: 5.2, x2: 8.8, y2: 5.2, t: 0.16 },
        { type: 'firefly', x: 14.2, y: 1.8, rx: 1.0, ry: 0.25, period: 6, pull: 8, r: 0.2 },
        { type: 'deco', kind: 'moon', x: 1.3, y: 1.2, s: 0.6 }
      ], c.parts),
      solution: [
        { kind: 'solid', pts: [[3.8, 3.2], [5.45, 5.2], [6.9, 5.15]] },
        { kind: 'solid', pts: [[8.6, 5.3], c.end] }
      ]
    }));
  })();

  put(base({
    id: 'night-200', name: '夜枭', verb: '天亮了！', boss: '夜枭',
    story: '夜枭 (B) 要被果子打中四次，天才亮。云 (A) 在掉果子，红块挡住直路。先接到平台，再送上去。萤火虫只负责照路。',
    tip: '两段。萤火虫碰不到夜枭，果子要沿着槽滚到它身上。',
    timeout: 24,
    parts: tube({ cloud: true }).concat([
      boss(13.2, 'owl', '夜枭'),
      { type: 'block', x: 10.6, y: 6.6, w: 0.45, h: F - 6.6, style: 'wood' },
      { type: 'firefly', x: 4.6, y: 1.5, rx: 1.3, ry: 0.25, period: 6, pull: 8, r: 0.22 },
      { type: 'deco', kind: 'moon', x: 14.6, y: 1.3, s: 0.75 }
    ]),
    solution: TUBE_STROKES
  }));
})(typeof window !== 'undefined' ? window : globalThis);
