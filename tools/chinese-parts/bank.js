// 字的積木題庫：康軒國語一上「我會認字」與寫字 123
// 出處：雲端硬碟 assets/課本內容整理/國語/一上/（第二課 p.27、第三課 p.35、第四課 p.47、第五課 p.57、寫字 123 p.72）
// 部首題用 tools/chinese-writing/bank.js 的 84 個生字（各課生字表）；字的樣子用 tools/chinese-writing/strokes.js（教育部筆順）
// 每題：kind（text 文字選項、pic 圖片選項）、type、prompt、speech、show（題目上方的大字或圖）、choices、ans、answerText、hint、explain、src、key
(function () {
  const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // 正確答案＋錯的選項（不重複）→ 打亂
  function opts(right, wrongs, n = 4) {
    const list = [right];
    shuffle(wrongs).forEach(w => { if (list.length < n && !list.includes(w)) list.push(w); });
    const s = shuffle(list);
    return { choices: s, ans: s.indexOf(right) };
  }
  // 部件唸法（語音用）
  const NAME = { 氵: '三點水', 扌: '提手旁', 勺: '勺', 白: '白', 每: '每', 禾: '禾', 火: '火', 女: '女', 子: '子', 月: '月', 言: '言', 戈: '戈' };
  const nm = p => NAME[p] || p;
  const P = s => `<span class="part">${s}</span>`;

  // ===== 1. 合起來變新字（第三課 p.35；第二課 p.27 拍＝扌＋白、的＝白＋勺）=====
  const JOIN = [
    { a: '女', b: '子', c: '好', w: '好人', src: '國語一上 第三課 p.35' },
    { a: '月', b: '月', c: '朋', w: '朋友', src: '國語一上 第三課 p.35' },
    { a: '氵', b: '每', c: '海', w: '海水', src: '國語一上 第三課 p.35' },
    { a: '禾', b: '火', c: '秋', w: '秋天', src: '國語一上 第三課 p.35' },
    { a: '扌', b: '白', c: '拍', w: '拍手', src: '國語一上 第二課 p.27' },
    { a: '白', b: '勺', c: '的', w: '我的', src: '國語一上 第二課 p.27' },
  ];
  function joinToChar() {
    const j = pick(JOIN);
    return Object.assign({ kind: 'text', type: 'join', prompt: '兩個部分合起來，會變成什麼字？', speech: `${nm(j.a)}和${nm(j.b)}合起來，會變成什麼字？`,
      show: `${P(j.a)}<span class="op">＋</span>${P(j.b)}<span class="op">＝</span><span class="part q">？</span>` },
      opts(j.c, JOIN.filter(x => x !== j).map(x => x.c)),
      { answerText: j.c, hint: '左邊和右邊拼在一起，想一想像哪一個字？', explain: `${j.a}和${j.b}合起來是「${j.c}」，${j.w}的${j.c}`, src: j.src, key: `join:${j.c}` });
  }
  function charToParts() {
    const j = pick(JOIN), right = `${j.a}＋${j.b}`;
    const wrong = [...JOIN.filter(x => x !== j).map(x => `${x.a}＋${x.b}`), ...JOIN.filter(x => x !== j && x.b !== j.b).map(x => `${j.a}＋${x.b}`)];
    return Object.assign({ kind: 'text', type: 'split', prompt: '這個字是哪兩個部分合起來的？', speech: `${j.c}，${j.w}的${j.c}，是哪兩個部分合起來的？`, show: `<span class="big">${j.c}</span>` },
      opts(right, wrong), { answerText: right, hint: '這個字可以分成左邊和右邊，看看左邊是什麼？', explain: `「${j.c}」是${j.a}和${j.b}合起來的`, src: j.src, key: `split:${j.c}` });
  }
  const SAME = [
    { x: '拍', y: '的', p: '白', wrong: ['手', '勺', '口'], src: '國語一上 第二課 p.27' },
    { x: '這', y: '誰', p: '言', wrong: ['口', '日', '人'], src: '國語一上 第二課 p.27' },
    { x: '找', y: '我', p: '戈', wrong: ['手', '口', '人'], src: '國語一上 第四課 p.47' },
  ];
  function samePart() {
    const s = pick(SAME);
    return Object.assign({ kind: 'text', type: 'same', prompt: '這兩個字都有哪一個部分？', speech: `${s.x}和${s.y}，都有哪一個部分？`, show: `<span class="big">${s.x}</span><span class="big">${s.y}</span>` },
      opts(s.p, s.wrong), { answerText: s.p, hint: '仔細看，兩個字裡面有一樣的地方', explain: `「${s.x}」和「${s.y}」都有「${s.p}」`, src: s.src, key: `same:${s.x}` });
  }

  // ===== 2. 加一筆變新字（第五課 p.57）：k 是新字裡多出來的那一筆（教育部筆順的第幾筆，從 0 數）=====
  const PLUS = [
    { a: '王', add: '一點', c: '主', k: 0 }, { a: '十', add: '一撇', c: '千', k: 0 },
    { a: '了', add: '一橫', c: '子', k: 2 }, { a: '人', add: '一橫', c: '大', k: 0 },
  ];
  const plusSrc = '國語一上 第五課 p.57';
  function plusOne() {
    const p = pick(PLUS);
    return Object.assign({ kind: 'text', type: 'plus', prompt: `「${p.a}」多了${p.add}，會變成什麼字？`, show: `<span class="big">${p.a}</span><span class="op">＋${p.add}</span>` },
      opts(p.c, PLUS.filter(x => x !== p).map(x => x.c).concat(p.a)),
      { answerText: p.c, hint: `想一想，${p.add}加在「${p.a}」的哪裡？`, explain: `多了${p.add}，${p.a}就變成${p.c}`, src: plusSrc, key: `plus:${p.c}`, after: { c: p.c, red: [p.k] } });
  }
  function minusOne() {
    const p = pick(PLUS);
    return Object.assign({ kind: 'text', type: 'minus', prompt: '把紅色那一筆拿掉，會變成什麼字？', speech: `${p.c}，把紅色那一筆拿掉，會變成什麼字？`, draw: { c: p.c, red: [p.k] } },
      opts(p.a, PLUS.filter(x => x !== p).map(x => x.a).concat(p.c)),
      { answerText: p.a, hint: '用手指把紅色那一筆遮起來看看', explain: `${p.c}拿掉${p.add}，就是${p.a}`, src: plusSrc, key: `minus:${p.c}` });
  }

  // ===== 3. 找和我（第四課 p.47）=====
  const ZW_TIP = '「找」的扌和戈要分開；「我」的手和戈連在一起，上面多一撇';
  const ZW = [
    { prompt: '（　）到', speech: '什麼到？', a: '找', w: '找到' },
    { prompt: '尋（　）', speech: '尋什麼？', a: '找', w: '尋找' },
    { prompt: '（　）們', speech: '什麼們？', a: '我', w: '我們' },
    { prompt: '你（　）', speech: '你什麼？', a: '我', w: '你我' },
    { prompt: '東看看、西看看，我們總算（　）到那顆球了。', a: '找', w: '找到' },
  ];
  function zhaoWo() {
    if (Math.random() < .4) {   // 看字的樣子
      const c = pick(['找', '我']);
      return Object.assign({ kind: 'text', type: 'zw-look', prompt: '這是哪一個字？', draw: { c, red: [] } },
        opts(c, ['找', '我'], 2), { answerText: c, hint: '看左邊：手和戈是分開的，還是連在一起？', explain: ZW_TIP, src: '國語一上 第四課 p.47', key: `zwl:${c}` });
    }
    const z = pick(ZW);
    return Object.assign({ kind: 'text', type: 'zw-fill', prompt: `選一個字填進去：${z.prompt}`, speech: z.speech ? `選一個字填進去，${z.speech}` : `選一個字填進去。${z.prompt.replace('（　）', '什麼')}` },
      opts(z.a, ['找', '我'], 2), { answerText: z.a, hint: '念念看，哪一個字放進去意思才通？', explain: `是「${z.w}」的${z.a}`, src: '國語一上 第四課 p.47', key: `zwf:${z.w}:${z.prompt.length}` });
  }

  // ===== 4. 先寫哪裡（寫字 123 筆順規則 p.72）：k＝前一部分有幾筆（已用 strokes.js 核對位置）=====
  const RULE = { lr: ['從左到右', '左邊', '右邊'], tb: ['先上後下', '上面', '下面'], out: ['由外而內', '外面', '裡面'], hv: ['先橫後豎', '橫', '豎'], pn: ['先撇後捺', '撇', '捺'] };
  const ORDER = [['拍', 3, 'lr'], ['你', 2, 'lr'], ['他', 2, 'lr'], ['好', 3, 'lr'], ['們', 2, 'lr'], ['陪', 3, 'lr'], ['海', 3, 'lr'], ['秋', 5, 'lr'],
    ['朋', 4, 'lr'], ['蛙', 6, 'lr'], ['拉', 3, 'lr'], ['找', 3, 'lr'], ['晚', 4, 'lr'], ['玩', 4, 'lr'], ['到', 6, 'lr'], ['個', 2, 'lr'], ['誰', 7, 'lr'], ['課', 7, 'lr'],
    ['早', 4, 'tb'], ['是', 4, 'tb'], ['青', 4, 'tb'], ['多', 3, 'tb'], ['高', 2, 'tb'], ['開', 8, 'out'], ['十', 1, 'hv'], ['人', 1, 'pn']];
  function firstPart(only) {
    const pool = only ? ORDER.filter(o => o[0] === only) : ORDER;
    const [c, k, r] = pick(pool), [rule, A, B] = RULE[r];
    const n = (window.STROKES && STROKES[c] || []).length || k + 1;
    const first = { c, red: Array.from({ length: k }, (_, i) => i) }, second = { c, red: Array.from({ length: n - k }, (_, i) => i + k) };
    const s = shuffle([first, second]);
    return { kind: 'pic', type: 'order', prompt: `寫「${c}」的時候，要先寫哪一個紅色的部分？`, choices: s, ans: s.indexOf(first),
      answerText: `先寫${A}`, hint: `記得筆順歌：從左到右上到下，由外而內橫再豎，先撇後捺`, explain: `${rule}：「${c}」要先寫${A}，再寫${B}`, src: '國語一上 寫字123 p.72', key: `order:${c}` };
  }

  // ===== 5. 部首（各課生字表）=====
  const W = () => window.WritingBank;
  const radPool = () => W().ALL.filter(o => o.b !== o.c);   // 部首就是自己的字（一、人、山…）不出
  function radical() {
    const all = radPool(), rads = [...new Set(W().ALL.map(o => o.b))];
    const lessonOf = o => W().LESSONS.find(L => L.chars.some(x => x.c === o.c));
    if (Math.random() < .6) {
      const o = pick(all);
      return Object.assign({ kind: 'text', type: 'rad', prompt: '這個字的部首是哪一個？', speech: `${W().speech(o)}，部首是哪一個？`, show: `<span class="big">${o.c}</span>` },
        opts(o.b, rads.filter(r => r !== o.b)), { answerText: o.b, hint: '部首常常在字的左邊或上面', explain: `「${o.c}」的部首是「${o.b}」`, src: lessonOf(o).src, key: `rad:${o.c}` });
    }
    const o = pick(all), others = all.filter(x => x.b !== o.b).map(x => x.c);
    return Object.assign({ kind: 'text', type: 'rad-find', prompt: `哪一個字的部首是「${o.b}」？`, speech: `哪一個字的部首是${o.b}？` },
      opts(o.c, others), { answerText: o.c, hint: `找一找，哪一個字裡面有「${o.b}」？`, explain: `「${o.c}」的部首是「${o.b}」`, src: lessonOf(o).src, key: `radf:${o.b}` });
  }

  // ===== 關卡 =====
  const L = (title, desc, make, n = 10) => ({ title, desc, make, n });
  const LEVELS = [
    L('合起來變新字', '女＋子＝好、扌＋白＝拍', i => [joinToChar, charToParts, joinToChar, samePart, charToParts][i % 5]()),
    L('加一筆變新字', '王多一點變成主', i => (i % 2 ? minusOne : plusOne)()),
    L('找和我', '扌和戈分開是找', () => zhaoWo()),
    L('先寫哪裡', '從左到右、先上後下', () => firstPart()),
    L('找部首', '84 個生字的部首', () => radical()),
    L('國字大挑戰', '全部混在一起', () => pick([joinToChar, charToParts, samePart, plusOne, minusOne, zhaoWo, firstPart, radical, radical, firstPart])(), 12),
  ];
  function questions(li) {
    const lv = LEVELS[li], out = [], seen = new Set();
    for (let tries = 0; out.length < lv.n && tries < 300; tries++) {
      const q = lv.make(out.length);
      if (seen.has(q.key) && tries < 250) continue;
      seen.add(q.key); out.push(q);
    }
    return out;
  }
  window.PartsBank = { LEVELS, questions };
})();
