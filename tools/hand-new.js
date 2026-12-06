/* Handmade levels 101–150. Appended to CC.HAND. y grows downward, floor at 8.7.
   Templates below were proven in a headless Sim: the stored stroke wins, a
   blank sheet does not. Decorations never carry the physics. */
(function (root) {
  'use strict';
  const CC = root.CC || (root.CC = {});
  const L = CC.HAND || (CC.HAND = []);
  const F = 8.7;

  function basket(x, y, o) {
    o = o || {};
    const w = o.w || 1.5, h = o.h || 0.8;
    const parts = [];
    if (y < F - 0.05) parts.push({ type: 'block', x: +(x - w / 2 - 0.4).toFixed(2), y: y, w: +(w + 0.8).toFixed(2), h: +(F - y).toFixed(2), style: o.stand || 'books', text: o.text });
    const cup = { type: 'cup', x: x, y: y, w: w, h: h, back: o.back || 'right', backH: o.backH || 1.45, label: o.label };
    if (o.style) cup.style = o.style;
    if (o.accept) cup.accept = o.accept;
    if (o.angle) cup.angle = o.angle;
    parts.push(cup);
    return { parts: parts, end: [+(x - 1.05).toFixed(2), +(y - h - 0.4).toFixed(2)] };
  }

  function push(style, y, x2, o) {
    o = o || {};
    const R = { rubber: 0.24, beach: 0.5, tennis: 0.2, marble: 0.17, steel: 0.2, puppy: 0.28, kitten: 0.22, chick: 0.18, egg: 0.19, meatball: 0.21, bowling: 0.34 };
    const r = R[style] || 0.24;
    const ball = { type: 'ball', style: style, x: o.bx || 1.3, y: +((o.by != null ? o.by : y) - r).toFixed(2), label: o.bl || 'B' };
    if (o.face) ball.face = o.face;
    if (o.tag) ball.tag = o.tag;
    if (o.protect) ball.protect = true;
    if (o.hold) ball.hold = 'start';
    return [
      { type: 'plank', x1: 0.2, y1: y, x2: x2, y2: y, t: 0.22 },
      { type: 'pusher', x: 0.75, y: +(y - 0.18).toFixed(2), dir: 1, reach: o.reach || 0.7, speed: o.speed || 3, when: 'start', label: o.pl || 'A' },
      ball
    ];
  }

  function lv(o) { L.push(o); }

  /* ---------- 11 风之岛 ---------- */
  (function () {
    const c = basket(12.6, 6.6, { w: 1.8, h: 0.95, label: 'D', style: 'basket' });
    lv({
      id: 'wind-101', name: '第一阵风', verb: '飞进来了！',
      story: '风扇 (A) 一直吹着沙滩球 (B)。画一条斜坡 (C)，让风把它送进篮子 (D)。',
      tip: '风会推很轻的东西。斜坡从架子尽头开始，接到篮子边上。',
      crayons: ['solid'], ink: 16, par: [10, 13],
      parts: [
        { type: 'plank', x1: 0.2, y1: 3.2, x2: 3.8, y2: 3.2, t: 0.22 },
        { type: 'ball', style: 'beach', x: 2.1, y: 2.7, label: 'B' },
        { type: 'fan', x: 0.5, y: 2.6, dir: 'right', on: true, power: 1.0, reach: 8, width: 1.6, label: 'A' },
        { type: 'deco', kind: 'palm', x: 14.6, y: F, s: 0.9 },
        { type: 'deco', kind: 'cloud', x: 8.2, y: 1.3 },
        { type: 'label', x: 7.2, y: 4.6, text: 'C', you: true },
        ...c.parts
      ],
      solution: [{ kind: 'solid', pts: [[4.0, 3.8], c.end] }]
    });
  })();

  (function () {
    const c = basket(12.6, 6.6, { w: 1.8, h: 0.95, label: 'D' });
    lv({
      id: 'wind-102', name: '挡风的墙', verb: '稳住了！',
      story: '这阵风 (A) 更急，会把网球 (B) 吹过篮子。用斜坡 (C) 把它提前接进篮子 (D)。',
      tip: '别跟风硬扛。让球顺着你的线滚，风只是在后面帮一把。',
      crayons: ['solid'], ink: 16, par: [10, 13],
      parts: [
        { type: 'plank', x1: 0.2, y1: 3.2, x2: 3.8, y2: 3.2, t: 0.22 },
        { type: 'ball', style: 'tennis', x: 2.2, y: 3.0, label: 'B' },
        { type: 'fan', x: 0.5, y: 2.6, dir: 'right', on: true, power: 1.5, reach: 9, width: 1.5, label: 'A' },
        { type: 'lava', x: 13.8, y: 8.35, w: 2.1, h: 0.4 },
        { type: 'deco', kind: 'palm', x: 1.2, y: F, s: 0.7 },
        { type: 'label', x: 7.4, y: 4.8, text: 'C', you: true },
        ...c.parts
      ],
      solution: [{ kind: 'solid', pts: [[4.0, 3.8], c.end] }]
    });
  })();

  (function () {
    const c = basket(12.8, 6.3, { label: 'D' });
    lv({
      id: 'wind-103', name: '把风拐个弯', verb: '转弯！',
      story: '风车 (A) 把沙滩球 (B) 往右推。你的弯道 (C) 要把它拐进高处的篮子 (D)。',
      tip: '线可以是弯的。先接住球，再慢慢把它抬到篮子那边。',
      crayons: ['solid', 'bouncy'], ink: 18, par: [11, 14],
      parts: [
        ...push('beach', 3.0, 3.6, { bl: 'B', bx: 2.0, by: 3.0 }),
        { type: 'fan', x: 0.45, y: 2.3, dir: 'right', on: true, power: 0.8, reach: 7, width: 1.5, label: 'A' },
        { type: 'deco', kind: 'cloud', x: 6, y: 1.2, s: 0.8 },
        { type: 'label', x: 7, y: 4.2, text: 'C', you: true },
        ...c.parts
      ],
      solution: [{ kind: 'solid', pts: [[3.9, 3.55], c.end] }]
    });
  })();

  lv({
    id: 'wind-104', name: '两盏风车', verb: '嘭！',
    story: '右边的风车 (A) 推着沙滩球 (B)。画一条拱线 (C)，把球送去扎破气球 (D)。',
    tip: '气球一碰就破。线要够到气球前面，别从它肚子底下钻过去。',
    crayons: ['solid'], ink: 16, par: [11, 14],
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
  });

  (function () {
    const c = basket(12.8, 6.4, { label: 'E' });
    lv({
      id: 'wind-105', name: '跳跳云', verb: '弹起来！',
      story: '手套 (A) 推出皮球 (B)。旁边有弹簧床 (C)，你也可以直接画斜坡 (D) 把球送进篮子 (E)。',
      tip: '也可以不靠弹簧床，用绿色蜡笔自己做一块弹垫。',
      crayons: ['solid', 'bouncy'], ink: 16, par: [10, 13],
      parts: [
        { type: 'plank', x1: 0.2, y1: 2.6, x2: 3.6, y2: 2.6, t: 0.22 },
        { type: 'pusher', x: 0.75, y: 2.42, dir: 1, reach: 0.7, speed: 3, when: 'start', label: 'A' },
        { type: 'ball', style: 'rubber', x: 1.3, y: 2.36, label: 'B' },
        { type: 'trampoline', x: 6.4, y: F, w: 1.6, label: 'C' },
        { type: 'fan', x: 15.1, y: 3.2, dir: 'left', on: true, power: 0.25, reach: 2.5, width: 1 },
        { type: 'label', x: 8.4, y: 4.6, text: 'D', you: true },
        ...c.parts
      ],
      solution: [{ kind: 'solid', pts: [[3.9, 3.2], c.end] }]
    });
  })();

  lv({
    id: 'wind-106', name: '风铃船', verb: '到岸！',
    story: '发条小车 (A) 要开过断桥。侧风 (B) 吹不动小车，但桥 (C) 得两头都搭在箱子上，旗帜 (D) 才算到。',
    tip: '这关是休息。桥要平，并且两头都压在不会动的箱子上。',
    crayons: ['solid'], ink: 12, par: [7, 9],
    parts: [
      { type: 'block', x: 0, y: 6.2, w: 4.6, h: F - 6.2, style: 'box', text: '码头' },
      { type: 'block', x: 9.4, y: 6.2, w: 6.6, h: F - 6.2, style: 'box', text: '对岸' },
      { type: 'car', x: 1.5, y: 6.2, dir: 1, speed: 2.4, when: 'start', label: 'A' },
      { type: 'fan', x: 0.4, y: 4.6, dir: 'right', on: true, power: 0.4, reach: 6, width: 1.2, label: 'B' },
      { type: 'flag', x: 13.6, y: 6.2, label: 'D' },
      { type: 'deco', kind: 'cloud', x: 7.2, y: 1.4 },
      { type: 'label', x: 6.8, y: 5.4, text: 'C', you: true }
    ],
    solution: [{ kind: 'solid', pts: [[4.5, 6.15], [9.5, 6.15]] }]
  });

  (function () {
    const c = basket(12.6, 6.6, { w: 1.7, h: 0.9, label: 'D', accept: 'tennis' });
    lv({
      id: 'wind-107', name: '轻与重', verb: '轻的先走！',
      story: '同一阵风 (A) 里，网球 (B) 会飞，保龄球 (C) 几乎不动。只把网球送进篮子 (D)。',
      tip: '重的东西不怕风。给轻的那个一条自己的路就好。',
      crayons: ['solid'], ink: 16, par: [10, 13],
      parts: [
        { type: 'plank', x1: 0.2, y1: 3.2, x2: 3.8, y2: 3.2, t: 0.22 },
        { type: 'ball', style: 'tennis', x: 2.3, y: 3.0, label: 'B' },
        { type: 'ball', style: 'bowling', x: 1.15, y: 2.86, label: 'C' },
        { type: 'fan', x: 0.45, y: 2.55, dir: 'right', on: true, power: 1.2, reach: 8, width: 1.5, label: 'A' },
        { type: 'nodraw', x: 8.4, y: 7.2, w: 6.8, h: 1.5 },
        { type: 'label', x: 7.2, y: 4.7, text: '你', you: true },
        ...c.parts
      ],
      solution: [{ kind: 'solid', pts: [[4.0, 3.8], c.end] }]
    });
  })();

  lv({
    id: 'wind-108', name: '追气球', verb: '嘭！',
    story: '沙滩球 (B) 被风 (A) 推着。画拱线 (C) 去扎破高处的气球 (D)。黄色蜡笔可以飘，但这关用蓝线就够。',
    tip: '气球挂得高。线要先抬起来，再水平伸到它面前。',
    crayons: ['solid', 'floaty'], ink: 16, par: [11, 14],
    parts: [
      { type: 'plank', x1: 0.2, y1: 4.6, x2: 3.4, y2: 4.6, t: 0.2 },
      { type: 'ball', style: 'beach', x: 2.0, y: 4.1, label: 'B' },
      { type: 'fan', x: 0.5, y: 4.0, dir: 'right', on: true, power: 0.9, reach: 6, width: 1.4, label: 'A' },
      { type: 'balloon', x: 12.8, y: 3.2, r: 0.48, tie: [12.6, 7.5], label: 'D' },
      { type: 'block', x: 8.5, y: 5.2, w: 0.5, h: F - 5.2, style: 'wood' },
      { type: 'deco', kind: 'cloud', x: 5.5, y: 1.2 },
      { type: 'label', x: 6.4, y: 3.5, text: 'C', you: true }
    ],
    solution: [{ kind: 'solid', pts: [[3.6, 4.4], [7.2, 3.4], [11.2, 3.3]] }]
  });

  (function () {
    const c = basket(12.6, 6.6, { w: 1.8, h: 0.95, label: 'C' });
    lv({
      id: 'wind-109', name: '风中接球', verb: '接住了！',
      story: '风 (A) 把沙滩球 (B) 往篮子 (C) 那边推。画一条接槽，让它落进去，而不是掉到地上。',
      tip: '大球很轻，线稍有一点坡度就够。',
      crayons: ['solid'], ink: 16, par: [10, 13],
      parts: [
        { type: 'plank', x1: 0.2, y1: 3.2, x2: 3.8, y2: 3.2, t: 0.22 },
        { type: 'ball', style: 'beach', x: 2.1, y: 2.7, label: 'B' },
        { type: 'fan', x: 0.5, y: 2.6, dir: 'right', on: true, power: 0.7, reach: 8, width: 1.6, label: 'A' },
        { type: 'deco', kind: 'palm', x: 15.2, y: F },
        ...c.parts
      ],
      solution: [{ kind: 'solid', pts: [[4.0, 3.8], c.end] }]
    });
  })();

  lv({
    id: 'wind-110', name: '风暴巨鸟', verb: '刮跑了！', boss: '风暴巨鸟',
    story: '风暴巨鸟 (B) 在高处挨打才会掉心。管子 (A) 往下掉球，用斜坡把球送进它的肚子。',
    tip: '多送几个球。每一下都要有速度，轻轻碰上不算。',
    crayons: ['solid', 'bouncy'], ink: 16, par: [10, 13], timeout: 24,
    parts: [
      { type: 'dispenser', x: 2.2, y: 0.8, every: 1.6, count: 6, first: 0.4, style: 'rubber', label: 'A' },
      { type: 'boss', x: 12.5, y: F, w: 1.9, h: 2.0, hp: 4, look: 'bird', name: '风暴巨鸟', label: 'B' },
      { type: 'block', x: 8.6, y: 6.2, w: 0.4, h: F - 6.2, style: 'wood' },
      { type: 'fan', x: 0.45, y: 4.2, dir: 'right', on: true, power: 0.35, reach: 5, width: 1.3 },
      { type: 'deco', kind: 'cloud', x: 6.5, y: 1.1 },
      { type: 'deco', kind: 'palm', x: 15.3, y: F, s: 0.8 }
    ],
    solution: [{ kind: 'solid', pts: [[2.0, 2.2], [8.2, 5.6]] }]
  });

  /* ---------- 12 积木工坊 ---------- */
  lv({
    id: 'crate-111', name: '推一下', verb: '灯亮了！',
    story: '活板 (A) 一开，木箱 (B) 就往下掉。画一条够陡的滑梯 (C)，让它压住按钮 (D)，灯 (E) 才会亮。',
    tip: '箱子比球懒。斜坡要陡一点，它才肯滑。',
    crayons: ['solid'], ink: 16, par: [11, 14],
    parts: [
      { type: 'gate', x1: 5.0, y1: 2.0, x2: 3.0, y2: 2.0, t: 0.16, when: 'start', label: 'A' },
      { type: 'crate', x: 4.0, y: 1.55, w: 0.8, h: 0.8, friction: 0.15, letter: 'B', label: 'B' },
      { type: 'block', x: 10.6, y: 7.0, w: 5.4, h: F - 7.0, style: 'box', text: '工坊' },
      { type: 'button', x: 12.8, y: 7.0, w: 1.5, fires: 'L', label: 'D' },
      { type: 'lamp', id: 'L', x: 14.8, y: 7.0, when: 'L', label: 'E' },
      { type: 'label', x: 7.4, y: 4.4, text: 'C', you: true }
    ],
    solution: [{ kind: 'solid', pts: [[3.2, 2.8], [11.8, 6.8]] }]
  });

  (function () {
    const c = basket(12.4, 6.5, { label: 'C' });
    lv({
      id: 'crate-112', name: '传送带上班', verb: '下班！',
      story: '传送带 (A) 载着网球 (B) 往前走。在尽头画一条槽 (C)，把球接进篮子 (D)。',
      tip: '球会自己走到带子尽头。你只要接住它掉下来的那一下。',
      crayons: ['solid'], ink: 14, par: [9, 12],
      parts: [
        { type: 'conveyor', x1: 0.3, x2: 5.2, y: 2.8, speed: 2.4, label: 'A' },
        { type: 'ball', style: 'tennis', x: 1.8, y: 2.6, label: 'B' },
        { type: 'label', x: 8, y: 4.6, text: 'C', you: true },
        ...c.parts
      ],
      solution: [{ kind: 'solid', pts: [[5.3, 3.4], c.end] }]
    });
  })();

  (function () {
    const c = basket(13.8, 7.4, { accept: 'marble', label: 'D' });
    lv({
      id: 'crate-113', name: '溜冰场', verb: '滑进去！',
      story: '玻璃珠 (A) 在冰上 (B) 几乎不停。缺口不长，搭一座短桥 (C) 就能滑进篮子 (D)。',
      tip: '冰很滑，桥不用做很长。三颗星喜欢短线。',
      crayons: ['solid'], ink: 10, par: [3.2, 6],
      parts: [
        { type: 'plank', x1: 0.2, y1: 2.2, x2: 2.8, y2: 4.6, t: 0.18 },
        { type: 'ball', style: 'marble', x: 1.0, y: 2.0, hold: 'start', label: 'A' },
        { type: 'plank', x1: 2.8, y1: 4.6, x2: 6.3, y2: 4.6, t: 0.16, friction: 0.04, style: 'ice', label: 'B' },
        { type: 'plank', x1: 8.0, y1: 4.6, x2: 10.4, y2: 4.6, t: 0.16, friction: 0.04, style: 'ice' },
        { type: 'plank', x1: 10.4, y1: 4.6, x2: c.end[0], y2: c.end[1], t: 0.18 },
        { type: 'label', x: 7.1, y: 4.0, text: 'C', you: true },
        ...c.parts
      ],
      solution: [{ kind: 'solid', pts: [[6.2, 4.55], [8.1, 4.55]] }]
    });
  })();

  (function () {
    const c = basket(12.8, 6.3, { label: 'D' });
    lv({
      id: 'crate-114', name: '箱子过河', verb: '借个路！',
      story: '坑上停着一只木箱 (B)。手套 (A) 推出皮球，你可以用箱子当垫脚石，也可以画一条更长的桥进篮子 (D)。',
      tip: '长桥也能过，只是费蜡笔。从箱子顶上走更省。',
      crayons: ['solid'], ink: 18, par: [11, 15],
      parts: [
        { type: 'plank', x1: 0.2, y1: 2.6, x2: 3.6, y2: 2.6, t: 0.22 },
        { type: 'pusher', x: 0.75, y: 2.42, dir: 1, reach: 0.7, speed: 3, when: 'start', label: 'A' },
        { type: 'ball', style: 'rubber', x: 1.3, y: 2.36, label: 'C' },
        { type: 'crate', x: 7.2, y: 5.2, w: 1.1, h: 1.1, friction: 0.9, letter: 'B', label: 'B' },
        { type: 'lava', x: 4.2, y: 8.35, w: 5.8, h: 0.4 },
        { type: 'label', x: 5.2, y: 4.2, text: '你', you: true },
        ...c.parts
      ],
      solution: [{ kind: 'solid', pts: [[3.9, 3.2], c.end] }]
    });
  })();

  lv({
    id: 'crate-115', name: '压下去', verb: '咔哒！',
    story: '按钮 (B) 在高台上。画一团很重的橙色 (A)，让它掉下去把灯 (C) 按亮。旁边的箱子只是在看。',
    tip: '橙色蜡笔一按开始就会掉。画在按钮正上方。',
    crayons: ['loose', 'solid'], ink: 12, par: [6, 9],
    parts: [
      { type: 'block', x: 8, y: 6.4, w: 6, h: F - 6.4, style: 'box', text: '开关' },
      { type: 'button', x: 10.2, y: 6.4, w: 1.2, fires: 'L', label: 'B' },
      { type: 'lamp', id: 'L', x: 13.5, y: 6.4, when: 'L', label: 'C' },
      { type: 'crate', x: 4.2, y: 5.6, w: 0.9, h: 0.9, letter: '箱' },
      { type: 'plank', x1: 2.6, y1: 6.5, x2: 5.6, y2: 6.5, t: 0.18 },
      { type: 'label', x: 10.2, y: 3.2, text: 'A', you: true }
    ],
    solution: [{ kind: 'loose', pts: [[9.4, 2.2], [10.6, 2.2], [9.4, 2.5], [10.6, 2.5], [9.4, 2.8], [10.6, 2.8]] }]
  });

  lv({
    id: 'crate-116', name: '货物滑梯', verb: '送到！',
    story: '两段传送带中间断了。小车 (A) 要开到旗帜 (C)。把桥 (B) 搭在两边的箱子上。',
    tip: '休息关。平平的一座桥就行。',
    crayons: ['solid'], ink: 12, par: [7, 9],
    parts: [
      { type: 'block', x: 0, y: 6.2, w: 4.6, h: F - 6.2, style: 'box', text: '出货' },
      { type: 'block', x: 9.4, y: 6.2, w: 6.6, h: F - 6.2, style: 'box', text: '入库' },
      { type: 'conveyor', x1: 0.4, x2: 4.2, y: 6.05, speed: 1.2 },
      { type: 'conveyor', x1: 9.8, x2: 14.6, y: 6.05, speed: 1.4 },
      { type: 'car', x: 1.5, y: 6.2, dir: 1, speed: 2.4, when: 'start', label: 'A' },
      { type: 'flag', x: 13.6, y: 6.2, label: 'C' },
      { type: 'label', x: 6.8, y: 5.4, text: 'B', you: true }
    ],
    solution: [{ kind: 'solid', pts: [[4.5, 6.15], [9.5, 6.15]] }]
  });

  (function () {
    const c = basket(13.8, 6.8, { label: 'D' });
    lv({
      id: 'crate-117', name: '上下班的地板', verb: '赶上了！',
      story: '石板 (B) 左右慢慢移动，但始终盖住缺口。把球 (A) 引上石板，它会自己滑进篮子 (D)。',
      tip: '石板一直在动，不过够宽。线搭到石板靠左的那一头。',
      crayons: ['solid'], ink: 14, par: [8, 11], timeout: 16,
      parts: [
        { type: 'plank', x1: 0.2, y1: 2.2, x2: 2.8, y2: 4.0, t: 0.18 },
        { type: 'ball', style: 'tennis', x: 1.0, y: 2.0, hold: 'start', label: 'A' },
        { type: 'lava', x: 3.0, y: 8.4, w: 2.6, h: 0.35 },
        { type: 'block', x: 5.6, y: 5.2, w: 4.2, h: 0.28, move: { dx: 1.0, period: 3.2 }, friction: 0.85, style: 'box', text: '班车', label: 'B' },
        { type: 'plank', x1: 8.6, y1: 5.25, x2: c.end[0], y2: c.end[1], t: 0.18 },
        { type: 'label', x: 4.2, y: 3.6, text: 'C', you: true },
        ...c.parts
      ],
      solution: [{ kind: 'solid', pts: [[2.4, 3.7], [6.4, 5.05]] }]
    });
  })();

  (function () {
    const c = basket(13.8, 7.4, { accept: 'marble', label: 'C' });
    lv({
      id: 'crate-118', name: '冰上多米诺', verb: '滑过去！',
      story: '冰面上的玻璃珠 (A) 停不下来。补上缺口 (B)，让它滑进篮子 (C)。多米诺在旁边为你加油。',
      tip: '短短一条就够。冰会把速度留住。',
      crayons: ['solid', 'loose'], ink: 10, par: [3.2, 6],
      parts: [
        { type: 'plank', x1: 0.2, y1: 2.2, x2: 2.8, y2: 4.6, t: 0.18 },
        { type: 'ball', style: 'marble', x: 1.0, y: 2.0, hold: 'start', label: 'A' },
        { type: 'plank', x1: 2.8, y1: 4.6, x2: 6.3, y2: 4.6, t: 0.16, friction: 0.04, style: 'ice' },
        { type: 'plank', x1: 8.0, y1: 4.6, x2: 10.4, y2: 4.6, t: 0.16, friction: 0.04, style: 'ice' },
        { type: 'plank', x1: 10.4, y1: 4.6, x2: c.end[0], y2: c.end[1], t: 0.18 },
        { type: 'plank', x1: 12.2, y1: 1.7, x2: 15.6, y2: 1.7, t: 0.14 },
        { type: 'dominoes', x: 12.6, y: 1.7, n: 5, gap: 0.46, h: 0.62 },
        { type: 'label', x: 7.1, y: 4.0, text: 'B', you: true },
        ...c.parts
      ],
      solution: [{ kind: 'solid', pts: [[6.2, 4.55], [8.1, 4.55]] }]
    });
  })();

  lv({
    id: 'crate-119', name: '三道工序', verb: '完工！',
    story: '传送带 (A) 把网球 (B) 送出来。你的槽 (C) 把它交给按钮 (D)，灯 (E) 亮起就算做完这三步。',
    tip: '先看球从哪掉下来，再把线接到按钮上。',
    crayons: ['solid'], ink: 14, par: [9, 12],
    parts: [
      { type: 'conveyor', x1: 0.4, x2: 6.2, y: 3.4, speed: 2.2, label: 'A' },
      { type: 'ball', style: 'tennis', x: 2, y: 3.2, label: 'B' },
      { type: 'block', x: 9.6, y: 6.6, w: 6.4, h: F - 6.6, style: 'box', text: '质检' },
      { type: 'button', x: 12.2, y: 6.6, w: 1.3, fires: 'L', label: 'D' },
      { type: 'lamp', id: 'L', x: 14.6, y: 6.6, when: 'L', label: 'E' },
      { type: 'label', x: 8.2, y: 4.8, text: 'C', you: true }
    ],
    solution: [{ kind: 'solid', pts: [[6.2, 3.9], [11.2, 6.4]] }]
  });

  lv({
    id: 'crate-120', name: '装箱工头', verb: '收工！', boss: '装箱工头',
    story: '工头 (B) 站在传送带尽头的台子上。管子 (A) 掉下皮球，用斜坡连续打中它四下。',
    tip: '工头会挡住球。让球从侧面、带着速度撞上去。',
    crayons: ['solid', 'loose'], ink: 16, par: [10, 13], timeout: 24,
    parts: [
      { type: 'dispenser', x: 2.2, y: 0.8, every: 1.6, count: 6, first: 0.4, style: 'rubber', label: 'A' },
      { type: 'boss', x: 12.5, y: F, w: 1.8, h: 2.05, hp: 4, look: 'foreman', name: '装箱工头', label: 'B' },
      { type: 'block', x: 8.6, y: 6.2, w: 0.4, h: F - 6.2, style: 'box', text: '台' },
      { type: 'conveyor', x1: 0.3, x2: 3.2, y: 6.8, speed: 1.5 },
      { type: 'crate', x: 1.6, y: 6.3, w: 0.7, h: 0.7, friction: 0.4, letter: '箱' }
    ],
    solution: [{ kind: 'solid', pts: [[2.0, 2.2], [8.2, 5.6]] }]
  });

  /* ---------- 13 动物救援 ---------- */
  lv({
    id: 'paw-121', name: '碰一碰', verb: '遇见你！',
    story: '小狗 (A) 和小猫 (B) 各在一边。画一条山谷 (C)，让它们滚到中间碰在一起。',
    tip: '两边都会往下滚。山谷的最低处就是它们见面的地方。',
    crayons: ['solid'], ink: 16, par: [12, 14],
    goal: { meet: ['puppy', 'kitten'] },
    parts: [
      { type: 'plank', x1: 0.3, y1: 2.8, x2: 4.2, y2: 5.4, t: 0.18 },
      { type: 'plank', x1: 15.7, y1: 2.8, x2: 11.8, y2: 5.4, t: 0.18 },
      { type: 'ball', style: 'puppy', tag: 'puppy', x: 1.3, y: 2.6, hold: 'start', label: 'A' },
      { type: 'ball', style: 'kitten', tag: 'kitten', x: 14.6, y: 2.6, hold: 'start', label: 'B' },
      { type: 'lava', x: 4.4, y: 8.45, w: 7.2, h: 0.3 },
      { type: 'deco', kind: 'palm', x: 8, y: F, s: 0.55 },
      { type: 'label', x: 8, y: 6.2, text: 'C', you: true }
    ],
    solution: [{ kind: 'solid', pts: [[4.0, 5.5], [8, 7.4], [12.0, 5.5]] }]
  });

  (function () {
    const c = basket(12.8, 6.5, { style: 'bowl', accept: 'meatball', h: 0.55, label: 'C' });
    lv({
      id: 'paw-122', name: '回家吃饭', verb: '真香！',
      story: '手套 (A) 推动肉丸 (B)。画一条斜坡，把饭送进猫咪面前的碗 (C)。',
      tip: '碗只收肉丸。斜坡从架子尽头连到碗边。',
      crayons: ['solid'], ink: 16, par: [11, 14],
      parts: [
        { type: 'plank', x1: 0.2, y1: 2.6, x2: 3.6, y2: 2.6, t: 0.22 },
        { type: 'pusher', x: 0.75, y: 2.42, dir: 1, reach: 0.7, speed: 3, when: 'start', label: 'A' },
        { type: 'ball', style: 'meatball', x: 1.3, y: 2.39, label: 'B' },
        { type: 'cat', x: 15.1, y: F },
        { type: 'label', x: 7.5, y: 4.4, text: '你', you: true },
        ...c.parts
      ],
      solution: [{ kind: 'solid', pts: [[3.9, 3.2], c.end] }]
    });
  })();

  (function () {
    const c = basket(12.8, 6.4, { style: 'nest', accept: 'chick', label: 'C' });
    lv({
      id: 'paw-123', name: '小鸡过河', verb: '回家！',
      story: '小鸡 (B) 要过河进巢 (C)。河中间不能画，所以从上面绕，或者分两段搭。',
      tip: '红区不能画。线从红区上方过去就好。',
      crayons: ['solid', 'loose'], ink: 18, par: [11, 15],
      parts: [
        { type: 'plank', x1: 0.2, y1: 2.6, x2: 3.6, y2: 2.6, t: 0.22 },
        { type: 'pusher', x: 0.75, y: 2.42, dir: 1, reach: 0.7, speed: 3, when: 'start', label: 'A' },
        { type: 'ball', style: 'chick', x: 1.3, y: 2.42, label: 'B' },
        { type: 'nodraw', x: 5.5, y: 5.4, w: 3.4, h: F - 5.4 },
        { type: 'deco', kind: 'palm', x: 15.2, y: F, s: 0.7 },
        ...c.parts
      ],
      solution: [{ kind: 'solid', pts: [[3.9, 3.2], c.end] }]
    });
  })();

  lv({
    id: 'paw-124', name: '小心蜂巢', verb: '平安！',
    story: '蜜蜂从蜂巢 (A) 里直线飞向小狗 (B)。画一堵墙 (C)，护住它 5 秒。',
    tip: '墙要够高，两头有一边挨到地面。蜜蜂飞不过去就会停住。',
    crayons: ['solid'], ink: 14, par: [4, 8], timeout: 12,
    goal: { survive: 5, protect: 'puppy' },
    parts: [
      { type: 'ball', style: 'puppy', tag: 'puppy', protect: true, x: 12.4, y: F - 0.28, label: 'B' },
      { type: 'dispenser', kind: 'hive', x: 1.6, y: 8.15, every: 1.0, count: 5, first: 0.3, style: 'bee', v: [3.4, 0], label: 'A' },
      { type: 'deco', kind: 'palm', x: 8.4, y: F, s: 0.6 },
      { type: 'label', x: 6.6, y: 6.2, text: 'C', you: true }
    ],
    solution: [{ kind: 'solid', pts: [[6, 6.8], [6, 8.65]] }]
  });

  lv({
    id: 'paw-125', name: '封住源头', verb: '堵住了！',
    story: '蜂巢 (A) 只在右边开口。一条短线 (C) 封住出口，小狗 (B) 就能安稳待够 5 秒。大罩子也能用，但很费蜡笔。',
    tip: '封住洞口比围住小狗省得多。三颗星几乎就是那一条短线。',
    crayons: ['solid'], ink: 10, par: [2.4, 5.5], timeout: 12,
    goal: { survive: 5, protect: 'puppy' },
    parts: [
      { type: 'block', x: 0.3, y: 6.6, w: 0.35, h: F - 6.6 },
      { type: 'block', x: 0.3, y: 6.4, w: 2.4, h: 0.35 },
      { type: 'dispenser', kind: 'hive', x: 1.4, y: 8.05, every: 0.8, count: 6, first: 0.2, style: 'bee', v: [4, 0], label: 'A' },
      { type: 'ball', style: 'puppy', tag: 'puppy', protect: true, x: 12.2, y: F - 0.28, label: 'B' },
      { type: 'label', x: 3.5, y: 7.2, text: 'C', you: true }
    ],
    solution: [{ kind: 'solid', pts: [[2.75, 6.9], [2.75, 8.65]] }]
  });

  lv({
    id: 'paw-126', name: '两只都要', verb: '都没事！',
    story: '两群蜜蜂分上下飞向小狗 (A) 和小鸡 (B)。一道高墙 (C) 可以同时挡住它们。',
    tip: '墙要盖住两条飞行高度。也可以封两个蜂巢，但更费线。',
    crayons: ['solid'], ink: 14, par: [4, 8], timeout: 12,
    goal: { survive: 5, protect: ['puppy', 'chick'] },
    parts: [
      { type: 'ball', style: 'puppy', tag: 'puppy', protect: true, x: 11.2, y: F - 0.28, label: 'A' },
      { type: 'ball', style: 'chick', tag: 'chick', protect: true, x: 13.4, y: F - 0.18, label: 'B' },
      { type: 'dispenser', kind: 'hive', x: 1.2, y: 8.15, every: 0.9, count: 4, first: 0.25, style: 'bee', v: [3.6, 0] },
      { type: 'dispenser', kind: 'hive', x: 1.2, y: 7.15, every: 0.9, count: 4, first: 0.55, style: 'bee', v: [3.6, 0] },
      { type: 'label', x: 5.9, y: 6.0, text: 'C', you: true }
    ],
    solution: [{ kind: 'solid', pts: [[5.4, 6.4], [5.4, 8.65]] }]
  });

  lv({
    id: 'paw-127', name: '先见面，再躲雨', verb: '一起躲好！',
    story: '先让小狗 (A) 和小猫 (B) 在山谷 (C) 里相遇。地上有岩浆，掉下去就不算见面。',
    tip: '山谷两边都要接到它们脚下的斜坡，最低处离岩浆远一点。',
    crayons: ['solid'], ink: 16, par: [12, 14],
    goal: { meet: ['puppy', 'kitten'] },
    parts: [
      { type: 'plank', x1: 0.3, y1: 2.8, x2: 4.2, y2: 5.4, t: 0.18 },
      { type: 'plank', x1: 15.7, y1: 2.8, x2: 11.8, y2: 5.4, t: 0.18 },
      { type: 'ball', style: 'puppy', tag: 'puppy', x: 1.3, y: 2.6, hold: 'start', label: 'A' },
      { type: 'ball', style: 'kitten', tag: 'kitten', x: 14.6, y: 2.6, hold: 'start', label: 'B' },
      { type: 'lava', x: 4.4, y: 8.45, w: 7.2, h: 0.3 },
      { type: 'note', x: 8, y: 1.5, text: '先碰到一起', size: 28 },
      { type: 'label', x: 8, y: 6.2, text: 'C', you: true }
    ],
    solution: [{ kind: 'solid', pts: [[4.0, 5.5], [8, 7.4], [12.0, 5.5]] }]
  });

  (function () {
    const c = basket(13.2, 6.8, { style: 'nest', accept: 'egg', h: 0.7, label: 'C' });
    lv({
      id: 'paw-128', name: '温柔接蛋', verb: '没碎！',
      story: '小鸡 (B) 其实是一枚会碎的蛋。斜坡 (A) 要缓，把它轻轻送进巢 (C)。掉太快就会碎。',
      tip: '别做跳台。越平越安全，只要最后能滚进巢里。',
      crayons: ['solid'], ink: 16, par: [11, 14], timeout: 14,
      goal: { need: 1, of: 1 },
      parts: [
        { type: 'plank', x1: 0.2, y1: 4.6, x2: 3.0, y2: 5.2, t: 0.16 },
        { type: 'ball', style: 'egg', face: 'chick', x: 1.2, y: 4.35, hold: 'start', label: 'B' },
        { type: 'deco', kind: 'palm', x: 15.3, y: F, s: 0.65 },
        { type: 'label', x: 6.5, y: 5.2, text: 'A', you: true },
        ...c.parts
      ],
      solution: [{ kind: 'solid', pts: [[2.9, 5.35], c.end] }]
    });
  })();

  lv({
    id: 'paw-129', name: '磁铁牵线', verb: '绕过来了！',
    story: '钢做的小狗 (B) 被手套 (A) 推过来，矮墙挡在中间。画桥从墙顶绕过去，到小猫 (C) 身边。黑蜡笔也能把钢狗吸过去。',
    tip: '桥要从墙的上方过。磁铁是更省线的另一条路。',
    crayons: ['solid', 'magnet'], ink: 18, par: [12, 16], timeout: 14,
    goal: { meet: ['puppy', 'kitten'] },
    parts: [
      { type: 'plank', x1: 0.2, y1: 2.6, x2: 3.5, y2: 2.6, t: 0.22 },
      { type: 'pusher', x: 0.75, y: 2.42, dir: 1, reach: 0.7, speed: 3, when: 'start', label: 'A' },
      { type: 'ball', style: 'steel', face: 'puppy', tag: 'puppy', x: 1.3, y: 2.4, label: 'B' },
      { type: 'block', x: 6.6, y: 4.4, w: 1.0, h: F - 4.4, style: 'books' },
      { type: 'plank', x1: 10.6, y1: 6.2, x2: 14.4, y2: 6.2, t: 0.18 },
      { type: 'ball', style: 'kitten', tag: 'kitten', x: 12.6, y: 5.98, label: 'C' }
    ],
    solution: [
      { kind: 'solid', pts: [[3.7, 3.05], [9.8, 3.5]] },
      { kind: 'solid', pts: [[9.6, 3.6], [11.4, 6.0]] }
    ]
  });

  lv({
    id: 'paw-130', name: '大灰狼', verb: '赶走了！', boss: '大灰狼',
    story: '大灰狼 (B) 在下面巡逻。管子 (A) 掉下皮球，用斜坡打中它四次。小狗已经躲在高处，别把球丢到它身上。',
    tip: '狼要打四下。斜坡对准狼的身子，别对准高台上的小狗。',
    crayons: ['solid', 'bouncy'], ink: 16, par: [10, 13], timeout: 24,
    goal: { protect: 'puppy' },
    parts: [
      { type: 'dispenser', x: 2.2, y: 0.8, every: 1.6, count: 6, first: 0.4, style: 'rubber', label: 'A' },
      { type: 'boss', x: 12.5, y: F, w: 1.85, h: 2.0, hp: 4, look: 'wolf', name: '大灰狼', label: 'B', stomp: true },
      { type: 'block', x: 8.6, y: 6.2, w: 0.4, h: F - 6.2, style: 'wood' },
      { type: 'plank', x1: 14.3, y1: 1.35, x2: 15.8, y2: 1.35, t: 0.14 },
      { type: 'ball', style: 'puppy', tag: 'puppy', protect: true, x: 15.05, y: 1.07, label: 'C' }
    ],
    solution: [{ kind: 'solid', pts: [[2.0, 2.2], [8.2, 5.6]] }]
  });

  /* ---------- 14 太空漫步 ---------- */
  (function () {
    const c = basket(12.2, 5.4, { label: 'C' });
    lv({
      id: 'moon-131', name: '轻轻一跳', verb: '飘过去！',
      story: '这里轻飘飘的。球 (A) 从缓坡滚下来，你再补一段很缓的跳台 (B)，它就能飘进对岸的篮子 (C)。',
      tip: '力气很小。线不要做太陡，轻轻一送就飞得很远。',
      crayons: ['solid'], ink: 16, par: [11, 14], timeout: 24,
      gravity: [0, 3.5],
      parts: [
        { type: 'plank', x1: 0.2, y1: 2.4, x2: 3.6, y2: 4.0, t: 0.18 },
        { type: 'ball', style: 'rubber', x: 1.1, y: 2.2, hold: 'start', label: 'A' },
        { type: 'deco', kind: 'moon', x: 14.4, y: 1.4 },
        { type: 'label', x: 6.4, y: 4.4, text: 'B', you: true },
        ...c.parts
      ],
      solution: [{ kind: 'solid', pts: [[3.5, 4.15], c.end] }]
    });
  })();

  (function () {
    const c = basket(12.2, 5.4, { label: 'C' });
    lv({
      id: 'moon-132', name: '别跳过头', verb: '刚好！',
      story: '还是很轻。篮子 (C) 不远，跳太猛会飞过。用短短的一段 (B) 把球 (A) 送进去。',
      tip: '轻的世界里，少画一点往往更准。',
      crayons: ['solid'], ink: 14, par: [10, 13], timeout: 24,
      gravity: [0, 3.5],
      parts: [
        { type: 'plank', x1: 0.2, y1: 2.4, x2: 3.6, y2: 4.0, t: 0.18 },
        { type: 'ball', style: 'rubber', x: 1.1, y: 2.2, hold: 'start', label: 'A' },
        { type: 'block', x: 14.6, y: 3.2, w: 0.4, h: 2.4, style: 'wood' },
        { type: 'deco', kind: 'moon', x: 2.4, y: 1.2, s: 0.7 },
        { type: 'label', x: 6.6, y: 4.2, text: 'B', you: true },
        ...c.parts
      ],
      solution: [{ kind: 'solid', pts: [[3.5, 4.15], c.end] }]
    });
  })();

  lv({
    id: 'moon-133', name: '三座小岛', verb: '摘到了！',
    story: '低重力里，皮球 (A) 被轻轻一推。画一条浅浅的弧线，串起三颗星星。',
    tip: '星星要碰到球才算。线从每颗星星边上擦过去。',
    crayons: ['solid'], ink: 16, par: [11, 14], timeout: 16,
    gravity: [0, 4],
    goal: { stars: 3 },
    parts: [
      { type: 'plank', x1: 0.2, y1: 2.6, x2: 3.2, y2: 2.6, t: 0.22 },
      { type: 'pusher', x: 0.75, y: 2.42, dir: 1, reach: 0.7, speed: 2.4, when: 'start', label: 'A' },
      { type: 'ball', style: 'rubber', x: 1.3, y: 2.36, label: 'B' },
      { type: 'star', x: 5.6, y: 3.7 },
      { type: 'star', x: 8.4, y: 4.7 },
      { type: 'star', x: 11.2, y: 5.7 },
      { type: 'deco', kind: 'moon', x: 14.5, y: 1.5 }
    ],
    solution: [{ kind: 'solid', pts: [[3.5, 3.1], [6.4, 3.9], [9.2, 4.9], [12.2, 6.0]] }]
  });

  (function () {
    const c = basket(12.8, 6.3, { label: 'C' });
    lv({
      id: 'moon-134', name: '失重走廊', verb: '漂过去！',
      story: '走廊中间更轻。球 (B) 被推出后，用一段线把它送过这片轻轻的区域，进篮子 (C)。',
      tip: '这里比平常轻，但不是完全没有重量。斜坡仍然有用。',
      crayons: ['solid'], ink: 16, par: [11, 14], timeout: 20,
      parts: [
        { type: 'plank', x1: 0.2, y1: 2.6, x2: 3.6, y2: 2.6, t: 0.22 },
        { type: 'pusher', x: 0.75, y: 2.42, dir: 1, reach: 0.7, speed: 3, when: 'start', label: 'A' },
        { type: 'ball', style: 'rubber', x: 1.3, y: 2.36, label: 'B' },
        { type: 'grav-zone', x: 5.2, y: 2.2, w: 4.6, h: 4.8, scale: 0.45 },
        { type: 'deco', kind: 'moon', x: 14.6, y: 1.3, s: 0.8 },
        ...c.parts
      ],
      solution: [{ kind: 'solid', pts: [[3.9, 3.2], c.end] }]
    });
  })();

  lv({
    id: 'moon-135', name: '谁在往上掉', verb: '倒过来了！',
    story: '球 (A) 沿着斜坡滚到按钮 (B)。一按，整个房间上下对调，球会掉进天花板上的篮子 (C)。',
    tip: '先把球送到按钮上，并让它停在篮子的正下方。黄线在倒过来的房间里会往反方向走。',
    crayons: ['solid', 'floaty'], ink: 12, par: [6, 9], timeout: 14,
    parts: [
      { type: 'plank', x1: 0.6, y1: 3.4, x2: 2.5, y2: 4.5, t: 0.18 },
      { type: 'ball', style: 'rubber', x: 1.15, y: 3.15, label: 'A' },
      { type: 'plank', x1: 4.8, y1: 5.7, x2: 7.4, y2: 5.7, t: 0.18 },
      { type: 'button', x: 6.4, y: 5.7, w: 1.0, fires: 'fl', label: 'B' },
      { type: 'block', x: 7.5, y: 4.5, w: 0.35, h: 1.4, style: 'wood' },
      { type: 'grav-flip', when: 'fl', x: 9.4, y: 5.2 },
      { type: 'cup', x: 6.4, y: 0.42, w: 1.9, h: 1.05, angle: Math.PI, back: 'right', backH: 1.5, label: 'C' },
      { type: 'deco', kind: 'moon', x: 14.2, y: 4.2, s: 0.8 }
    ],
    solution: [{ kind: 'solid', pts: [[2.3, 4.35], [4.9, 5.6]] }]
  });

  lv({
    id: 'moon-136', name: '太空驿站', verb: '靠站！',
    story: '重力很轻，小车 (A) 仍会沿着桥开。把断桥补上，开到旗帜 (B)。',
    tip: '休息关。桥平一点，小车就不会腾空。',
    crayons: ['solid'], ink: 12, par: [7, 9], timeout: 16,
    gravity: [0, 4],
    parts: [
      { type: 'block', x: 0, y: 6.2, w: 4.4, h: F - 6.2, style: 'box', text: '站' },
      { type: 'block', x: 9.6, y: 6.2, w: 6.4, h: F - 6.2, style: 'box', text: '站' },
      { type: 'car', x: 1.4, y: 6.2, dir: 1, speed: 2.2, when: 'start', run: 12, label: 'A' },
      { type: 'flag', x: 13.4, y: 6.2, label: 'B' },
      { type: 'deco', kind: 'moon', x: 7.2, y: 1.5 }
    ],
    solution: [{ kind: 'solid', pts: [[4.3, 6.15], [9.7, 6.15]] }]
  });

  lv({
    id: 'moon-137', name: '翻转开关', verb: '上天！',
    story: '和上一关一样的开关，只是篮子 (C) 挂在更靠中间的天花板上。把球 (A) 送到按钮 (B)。',
    tip: '按钮按下去之后，球会往天花板掉。让它停在篮子下面。',
    crayons: ['solid'], ink: 12, par: [6, 9], timeout: 14,
    parts: [
      { type: 'plank', x1: 0.6, y1: 3.4, x2: 2.5, y2: 4.5, t: 0.18 },
      { type: 'ball', style: 'rubber', x: 1.15, y: 3.15, label: 'A' },
      { type: 'plank', x1: 4.8, y1: 5.7, x2: 7.4, y2: 5.7, t: 0.18 },
      { type: 'button', x: 6.4, y: 5.7, w: 1.0, fires: 'fl', label: 'B' },
      { type: 'block', x: 7.5, y: 4.5, w: 0.35, h: 1.4 },
      { type: 'grav-flip', when: 'fl', x: 9.2, y: 5.3 },
      { type: 'cup', x: 6.4, y: 0.42, w: 1.9, h: 1.05, angle: Math.PI, back: 'right', backH: 1.5, label: 'C' }
    ],
    solution: [{ kind: 'solid', pts: [[2.3, 4.35], [4.9, 5.6]] }]
  });

  lv({
      id: 'moon-138', name: '再翻一次', verb: '又上天！',
      story: '再练一次翻转。球 (A) 滚到按钮 (B)，房间上下对调，球掉进天花板的篮子 (C)。',
      tip: '和上一关一样：把球停在头顶篮子的正下方，再按按钮。',
    crayons: ['solid', 'floaty'], ink: 12, par: [6, 9], timeout: 14,
    parts: [
      { type: 'plank', x1: 0.6, y1: 3.4, x2: 2.5, y2: 4.5, t: 0.18 },
      { type: 'ball', style: 'rubber', x: 1.15, y: 3.15, label: 'A' },
      { type: 'plank', x1: 4.8, y1: 5.7, x2: 7.4, y2: 5.7, t: 0.18 },
      { type: 'button', x: 6.4, y: 5.7, w: 1.0, fires: 'fl', label: 'B' },
      { type: 'block', x: 7.5, y: 4.5, w: 0.35, h: 1.4 },
      { type: 'grav-flip', when: 'fl', x: 10.5, y: 2.2 },
      { type: 'cup', x: 6.4, y: 0.42, w: 1.9, h: 1.05, angle: Math.PI, label: 'C' },
      { type: 'note', x: 11.2, y: 1.4, text: '再按一次也会翻回来', size: 24 }
    ],
    solution: [{ kind: 'solid', pts: [[2.3, 4.35], [4.9, 5.6]] }]
  });

  lv({
    id: 'moon-139', name: '轨道加速', verb: '绕过去！',
    story: '低重力里，钢狗 (B) 被轻轻推出。矮墙挡路。从墙上方搭桥，去找小猫 (C)。红线或磁铁也能帮忙。',
    tip: '墙不高。桥保持在墙顶上面，再落到小猫的平台。',
    crayons: ['solid', 'zoom', 'magnet'], ink: 18, par: [12, 16], timeout: 18,
    gravity: [0, 5],
    goal: { meet: ['puppy', 'kitten'] },
    parts: [
      { type: 'plank', x1: 0.2, y1: 2.6, x2: 3.5, y2: 2.6, t: 0.22 },
      { type: 'pusher', x: 0.75, y: 2.42, dir: 1, reach: 0.7, speed: 2.6, when: 'start', label: 'A' },
      { type: 'ball', style: 'steel', face: 'puppy', tag: 'puppy', x: 1.3, y: 2.4, label: 'B' },
      { type: 'block', x: 6.6, y: 4.4, w: 1.0, h: F - 4.4, style: 'books' },
      { type: 'plank', x1: 10.6, y1: 6.2, x2: 14.4, y2: 6.2, t: 0.18 },
      { type: 'ball', style: 'kitten', tag: 'kitten', x: 12.6, y: 5.98, label: 'C' },
      { type: 'deco', kind: 'moon', x: 14.5, y: 1.4, s: 0.7 }
    ],
    solution: [
      { kind: 'solid', pts: [[3.7, 3.05], [9.8, 3.5]] },
      { kind: 'solid', pts: [[9.6, 3.6], [11.4, 6.0]] }
    ]
  });

  lv({
    id: 'moon-140', name: '月亮巨蟹', verb: '退潮！', boss: '月亮巨蟹',
    story: '月亮上很轻。巨蟹 (B) 趴在角落。管子 (A) 慢慢掉球，用斜坡把球送进它的钳子。',
    tip: '轻，所以球飞得慢。斜坡仍然对准巨蟹的身子。',
    crayons: ['solid', 'bouncy'], ink: 16, par: [10, 13], timeout: 30,
    gravity: [0, 4],
    parts: [
      { type: 'dispenser', x: 2.2, y: 0.8, every: 1.8, count: 6, first: 0.4, style: 'rubber', label: 'A' },
      { type: 'boss', x: 12.4, y: F, w: 1.9, h: 1.9, hp: 4, look: 'crab', name: '月亮巨蟹', label: 'B' },
      { type: 'block', x: 8.8, y: 6.4, w: 0.45, h: F - 6.4 },
      { type: 'deco', kind: 'moon', x: 1.4, y: 1.5, s: 0.8 }
    ],
    solution: [{ kind: 'solid', pts: [[2.0, 2.4], [8.3, 5.8]] }]
  });

  /* ---------- 15 彩虹传送门 ---------- */
  (function () {
    const c = basket(14, 6.6, { label: 'D' });
    lv({
      id: 'door-141', name: '钻过去', verb: '出来了！',
      story: '高台挡住了路。把球 (B) 送进左边的彩虹门 (C)，它会从右边那扇相同颜色的门里出来，滚进篮子 (D)。',
      tip: '看门上的箭头。进门之后，球会顺着出口的箭头走。',
      crayons: ['solid'], ink: 12, par: [6, 9],
      parts: [
        { type: 'plank', x1: 0.2, y1: 2.6, x2: 3.4, y2: 2.6, t: 0.22 },
        { type: 'pusher', x: 0.75, y: 2.42, dir: 1, reach: 0.7, speed: 3, when: 'start', label: 'A' },
        { type: 'ball', style: 'rubber', x: 1.3, y: 2.36, label: 'B' },
        { type: 'block', x: 6.2, y: 4.8, w: 2.2, h: F - 4.8, style: 'wood' },
        { type: 'portal', x: 7.3, y: 3.6, pair: 'red', dir: 'down', r: 0.46, label: 'C' },
        { type: 'portal', x: 11.2, y: 3.2, pair: 'red', dir: 'right', r: 0.46 },
        { type: 'plank', x1: 12.0, y1: 3.5, x2: c.end[0], y2: c.end[1], t: 0.18 },
        ...c.parts
      ],
      solution: [{ kind: 'solid', pts: [[3.6, 3.15], [7.2, 3.9]] }]
    });
  })();

  (function () {
    const c = basket(14.2, 6.5, { label: 'D' });
    lv({
      id: 'door-142', name: '朝上看', verb: '喷出来！',
      story: '这扇门的出口朝右，但位置更高。把球 (B) 送进低处的门 (C)，再沿着出来的滑道进篮子 (D)。',
      tip: '先看清两扇门是不是同一颜色，再看箭头指向哪。',
      crayons: ['solid'], ink: 12, par: [6, 9],
      parts: [
        { type: 'plank', x1: 0.2, y1: 2.6, x2: 3.4, y2: 2.6, t: 0.22 },
        { type: 'pusher', x: 0.75, y: 2.42, dir: 1, reach: 0.7, speed: 3, when: 'start', label: 'A' },
        { type: 'ball', style: 'tennis', x: 1.3, y: 2.4, label: 'B' },
        { type: 'block', x: 6.2, y: 4.8, w: 2.2, h: F - 4.8, style: 'books' },
        { type: 'portal', x: 7.3, y: 3.6, pair: 'blue', dir: 'down', r: 0.46, label: 'C' },
        { type: 'portal', x: 11.2, y: 3.0, pair: 'blue', dir: 'right', r: 0.46 },
        { type: 'plank', x1: 12.0, y1: 3.3, x2: c.end[0], y2: c.end[1], t: 0.18 },
        ...c.parts
      ],
      solution: [{ kind: 'solid', pts: [[3.6, 3.15], [7.2, 3.9]] }]
    });
  })();

  lv({
    id: 'door-143', name: '箱子快递', verb: '寄到了！',
    story: '木箱 (B) 掉下来之后，滑梯 (C) 可以把它送去压按钮 (D)。灯 (E) 亮了就签收。',
    tip: '箱子要陡坡。滑梯从它掉下来的地方开始。',
    crayons: ['solid', 'loose'], ink: 16, par: [11, 14],
    parts: [
      { type: 'gate', x1: 5.0, y1: 2.0, x2: 3.0, y2: 2.0, t: 0.16, when: 'start', label: 'A' },
      { type: 'crate', x: 4.0, y: 1.55, w: 0.8, h: 0.8, friction: 0.15, letter: 'B', label: 'B' },
      { type: 'portal', x: 2.2, y: 6.4, pair: 'green', dir: 'right', r: 0.42 },
      { type: 'portal', x: 14.2, y: 2.2, pair: 'green', dir: 'down', r: 0.42 },
      { type: 'block', x: 10.6, y: 7.0, w: 5.4, h: F - 7.0, style: 'box', text: '收件' },
      { type: 'button', x: 12.8, y: 7.0, w: 1.5, fires: 'L', label: 'D' },
      { type: 'lamp', id: 'L', x: 14.8, y: 7.0, when: 'L', label: 'E' },
      { type: 'label', x: 7.6, y: 4.2, text: 'C', you: true }
    ],
    solution: [{ kind: 'solid', pts: [[3.2, 2.8], [11.8, 6.8]] }]
  });

  lv({
    id: 'door-144', name: '隔墙打招呼', verb: '你好！',
    story: '矮墙把钢狗 (B) 和小猫 (C) 隔开。从墙上方搭桥，它们就能见面。旁边的门是同一条捷径，可以试试。',
    tip: '标准的办法是过墙。门的颜色要成对看。',
    crayons: ['solid', 'magnet'], ink: 18, par: [12, 16], timeout: 14,
    goal: { meet: ['puppy', 'kitten'] },
    parts: [
      { type: 'plank', x1: 0.2, y1: 2.6, x2: 3.5, y2: 2.6, t: 0.22 },
      { type: 'pusher', x: 0.75, y: 2.42, dir: 1, reach: 0.7, speed: 3, when: 'start', label: 'A' },
      { type: 'ball', style: 'steel', face: 'puppy', tag: 'puppy', x: 1.3, y: 2.4, label: 'B' },
      { type: 'block', x: 6.6, y: 4.4, w: 1.0, h: F - 4.4, style: 'books' },
      { type: 'plank', x1: 10.6, y1: 6.2, x2: 14.4, y2: 6.2, t: 0.18 },
      { type: 'ball', style: 'kitten', tag: 'kitten', x: 12.6, y: 5.98, label: 'C' },
      { type: 'portal', x: 4.6, y: 1.5, pair: 'gold', dir: 'down', r: 0.4 },
      { type: 'portal', x: 12.8, y: 4.6, pair: 'gold', dir: 'down', r: 0.4 }
    ],
    solution: [
      { kind: 'solid', pts: [[3.7, 3.05], [9.8, 3.5]] },
      { kind: 'solid', pts: [[9.6, 3.6], [11.4, 6.0]] }
    ]
  });

  lv({
    id: 'door-145', name: '风把门', verb: '吹进去了！',
    story: '风 (A) 推着沙滩球 (B)。画拱线 (C)，把它送去扎破气球 (D)。彩虹门在旁边，是另一条路。',
    tip: '先用线把球抬高。风会帮你推完最后一段。',
    crayons: ['solid'], ink: 16, par: [11, 14],
    parts: [
      { type: 'plank', x1: 0.2, y1: 4.6, x2: 3.4, y2: 4.6, t: 0.2 },
      { type: 'ball', style: 'beach', x: 2.0, y: 4.1, label: 'B' },
      { type: 'fan', x: 0.5, y: 4.0, dir: 'right', on: true, power: 0.9, reach: 6, width: 1.4, label: 'A' },
      { type: 'balloon', x: 12.8, y: 3.2, r: 0.48, tie: [12.6, 7.5], label: 'D' },
      { type: 'block', x: 8.5, y: 5.2, w: 0.5, h: F - 5.2, style: 'wood' },
      { type: 'portal', x: 6.2, y: 1.35, pair: 'pink', dir: 'right', r: 0.4 },
      { type: 'portal', x: 13.4, y: 1.35, pair: 'pink', dir: 'down', r: 0.4 },
      { type: 'label', x: 6.2, y: 3.6, text: 'C', you: true }
    ],
    solution: [{ kind: 'solid', pts: [[3.6, 4.4], [7.2, 3.4], [11.2, 3.3]] }]
  });

  lv({
    id: 'door-146', name: '车过彩虹', verb: '穿过去！',
    story: '小车 (A) 要到旗帜 (C)。断桥上可以搭桥 (B)，也可以把车对准路边的彩虹门。',
    tip: '休息关。最稳的是一座平桥，两头都在箱子上。',
    crayons: ['solid'], ink: 12, par: [7, 9],
    parts: [
      { type: 'block', x: 0, y: 6.2, w: 4.6, h: F - 6.2, style: 'box' },
      { type: 'block', x: 9.4, y: 6.2, w: 6.6, h: F - 6.2, style: 'box' },
      { type: 'car', x: 1.5, y: 6.2, dir: 1, speed: 2.4, when: 'start', label: 'A' },
      { type: 'flag', x: 13.6, y: 6.2, label: 'C' },
      { type: 'portal', x: 6.8, y: 4.4, pair: 'car', dir: 'right', r: 0.42 },
      { type: 'portal', x: 11.6, y: 4.2, pair: 'car', dir: 'down', r: 0.42 },
      { type: 'label', x: 6.9, y: 5.4, text: 'B', you: true }
    ],
    solution: [{ kind: 'solid', pts: [[4.5, 6.15], [9.5, 6.15]] }]
  });

  lv({
    id: 'door-147', name: '上下对调', verb: '翻进门！',
    story: '先把球 (A) 送到翻转按钮 (B)。房间倒过来之后，球会掉进天花板的篮子 (C)。',
    tip: '门可以之后再玩。这一关先把球停在头顶那只篮子的下面。',
    crayons: ['solid'], ink: 12, par: [6, 9], timeout: 14,
    parts: [
      { type: 'plank', x1: 0.6, y1: 3.4, x2: 2.5, y2: 4.5, t: 0.18 },
      { type: 'ball', style: 'rubber', x: 1.15, y: 3.15, label: 'A' },
      { type: 'plank', x1: 4.8, y1: 5.7, x2: 7.4, y2: 5.7, t: 0.18 },
      { type: 'button', x: 6.4, y: 5.7, w: 1.0, fires: 'fl', label: 'B' },
      { type: 'block', x: 7.5, y: 4.5, w: 0.35, h: 1.4 },
      { type: 'grav-flip', when: 'fl', x: 9.6, y: 5.2 },
      { type: 'cup', x: 6.4, y: 0.42, w: 1.9, h: 1.05, angle: Math.PI, label: 'C' },
      { type: 'portal', x: 11.5, y: 2.4, pair: 'up', dir: 'up', r: 0.4 },
      { type: 'portal', x: 13.8, y: 6.4, pair: 'up', dir: 'left', r: 0.4 }
    ],
    solution: [{ kind: 'solid', pts: [[2.3, 4.35], [4.9, 5.6]] }]
  });

  lv({
    id: 'door-148', name: '把刺传到别处', verb: '关起来！',
    story: '蜜蜂从巢 (A) 里飞向小狗 (B)。封住巢口 (C) 最省。旁边的门通向一间空房，也可以把蜜蜂引过去。',
    tip: '三颗星是封住出口的短线。大罩子或引到门里也能过。',
    crayons: ['solid'], ink: 10, par: [2.4, 5.5], timeout: 12,
    goal: { survive: 5, protect: 'puppy' },
    parts: [
      { type: 'block', x: 0.3, y: 6.6, w: 0.35, h: F - 6.6 },
      { type: 'block', x: 0.3, y: 6.4, w: 2.4, h: 0.35 },
      { type: 'dispenser', kind: 'hive', x: 1.4, y: 8.05, every: 0.8, count: 6, first: 0.2, style: 'bee', v: [4, 0], label: 'A' },
      { type: 'ball', style: 'puppy', tag: 'puppy', protect: true, x: 12.2, y: F - 0.28, label: 'B' },
      { type: 'portal', x: 6.2, y: 5.4, pair: 'bee', dir: 'right', r: 0.4 },
      { type: 'portal', x: 14.4, y: 2.4, pair: 'bee', dir: 'down', r: 0.4 },
      { type: 'block', x: 13.4, y: 2.2, w: 2.4, h: 0.3 },
      { type: 'block', x: 13.4, y: 2.2, w: 0.3, h: 2.4 },
      { type: 'label', x: 3.4, y: 7.3, text: 'C', you: true }
    ],
    solution: [{ kind: 'solid', pts: [[2.75, 6.9], [2.75, 8.65]] }]
  });

  lv({
    id: 'door-149', name: '三门迷宫', verb: '摘星！',
    story: '三颗星星排成一条浅弧。球 (B) 被推出后，画线把它们串起来。不同颜色的门会把你送到不同的地方。',
    tip: '沿着星星画最稳。走错门会绕远，但也能慢慢凑齐。',
    crayons: ['solid'], ink: 16, par: [11, 14], timeout: 16,
    gravity: [0, 5],
    goal: { stars: 3 },
    parts: [
      { type: 'plank', x1: 0.2, y1: 2.6, x2: 3.2, y2: 2.6, t: 0.22 },
      { type: 'pusher', x: 0.75, y: 2.42, dir: 1, reach: 0.7, speed: 2.4, when: 'start', label: 'A' },
      { type: 'ball', style: 'rubber', x: 1.3, y: 2.36, label: 'B' },
      { type: 'star', x: 5.6, y: 3.7 },
      { type: 'star', x: 8.4, y: 4.7 },
      { type: 'star', x: 11.2, y: 5.7 },
      { type: 'portal', x: 4.8, y: 7.2, pair: 's1', dir: 'up', r: 0.38 },
      { type: 'portal', x: 8.4, y: 2.2, pair: 's1', dir: 'down', r: 0.38 },
      { type: 'portal', x: 13.2, y: 7.4, pair: 's2', dir: 'left', r: 0.38 },
      { type: 'portal', x: 2.8, y: 1.3, pair: 's2', dir: 'right', r: 0.38 }
    ],
    solution: [{ kind: 'solid', pts: [[3.5, 3.1], [6.4, 3.9], [9.2, 4.9], [12.2, 6.0]] }]
  });

  lv({
    id: 'door-150', name: '彩虹巨龙', verb: '通关！', boss: '彩虹巨龙',
    story: '最后的彩虹巨龙 (B) 站在终点。管子 (A) 不断掉球。用斜坡打中它，也可以借风扇和彩虹门绕一下。',
    tip: '要打五下。斜坡对准龙的身子。门和风是额外的路，不是唯一的路。',
    crayons: ['solid', 'bouncy', 'zoom'], ink: 18, par: [11, 15], timeout: 28,
    parts: [
      { type: 'dispenser', x: 2.2, y: 0.8, every: 1.5, count: 7, first: 0.35, style: 'rubber', label: 'A' },
      { type: 'boss', x: 12.6, y: F, w: 2.0, h: 2.15, hp: 5, look: 'rainbow', name: '彩虹巨龙', label: 'B' },
      { type: 'block', x: 8.7, y: 6.3, w: 0.45, h: F - 6.3, style: 'wood' },
      { type: 'fan', x: 0.4, y: 4.4, dir: 'right', on: true, power: 0.3, reach: 4, width: 1.2 },
      { type: 'portal', x: 5.5, y: 7.3, pair: 'end', dir: 'up', r: 0.42 },
      { type: 'portal', x: 14.4, y: 3.4, pair: 'end', dir: 'left', r: 0.42 },
      { type: 'grav-zone', x: 9.6, y: 0.4, w: 3.2, h: 2.2, scale: 0.4 },
      { type: 'deco', kind: 'moon', x: 1.3, y: 1.4, s: 0.6 }
    ],
    solution: [{ kind: 'solid', pts: [[2.0, 2.2], [8.2, 5.6]] }]
  });
})(typeof window !== 'undefined' ? window : globalThis);
