// 時鐘撥針題庫：翰林數學一上 第 9 單元「時間」（習作 p.82–90）
// 出處：雲端硬碟 assets/課本內容整理/數學/一上/09-時間.md、10-綜合練習.md（習 p.90）
// 每題：kind 出題方式（choice 選答案、pick 選時鐘、set 自己撥、order 排順序）、prompt 題目、speech 唸的字、
//       clock 題目的時鐘 {h, m}、choices、ans 正確答案的位置、answerText、explain 答錯時的說明、src 出處
(function () {
  const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const nx = h => h % 12 + 1, pv = h => (h + 10) % 12 + 1;   // 下一個數、前一個數（12 的下一個是 1）
  const say = (h, m) => m ? `${h} 點半` : `${h} 點`;
  // 時鐘兩根針的角度（12 點方向是 0 度，順時針）
  const deg = (h, m) => ({ hour: ((h % 12) + m / 60) * 30, min: m * 6 });

  // 從選項裡拿 n 個不重複的，正確答案一定在裡面，再打亂
  function opts(right, wrongs, n = 4) {
    const list = [right];
    wrongs.forEach(w => { if (list.length < n && !list.includes(w)) list.push(w); });
    const s = shuffle(list);
    return { choices: s, ans: s.indexOf(right) };
  }

  // 第一次答錯的提示：只講方法，不講答案
  const HINT_HOUR = '長針指到 12 是整點，看看短針指到哪個數字？';
  const HINT_HALF = '長針指到 6 是半點，短針在哪兩個數字的中間？說前面那個數';
  const explainOf = (h, m) => m
    ? `長針指到 6，短針在 ${h} 和 ${nx(h)} 的中間，是 ${h} 點半`
    : `長針指到 12，短針指到 ${h}，是 ${h} 點`;

  // ===== 題型 =====
  // 看時鐘選幾點（9-2）
  function readHour() {
    const h = rand(1, 12);
    return Object.assign({ kind: 'choice', type: 'read-hour', prompt: '時鐘上是幾點？', clock: { h, m: 0 } },
      opts(say(h, 0), shuffle([say(nx(h), 0), say(pv(h), 0), say(h, 30), h === 12 ? '6 點' : '12 點']), 4),
      { answerText: say(h, 0), explain: explainOf(h, 0), hint: HINT_HOUR, src: '數學一上 9-2 習p.84', key: `hour:${h}` });
  }
  // 看時鐘選幾點半（9-3）：最常錯的是讀成「下一個數」點半
  function readHalf() {
    const h = rand(1, 12);
    return Object.assign({ kind: 'choice', type: 'read-half', prompt: '時鐘上是幾點？', clock: { h, m: 30 } },
      opts(say(h, 30), [say(nx(h), 30), say(h, 0), say(nx(h), 0), '6 點'], 4),
      { answerText: say(h, 30), explain: explainOf(h, 30), hint: HINT_HALF, src: '數學一上 9-3 習p.85', key: `half:${h}` });
  }
  // 選出表示 ○ 點（半）的時鐘（習 p.90 ④）：干擾項是短針指錯邊、長短針顛倒
  function pickClock(m) {
    const h = m ? rand(1, 11) : rand(1, 11);
    const right = deg(h, m);
    const wrong = m
      ? [deg(pv(h), 30), { hour: 180, min: h * 30 }, deg(h, 0)]                  // 前一個數點半、長短針顛倒、整點
      : [{ hour: 0, min: h * 30 }, deg(nx(h), 0), deg(h, 30)];                    // 長短針顛倒、下一個數、點半
    const s = shuffle([right, ...wrong.slice(0, 2)]);
    return { kind: 'pick', type: m ? 'pick-half' : 'pick-hour', prompt: `哪一個時鐘是 ${say(h, m)}？`, choices: s, ans: s.indexOf(right),
      answerText: say(h, m), explain: explainOf(h, m), hint: m ? HINT_HALF : HINT_HOUR, src: '數學一上 9-2、9-3 習p.90', key: `pick:${h}:${m}` };
  }
  // 自己撥（9-2、9-3）
  function setClock(m) {
    let h = rand(1, 12);
    return { kind: 'set', type: m ? 'set-half' : 'set-hour', prompt: `把時鐘撥到 ${say(h, m)}`, target: { h, m },
      start: { hour: 0, min: 0 }, answerText: say(h, m), explain: explainOf(h, m), src: m ? '數學一上 9-3 習p.85' : '數學一上 9-2 習p.84', key: `set:${h}:${m}` };
  }

  // 上午、中午、下午（9-4 我的一天、習 p.88、p.90）
  const DAY = [
    { e: '🛏️', t: '起床', p: '上午', h: 7, m: 0, src: '數學一上 9-4 習p.86' },
    { e: '🍳', t: '吃早餐', p: '上午', h: 8, m: 30, src: '數學一上 9-4 習p.86' },
    { e: '🎒', t: '背書包上學', p: '上午', h: 7, m: 30, src: '數學一上 綜合練習二 習p.90' },
    { e: '🏫', t: '上課', p: '上午', h: 10, m: 0, src: '數學一上 綜合練習二 習p.90' },
    { e: '🍎', t: '到果園', p: '上午', h: 9, m: 0, src: '數學一上 9-5 習p.88' },
    { e: '☀️', t: '兩根針都指到 12', p: '中午', h: 12, m: 0, src: '數學一上 9-4 習p.86' },
    { e: '✏️', t: '放學後寫功課', p: '下午', h: 3, m: 0, src: '數學一上 9-5 習p.88' },
    { e: '🍵', t: '喝下午茶', p: '下午', h: 3, m: 0, src: '數學一上 9-4 習p.87' },
    { e: '🏠', t: '回家', p: '下午', h: 4, m: 0, src: '數學一上 9-4 習p.87' },
    { e: '⚽', t: '放學後玩球', p: '下午', h: 4, m: 30, src: '數學一上 綜合練習二 習p.90' },
  ];
  function ampm() {
    const d = pick(DAY), right = `${d.p} ${say(d.h, d.m)}`;
    const other = d.p === '上午' ? '下午' : '上午';
    const wrongs = d.p === '中午' ? ['上午 11 點', '下午 1 點'] : [`${other} ${say(d.h, d.m)}`, `${d.p} ${say(d.m ? nx(d.h) : pv(d.h), d.m)}`, `${other} ${say(nx(d.h), d.m)}`];
    return Object.assign({ kind: 'choice', type: 'ampm', prompt: d.p === '中午' ? '兩根針都指到 12，是什麼時候？' : `${d.t}的時間是？`, emoji: d.e, clock: { h: d.h, m: d.m } },
      opts(right, wrongs, 3),
      { answerText: right, hint: d.p === '中午' ? '兩根針都指到 12，是一天的正中間' : '先想想這件事是早上做的，還是放學以後做的？再看時鐘', explain: d.p === '中午' ? '12 點是中午' : `${d.t}是${d.p}，${explainOf(d.h, d.m)}`, src: d.src, key: `ampm:${d.t}` });
  }

  // 時間的前後（9-5）：長針走 1 圈＝過了 1 小時
  function later() {
    const pm = Math.random() < .5, h = pm ? rand(1, 5) : rand(7, 10), p = pm ? '下午' : '上午';
    if (Math.random() < .3) {   // 倒過來：走 1 圈以後是 ○ 點，原來是幾點？
      const right = `${p} ${say(h, 0)}`;
      return Object.assign({ kind: 'choice', type: 'before', prompt: `長針走 1 圈以後是${p} ${nx(h)} 點，原來是幾點？`, clock: { h: nx(h), m: 0 } },
        opts(right, [`${p} ${say(nx(nx(h)), 0)}`, `${p} ${say(h, 30)}`, `${p} ${say(nx(h), 30)}`], 3),
        { answerText: right, hint: '長針走 1 圈是 1 小時，倒回去想一想', explain: `長針走 1 圈是 1 小時，${nx(h)} 點的前 1 小時是 ${h} 點`, src: '數學一上 9-5 習p.88', key: `before:${h}` });
    }
    const right = `${p} ${say(nx(h), 0)}`;
    return Object.assign({ kind: 'choice', type: 'later', prompt: `現在是${p} ${h} 點，長針走 1 圈，是幾點？`, clock: { h, m: 0 } },
      opts(right, [`${p} ${say(h, 30)}`, `${p} ${say(nx(nx(h)), 0)}`, `${p} ${say(h, 0)}`], 3),
      { answerText: right, hint: '長針走 1 圈是 1 小時，短針會走到下一個數字', explain: `長針走 1 圈是 1 小時，${h} 點再過 1 小時是 ${nx(h)} 點`, src: '數學一上 9-5 習p.88', key: `later:${h}` });
  }
  // 事件的先後（9-1）：依序點 1、2、3
  const ORDERS = [
    [['🛏️', '起床'], ['🚪', '出門'], ['⛰️', '爬山']],
    [['🎣', '釣魚'], ['🔥', '烤魚'], ['🍚', '吃飯']],
  ];
  function order() {
    const i = rand(0, ORDERS.length - 1), steps = ORDERS[i];
    return { kind: 'order', type: 'order', prompt: '哪一件事先做？照順序點 1、2、3', steps, cards: shuffle(steps.map((s, k) => k)),
      answerText: steps.map(s => s[1]).join('→'), hint: '想一想，哪一件事要最先做？', explain: `先${steps[0][1]}，再${steps[1][1]}，最後${steps[2][1]}`, src: '數學一上 9-1 習p.82', key: `order:${i}` };
  }
  // 做哪件事花的時間比較長（9-1）
  const LONGER = [[['📷', '拍照'], ['🎨', '畫畫'], 1], [['🧼', '洗手'], ['🛁', '洗澡'], 1], [['🧢', '戴帽子'], ['🧥', '穿雨衣'], 1]];
  function longer() {
    const [a, b, k] = pick(LONGER), right = [a, b][k];
    const s = shuffle([a, b]);
    return { kind: 'choice', type: 'longer', prompt: '做哪一件事花的時間比較長？', choices: s.map(x => `${x[0]} ${x[1]}`), ans: s.indexOf(right),
      answerText: right[1], hint: '想一想，哪一件要做比較久？', explain: `${right[1]}要花比較久的時間`, src: '數學一上 9-1 習p.83', key: `longer:${right[1]}` };
  }

  // ===== 關卡：每關 10 題 =====
  const L = (title, short, desc, make, n = 10) => ({ title, short, desc, make, n });
  const mix = fns => i => fns[i % fns.length]();
  const LEVELS = [
    L('幾點鐘', '幾點鐘', '長針指 12，短針指到幾就是幾點', i => [readHour, readHour, readHour, () => pickClock(0), () => setClock(0)][i % 5]()),
    L('幾點半', '幾點半', '長針指 6，短針在兩個數字中間', i => [readHalf, readHalf, readHalf, () => pickClock(30), () => setClock(30)][i % 5]()),
    L('撥撥看', '撥撥看', '自己把長針、短針撥到對的地方', i => setClock(i % 2 ? 30 : 0)),
    L('上午、中午、下午', '上午下午', '起床、上學是上午，放學後是下午', () => ampm()),
    L('時間的前後', '時間前後', '長針走 1 圈是 1 小時；事情的先後', i => [later, later, order, later, longer][i % 5]()),
    L('期末大挑戰', '大挑戰', '全部題型混在一起', i => shuffle([readHour, readHalf, () => pickClock(30), () => setClock(30), () => setClock(0), ampm, later, order, longer, () => pickClock(0)])[0](), 12),
  ];

  // 出一關的題目：同一關裡盡量不出一樣的題
  function questions(li) {
    const lv = LEVELS[li], out = [], seen = new Set();
    for (let i = 0, tries = 0; out.length < lv.n && tries < 200; tries++) {
      const q = lv.make(out.length);
      if (seen.has(q.key) && tries < 150) continue;
      seen.add(q.key); out.push(q); i++;
    }
    return lv.n > 10 ? out : shuffle(out);
  }

  window.ClockBank = { LEVELS, questions, deg, say, nx };
})();
