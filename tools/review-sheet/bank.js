// 期末複習卷題庫：國語（康軒一上）＋數學（翰林一上）
// 出處：雲端硬碟 assets/課本內容整理/國語/一上/、數學/一上/（每一大題都註明課本／習作頁碼）
// 生字資料共用 tools/chinese-writing/bank.js 的 WritingBank（注音、部首、筆畫、課本詞語）
// 每一大題：{ id, subject, title（題目說明，會標注音）, src, cols（一排幾題）, items:[{ q: 題目 HTML, a: 答案文字 }] }
(function () {
  const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const take = (a, n) => shuffle(a).slice(0, n);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const BL = '<span class="bl"></span>';                 // 填答案的底線
  const BOX = '<span class="bx"></span>';                // 填數字的方格
  const TZ = z => `<span class="tz"></span><span class="tz-z">${esc(z)}</span>`;   // 田字格＋旁邊的注音（看注音寫國字）
  const NZ = s => `<span class="no-zy">${esc(s)}</span>`; // 要考的字不標注音

  // ================= 國語 =================
  const W = () => window.WritingBank;
  const charsOf = lessons => W().LESSONS.filter(L => lessons.includes(L.no)).flatMap(L => L.chars.map(o => Object.assign({ lesson: L }, o)));

  // 看注音寫國字：課本詞語裡要考的字換成田字格（p.18、26、34、46、56、66 我會寫字）
  function writeChars(lessons, n) {
    const pool = charsOf(lessons).filter(o => o.w && o.w.includes(o.c));
    return { id: 'zh-write', subject: '國語', title: '看注音，寫國字', src: '國語一上 各課「我會寫字」', cols: 2,
      items: take(pool, n).map(o => ({
        q: [...o.w].map(ch => ch === o.c ? TZ(o.z) : `<span class="wd">${esc(ch)}</span>`).join(''),
        a: `${o.c}（${o.w}）`,
      })) };
  }
  // 部首和筆畫（各課生字表）
  function radicals(lessons, n) {
    return { id: 'zh-rad', subject: '國語', title: '寫出部首和總筆畫', src: '國語一上 各課「我會寫字」生字表', cols: 2,
      items: take(charsOf(lessons), n).map(o => ({
        q: `<span class="big no-zy">${esc(o.c)}</span><span class="stk"><span>部首 ${BL}</span><span>共 ${BOX} 畫</span></span>`,
        a: `${o.c}：部首「${o.b}」，${o.n} 畫`,
      })) };
  }
  // 合起來變新字（第三課 p.35）、加一筆變新字（第五課 p.57）
  const JOIN = [['女', '子', '好', 3], ['月', '月', '朋', 3], ['氵', '每', '海', 3], ['禾', '火', '秋', 3]];
  const PLUS = [['王', '一點', '主', 5], ['十', '一撇', '千', 5], ['了', '一橫', '子', 5], ['人', '一橫', '大', 5]];
  function newChar(lessons, n) {
    const pool = [...JOIN.filter(x => lessons.includes(x[3])).map(([a, b, c]) => ({ q: `${NZ(a)} ＋ ${NZ(b)} ＝ ${BOX}`, a: c })),
                  ...PLUS.filter(x => lessons.includes(x[3])).map(([a, b, c]) => ({ q: `${NZ(a)} 多了${b}，變成 ${BOX}`, a: c }))];
    if (!pool.length) return null;
    return { id: 'zh-new', subject: '國語', title: '變出新的字', src: '國語一上 第三課 p.35、第五課 p.57', cols: 2, items: take(pool, n) };
  }
  // 量詞（第四課 p.48、第六課 p.69）
  const MEASURE = [['隻', '大青蛙'], ['個', '小朋友'], ['朵', '小紅花'], ['隻', '小蜜蜂'], ['個', '鉛筆盒'], ['朵', '白雲'], ['隻', '蝴蝶'], ['個', '蘋果']];
  function measure(lessons, n) {
    if (!lessons.includes(4)) return null;
    return { id: 'zh-mea', subject: '國語', title: '選一選，填進（　）裡：隻、個、朵', src: '國語一上 第四課 p.48', cols: 2,
      items: take(MEASURE, n).map(([m, w]) => ({ q: `一（　　）${esc(w)}`, a: `一${m}${w}` })) };
  }
  // 相反詞（第四課 大／小、第五課 p.58 門裡／門外、早上／晚上）
  const OPP = [['門裡', '門', '外', 5], ['早上', '', '晚上', 5], ['大個子', '', '小個子', 4], ['上車', '', '下車', 3]];
  function opposite(lessons) {
    const pool = OPP.filter(x => lessons.includes(x[3]));
    if (!pool.length) return null;
    return { id: 'zh-opp', subject: '國語', title: '寫出意思相反的詞', src: '國語一上 第三課 p.36、第四課 p.42、第五課 p.58', cols: 2,
      items: pool.map(([a, pre, b]) => ({ q: `${esc(a)} ↔ ${pre ? esc(pre) + '（　）' : '（　　　）'}`, a: b })) };
  }
  // 句子：「……也……」（第六課 p.70）、「一□又一□」（p.69）、多音字「長」（p.67）
  function sentence(lessons) {
    if (!lessons.includes(6)) return null;
    return { id: 'zh-sen', subject: '國語', title: '填填看', src: '國語一上 第六課 p.67、p.69、p.70', cols: 1, items: [
      { q: '爸爸想喝茶，媽媽（　）想喝茶。', a: '也' },
      { q: '我向小紅花說你早，（　）向小白花說你好。', a: '也' },
      { q: '一朵（　）一朵的小花。', a: '又' },
      { q: `圈出「長」的讀音：${NZ('長')}頸鹿（ㄔㄤˊ　ㄓㄤˇ）　${NZ('長')}大（ㄔㄤˊ　ㄓㄤˇ）`, a: '長頸鹿 ㄔㄤˊ；長大 ㄓㄤˇ' },
    ] };
  }

  // ================= 數學 =================
  // 1、8 單元：按照數的順序填（習 p.22、72、75、89）
  function sequence(n) {
    const items = [];
    for (let i = 0; i < n; i++) {
      const down = i % 3 === 2, len = 7, start = down ? rand(len, 30) : rand(1, 30 - len + 1);
      const nums = Array.from({ length: len }, (_, k) => down ? start - k : start + k);
      const hide = take([1, 2, 3, 4, 5, 6], 3);
      items.push({ q: nums.map((v, k) => hide.includes(k) ? BOX : `<b>${v}</b>`).join('、'), a: nums.filter((v, k) => hide.includes(k)).join('、') });
    }
    return { id: 'ma-seq', subject: '數學', title: '按照數的順序填填看', src: '數學一上 8-1、8-2 習p.72、p.75、p.89', cols: 1, items };
  }
  // 比大小（習 p.89 ②、p.48 ②）
  function compare(n) {
    return { id: 'ma-cmp', subject: '數學', title: '圈出比較大的數', src: '數學一上 8-2 習p.89', cols: 3,
      items: Array.from({ length: n }, () => { let a = rand(1, 30), b = rand(1, 30); while (b === a) b = rand(1, 30); return { q: `（${a}，${b}）`, a: Math.max(a, b) }; }) };
  }
  // 分與合（習 p.50 ⑥、p.30–36）
  function partWhole(n) {
    return { id: 'ma-pw', subject: '數學', title: '分與合，填填看', src: '數學一上 4 分與合 習p.50', cols: 2,
      items: Array.from({ length: n }, (_, i) => {
        const t = rand(3, 10), a = rand(1, t - 1);
        return i % 2 ? { q: `${a} 和 ${t - a} 合起來是 ${BOX}`, a: t } : { q: `${t} 可以分成 ${a} 和 ${BOX}`, a: t - a };
      }) };
  }
  // 10 以內加減，含 0（習 p.52–63）
  function calc(n) {
    return { id: 'ma-calc', subject: '數學', title: '算算看', src: '數學一上 6、7 單元 習p.56、p.63', cols: 3,
      items: Array.from({ length: n }, (_, i) => {
        if (i % 2) { const a = rand(0, 10), b = rand(0, a); return { q: `${a} － ${b} ＝ ${BOX}`, a: a - b }; }
        const a = rand(0, 10), b = rand(0, 10 - a); return { q: `${a} ＋ ${b} ＝ ${BOX}`, a: a + b };
      }) };
  }
  // 文字題（題目照抄習作，習 p.52–63）
  const WORD = [
    ['冰櫃裡有 6 枝鳳梨冰棒和 2 枝葡萄冰棒，共有幾枝？', '6＋2＝8', '8 枝', '習p.53'],
    ['蜂窩裡有 5 隻蜜蜂，又飛來 3 隻，一共有幾隻？', '5＋3＝8', '8 隻', '習p.55'],
    ['車上有 3 位乘客，再上去 4 位，共有幾位？', '3＋4＝7', '7 位', '習p.55'],
    ['弟弟有 7 顆彈珠，同學又送他 3 顆，現在有幾顆？', '7＋3＝10', '10 顆', '習p.55'],
    ['衣服上有 6 顆鈕扣，掉了 2 顆，還剩幾顆？', '6－2＝4', '4 顆', '習p.60'],
    ['盤子裡有 10 顆橘子，吃掉 4 顆，還剩幾顆？', '10－4＝6', '6 顆', '習p.60'],
    ['一盆花有 8 朵，凋謝了 3 朵，還剩幾朵？', '8－3＝5', '5 朵', '習p.61'],
    ['老師有 9 個氣球，發給 5 個小朋友每人 1 個，還剩幾個？', '9－5＝4', '4 個', '習p.62'],
    ['籃子裡有 10 顆球，7 個小朋友每人拿 1 顆，還有幾顆？', '10－7＝3', '3 顆', '習p.62'],
    ['公車上有 7 位乘客，到站後 7 位都下車，車上還有幾位？', '7－7＝0', '0 位', '習p.63'],
  ];
  function wordProblems(n) {
    return { id: 'ma-word', subject: '數學', title: '先寫算式，再寫答案', src: '數學一上 6、7 單元 習p.53–63', cols: 1,
      items: take(WORD, n).map(([t, f, ans, p]) => ({ q: `${esc(t)}<div class="wk">算式：<span class="bl long"></span>　答：<span class="bl"></span></div>`, a: `${f}，${ans}（${p}）` })) };
  }
  // 第幾個和幾個（習 p.24 ①、p.51 ⑦）
  const ICON = ['🐤', '🐱', '🍎', '⭐'];
  function ordinal() {
    const e = ICON[rand(0, ICON.length - 1)], k = rand(3, 8), m = rand(3, 8), fromRight = Math.random() < .5;
    const row = `<div class="row-ic">${Array(10).fill(e).join('')}</div>`;
    return { id: 'ma-ord', subject: '數學', title: '第幾個和幾個', src: '數學一上 3-2 習p.24、p.51', cols: 1, items: [
      { q: `${row}把 ${m} 個圈起來。`, a: `圈 ${m} 個` },
      { q: `${row}${fromRight ? '從右邊數起' : '從左邊數起'}，把第 ${k} 個圈起來。`, a: `${fromRight ? '從右邊' : '從左邊'}數，只圈第 ${k} 個` },
    ] };
  }
  // 10 個 10 個圈起來（習 p.74、p.89）
  function tens() {
    const items = [11, 30].map(() => { const n = rand(11, 30); return { q: `<div class="dots">${Array(n).fill('●').join('')}</div>10 個 10 個圈起來，共有 ${BOX} 個`, a: n }; });
    return { id: 'ma-tens', subject: '數學', title: '數一數有多少', src: '數學一上 8-2 習p.74、p.89', cols: 2, items };
  }
  // 時鐘：看時鐘寫幾點、畫出指針（習 p.84–90）
  function clocks() {
    const pick = [];
    while (pick.length < 4) { const h = rand(1, 12), m = Math.random() < .5 ? 0 : 30; if (!pick.some(p => p.h === h && p.m === m)) pick.push({ h, m }); }
    const say = c => c.m ? `${c.h} 點半` : `${c.h} 點`;
    const read = pick.slice(0, 3).map(c => ({ q: `${clockSvg(c)}<div>${BOX} 點${c.m ? '半' : ''}${c.m ? '' : '　'}</div>`, a: say(c), clock: true }));
    const draw = pick.slice(3).map(c => ({ q: `${clockSvg(null)}<div>畫出 ${say(c)}</div>`, a: `畫出 ${say(c)}：長針指 ${c.m ? 6 : 12}，短針${c.m ? `在 ${c.h} 和 ${c.h % 12 + 1} 中間` : `指 ${c.h}`}`, clock: true }));
    return { id: 'ma-clock', subject: '數學', title: '時鐘上是幾點？最後一個請畫出長針和短針', src: '數學一上 9-2、9-3 習p.84–85、p.90', cols: 4, items: [...read, ...draw] };
  }
  // 上午、下午（習 p.86–90）
  function ampm() {
    const pool = [['起床', '上午 7 點'], ['背書包上學', '上午 7 點半'], ['上課', '上午 10 點'], ['放學後玩球', '下午 4 點半'], ['放學後寫功課', '下午 3 點'], ['吃早餐', '上午 8 點半']];
    return { id: 'ma-ampm', subject: '數學', title: '圈出「上午」或「下午」', src: '數學一上 9-4 習p.86–87、p.90', cols: 2,
      items: take(pool, 4).map(([t, time]) => ({ q: `${esc(t)}：（上午，下午）${time.replace(/^\S+ /, '')}`, a: time })) };
  }
  // 形體（習 p.42 ④）
  function solids() {
    return { id: 'ma-solid', subject: '數學', title: '圈出正確的形體', src: '數學一上 5-1 習p.42', cols: 1, items: [
      { q: '非常容易滾來滾去：（球，長方體，圓柱）', a: '球' },
      { q: '每一個面都是平平的：（球，長方體，圓柱）', a: '長方體' },
      { q: '有彎彎的面，也有平平的面：（球，長方體，圓柱）', a: '圓柱' },
    ] };
  }

  // 空白時鐘也用同一個函式（c 是 null 時不畫指針），短針紅、長針藍
  function clockSvg(c) {
    const nums = Array.from({ length: 12 }, (_, i) => { const n = i + 1, a = n * Math.PI / 6;
      return `<text x="${(50 + 36 * Math.sin(a)).toFixed(1)}" y="${(50 - 36 * Math.cos(a) + 4.5).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700">${n}</text>`; }).join('');
    const ticks = Array.from({ length: 60 }, (_, i) => { const a = i * Math.PI / 30, r = i % 5 ? 45 : 43;
      return `<line x1="${(50 + r * Math.sin(a)).toFixed(1)}" y1="${(50 - r * Math.cos(a)).toFixed(1)}" x2="${(50 + 47 * Math.sin(a)).toFixed(1)}" y2="${(50 - 47 * Math.cos(a)).toFixed(1)}" stroke="#000" stroke-width="${i % 5 ? .6 : 1.4}"/>`; }).join('');
    let hands = '';
    if (c) {
      const hd = ((c.h % 12) + c.m / 60) * 30, md = c.m * 6;
      hands = `<line x1="50" y1="56" x2="50" y2="17" stroke="#1f6fe0" stroke-width="3" stroke-linecap="round" transform="rotate(${md} 50 50)"/>
        <line x1="50" y1="55" x2="50" y2="28" stroke="#e53935" stroke-width="4.5" stroke-linecap="round" transform="rotate(${hd} 50 50)"/>`;
    }
    return `<svg class="clk" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="#fff" stroke="#000" stroke-width="2"/>${ticks}${nums}${hands}<circle cx="50" cy="50" r="2.5"/></svg>`;
  }

  // 國語課次（no 對應 WritingBank 的 LESSONS）、數學單元
  const ZH_LESSONS = () => W().LESSONS.map(L => ({ no: L.no, title: L.title }));
  const MA_UNITS = [
    { no: 1, title: '1 10 以內的數＋8 30 以內的數（數的順序、比大小）', make: () => [sequence(3), compare(6), tens()] },
    { no: 3, title: '3 順序與多少（第幾個和幾個）', make: () => [ordinal()] },
    { no: 4, title: '4 分與合', make: () => [partWhole(4)] },
    { no: 5, title: '5 認識形狀', make: () => [solids()] },
    { no: 6, title: '6、7 10 以內的加減法（算式、文字題）', make: () => [calc(12), wordProblems(3)] },
    { no: 9, title: '9 時間（時鐘、上午下午）', make: () => [clocks(), ampm()] },
  ];

  // 產生一份考卷
  function make(o) {
    const out = [];
    if (o.zh && o.zhLessons.length) {
      const L = o.zhLessons;
      [writeChars(L, 8), radicals(L, 6), newChar(L, 4), measure(L, 4), opposite(L), sentence(L)].forEach(s => s && s.items.length && out.push(s));
    }
    if (o.ma) MA_UNITS.filter(u => o.maUnits.includes(u.no)).forEach(u => out.push(...u.make()));
    return out;
  }

  window.ReviewBank = { make, ZH_LESSONS, MA_UNITS };
})();
