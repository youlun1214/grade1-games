// 注音題庫：康軒首冊 9 課的符號、看圖單字、7 種題型產生器（孩子學校 115 學年度用康軒版）
// 課程依據見 docs/curriculum-grade1.md；要加單字就加在 WORDS 裡
(function () {
  // ===== 康軒首冊：每一課教的符號與結合韻 =====
  const LESSONS = [
    { title: '貓咪',       symbols: 'ㄅㄆㄇㄉㄧㄠ',   combos: [] },
    { title: '鵝寶寶',     symbols: 'ㄈㄏㄓㄔㄨㄚㄜ', combos: [] },
    { title: '河馬和河狸', symbols: 'ㄌㄑㄗㄩㄛㄢㄤ', combos: [] },
    { title: '笑嘻嘻',     symbols: 'ㄒㄕㄟㄡㄦ',     combos: ['ㄧㄠ', 'ㄨㄢ'] },
    { title: '翹翹板',     symbols: 'ㄋㄍㄞㄥ',       combos: ['ㄧㄚ', 'ㄧㄡ', 'ㄧㄤ'] },
    { title: '謝謝老師',   symbols: 'ㄐㄙㄝ',         combos: ['ㄧㄝ', 'ㄨㄚ', 'ㄨㄛ', 'ㄨㄥ'] },
    { title: '龜兔賽跑',   symbols: 'ㄊㄎㄣ',         combos: ['ㄧㄢ', 'ㄧㄥ', 'ㄨㄞ', 'ㄨㄟ'] },
    { title: '拔蘿蔔',     symbols: 'ㄖㄘ',           combos: ['ㄧㄛ', 'ㄨㄤ', 'ㄩㄢ', 'ㄩㄥ'] },
    { title: '動物狂歡會', symbols: '',               combos: ['ㄧㄞ', 'ㄧㄣ', 'ㄨㄣ', 'ㄩㄝ', 'ㄩㄣ'] },
  ];
  const BOSS = { title: '注音大魔王', desc: '37 個符號總複習' };

  // ===== 看圖單字（字、注音、圖）=====
  // 會依「用到的符號和結合韻」自動判斷第幾關才出現
  const WORDS = `
    貓 ㄇㄠ 🐱|米 ㄇㄧˇ 🍚|筆 ㄅㄧˇ ✏️|鼻 ㄅㄧˊ 👃|帽 ㄇㄠˋ 🧢|豹 ㄅㄠˋ 🐆|跑 ㄆㄠˇ 🏃
    馬 ㄇㄚˇ 🐴|鵝 ㄜˊ 🦢|虎 ㄏㄨˇ 🐯|豬 ㄓㄨ 🐷|茶 ㄔㄚˊ 🍵|車 ㄔㄜ 🚗
    魚 ㄩˊ 🐟|雨 ㄩˇ 🌧️|蛋 ㄉㄢˋ 🥚|狼 ㄌㄤˊ 🐺|鹿 ㄌㄨˋ 🦌|盤 ㄆㄢˊ 🍽️|帆 ㄈㄢ ⛵
    蛇 ㄕㄜˊ 🐍|書 ㄕㄨ 📖|樹 ㄕㄨˋ 🌳|手 ㄕㄡˇ ✋|耳 ㄦˇ 👂|杯 ㄅㄟ 🥤|山 ㄕㄢ ⛰️|碗 ㄨㄢˇ 🥣|船 ㄔㄨㄢˊ 🚢
    狗 ㄍㄡˇ 🐶|猴 ㄏㄡˊ 🐵|牛 ㄋㄧㄡˊ 🐮|鳥 ㄋㄧㄠˇ 🐦|羊 ㄧㄤˊ 🐑|鴨 ㄧㄚ 🦆|牙 ㄧㄚˊ 🦷|球 ㄑㄧㄡˊ ⚽|燈 ㄉㄥ 💡|鼓 ㄍㄨˇ 🥁|蝦 ㄒㄧㄚ 🦐|象 ㄒㄧㄤˋ 🐘|奶 ㄋㄞˇ 🥛
    花 ㄏㄨㄚ 🌸|雞 ㄐㄧ 🐔|鞋 ㄒㄧㄝˊ 👟|火 ㄏㄨㄛˇ 🔥|鐘 ㄓㄨㄥ ⏰|傘 ㄙㄢˇ ☂️|腳 ㄐㄧㄠˇ 🦶|蛙 ㄨㄚ 🐸
    兔 ㄊㄨˋ 🐰|糖 ㄊㄤˊ 🍬|眼 ㄧㄢˇ 👁️|星 ㄒㄧㄥ ⭐|水 ㄕㄨㄟˇ 💧|龜 ㄍㄨㄟ 🐢|錢 ㄑㄧㄢˊ 💰|門 ㄇㄣˊ 🚪
    熊 ㄒㄩㄥˊ 🐻|床 ㄔㄨㄤˊ 🛏️|肉 ㄖㄡˋ 🍖|草 ㄘㄠˇ 🌿|圓 ㄩㄢˊ ⭕
    月 ㄩㄝˋ 🌙|雲 ㄩㄣˊ ☁️|心 ㄒㄧㄣ ❤️|蚊 ㄨㄣˊ 🦟|雪 ㄒㄩㄝˇ ❄️|裙 ㄑㄩㄣˊ 👗`;

  // ===== 課文詞語（照課本抄：詞、每個字的注音）=====
  // 第幾行就是第幾課；課本的輕聲寫成「˙ㄉㄧ」，「一」照課本標（一起 ㄧˋ、一二一 ㄧ）。課本照片在 assets/注音課文內容/（不上傳）
  const TEXTS = [
    /* 1 貓咪 */   '貓咪 ㄇㄠ ㄇㄧ|咪咪咪 ㄇㄧ ㄇㄧ ㄇㄧ|嗶 ㄅㄧ|弟弟 ㄉㄧˋ ˙ㄉㄧ|跑第一 ㄆㄠˇ ㄉㄧˋ ㄧ',
    /* 2 鵝寶寶 */ '鵝媽媽 ㄜˊ ㄇㄚ ˙ㄇㄚ|哈哈哈 ㄏㄚ ㄏㄚ ㄏㄚ|好得意 ㄏㄠˇ ㄉㄜˊ ㄧˋ|孵出 ㄈㄨ ㄔㄨ|鵝寶寶 ㄜˊ ㄅㄠˇ ˙ㄅㄠ|五隻 ㄨˇ ㄓ',
    /* 3 河馬和河狸 */ '河馬 ㄏㄜˊ ㄇㄚˇ|去泡澡 ㄑㄩˋ ㄆㄠˋ ㄗㄠˇ|半路 ㄅㄢˋ ㄌㄨˋ|遇到 ㄩˋ ㄉㄠˋ|河狸 ㄏㄜˊ ㄌㄧˊ|喔 ㄛ|忙著 ㄇㄤˊ ˙ㄓㄜ|築巢 ㄓㄨˊ ㄔㄠˊ',
    /* 4 笑嘻嘻 */ '背著 ㄅㄟ ˙ㄓㄜ|書包 ㄕㄨ ㄅㄠ|手拉手 ㄕㄡˇ ㄌㄚ ㄕㄡˇ|笑嘻嘻 ㄒㄧㄠˋ ㄒㄧ ㄒㄧ|一二一 ㄧ ㄦˋ ㄧ|好歡喜 ㄏㄠˇ ㄏㄨㄢ ㄒㄧˇ',
    /* 5 翹翹板 */ '好朋友 ㄏㄠˇ ㄆㄥˊ ㄧㄡˇ|一起來玩 ㄧˋ ㄑㄧˇ ㄌㄞˊ ㄨㄢˊ|翹翹板 ㄑㄧㄠˋ ㄑㄧㄠˋ ㄅㄢˇ|上上下下 ㄕㄤˋ ㄕㄤˋ ㄒㄧㄚˋ ㄒㄧㄚˋ|高高低低 ㄍㄠ ㄍㄠ ㄉㄧ ㄉㄧ|好像 ㄏㄠˇ ㄒㄧㄤˋ|小鳥 ㄒㄧㄠˇ ㄋㄧㄠˇ|飛飛飛 ㄈㄟ ㄈㄟ ㄈㄟ',
    /* 6 謝謝老師 */ '我要送老師 ㄨㄛˇ ㄧㄠˋ ㄙㄨㄥˋ ㄌㄠˇ ㄕ|一朵 ㄧˋ ㄉㄨㄛˇ|小紅花 ㄒㄧㄠˇ ㄏㄨㄥˊ ㄏㄨㄚ|謝謝老師 ㄒㄧㄝˋ ˙ㄒㄧㄝ ㄌㄠˇ ㄕ|教我讀書 ㄐㄧㄠ ㄨㄛˇ ㄉㄨˊ ㄕㄨ|教我畫畫 ㄐㄧㄠ ㄨㄛˇ ㄏㄨㄚˋ ㄏㄨㄚˋ',
    /* 7 龜兔賽跑 */ '烏龜 ㄨ ㄍㄨㄟ|兔子 ㄊㄨˋ ˙ㄗ|來比賽 ㄌㄞˊ ㄅㄧˇ ㄙㄞˋ|看誰跑得快 ㄎㄢˋ ㄕㄟˊ ㄆㄠˇ ˙ㄉㄜ ㄎㄨㄞˋ|領先 ㄌㄧㄥˇ ㄒㄧㄢ|哈哈笑 ㄏㄚ ㄏㄚ ㄒㄧㄠˋ|樹下 ㄕㄨˋ ㄒㄧㄚˋ|睡午覺 ㄕㄨㄟˋ ㄨˇ ㄐㄧㄠˋ|落後 ㄌㄨㄛˋ ㄏㄡˋ|不氣餒 ㄅㄨˋ ㄑㄧˋ ㄋㄟˇ|跟在後面 ㄍㄣ ㄗㄞˋ ㄏㄡˋ ㄇㄧㄢˋ|追追追 ㄓㄨㄟ ㄓㄨㄟ ㄓㄨㄟ',
    /* 8 拔蘿蔔 */ '菜園裡 ㄘㄞˋ ㄩㄢˊ ㄌㄧˇ|長出 ㄓㄤˇ ㄔㄨ|大蘿蔔 ㄉㄚˋ ㄌㄨㄛˊ ˙ㄅㄛ|拔不動 ㄅㄚˊ ㄅㄨˋ ㄉㄨㄥˋ|大家 ㄉㄚˋ ㄐㄧㄚ|快快來 ㄎㄨㄞˋ ㄎㄨㄞˋ ㄌㄞˊ|大象 ㄉㄚˋ ㄒㄧㄤˋ|拉著 ㄌㄚ ˙ㄓㄜ|黃牛 ㄏㄨㄤˊ ㄋㄧㄡˊ|浣熊 ㄨㄢˇ ㄒㄩㄥˊ|嘿呦 ㄏㄟ ㄧㄛ|好熱鬧 ㄏㄠˇ ㄖㄜˋ ㄋㄠˋ|捲起袖子 ㄐㄩㄢˇ ㄑㄧˇ ㄒㄧㄡˋ ˙ㄗ|一起 ㄧˋ ㄑㄧˇ|拔蘿蔔 ㄅㄚˊ ㄌㄨㄛˊ ˙ㄅㄛ',
    /* 9 動物狂歡會 */ '山崖下 ㄕㄢ ㄧㄞˊ ㄒㄧㄚˋ|動物 ㄉㄨㄥˋ ㄨˋ|狂歡會 ㄎㄨㄤˊ ㄏㄨㄢ ㄏㄨㄟˋ|開心 ㄎㄞ ㄒㄧㄣ|來慶祝 ㄌㄞˊ ㄑㄧㄥˋ ㄓㄨˋ|小熊 ㄒㄧㄠˇ ㄒㄩㄥˊ|滾大球 ㄍㄨㄣˇ ㄉㄚˋ ㄑㄧㄡˊ|馴鹿 ㄒㄩㄣˊ ㄌㄨˋ|敲大鼓 ㄑㄧㄠ ㄉㄚˋ ㄍㄨˇ|孔雀 ㄎㄨㄥˇ ㄑㄩㄝˋ|變魔術 ㄅㄧㄢˋ ㄇㄛˊ ㄕㄨˋ|青蛙 ㄑㄧㄥ ㄨㄚ|大合唱 ㄉㄚˋ ㄏㄜˊ ㄔㄤˋ|嘓嘓嘓 ㄍㄨㄛ ㄍㄨㄛ ㄍㄨㄛ|咚咚咚 ㄉㄨㄥ ㄉㄨㄥ ㄉㄨㄥ|表演 ㄅㄧㄠˇ ㄧㄢˇ|真精彩 ㄓㄣ ㄐㄧㄥ ㄘㄞˇ',
  ];

  // ===== 符號分類 =====
  const INITIALS = 'ㄅㄆㄇㄈㄉㄊㄋㄌㄍㄎㄏㄐㄑㄒㄓㄔㄕㄖㄗㄘㄙ';   // 聲符
  const MEDIALS = 'ㄧㄨㄩ';                                     // 介符
  const FINALS = 'ㄚㄛㄜㄝㄞㄟㄠㄡㄢㄣㄤㄥㄦ';                    // 韻符
  const TONE_MARK = { 1: '', 2: 'ˊ', 3: 'ˇ', 4: 'ˋ', 5: '˙' };
  const TONE_NAME = { 1: '一聲', 2: '二聲', 3: '三聲', 4: '四聲' };
  // 長得像、容易搞混的符號
  const LOOKALIKE = {
    ㄅ: 'ㄆㄉㄌ', ㄆ: 'ㄅㄉㄊ', ㄇ: 'ㄈㄢㄋ', ㄈ: 'ㄇㄏㄎ', ㄉ: 'ㄅㄌㄊ', ㄊ: 'ㄉㄌㄆ', ㄋ: 'ㄌㄅㄇ', ㄌ: 'ㄋㄉㄅ',
    ㄍ: 'ㄎㄑㄐ', ㄎ: 'ㄍㄏㄈ', ㄏ: 'ㄎㄈㄒ', ㄐ: 'ㄑㄒㄍ', ㄑ: 'ㄐㄍㄒ', ㄒ: 'ㄐㄏㄑ', ㄓ: 'ㄔㄗㄕ', ㄔ: 'ㄓㄘㄗ',
    ㄕ: 'ㄙㄓㄖ', ㄖ: 'ㄗㄘㄕ', ㄗ: 'ㄘㄓㄖ', ㄘ: 'ㄗㄔㄖ', ㄙ: 'ㄕㄥㄓ', ㄧ: 'ㄨㄦㄩ', ㄨ: 'ㄩㄧㄦ', ㄩ: 'ㄨㄡㄧ',
    ㄚ: 'ㄜㄛㄝ', ㄛ: 'ㄜㄚㄝ', ㄜ: 'ㄛㄝㄚ', ㄝ: 'ㄜㄟㄛ', ㄞ: 'ㄟㄠㄝ', ㄟ: 'ㄞㄝㄠ', ㄠ: 'ㄡㄞㄟ', ㄡ: 'ㄠㄩㄞ',
    ㄢ: 'ㄣㄤㄥ', ㄣ: 'ㄢㄥㄤ', ㄤ: 'ㄥㄢㄣ', ㄥ: 'ㄤㄣㄢ', ㄦ: 'ㄧㄖㄨ',
  };

  // 聽起來像、孩子最常唸錯／聽錯的符號：捲舌和不捲舌、前後鼻音（ㄢㄤ、ㄣㄥ）、ㄈㄏ、ㄋㄌㄖ、ㄛㄜ、ㄧㄩ、送氣和不送氣
  const SOUNDALIKE = {
    ㄓ: 'ㄗ', ㄗ: 'ㄓ', ㄔ: 'ㄘ', ㄘ: 'ㄔ', ㄕ: 'ㄙ', ㄙ: 'ㄕ',
    ㄢ: 'ㄤ', ㄤ: 'ㄢ', ㄣ: 'ㄥ', ㄥ: 'ㄣ',
    ㄈ: 'ㄏ', ㄏ: 'ㄈ', ㄋ: 'ㄌ', ㄌ: 'ㄋㄖ', ㄖ: 'ㄌ',
    ㄛ: 'ㄜ', ㄜ: 'ㄛ', ㄧ: 'ㄩ', ㄩ: 'ㄧ',
    ㄅ: 'ㄆ', ㄆ: 'ㄅ', ㄉ: 'ㄊ', ㄊ: 'ㄉ', ㄍ: 'ㄎ', ㄎ: 'ㄍ', ㄐ: 'ㄑ', ㄑ: 'ㄐ',
  };
  // 容易搞混的聲調：二聲和三聲最常錯，其次一聲和四聲
  const TONE_CONFUSE = { 1: [4, 2], 2: [3, 1], 3: [2, 4], 4: [1, 3], 5: [1] };
  // 一個符號容易被搞混的程度：聽起來像 3、長得像 2、其他 0
  const confuseScore = (a, b) => (SOUNDALIKE[a] || '').includes(b) ? 3 : (LOOKALIKE[a] || '').includes(b) ? 2 : 0;

  // 國語裡真的有的拼法（錯誤選項不出現不存在的音，例如 ㄒㄨ、ㄩㄤ，免得孩子記錯）
  const MEDIAL_OK = { ㄧ: 'ㄚㄛㄝㄞㄠㄡㄢㄣㄤㄥ', ㄨ: 'ㄚㄛㄞㄟㄢㄣㄤㄥ', ㄩ: 'ㄝㄢㄣㄥ' };
  function validSyllable(syms) {
    const ini = INITIALS.includes(syms[0]) ? syms[0] : '', rest = ini ? syms.slice(1) : syms;
    const med = MEDIALS.includes(rest[0]) ? rest[0] : '', fin = med ? rest[1] : rest[0];
    if (rest.length > 2 || (med && rest.length === 2 && !MEDIALS.includes(rest[0]))) return false;
    if (med && fin && !MEDIAL_OK[med].includes(fin)) return false;
    if (fin === 'ㄦ' && (ini || med)) return false;
    if (ini && med === 'ㄧ' && 'ㄛㄞ'.includes(fin || '-')) return false;   // ㄧㄛ（喲）、ㄧㄞ（崖）不接聲符
    if (fin === 'ㄝ' && !med && ini) return false;
    if ('ㄐㄑㄒ'.includes(ini || '-') && !'ㄧㄩ'.includes(med || '-')) return false;
    if ('ㄓㄔㄕㄖㄗㄘㄙㄍㄎㄏ'.includes(ini || '-') && 'ㄧㄩ'.includes(med || '-')) return false;
    if ('ㄅㄆㄇㄈㄉㄊ'.includes(ini || '-') && med === 'ㄩ') return false;
    if (ini === 'ㄈ' && med === 'ㄧ') return false;
    if ('ㄅㄆㄇㄈ'.includes(ini || '-') && med === 'ㄨ' && fin) return false;
    if (fin === 'ㄛ' && !med && ini && !'ㄅㄆㄇㄈ'.includes(ini)) return false;
    if (ini && !med && !fin) return 'ㄓㄔㄕㄖㄗㄘㄙ'.includes(ini);   // 只有這幾個聲符可以單獨成音
    return true;
  }

  const symLevel = {}, comboLevel = {};
  LESSONS.forEach((l, i) => { [...l.symbols].forEach(s => symLevel[s] = i + 1); l.combos.forEach(c => comboLevel[c] = i + 1); });

  // ===== 小工具 =====
  const rand = n => Math.floor(Math.random() * n);
  const pick = arr => arr[rand(arr.length)];
  const shuffle = arr => { for (let i = arr.length - 1; i > 0; i--) { const j = rand(i + 1); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; };
  const isSym = c => INITIALS.includes(c) || MEDIALS.includes(c) || FINALS.includes(c);
  const kindOf = s => INITIALS.includes(s) ? 'I' : MEDIALS.includes(s) ? 'M' : 'F';

  // 把「ㄇㄠˋ」拆成 { syms:['ㄇ','ㄠ'], tone:4 }
  function parse(zy) {
    const syms = [...zy].filter(isSym);
    const tone = zy.includes('ˊ') ? 2 : zy.includes('ˇ') ? 3 : zy.includes('ˋ') ? 4 : zy.includes('˙') ? 5 : 1;
    return { syms, tone };
  }
  const fmt = (syms, tone) => tone === 5 ? '˙' + syms.join('') : syms.join('') + TONE_MARK[tone];

  const WORD_LIST = WORDS.trim().split(/[|\n]/).map(s => s.trim()).filter(Boolean).map(s => {
    const [w, zy, e] = s.split(/\s+/);
    const { syms, tone } = parse(zy);
    const rest = INITIALS.includes(syms[0]) ? syms.slice(1) : syms;
    const combo = rest.length === 2 ? rest.join('') : null;
    const level = Math.max(...syms.map(x => symLevel[x] || 9), combo ? (comboLevel[combo] || 9) : 1);
    return { w, zy, e, syms, tone, level };
  });

  // 課文詞語：{ w:'弟弟', zys:['ㄉㄧˋ','˙ㄉㄧ'], level:1 }
  const TEXT_LIST = TEXTS.flatMap((line, i) => line.split('|').map(s => s.trim()).filter(Boolean).map(s => {
    const [w, ...zys] = s.split(/\s+/);
    return { w, zys, level: i + 1 };
  }));
  const zyJoin = zys => zys.join(' ');
  // 這一關能出的課文詞語：70% 出這一課的，其他複習前面的課
  function pickText(L, last) {
    const all = TEXT_LIST.filter(t => t.level <= Math.min(L, 9));
    const fresh = all.filter(t => t.level === L);
    const pool = (fresh.length && Math.random() < .7) ? fresh : all;
    const noRepeat = pool.filter(t => !last || t.w !== last.word);
    return pick(noRepeat.length ? noRepeat : pool);
  }
  // 一個音的「錯誤版本」：換一個同類的符號，或換聲調；依容易搞混的程度排序（聽起來像 > 長得像 > 二三聲 > 其他）
  // 前三個是最好的干擾選項：聲調錯的最多一個、同一個位置換掉的最多兩個，題目才不會只考一種錯
  function syllableVariants(zy, L) {
    const { syms, tone } = parse(zy), learned = learnedSyms(L), cand = new Map();
    const add = (v, score, slot) => { if (!validSyllable(parse(v).syms)) return; if (v !== zy && (!cand.has(v) || cand.get(v).score < score)) cand.set(v, { v, score: score + Math.random() * .5, slot }); };
    syms.forEach((s, i) => learned.filter(x => kindOf(x) === kindOf(s) && x !== s)
      .forEach(d => { const c = [...syms]; c[i] = d; add(fmt(c, tone), confuseScore(s, d), i); }));
    [1, 2, 3, 4, 5].filter(t => t !== tone).forEach(t => add(fmt(syms, t), (TONE_CONFUSE[tone] || []).indexOf(t) === 0 ? 2.5 : (TONE_CONFUSE[tone] || []).includes(t) ? 1 : 0, 'tone'));
    const sorted = [...cand.values()].sort((a, b) => b.score - a.score);
    const top = [], per = {};
    sorted.forEach(c => { if (top.length < 3 && (per[c.slot] || 0) < (c.slot === 'tone' ? 1 : 2)) { top.push(c); per[c.slot] = (per[c.slot] || 0) + 1; } });
    return [...top, ...sorted.filter(c => !top.includes(c))].map(c => c.v);
  }

  function learnedSyms(L) { return LESSONS.slice(0, Math.min(L, 9)).flatMap(l => [...l.symbols]); }
  function newSyms(L) { return L <= 9 ? [...LESSONS[L - 1].symbols] : []; }
  function usableWords(L) { return WORD_LIST.filter(w => w.level <= Math.min(L, 9)); }

  // ===== 課文裡的每一個字：出題的主角（一個字只取第一次出現的課）=====
  // { w:'鵝', zy:'ㄜˊ', syms, tone, level:2, word:'鵝媽媽', lesson:true }
  const LESSON_CHARS = (() => {
    const seen = new Set(), out = [];
    TEXT_LIST.forEach(t => [...t.w].forEach((ch, i) => {
      const zy = t.zys[i], k = ch + zy;
      if (seen.has(k)) return;
      seen.add(k);
      const pw = WORD_LIST.find(x => x.w === ch);
      out.push(Object.assign({ w: ch, zy, level: t.level, word: t.w, lesson: true, e: pw ? pw.e : '' }, parse(zy)));
    }));
    return out;
  })();
  // 課文的詞（聽音找詞用）
  const LESSON_WORDS = TEXT_LIST.map(t => ({ w: t.w, zys: t.zys, syms: [...t.zys.join('')].filter(isSym), level: t.level }));
  // 唸題目時說「鵝媽媽的鵝」，孩子才知道是課文裡哪一個字
  const say = w => (w.word && w.word.length > 1) ? `${w.word}的${w.w}` : w.w;
  // 課文的詞加上課本的注音（不用字典猜破音字和輕聲）
  const wordZy = t => window.Zhuyin && Zhuyin.ruby ? [...t.w].map((c, i) => Zhuyin.ruby(c, t.zys[i])).join('') : t.w;

  // 選一個單字：60% 考這一課的新字，其他複習前面學過的
  const hasIcon = w => !!(window.Icons && window.Icons.has(w.w));
  // 選項排序：有圖示的排前面（同樣有沒有圖示的再隨機），讓四個選項盡量都是圖示
  const iconFirst = arr => arr.sort((a, b) => hasIcon(b) - hasIcon(a));

  // 選一個字：以課文為主——60% 這一課的字、25% 前面幾課的字、15% 有圖的複習單字
  function pickWord(L, last, filter = () => true) {
    const lim = Math.min(L, 9);
    const lesson = LESSON_CHARS.filter(w => w.level <= lim && filter(w));
    const fresh = L <= 9 ? lesson.filter(w => w.level === L) : [];
    const pics = usableWords(L).filter(filter);
    const r = Math.random();
    const pool = (r < .6 && fresh.length) ? fresh : (r < .85 && lesson.length) ? lesson : pics.length ? pics : lesson;
    const noRepeat = pool.filter(w => !last || w.w !== last.word);
    return pick(noRepeat.length ? noRepeat : pool);
  }

  // 從 pool 挑干擾選項：先挑長得像的，再隨機補
  function distract(answer, pool, n = 3) {
    const out = [];
    const like = shuffle([...new Set([...(SOUNDALIKE[answer] || ''), ...(LOOKALIKE[answer] || '')])].filter(s => pool.includes(s)))
      .sort((a, b) => confuseScore(answer, b) - confuseScore(answer, a));
    like.forEach(s => { if (out.length < n && s !== answer && !out.includes(s)) out.push(s); });
    shuffle([...pool]).forEach(s => { if (out.length < n && s !== answer && !out.includes(s)) out.push(s); });
    return out;
  }

  // 圖示：有 ChatGPT 畫的圖示就用（shared/icons.js），沒有就用 emoji 暫代
  const icon = (w, cls) => (window.Icons ? window.Icons.html(w.w, w.e, cls) : `<span class="ic ic-emoji">${w.e}</span>`);
  // 題目裡要考的字：不加注音（class no-zy），不然注音會直接告訴答案
  const target = w => `<span class="no-zy">${w.w}</span>`;
  // 課文的字：有圖就放圖，再放課文的詞（要考的字畫底線）；沒有圖就只放詞
  const ctx = w => `<div class="zq-text no-zy">${[...w.word].map(c => c === w.w ? `<u>${c}</u>` : c).join('')}</div>`;
  const pic = w => w.lesson ? (hasIcon(w) ? `<div class="zq-pic">${icon(w, 'big')}</div>` : '') + ctx(w)
                            : `<div class="zq-pic">${icon(w, 'big')}</div><div class="zq-word no-zy">${w.w}</div>`;
  const big = s => `<div class="zq-zy">${s}</div>`;
  const prompt = s => `<div class="zq-prompt">${s}</div>`;

  // ===== 9 種題型 =====
  const TYPES = {
    // 8. 課文詞語：看（聽）課文裡的詞，選出正確的注音
    text(L, last) {
      const t = pickText(L, last);
      const wrong = new Set();
      for (let k = 0; k < 20 && wrong.size < 3; k++) {
        const i = rand(t.zys.length), c = [...t.zys];
        c[i] = pick(syllableVariants(t.zys[i], L).slice(0, 3));
        if (zyJoin(c) !== zyJoin(t.zys)) wrong.add(zyJoin(c));
      }
      const choices = shuffle([zyJoin(t.zys), ...wrong]).map(z => ({ html: `<span class="zq-multi">${z}</span>`, value: z }));
      return { word: t.w, html: prompt('課文裡的詞，注音是哪一個？') + `<div class="zq-text no-zy">${t.w}</div>`,
               speech: `${t.w}，${t.w}的注音是哪一個？`, choices, ans: zyJoin(t.zys), answerText: zyJoin(t.zys) };
    },
    // 9. 課文詞語填空：詞裡面少了一個字的注音
    textblank(L, last) {
      const t = pickText(L, last);
      const i = rand(t.zys.length), ans = t.zys[i];
      const shown = t.zys.map((z, j) => j === i ? '<span class="zq-blank">？</span>' : z).join(' ');
      const choices = shuffle([ans, ...syllableVariants(ans, L).slice(0, 3)]);
      return { word: t.w, html: prompt('這個詞少了哪一個注音？') + `<div class="zq-text no-zy">${t.w}</div>` + big(shown),
               speech: `${t.w}，${t.w}少了哪一個注音？`, choices, ans, answerText: ans };
    },
    // 1. 找一找：看符號，聽四個課文的詞，找出有這個音的那一個
    //    選項只放國字、不標注音（標了注音就變成找符號，等於直接給答案）；唸題目時會一個一個唸選項，唸到的那個會發亮
    hunt(L, last) {
      const words = LESSON_WORDS.filter(t => t.level <= Math.min(L, 9));
      const fresh = newSyms(L);
      // 能出題的符號：至少 1 個字有、3 個字沒有
      const ok = learnedSyms(L).filter(s => words.some(w => w.syms.includes(s)) && words.filter(w => !w.syms.includes(s)).length >= 3);
      const okFresh = ok.filter(s => fresh.includes(s));
      let target = pick(okFresh.length && Math.random() < .7 ? okFresh : ok);
      if (last && target === last.word && ok.length > 1) target = pick(ok.filter(s => s !== last.word));
      const w = pick(words.filter(x => x.syms.includes(target)));
      // 干擾選項優先挑「有長得像的符號」的字，比較需要仔細聽
      const like = [...(SOUNDALIKE[target] || ''), ...(LOOKALIKE[target] || '')];
      const without = shuffle(words.filter(x => !x.syms.includes(target)));
      const score = x => (x.syms.some(s => like.includes(s)) ? 2 : 0) + (x.level === L ? 1 : 0);   // 發音相近優先，其次這一課的詞
      without.sort((a, b) => score(b) - score(a));
      const picks = shuffle([w, ...without.slice(0, 3)]);
      // 圖下面附小字，語音沒聲音時大人也能唸給孩子聽
      const choices = picks.map(x => ({ html: `<span class="zq-hw no-zy">${x.w}</span>`, value: x.w }));
      return { word: target, html: prompt('聽一聽，哪一個詞有這個音？') + big(target),
               speech: '聽一聽，哪一個詞有這個音？', choiceSpeech: picks.map(x => x.w),
               choices, ans: w.w, answerText: `${w.w}（${w.zys.join(' ')}）` };
    },
    // 2. 看圖找第一個音（聲符）
    first(L, last) {
      const w = pickWord(L, last, w => INITIALS.includes(w.syms[0]));
      const initials = learnedSyms(L).filter(s => INITIALS.includes(s));
      const choices = shuffle([w.syms[0], ...distract(w.syms[0], initials)]);
      return { word: w.w, html: prompt(`「${target(w)}」的第一個音是？`) + pic(w), speech: `${say(w)}，第一個音是哪一個？`,
               choices, ans: w.syms[0], answerText: w.syms[0] };
    },
    // 3. 看圖選注音
    pic2zy(L, last) {
      const w = pickWord(L, last);
      const choices = shuffle([w.zy, ...syllableVariants(w.zy, L).slice(0, 3)]);
      return { word: w.w, html: prompt(`「${target(w)}」的注音是？`) + pic(w), speech: `${say(w)}，注音是哪一個？`,
               choices, ans: w.zy, answerText: w.zy };
    },
    // 4. 看注音選圖
    zy2pic(L, last) {
      const w = pickWord(L, last, hasIcon);
      const others = iconFirst(shuffle(usableWords(L).filter(x => x.w !== w.w && x.e !== w.e))).slice(0, 3);
      const choices = shuffle([w, ...others]).map(x => ({ html: icon(x), value: x.w }));
      return { word: w.w, html: prompt('拼一拼，這是什麼？') + big(w.zy), speech: '看注音，拼一拼，這是什麼？',
               choices, ans: w.w, answerText: `${w.e} ${w.w}` };
    },
    // 5. 缺了哪個符號
    missing(L, last) {
      const w = pickWord(L, last, w => w.syms.length >= 2);
      const i = rand(w.syms.length), s = w.syms[i];
      const shown = w.syms.map((x, j) => j === i ? '<span class="zq-blank">？</span>' : x);
      const same = learnedSyms(L).filter(x => kindOf(x) === kindOf(s));
      const choices = shuffle([s, ...distract(s, same.length >= 4 ? same : learnedSyms(L))]);
      const toneMark = w.tone === 5 ? '' : TONE_MARK[w.tone];
      return { word: w.w, html: prompt(`「${target(w)}」少了哪一個？`) + pic(w) + big((w.tone === 5 ? '˙' : '') + shown.join('') + toneMark),
               speech: `${say(w)}，少了哪一個符號？`, choices, ans: s, answerText: s };
    },
    // 6. 第幾聲
    tone(L, last) {
      const w = pickWord(L, last, w => w.tone <= 4 && !'一不'.includes(w.w));   // 一、不會變調，不考第幾聲
      const choices = [1, 2, 3, 4].map(t => ({ html: `<span class="zq-tone">${t === 1 ? 'ˉ' : TONE_MARK[t]}</span>${TONE_NAME[t]}`, value: t }));
      return { word: w.w, html: prompt(`「${target(w)}」是第幾聲？`) + pic(w) + big(w.syms.join('')), speech: `${say(w)}，是第幾聲？`,
               choices, ans: w.tone, answerText: TONE_NAME[w.tone] };
    },
    // 7. 拼拼看（三拼音）
    spell(L, last) {
      const w = pickWord(L, last, w => w.syms.length === 3 && hasIcon(w));
      const others = iconFirst(shuffle(usableWords(L).filter(x => x.w !== w.w && x.e !== w.e))).slice(0, 3);
      const choices = shuffle([w, ...others]).map(x => ({ html: icon(x), value: x.w }));
      const parts = w.syms.join(' ＋ ') + (w.tone > 1 && w.tone < 5 ? ` ＋ ${TONE_MARK[w.tone]}` : '');
      return { word: w.w, html: prompt('三個符號拼起來，是什麼？') + big(parts), speech: '三個符號拼起來，是什麼？',
               choices, ans: w.w, answerText: `${w.e} ${w.w}` };
    },
  };

  // ===== 每關的題型比重（數字越大越常出現）=====
  function weightsFor(L) {
    const w = baseWeights(L);
    // 這一課（或前面的課）有抄課文詞語，就加進來一起出
    if (TEXT_LIST.some(t => t.level <= Math.min(L, 9))) Object.assign(w, { text: L === 1 ? 3 : 2, textblank: L === 1 ? 1 : 2 });
    return w;
  }
  function baseWeights(L) {
    // 看注音選圖、三拼音只能用有圖的字（課文的字大多沒有圖），比重放低
    if (L === 1) return { hunt: 3, first: 2, pic2zy: 3, zy2pic: 1, tone: 1 };
    if (L <= 3) return { hunt: 3, first: 2, pic2zy: 3, zy2pic: 1, tone: 2, missing: 1 };
    if (L === 4) return { hunt: 2, first: 2, pic2zy: 3, zy2pic: 1, tone: 2, missing: 2 };
    if (L <= 6) return { hunt: 2, first: 2, pic2zy: 3, zy2pic: 1, tone: 2, missing: 2, spell: 1 };
    if (L <= 9) return { hunt: 2, first: 1, pic2zy: 3, zy2pic: 1, tone: 3, missing: 3, spell: 1 };
    return { hunt: 2, first: 1, pic2zy: 2, zy2pic: 1, tone: 2, missing: 2, spell: 1 };
  }

  function question(L, last) {
    const w = weightsFor(L);
    const bag = Object.entries(w).flatMap(([t, n]) => Array(n).fill(t));
    let t = pick(bag);
    if (last && t === last.type && Math.random() < .6) t = pick(bag);   // 少一點連續同題型
    let q;
    try { q = TYPES[t](L, last); } catch (e) { q = null; }
    if (!q) { t = 'text'; q = TYPES.text(L, last); }   // 這一關湊不出這種題（例如沒有三拼音的圖），改出課文詞語
    q.type = t;
    // 提示文字裡剛好有要考的字（例如考「跑第一」，提示「哪一個」的「一」），那個字也不標注音，才不會洩漏答案
    const hans = [...new Set([...String(q.word || '')].filter(c => /[一-鿿]/.test(c)))];
    if (hans.length) {
      const re = new RegExp(`[${hans.join('')}]`, 'g');
      q.html = q.html.replace(/>([^<]+)</g, (m, txt) => '>' + txt.replace(re, c => `<span class="no-zy">${c}</span>`) + '<');
    }
    return q;
  }

  function levels() {
    return [...LESSONS.map(l => ({ title: l.title, desc: l.symbols || l.combos.join(' ') })), BOSS];
  }

  // ===== 答錯小提示：比對孩子選的和正確答案差在哪一個符號 =====
  const ROLL = 'ㄓㄔㄕ';   // 要捲舌的
  // 舉例用的字：找一個有這個符號、有圖的看圖單字，例如 ㄤ →「狼」
  const exampleOf = s => { const w = WORD_LIST.find(x => x.syms.includes(s) && hasIcon(x)) || WORD_LIST.find(x => x.syms.includes(s)); return w ? `「${w.w}」的${s}` : s; };
  function wrongTip(q, chosen) {
    if (chosen && typeof chosen === 'object') chosen = chosen.value;
    if (typeof chosen !== 'string' || typeof q.ans !== 'string' || !q.ans || chosen === q.ans) return '';
    const A = q.ans.split(' '), C = chosen.split(' ');
    if (A.length !== C.length) return '';
    for (let i = 0; i < A.length; i++) {
      if (A[i] === C[i]) continue;
      const a = parse(A[i]), c = parse(C[i]);
      if (a.syms.join('') === c.syms.join('') && a.tone !== c.tone) return a.tone <= 4 ? `注意聲調，是${TONE_NAME[a.tone]}喔` : '注意，是輕聲喔';
      if (a.syms.length !== c.syms.length) return '';
      const k = a.syms.findIndex((x, j) => x !== c.syms[j]);
      const x = a.syms[k], y = c.syms[k];
      if (a.syms.some((s, j) => j !== k && s !== c.syms[j])) return '';
      if (ROLL.includes(x) !== ROLL.includes(y) && (SOUNDALIKE[x] || '').includes(y)) return ROLL.includes(x) ? `${x}要捲舌，${y}不捲舌` : `${x}不捲舌，${y}要捲舌`;
      if ((SOUNDALIKE[x] || '').includes(y)) return `${x}和${y}聽起來很像，這裡是${exampleOf(x)}`;
      if ((LOOKALIKE[x] || '').includes(y)) return `${x}和${y}長得很像，看清楚喔`;
      return '';
    }
    return '';
  }

  window.ZhuyinBank = { LESSONS, WORD_LIST, TEXT_LIST, LESSON_CHARS, question, levels, parse, TYPES, wrongTip };
})();
