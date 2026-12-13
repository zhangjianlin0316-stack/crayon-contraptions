/* Crayon Contraptions — the 100-level plan: ten worlds of ten, the tenth of
   each is a boss. hand: a handmade level from tools/hand.js; arch: a recipe
   from tools/archetypes.js with difficulty 0..1. */
const ALL = ['solid', 'loose', 'bouncy', 'floaty', 'hinge', 'zoom', 'magnet'];

module.exports = [
  {
    name: '游戏室', paper: 'graph', crayon: 'solid',
    intro: '蓝色蜡笔画出的线会停在原地：斜坡、桥、接球的篮子。',
    levels: [
      { hand: 'first-scribble' },
      { arch: 'ramp', diff: 0.1, name: 'Down the Slide', crayons: ['solid'] },
      { hand: 'mind-the-gap' },
      { arch: 'drop', diff: 0.2, name: 'Look Out Below', crayons: ['solid'] },
      { hand: 'catch' },
      { arch: 'dominoRamp', diff: 0.3, name: 'Tip Tap Topple', crayons: ['solid'] },
      { arch: 'ramp', diff: 0.55, name: 'Over the Blocks', crayons: ['solid'] },
      { hand: 'domino-rally' },
      { hand: 'bounce-house' },
      { arch: 'boss1', boss: true, name: 'Grumbox', crayons: ['solid'] }
    ]
  },
  {
    name: '沉重作业', paper: 'ruled', crayon: 'loose',
    intro: '橙色蜡笔画出很重的东西。你画的时候它们悬着不动，一按「开始」就会掉下来。',
    levels: [
      { hand: 'heavy-crayon' },
      { arch: 'heavySeesaw', diff: 0.2, name: 'Plonk!', crayons: ['loose'] },
      { arch: 'heavyKnock', diff: 0.2, name: 'Nudge', crayons: ['loose'] },
      { arch: 'heavyPress', diff: 0.3, name: 'Down the Chute', crayons: ['loose'] },
      { arch: 'heavySeesaw', diff: 0.5, name: 'High Fling', crayons: ['loose'] },
      { arch: 'heavyKnock', diff: 0.6, name: 'Ledge Pusher', crayons: ['loose'] },
      { arch: 'heavyPress', diff: 0.6, name: 'Press Pass', crayons: ['loose'] },
      { arch: 'heavySeesaw', diff: 0.8, name: 'Moon Toss', crayons: ['loose'] },
      { hand: 'feed-the-cat' },
      { arch: 'boss2', boss: true, name: 'Sir Tipsy', crayons: ['loose'] }
    ]
  },
  {
    name: '蹦蹦跳', paper: 'dots', crayon: 'bouncy',
    intro: '绿色蜡笔是纯橡胶。落在上面的东西会立刻弹回去。',
    levels: [
      { arch: 'bounceOver', diff: 0.1, name: 'First Bounce', crayons: ['bouncy'] },
      { arch: 'bounceBack', diff: 0.2, name: 'Bat It Back', crayons: ['bouncy'] },
      { arch: 'bounceOver', diff: 0.35, name: 'Over the Wall', crayons: ['bouncy'] },
      { arch: 'bounceBack', diff: 0.5, name: 'Rebound', crayons: ['bouncy'] },
      { arch: 'bounceOver', diff: 0.55, name: 'Ring-a-Bounce', crayons: ['bouncy', 'solid'] },
      { arch: 'bounceBack', diff: 0.7, name: 'Wrong Way Ball', crayons: ['bouncy', 'solid'] },
      { arch: 'bounceOver', diff: 0.7, name: 'Springboard', crayons: ['bouncy', 'solid'] },
      { hand: 'fan-club' },
      { arch: 'bounceOver', diff: 0.85, name: 'Pogo Pro', crayons: ['bouncy'] },
      { arch: 'boss3', boss: true, name: 'Boingo', crayons: ['bouncy', 'solid'] }
    ]
  },
  {
    name: '向上飘', paper: 'sky', crayon: 'floaty',
    intro: '黄色蜡笔画出比空气还轻的东西。一按「开始」，它们向上飘，并沿着头顶的东西滑动。',
    levels: [
      { arch: 'floatyButton', diff: 0.1, what: 'lamp', name: 'Float Up', crayons: ['floaty'] },
      { arch: 'floatyButton', diff: 0.2, what: 'trap', name: 'Lift the Latch', crayons: ['floaty'] },
      { arch: 'floatyButton', diff: 0.3, what: 'cannon', name: 'Pop Goes the Button', crayons: ['floaty'] },
      { arch: 'floatyBalloon', diff: 0.4, name: 'Balloon Chase', crayons: ['floaty', 'solid'] },
      { arch: 'floatyButton', diff: 0.5, what: 'trap', name: 'Sneaky Float', crayons: ['floaty'] },
      { arch: 'floatyButton', diff: 0.6, what: 'cannon', name: 'Sky Shot', crayons: ['floaty'] },
      { arch: 'floatyBalloon', diff: 0.6, name: 'Ceiling Maze', crayons: ['floaty', 'solid'] },
      { arch: 'floatyButton', diff: 0.8, what: 'lamp', name: 'Night Light', crayons: ['floaty'] },
      { arch: 'floatyBalloon', diff: 0.8, name: 'Upside Down', crayons: ['floaty', 'solid'] },
      { arch: 'boss4', boss: true, name: 'Nimbus', crayons: ['floaty'] }
    ]
  },
  {
    name: '快手画', paper: 'kraft', crayon: 'live',
    intro: '这些机关会自己启动。边跑边画！地面是岩浆，线条会消失，蜡笔会慢慢补回来。',
    levels: [
      { arch: 'liveRain', diff: 0.1, name: 'Rainy Day', crayons: ['solid'] },
      { arch: 'liveCar', diff: 0.2, pits: 2, name: 'Bridge Builder', crayons: ['solid'] },
      { arch: 'liveHen', diff: 0.2, name: 'Egg Catch', crayons: ['solid'] },
      { arch: 'liveRain', diff: 0.45, name: 'Two Pipes', crayons: ['solid'] },
      { arch: 'liveMoving', diff: 0.4, name: 'Shifty Bucket', crayons: ['solid'] },
      { arch: 'liveCar', diff: 0.5, pits: 3, name: 'Rush Hour', crayons: ['solid'] },
      { arch: 'liveStars', diff: 0.5, name: 'Star Hopper', crayons: ['bouncy', 'solid'], kinds: ['bouncy', 'solid'] },
      { arch: 'liveHen', diff: 0.6, need: 4, name: 'Scrambled', crayons: ['solid'] },
      { arch: 'liveRain', diff: 0.7, need: 4, name: 'Downpour', crayons: ['solid', 'bouncy'], kinds: ['solid', 'bouncy'] },
      { arch: 'boss5', boss: true, name: 'The Scribble Eater', crayons: ['solid'] }
    ]
  },
  {
    name: '摇摆时刻', paper: 'legal', crayon: 'hinge',
    intro: '紫色蜡笔从你起笔的地方钉住。一按「开始」，它像钟摆、锤子或吊桥一样摆动。',
    levels: [
      { arch: 'hingeHammer', diff: 0.1, name: 'Knock Knock', crayons: ['hinge'] },
      { arch: 'bridge', kind: 'hinge', diff: 0.2, name: 'Drawbridge', crayons: ['hinge'] },
      { arch: 'hingeBell', diff: 0.3, name: 'Tick Tock Ding', crayons: ['hinge'] },
      { arch: 'hingeDomino', diff: 0.3, name: 'Domino Swing', crayons: ['hinge'] },
      { arch: 'hingeHammer', diff: 0.5, name: 'Home Run', crayons: ['hinge'] },
      { arch: 'bridge', kind: 'hinge', diff: 0.55, name: 'Timber!', crayons: ['hinge'] },
      { arch: 'hingeDomino', diff: 0.6, name: 'Pendulum Push', crayons: ['hinge', 'solid'] },
      { arch: 'hingeBell', diff: 0.7, name: 'Big Ben', crayons: ['hinge', 'solid'] },
      { arch: 'hingeHammer', diff: 0.7, name: 'Grand Slam', crayons: ['hinge', 'solid'] },
      { arch: 'boss6', boss: true, name: 'Tick-Tock', crayons: ['hinge'] }
    ]
  },
  {
    name: '加速冲', paper: 'pink', crayon: 'zoom',
    intro: '红色蜡笔是加速器。它会顺着你画的方向把东西推走，上坡也行。',
    levels: [
      { arch: 'zoomUphill', diff: 0.1, name: 'Uphill Rocket', crayons: ['zoom'] },
      { arch: 'zoomJump', diff: 0.2, name: 'Turbo Car', crayons: ['zoom'] },
      { arch: 'zoomOver', diff: 0.3, name: 'Wall Hop', crayons: ['zoom'] },
      { arch: 'zoomUphill', diff: 0.4, name: 'Express Lane', crayons: ['zoom'] },
      { arch: 'zoomJump', diff: 0.5, name: 'Long Jump', crayons: ['zoom'] },
      { arch: 'zoomOver', diff: 0.6, name: 'Vault', crayons: ['zoom', 'solid'] },
      { arch: 'bridge', kind: 'zoom', diff: 0.5, name: 'Speed Bridge', crayons: ['zoom'] },
      { arch: 'zoomUphill', diff: 0.7, name: 'Rocket Rink', crayons: ['zoom', 'solid'] },
      { arch: 'zoomJump', diff: 0.8, name: 'Mega Leap', crayons: ['zoom'] },
      { arch: 'boss7', boss: true, name: 'Turbo Snail', crayons: ['zoom', 'solid'] }
    ]
  },
  {
    name: '磁铁实验室', paper: 'blueprint', crayon: 'magnet',
    intro: '黑色蜡笔是磁铁。它不会碰到任何东西，但会从远处把钢球吸过来。',
    levels: [
      { arch: 'magnetBasket', diff: 0.1, name: 'Attraction', crayons: ['magnet'] },
      { arch: 'magnetCurve', diff: 0.2, name: 'Curveball', crayons: ['magnet'] },
      { arch: 'magnetBasket', diff: 0.35, name: 'Steel Catch', crayons: ['magnet'] },
      { arch: 'magnetCurve', diff: 0.45, name: 'Around the Bend', crayons: ['magnet'] },
      { arch: 'magnetBasket', diff: 0.55, name: 'Pull Up', crayons: ['magnet', 'solid'] },
      { arch: 'magnetCurve', diff: 0.6, name: 'Sticky Situation', crayons: ['magnet', 'solid'] },
      { arch: 'magnetBasket', diff: 0.7, name: 'Bullseye', crayons: ['magnet'] },
      { arch: 'magnetCurve', diff: 0.8, name: 'Magnetic North', crayons: ['magnet'] },
      { arch: 'magnetBasket', diff: 0.85, name: 'Field Trip', crayons: ['magnet'] },
      { arch: 'boss8', boss: true, name: 'Magneto', crayons: ['magnet', 'solid'] }
    ]
  },
  {
    name: '混乱工厂', paper: 'newsprint', crayon: 'mix',
    intro: '即时机关，蜡笔混着用。用数字键 1 到 7 随时切换蜡笔。',
    levels: [
      { arch: 'liveRain', diff: 0.3, name: 'Bouncing Rain', crayons: ['bouncy', 'zoom'], kinds: ['bouncy', 'zoom'] },
      { arch: 'liveCar', diff: 0.4, pits: 3, name: 'Nitro Run', crayons: ['zoom', 'solid'], kinds: ['zoom', 'solid'] },
      { arch: 'liveHen', diff: 0.4, name: 'Egg Juggler', crayons: ['solid', 'bouncy'], kinds: ['solid'] },
      { arch: 'liveStars', diff: 0.5, name: 'Star Rush', crayons: ['bouncy', 'zoom', 'solid'], kinds: ['bouncy', 'zoom'] },
      { arch: 'liveMoving', diff: 0.5, name: 'Moving Target', crayons: ['solid', 'bouncy'], kinds: ['solid', 'bouncy'] },
      { arch: 'liveRain', diff: 0.7, need: 4, name: 'Factory Floor', crayons: ['solid', 'zoom'], kinds: ['solid', 'zoom'] },
      { arch: 'liveCar', diff: 0.8, pits: 3, name: 'Lava Rally', crayons: ['solid', 'zoom'], kinds: ['solid', 'zoom'] },
      { arch: 'liveStars', diff: 0.8, name: 'Constellation', crayons: ['bouncy', 'solid'], kinds: ['bouncy', 'solid'] },
      { arch: 'liveHen', diff: 0.8, need: 4, name: 'Egg Storm', crayons: ['solid'], kinds: ['solid'] },
      { arch: 'boss9', boss: true, name: 'The Chaos King', crayons: ['solid', 'bouncy', 'zoom'] }
    ]
  },
  {
    name: '大结局', paper: 'party', crayon: 'all',
    intro: '每一关都能用整盒蜡笔。通关的办法永远不止一种。',
    levels: [
      { arch: 'dominoRamp', diff: 0.9, name: 'Chain Reaction', crayons: ALL },
      { arch: 'heavySeesaw', diff: 0.9, name: 'Catapult', crayons: ALL },
      { arch: 'floatyBalloon', diff: 0.9, name: 'Hot Air', crayons: ALL },
      { arch: 'bounceBack', diff: 0.9, name: 'Pinball', crayons: ALL },
      { arch: 'hingeDomino', diff: 0.9, name: 'Swing Set', crayons: ALL },
      { arch: 'zoomOver', diff: 0.9, name: 'Launch Pad', crayons: ALL },
      { arch: 'magnetCurve', diff: 0.9, name: 'Iron Will', crayons: ALL },
      { arch: 'liveRain', diff: 0.9, need: 4, name: 'Monsoon', crayons: ['solid', 'bouncy', 'zoom'], kinds: ['solid', 'bouncy', 'zoom'] },
      { arch: 'liveCar', diff: 0.9, pits: 3, name: 'Last Lap', crayons: ['solid', 'zoom', 'bouncy'], kinds: ['solid', 'zoom'] },
      { arch: 'boss10', boss: true, name: 'The Crayon Dragon', crayons: ['solid', 'bouncy', 'zoom'] }
    ]
  },
  {
    name: '风之岛', paper: 'sky', crayon: 'wind',
    intro: '海边的风看得见。轻的东西会飞，你可以用线给风指路，也可以用线把风挡住。',
    levels: [101, 102, 103, 104, 105, 106, 107, 108, 109, 110].map((n, i) => ({
      hand: 'wind-' + n, name: ['第一阵风', '挡风的墙', '拱线扎气球', '从云下绕上去', '远处那只才算', '绕开红牌子', '开门再吹', '管子分两段', '岩浆上的两段桥', '风暴巨鸟'][i],
      boss: i === 9
    }))
  },
  {
    name: '积木工坊', paper: 'newsprint', crayon: 'crate',
    intro: '木箱可以推，传送带会自己转，冰面几乎不减速。把缺的那一块补上。',
    levels: [111, 112, 113, 114, 115, 116, 117, 118, 119, 120].map((n, i) => ({
      hand: 'crate-' + n, name: ['推一下', '传送带上班', '溜冰场', '先按再放球', '压下去', '传送带转个弯', '上下班的地板', '贴着红区走', '三道工序', '装箱工头'][i],
      boss: i === 9
    }))
  },
  {
    name: '动物救援', paper: 'meadow', crayon: 'paw',
    intro: '让小狗和小猫碰在一起，或者帮它们挡住蜜蜂。没守住也没关系，马上再护一次。',
    levels: [121, 122, 123, 124, 125, 126, 127, 128, 129, 130].map((n, i) => ({
      hand: 'paw-' + n, name: ['碰一碰', '回家吃饭', '小鸡过河', '小心蜂巢', '封住源头', '两只都要', '左右都有蜂', '屋顶和墙', '磁铁牵线', '大灰狼'][i],
      boss: i === 9
    }))
  },
  {
    name: '太空漫步', paper: 'starlight', crayon: 'moon',
    intro: '有的房间很轻，有的地方会往上掉。先看清球会往哪边落，再画线。',
    levels: [131, 132, 133, 134, 135, 136, 137, 138, 139, 140].map((n, i) => ({
      hand: 'moon-' + n, name: ['轻轻一跳', '别跳过头', '三座小岛', '轻轻绕过红区', '谁在往上掉', '过岩浆再翻转', '桥更长', '失重两段槽', '轨道加速', '月亮巨蟹'][i],
      boss: i === 9
    }))
  },
  {
    name: '彩虹传送门', paper: 'lilac', crayon: 'door',
    intro: '相同颜色的门是一对。钻进去，会从另一扇门的箭头方向出来。',
    levels: [141, 142, 143, 144, 145, 146, 147, 148, 149, 150].map((n, i) => ({
      hand: 'door-' + n, name: ['钻过去', '朝上看', '出门就按到', '进门再自己接', '箱子寄过去', '进门再摘星', '两扇门连着', '最后一段自己画', '管子隔着墙', '彩虹巨龙'][i],
      boss: i === 9
    }))
  },
  {
    name: '海底泡泡', paper: 'ocean', crayon: 'bubble',
    intro: '泡泡会往上浮，还抱着一颗珍珠。画一根针扎破它，珍珠就会掉下来。',
    levels: [151, 152, 153, 154, 155, 156, 157, 158, 159, 160].map((n, i) => ({
      hand: 'sea-' + n, name: ['第一颗珍珠', '斜着扎', '只留一条缝', '两颗一起', '针扎在下面', '针扎在上面', '一高一低', '一斜一短', '又短又高', '泡泡鲸'][i],
      boss: i === 9
    }))
  },
  {
    name: '糖果屋', paper: 'candy', crayon: 'glue',
    intro: '地上的蜂蜜会把东西粘住。从上面搭桥，或者绕开它。',
    levels: [161, 162, 163, 164, 165, 166, 167, 168, 169, 170].map((n, i) => ({
      hand: 'candy-' + n, name: ['粘乎乎', '从红糖下面绕', '糖岛两段桥', '先按开关再滚', '开门吹风别粘', '门后还有蜂蜜', '三笔过两扇门', '隔墙送果', '两段槽下面是糖', '糖霜国王'][i],
      boss: i === 9
    }))
  },
  {
    name: '齿轮钟楼', paper: 'clock', crayon: 'gear',
    intro: '齿轮会自己转，把球抛起来。你要接住它。',
    levels: [171, 172, 173, 174, 175, 176, 177, 178, 179, 180].map((n, i) => ({
      hand: 'clock-' + n, name: ['转起来', '串起三颗星', '接住再往下', '抛到按钮上', '抛低一点按灯', '按下去球才出来', '两扇门的钟厅', '蜂蜜钟摆', '隔墙的果子', '钟楼巨人'][i],
      boss: i === 9
    }))
  },
  {
    name: '雨中花园', paper: 'garden', crayon: 'rain',
    intro: '云在下雨。画一条水槽，把小雨滴引进花盆，花就会开。',
    levels: [181, 182, 183, 184, 185, 186, 187, 188, 189, 190].map((n, i) => ({
      hand: 'garden-' + n, name: ['浇花', '两朵云', '出门浇到灯', '雨要拐弯', '三朵云', '云朵投果子', '三笔过园门', '先按再吹进盆', '隔墙的果子', '害羞的向日葵'][i],
      boss: i === 9
    }))
  },
  {
    name: '星夜', paper: 'night', crayon: 'moth',
    intro: '萤火虫在夜里飞来飞去。把球送到它的路上，等它们碰上。',
    levels: [191, 192, 193, 194, 195, 196, 197, 198, 199, 200].map((n, i) => ({
      hand: 'night-' + n, name: ['抓住萤火虫', '自己画挡板', '挡板下是岩浆', '飞得更远', '屋顶和墙', '进门摘星星', '夜色里的低按钮', '先按再放果', '糖上两段桥', '夜枭'][i],
      boss: i === 9
    }))
  }
];
