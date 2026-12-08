/* Levels 151–200. New toys: bubbles, honey, spinning wheels, raindrops, fireflies.
   Each rig below was checked in a headless Sim before the numbers were copied. */
(function (root) {
  'use strict';
  const CC = root.CC || (root.CC = {});
  const L = CC.HAND || (CC.HAND = []);
  const F = 8.7;

  function cupAt(x, y, o) {
    o = o || {};
    const w = o.w || 1.5, h = o.h || 0.8;
    const parts = [];
    if (y < F - 0.05) parts.push({ type: 'block', x: +(x - w / 2 - 0.4).toFixed(2), y: y, w: +(w + 0.8).toFixed(2), h: +(F - y).toFixed(2), style: o.stand || 'books', text: o.text });
    const cup = { type: 'cup', x: x, y: y, w: w, h: h, back: o.back || 'right', backH: o.backH || 1.4, label: o.label };
    if (o.style) cup.style = o.style;
    if (o.accept) cup.accept = o.accept;
    parts.push(cup);
    return { parts: parts, end: [+(x - 1.05).toFixed(2), +(y - h - 0.4).toFixed(2)] };
  }

  function add(o) { L.push(o); }

  /* A bubble rises in a shaft. A pin pops it and the pearl drops into the cup. */
  function bubbleLevel(o) {
    const dx = o.dx || 0;
    add({
      id: o.id, name: o.name, verb: o.verb || '亮晶晶！',
      story: o.story, tip: o.tip, crayons: o.crayons || ['solid'],
      ink: o.ink || 8, par: o.par || [3.2, 5.5], timeout: 12,
      parts: [
        { type: 'block', x: 6.4 + dx, y: 0.2, w: 0.28, h: 5.2, style: 'wood' },
        { type: 'block', x: 9.0 + dx, y: 0.2, w: 0.28, h: 5.2, style: 'wood' },
        { type: 'bubble', x: 7.85 + dx, y: 7.5, carry: 'pearl', label: 'A' },
        { type: 'cup', x: 7.85 + dx, y: F, w: 1.8, h: 0.75, accept: 'pearl', label: 'C' },
        { type: 'label', x: 7.85 + dx, y: 3.7, text: 'B', you: true }
      ].concat(o.extra || []),
      solution: [{ kind: o.kind || 'solid', pts: [[6.9 + dx, 3.3], [8.8 + dx, 3.3]] }]
    });
  }

  bubbleLevel({
    id: 'sea-151', name: '第一颗珍珠',
    story: '泡泡 (A) 抱着珍珠往上浮。在管道里画一根针 (B)，泡泡一破，珍珠就掉进下面的贝壳 (C)。',
    tip: '针要横着挡住泡泡。不画的话，泡泡会一直飘到天花板。',
    extra: [{ type: 'deco', kind: 'fish', x: 2.2, y: 2.4, s: 0.9 }, { type: 'deco', kind: 'coral', x: 12.4, y: F }]
  });
  bubbleLevel({
    id: 'sea-152', name: '窗口里的针',
    story: '红区不能画。只在管道中间的窗口里画针 (B)，珍珠才会落进贝壳 (C)。',
    tip: '窗口就在两根柱子之间。一根短针就够了。',
    extra: [
      { type: 'nodraw', x: 0.2, y: 0.2, w: 6.0, h: 2.2 },
      { type: 'nodraw', x: 9.5, y: 0.2, w: 6.2, h: 2.2 },
      { type: 'deco', kind: 'fish', x: 13.5, y: 3.2, s: 0.7 }
    ]
  });
  bubbleLevel({
    id: 'sea-153', name: '右边的海沟', dx: 3,
    story: '这根管道靠右边。泡泡 (A) 还是会往上浮，画针 (B)，让珍珠掉进贝壳 (C)。',
    tip: '和刚才一样，只是换了个地方。先找到管道。',
    extra: [{ type: 'deco', kind: 'coral', x: 1.4, y: F }, { type: 'deco', kind: 'fish', x: 3.2, y: 1.8 }]
  });
  bubbleLevel({
    id: 'sea-154', name: '绿针也行',
    story: '泡泡 (A) 不怕颜色。用绿色蜡笔当针 (B) 也一样会破，珍珠照样掉进贝壳 (C)。',
    tip: '绿色会弹。泡泡只要碰到线就会破。',
    crayons: ['solid', 'bouncy'], kind: 'bouncy',
    extra: [{ type: 'deco', kind: 'fish', x: 12.8, y: 2.2, s: 0.8 }]
  });
  bubbleLevel({
    id: 'sea-155', name: '慢慢浮',
    story: '海草旁边，泡泡 (A) 抱着珍珠。画针 (B) 接住这一颗就好。这是看海的一关。',
    tip: '休息一下。针画在两根柱子中间。',
    extra: [{ type: 'deco', kind: 'coral', x: 2.4, y: F, s: 1.1 }, { type: 'deco', kind: 'coral', x: 13.6, y: F, s: 0.8 }, { type: 'deco', kind: 'fish', x: 4.2, y: 1.6, s: 0.7 }]
  });
  bubbleLevel({
    id: 'sea-156', name: '别画太高',
    story: '天花板上没有篮子。针 (B) 要画在管道里，珍珠才会落到贝壳 (C)，而不是贴在房顶。',
    tip: '看贝壳在哪，针就画在它上方的管道里。',
    extra: [{ type: 'note', x: 11.2, y: 1.4, text: '针画在管道里', size: 26 }]
  });
  bubbleLevel({
    id: 'sea-157', name: '送给小丑鱼', dx: -2,
    story: '小丑鱼在旁边看。泡泡 (A) 里的珍珠要落到贝壳 (C)。画针 (B)。',
    tip: '管道挪了一点。针仍然横着挡在中间。',
    extra: [{ type: 'deco', kind: 'fish', x: 13.2, y: 4.2, s: 1.1 }]
  });
  bubbleLevel({
    id: 'sea-158', name: '两根柱子',
    story: '两根柱子夹出一条海沟。泡泡 (A) 只会顺着沟往上。针 (B) 一扎，珍珠进贝壳 (C)。',
    tip: '柱子外面画不到泡泡。把针画进沟里。',
    extra: [{ type: 'deco', kind: 'coral', x: 12.2, y: F }]
  });
  bubbleLevel({
    id: 'sea-159', name: '珍珠回家',
    story: '贝壳 (C) 在等它的珍珠。泡泡 (A) 负责送上来，你负责用针 (B) 让珍珠落下去。',
    tip: '可以画得短短的。碰到泡泡就行。',
    extra: [{ type: 'deco', kind: 'fish', x: 2.6, y: 3.4 }, { type: 'deco', kind: 'fish', x: 13.4, y: 2.6, s: 0.6 }]
  });
  add({
    id: 'sea-160', name: '泡泡鲸', verb: '喷水啦！', boss: '泡泡鲸',
    story: '泡泡鲸 (C) 张着嘴等在海底。把泡泡 (A) 扎破 (B)，珍珠掉下去打中它。',
    tip: '鲸就在管道下面。针一扎，珍珠会自己砸下去。',
    crayons: ['solid'], ink: 8, par: [3.2, 5.5], timeout: 12,
    parts: [
      { type: 'block', x: 6.4, y: 0.2, w: 0.28, h: 5.2, style: 'wood' },
      { type: 'block', x: 9.0, y: 0.2, w: 0.28, h: 5.2, style: 'wood' },
      { type: 'bubble', x: 7.85, y: 5.8, carry: 'pearl', label: 'A' },
      { type: 'boss', x: 7.85, y: F, w: 2.4, h: 1.15, hp: 1, minHit: 0.7, look: 'whale', name: '泡泡鲸', label: 'C' },
      { type: 'deco', kind: 'fish', x: 13.2, y: 2.2 },
      { type: 'label', x: 7.85, y: 3.7, text: 'B', you: true }
    ],
    solution: [{ kind: 'solid', pts: [[6.9, 3.3], [8.8, 3.3]] }]
  });

  function glueRamp(o) {
    const c = cupAt(12.6, 6.2, { label: 'D', style: o.cup || 'basket', text: o.text });
    add({
      id: o.id, name: o.name, verb: o.verb || '没粘住！',
      story: o.story, tip: o.tip,
      crayons: o.crayons || ['solid'], ink: 16, par: [11, 14],
      parts: [
        { type: 'plank', x1: 0.2, y1: 2.6, x2: 3.6, y2: 2.6, t: 0.22 },
        { type: 'pusher', x: 0.75, y: 2.42, dir: 1, reach: 0.7, speed: 3, when: 'start', label: 'A' },
        { type: 'ball', style: o.ball || 'rubber', x: 1.3, y: 2.6 - (o.ball === 'tennis' ? 0.2 : 0.24), label: 'B' },
        { type: 'glue', x: 4.0, y: 6.8, w: o.gw || 5.5, h: 1.9, drag: 8, label: 'C' },
        { type: 'label', x: 7.4, y: 4.2, text: '你', you: true }
      ].concat(o.extra || [], c.parts),
      solution: [{ kind: 'solid', pts: [[3.9, 3.2], c.end] }]
    });
  }
  glueRamp({
    id: 'candy-161', name: '粘乎乎',
    story: '手套 (A) 推出小球 (B)。地上是蜂蜜 (C)，踩进去就走不动。从上面画桥，送进罐子 (D)。',
    tip: '桥要从蜂蜜上方过去。掉进去就会粘住。',
    extra: [{ type: 'deco', kind: 'flower', x: 14.6, y: 2.2, s: 0.8 }]
  });
  glueRamp({
    id: 'candy-162', name: '巧克力河', ball: 'tennis',
    story: '巧克力河 (C) 又宽又黏。网球 (B) 要过河，进糖果罐 (D)。',
    tip: '别从河面上滚。把桥架高一点。',
    gw: 6.2,
    extra: [{ type: 'note', x: 6.2, y: 6.2, text: '好黏', size: 28 }]
  });
  glueRamp({
    id: 'candy-163', name: '绕开糖浆',
    story: '糖浆 (C) 铺在地上。红区提醒你别从糖浆里画过去。球 (B) 走桥，进罐子 (D)。',
    tip: '红区在糖浆上。桥画在它上面。',
    extra: [{ type: 'nodraw', x: 4.2, y: 7.3, w: 4.8, h: 1.2 }]
  });
  add({
    id: 'candy-164', name: '小车别陷进去', verb: '过去了！',
    story: '蜂蜜坑在两箱之间。小车 (A) 要开到旗帜 (C)。把桥 (B) 搭在箱子上，别让轮子碰到糖。',
    tip: '休息关。平平的一座桥。',
    crayons: ['solid'], ink: 12, par: [7, 9],
    parts: [
      { type: 'block', x: 0, y: 6.2, w: 4.6, h: F - 6.2, style: 'box', text: '糖' },
      { type: 'block', x: 9.4, y: 6.2, w: 6.6, h: F - 6.2, style: 'box', text: '罐' },
      { type: 'glue', x: 4.8, y: 7.3, w: 4.4, h: 1.4, drag: 8 },
      { type: 'car', x: 1.5, y: 6.2, dir: 1, speed: 2.4, when: 'start', label: 'A' },
      { type: 'flag', x: 13.6, y: 6.2, label: 'C' },
      { type: 'label', x: 6.8, y: 5.3, text: 'B', you: true }
    ],
    solution: [{ kind: 'solid', pts: [[4.5, 6.15], [9.5, 6.15]] }]
  });
  glueRamp({
    id: 'candy-165', name: '果酱滑梯',
    story: '果酱 (C) 在滑梯下面发亮。球 (B) 从桥上过去，就能掉进罐子 (D)。',
    tip: '看着果酱，但从它头顶走。',
    cup: 'bowl'
  });
  glueRamp({
    id: 'candy-166', name: '软糖下午茶',
    story: '下午茶时间。蜂蜜 (C) 只是桌子底下的一滩。把球 (B) 送进杯子 (D) 就行。',
    tip: '轻松的一关。桥从架子连到杯子。',
    extra: [{ type: 'deco', kind: 'flower', x: 14.4, y: 1.8 }]
  });
  glueRamp({
    id: 'candy-167', name: '风吹不干的糖',
    story: '角落里有一台小风扇，可蜂蜜 (C) 还是黏的。球 (B) 要走桥，进罐子 (D)。',
    tip: '风扇帮不上地上的糖。桥还是要画。',
    extra: [{ type: 'fan', x: 15.2, y: 3.2, dir: 'left', on: true, power: 0.3, reach: 2.2, width: 1 }]
  });
  glueRamp({
    id: 'candy-168', name: '橙色也想试试',
    story: '蓝色桥最省事。你也可以扔一团橙色下去砸，但蜂蜜 (C) 会把重东西也粘住。球 (B) 进罐子 (D)。',
    tip: '标准答案是一条桥。橙色如果掉进蜂蜜，就拔不出来了。',
    crayons: ['solid', 'loose']
  });
  glueRamp({
    id: 'candy-169', name: '窄窄的糖河',
    story: '糖河 (C) 变窄了，可还是不能踩。球 (B) 从桥上进罐子 (D)。',
    tip: '河窄也不要从里面走，桥更稳。',
    gw: 3.4
  });
  add({
    id: 'candy-170', name: '糖霜国王', verb: '融化了！', boss: '糖霜国王',
    story: '糖霜国王 (B) 站在蜂蜜对面。管子 (A) 掉下糖球，用斜坡送过去打中他。掉进蜂蜜的球就走不动了。',
    tip: '斜坡要够到国王。地上的蜂蜜会留下没接住的球。',
    crayons: ['solid', 'bouncy'], ink: 16, par: [10, 13], timeout: 24,
    parts: [
      { type: 'dispenser', x: 2.2, y: 0.8, every: 1.6, count: 6, first: 0.4, style: 'rubber', label: 'A' },
      { type: 'boss', x: 12.5, y: F, w: 1.9, h: 2.0, hp: 4, look: 'cake', name: '糖霜国王', label: 'B' },
      { type: 'block', x: 8.6, y: 6.2, w: 0.4, h: F - 6.2, style: 'wood' },
      { type: 'glue', x: 4.2, y: 7.4, w: 4.0, h: 1.3, drag: 8 }
    ],
    solution: [{ kind: 'solid', pts: [[2.0, 2.2], [8.2, 5.6]] }]
  });

  function wheelCatch(o) {
    const c = cupAt(12.4, 6.5, { label: 'C', text: o.text });
    add({
      id: o.id, name: o.name, verb: o.verb || '抛上去！',
      story: o.story, tip: o.tip,
      crayons: o.crayons || ['solid'], ink: 14, par: [8, 11], timeout: 10,
      parts: [
        { type: 'wheel', x: 7, y: 5.5, r: 1.25, speed: 2.2, label: 'A' },
        { type: 'ball', style: 'rubber', x: 6.2, y: 2.4, label: 'B' },
        { type: 'label', x: 9.6, y: 4.4, text: '你', you: true }
      ].concat(o.extra || [], c.parts),
      solution: [{ kind: 'solid', pts: [[8.2, 5.2], c.end] }]
    });
  }
  wheelCatch({
    id: 'clock-171', name: '转起来',
    story: '齿轮 (A) 一直在转，把球 (B) 抛向右边。画一条槽，接住它，送进篮子 (C)。',
    tip: '球被抛起来之后会往右掉。槽就垫在那一段下面。'
  });
  wheelCatch({
    id: 'clock-172', name: '第二圈',
    story: '齿轮 (A) 不会停。球 (B) 每转到这边就被甩出去。用槽送进钟下面的篮子 (C)。',
    tip: '和上一关是同一个齿轮。槽的位置可以差不多。',
    extra: [{ type: 'deco', kind: 'flower', x: 1.4, y: 1.6, s: 0.5 }]
  });
  wheelCatch({
    id: 'clock-173', name: '抛高一点',
    story: '球 (B) 落在齿轮 (A) 上，被叶子一样的齿抛起来。接住它，放进篮子 (C)。',
    tip: '先看球飞到哪，再把线画在飞行路线下面。'
  });
  wheelCatch({
    id: 'clock-174', name: '钟楼茶点',
    story: '茶点时间。齿轮 (A) 负责把球 (B) 扔过大厅，你负责接进篮子 (C)。',
    tip: '轻松接一下就好。',
    extra: [{ type: 'note', x: 2.2, y: 1.4, text: '滴答', size: 28 }]
  });
  add({
    id: 'clock-175', name: '三声滴答', verb: '都碰到了！',
    story: '齿轮 (A) 把球 (B) 抛过三颗星星。画一条槽，让球挨个碰到它们。',
    tip: '星星要碰到球才算。槽从齿轮右边连过去。',
    crayons: ['solid'], ink: 14, par: [6, 9], timeout: 10,
    goal: { stars: 3 },
    parts: [
      { type: 'wheel', x: 7, y: 5.5, r: 1.25, speed: 2.2, label: 'A' },
      { type: 'ball', style: 'rubber', x: 6.2, y: 2.4, label: 'B' },
      { type: 'star', x: 9.2, y: 5.15 },
      { type: 'star', x: 10.3, y: 5.22 },
      { type: 'star', x: 11.3, y: 5.28 }
    ],
    solution: [{ kind: 'solid', pts: [[8.2, 5.2], [12.0, 5.4]] }]
  });
  wheelCatch({
    id: 'clock-176', name: '齿轮邮差',
    story: '邮差齿轮 (A) 只往右边扔。球 (B) 是一封信，篮子 (C) 是信箱。',
    tip: '信会从齿轮右上方掉下来。'
  });
  wheelCatch({
    id: 'clock-177', name: '旁边的铃',
    story: '大厅里挂着铃，可这一关只要把球 (B) 送进篮子 (C)。齿轮 (A) 会帮你抛。',
    tip: '铃只是在看。接住被抛起来的球。',
    extra: [{ type: 'bell', x: 2.4, y: 1.2, size: 0.7, hang: true, goal: false }]
  });
  wheelCatch({
    id: 'clock-178', name: '木箱观众',
    story: '木箱坐在角落当观众。齿轮 (A) 抛球 (B)，你来接，放进篮子 (C)。',
    tip: '不用推箱子。看球飞去哪。',
    extra: [{ type: 'crate', x: 1.6, y: 6.2, w: 0.8, h: 0.8, letter: '箱' }, { type: 'plank', x1: 0.8, y1: 6.7, x2: 2.6, y2: 6.7, t: 0.16 }]
  });
  wheelCatch({
    id: 'clock-179', name: '对准缺口',
    story: '红区挡住了乱画的路。齿轮 (A) 把球 (B) 抛进缺口，你的槽从缺口连到篮子 (C)。',
    tip: '槽就画在球掉下来的那一条线上。',
    extra: [{ type: 'nodraw', x: 0.3, y: 0.3, w: 4.2, h: 3.4 }]
  });
  add({
    id: 'clock-180', name: '钟楼巨人', verb: '停摆！', boss: '钟楼巨人',
    story: '钟楼巨人 (B) 站在高台上。齿轮 (A) 不停把球抛过来。画一条槽，让球滚到他身上，打中三次。',
    tip: '没有槽的球会掉到台子下面，打不着。槽要搭上台面。',
    crayons: ['solid'], ink: 14, par: [8, 11], timeout: 20,
    parts: [
      { type: 'wheel', x: 7, y: 5.5, r: 1.25, speed: 2.2, label: 'A' },
      { type: 'dispenser', x: 6.2, y: 2.2, every: 1.8, count: 5, first: 0.35, style: 'rubber' },
      { type: 'block', x: 12.4, y: 5.65, w: 3.6, h: F - 5.65, style: 'box', text: '钟座' },
      { type: 'boss', x: 14.5, y: 5.65, w: 2.2, h: 1.7, hp: 3, minHit: 0.5, swallow: true, look: 'cog', name: '钟楼巨人', label: 'B' }
    ],
    solution: [{ kind: 'solid', pts: [[8.2, 5.2], [13.2, 5.45]] }]
  });

  function rainLevel(o) {
    const c = cupAt(11.5, 6.6, { label: 'C', style: 'pot', accept: 'drop', w: 1.6, h: 0.7, text: '花' });
    add({
      id: o.id, name: o.name, verb: o.verb || '开花了！',
      story: o.story, tip: o.tip,
      crayons: ['solid'], ink: 14, par: [10, 13], timeout: 16,
      goal: { need: 4, of: 6 },
      parts: [
        { type: 'dispenser', kind: 'cloud', x: 2.4, y: 0.9, every: 0.8, count: 6, first: 0.25, style: 'drop', label: 'A' },
        { type: 'label', x: 6.2, y: 3.6, text: 'B', you: true }
      ].concat(o.extra || [], c.parts),
      solution: [{ kind: 'solid', pts: [[2.2, 1.8], c.end] }]
    });
  }
  rainLevel({
    id: 'garden-181', name: '浇花',
    story: '云朵 (A) 在下雨。画一条水槽 (B)，把雨滴引进花盆 (C)。接住 4 滴就开花。',
    tip: '雨滴很小。水槽要从云的下面一直连到花盆边上。'
  });
  rainLevel({
    id: 'garden-182', name: '再浇一次',
    story: '花还渴。云 (A) 又下了一小阵雨。水槽 (B) 把水送进花盆 (C)。',
    tip: '和刚才一样的云。槽接住大部分就够了。',
    extra: [{ type: 'deco', kind: 'flower', x: 14.5, y: 2.4, s: 0.8 }]
  });
  rainLevel({
    id: 'garden-183', name: '花盆笑了',
    story: '花盆 (C) 会在喝到水的时候高兴。用槽 (B) 接住云 (A) 里掉下来的雨。',
    tip: '四滴就够。掉在草地上的不算。'
  });
  rainLevel({
    id: 'garden-184', name: '小路旁边的花',
    story: '小路旁边开着花。云 (A) 下雨，你的槽 (B) 要绕到花盆 (C)。',
    tip: '别把槽画得太陡，小雨滴会跳出去。',
    extra: [{ type: 'deco', kind: 'flower', x: 8.4, y: 1.5, s: 0.7 }, { type: 'deco', kind: 'flower', x: 14.2, y: 1.8 }]
  });
  rainLevel({
    id: 'garden-185', name: '泥巴地',
    story: '草地上有一块泥巴，雨滴掉进去就粘住。用槽 (B) 把云 (A) 的水引进花盆 (C)。',
    tip: '泥巴在槽的下面。水从槽里走，就不会陷进去。',
    extra: [{ type: 'glue', x: 4.5, y: 7.2, w: 4.5, h: 1.5, drag: 6 }]
  });
  rainLevel({
    id: 'garden-186', name: '喷壶休息',
    story: '喷壶今天请假，改由云 (A) 下雨。画槽 (B)，让花盆 (C) 喝饱。',
    tip: '休息关。一条槽就够。',
    extra: [{ type: 'note', x: 8, y: 1.3, text: '下雨了', size: 30 }]
  });
  rainLevel({
    id: 'garden-187', name: '红花坛',
    story: '红花坛里不能画。雨从云 (A) 下来，槽 (B) 从花坛外面接到花盆 (C)。',
    tip: '看红色的框，槽从它旁边过去。',
    extra: [{ type: 'nodraw', x: 6.4, y: 7.0, w: 2.2, h: 1.6 }]
  });
  rainLevel({
    id: 'garden-188', name: '四滴就开花',
    story: '不用全部接住。云 (A) 掉六滴，花盆 (C) 喝到四滴就会开花。槽 (B) 帮帮忙。',
    tip: '接住大部分。有一两滴落到草地也没关系。'
  });
  rainLevel({
    id: 'garden-189', name: '微风里的雨',
    story: '远处有一点风，雨还是从云 (A) 往下掉。槽 (B) 把水送进花盆 (C)。',
    tip: '风不大。槽照样从云下面开始。',
    extra: [{ type: 'fan', x: 15.3, y: 4.5, dir: 'left', on: true, power: 0.15, reach: 1.5, width: 0.8 }]
  });
  add({
    id: 'garden-190', name: '害羞的向日葵', verb: '低头了！', boss: '害羞的向日葵',
    story: '大向日葵 (B) 害羞得不肯看人。云 (A) 掉下果子，用斜坡扔过去，打中它四次，它就会低头笑。',
    tip: '果子要从斜坡上滚到花脸上。轻轻碰上不算。',
    crayons: ['solid'], ink: 16, par: [10, 13], timeout: 24,
    parts: [
      { type: 'dispenser', kind: 'cloud', x: 2.2, y: 0.8, every: 1.6, count: 6, first: 0.4, style: 'rubber', label: 'A' },
      { type: 'boss', x: 12.5, y: F, w: 1.9, h: 2.1, hp: 4, look: 'bloom', name: '害羞的向日葵', label: 'B' },
      { type: 'block', x: 8.6, y: 6.2, w: 0.4, h: F - 6.2, style: 'wood' },
      { type: 'deco', kind: 'flower', x: 14.6, y: 2.0, s: 0.7 }
    ],
    solution: [{ kind: 'solid', pts: [[2.0, 2.2], [8.2, 5.6]] }]
  });

  function fireflyLevel(o) {
    add({
      id: o.id, name: o.name, verb: o.verb || '抓住了！',
      story: o.story, tip: o.tip,
      crayons: o.crayons || ['solid'], ink: 14, par: [9, 12], timeout: 12,
      goal: { meet: ['seeker', 'firefly'] },
      parts: [
        { type: 'plank', x1: 0.2, y1: 2.2, x2: 3.2, y2: 2.2, t: 0.2 },
        { type: 'pusher', x: 0.75, y: 2.02, dir: 1, reach: 0.7, speed: 2.4, when: 'start', label: 'A' },
        { type: 'ball', style: 'rubber', tag: 'seeker', x: 1.3, y: 1.96, label: 'B' },
        { type: 'firefly', x: 8.2, y: 4.6, rx: 3.0, ry: 0, period: 5, pull: 14, r: 0.32, label: 'C' },
        { type: 'block', x: 10.4, y: 4.3, w: 0.35, h: 1.2, style: 'wood' },
        { type: 'label', x: 6.4, y: 3.2, text: '你', you: true }
      ].concat(o.extra || []),
      solution: [{ kind: 'solid', pts: [[3.3, 2.6], [9.6, 4.55]] }]
    });
  }
  fireflyLevel({
    id: 'night-191', name: '抓住萤火虫',
    story: '萤火虫 (C) 在一条直线上来回飞。手套 (A) 会推球 (B)。画一条路，把球送到它的飞行路线上，等它们碰上。',
    tip: '球要停在萤火虫飞过的地方。尽头的小木块会帮球停住。'
  });
  fireflyLevel({
    id: 'night-192', name: '它还会飞回来',
    story: '没碰上也不用急。萤火虫 (C) 会飞回来。把球 (B) 放在路上等它。',
    tip: '路的尽头有一块木头，球会停在那儿。'
  });
  fireflyLevel({
    id: 'night-193', name: '星星作伴',
    story: '星星只是在看。真正要做的是让球 (B) 和萤火虫 (C) 碰上。',
    tip: '不用收集星星。把球送到飞来飞去的那一条线上。',
    extra: [{ type: 'star', x: 4.4, y: 1.4 }, { type: 'star', x: 12.6, y: 1.6 }, { type: 'deco', kind: 'moon', x: 14.4, y: 1.3, s: 0.7 }]
  });
  fireflyLevel({
    id: 'night-194', name: '夜路',
    story: '夜里只有萤火虫 (C) 亮着。把球 (B) 滚到它的夜路上。',
    tip: '路要够到那块小木头，球才不会掉下去。'
  });
  fireflyLevel({
    id: 'night-195', name: '停在它的路上',
    story: '萤火虫 (C) 不落地。所以让球 (B) 去它的高度等它，而不是在地上挖坑。',
    tip: '看萤火虫飞得多高，路就画到那么高。'
  });
  fireflyLevel({
    id: 'night-196', name: '月光',
    story: '月亮出来了。萤火虫 (C) 还在飞。球 (B) 在路上等一等，就会碰上。',
    tip: '休息关。一条路，然后等。',
    extra: [{ type: 'deco', kind: 'moon', x: 14.2, y: 2.4, s: 1.1 }]
  });
  fireflyLevel({
    id: 'night-197', name: '两只萤火虫',
    story: '高处还有一只萤火虫在散步，可要抓的是中间这只 (C)。把球 (B) 送到它的路线上。',
    tip: '上面那只碰不到球。看中间那条来回飞的路线。',
    extra: [{ type: 'firefly', x: 12, y: 1.5, rx: 1.2, ry: 0.2, period: 6, pull: 10, r: 0.22 }]
  });
  fireflyLevel({
    id: 'night-198', name: '黑纸上的线',
    story: '纸是深蓝色的，线还是亮的。把球 (B) 送到萤火虫 (C) 的路上。',
    tip: '深色纸上更容易看清你的蓝线。'
  });
  fireflyLevel({
    id: 'night-199', name: '再等一会儿',
    story: '萤火虫 (C) 飞得不快。球 (B) 先到也没关系，它一会儿就飞过来。',
    tip: '把球留在路的尽头。不要画得太陡，免得球弹走。'
  });
  add({
    id: 'night-200', name: '夜枭', verb: '天亮了！', boss: '夜枭',
    story: '夜枭 (B) 占着树枝。云 (A) 掉下果子，用斜坡打中它四次，天就亮了。萤火虫只负责照路。',
    tip: '萤火虫碰不到夜枭。果子要沿着斜坡滚过去。',
    crayons: ['solid', 'bouncy'], ink: 16, par: [10, 13], timeout: 24,
    parts: [
      { type: 'dispenser', kind: 'cloud', x: 2.2, y: 0.8, every: 1.6, count: 6, first: 0.4, style: 'rubber', label: 'A' },
      { type: 'boss', x: 12.5, y: F, w: 1.8, h: 2.0, hp: 4, look: 'owl', name: '夜枭', label: 'B' },
      { type: 'block', x: 8.6, y: 6.2, w: 0.4, h: F - 6.2, style: 'wood' },
      { type: 'firefly', x: 4.5, y: 1.6, rx: 1.4, ry: 0.25, period: 6, pull: 10, r: 0.22 },
      { type: 'deco', kind: 'moon', x: 14.5, y: 1.4, s: 0.8 }
    ],
    solution: [{ kind: 'solid', pts: [[2.0, 2.2], [8.2, 5.6]] }]
  });
})(typeof window !== 'undefined' ? window : globalThis);
