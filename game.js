/* Kensei Adventure · The Lost Kingdom · v0.10.0
   Worlds 1-9 (World 6 Future City, World 7 Royal Kingdom, World 8 Rainbow Sky: secret island, World 9 Ocean Deep: bonus island). World 1: Emerald Forest. Questions come from PintarKu (read only). */
{
window.__kwBoot = 1; // v0.8.5: tells the update safeguard in index.html that this file started
const THREE_URL = 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
const PK_SOURCES = ['https://niesyaputri.github.io/pintarku/', './pk/'];
const STORE = 'kensei.v2';
const VERSION = '0.10.0'; // update this, sw.js CACHE and the ?v= in index.html on every release
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const R = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const cap = (s) => { s = String(s); return s.charAt(0).toUpperCase() + s.slice(1); };
const hex = (n) => '#' + n.toString(16).padStart(6, '0');
const rp = (n) => 'Rp' + Number(n).toLocaleString('id-ID');

/* ================= profiles & state ================= */
let DB = { cur: null, lang: 'id', profiles: {} };
try { const v = JSON.parse(localStorage.getItem(STORE) || 'null'); if (v && v.profiles) DB = v; } catch (e) { /* storage off */ }
const freshWorld2 = () => ({ stars: {}, f: { intro: false, shellsQ: 0, shells: [], sail: false, code: false, boss: false, secrets: [], monsters: {} } });
const freshWorld3 = () => ({ stars: {}, f: { intro: false, coresQ: 0, cores: [], door: false, path: false, boss: false, secrets: [], monsters: {} } });
const freshWorld4 = () => ({ stars: {}, f: { intro: false, pengQ: 0, peng: [], door: false, path: false, boss: false, secrets: [], monsters: {} } });
const freshWorld5 = () => ({ stars: {}, f: { intro: false, tabQ: 0, tabs: [], door: false, path: false, boss: false, secrets: [], monsters: {} } });
const freshWorld6 = () => ({ stars: {}, f: { intro: false, bitQ: 0, bits: [], door: false, path: false, boss: false, secrets: [], monsters: {} } });
const freshWorld7 = () => ({ stars: {}, f: { intro: false, starQ: 0, crowns: [], door: false, path: false, boss: false, secrets: [], monsters: {} } });
const freshWorld9 = () => ({ stars: {}, f: { intro: false, seen: false, shellQ: 0, shells: [], door: false, path: false, boss: false, secrets: [], monsters: {}, book: [] } });
const freshWorld8 = () => ({ stars: {}, f: { intro: false, seen: false, bookQ: 0, books: [], door: false, path: false, boss: false, secrets: [], monsters: {} } });
const freshWorld = () => ({ stars: {}, f: { prologue: false, gemsQ: 0, gems: [], chicksQ: 0, chicks: [], bridge: false, path: false, code: false, boss: false, secrets: [], monsters: {} } });
const newProfile = () => ({ id: 'p' + Date.now().toString(36), name: '', hero: 0, girl: false, charge: 0, skin: null, hair: null, shirt: null, hat: 'default', pet: 'cat', level: 1, coins: 0, xp: 0, crystals: 0, best: 0,
  inv: { hint: 2, f50: 1, shield: 1 }, owned: { hats: [], pets: ['cat'] }, mastery: { hitung: [0, 0], kata: [0, 0], alam: [0, 0], logika: [0, 0] }, review: [], w: freshWorld(), w2: freshWorld2(), w3: freshWorld3(), w4: freshWorld4(), w5: freshWorld5(), w6: freshWorld6(), w7: freshWorld7(), w8: freshWorld8(), w9: freshWorld9(), petXp: 0, daily: null, streak: { last: '', count: 0 }, badges: [], earned: 0 });
function migrate(p) { if (p.girl === undefined && p.hero !== undefined) p.girl = p.hero === 1 || p.hero === 5; const d = newProfile(); for (const k of Object.keys(d)) if (p[k] === undefined) p[k] = d[k]; [['w', freshWorld], ['w2', freshWorld2], ['w3', freshWorld3], ['w4', freshWorld4], ['w5', freshWorld5], ['w6', freshWorld6], ['w7', freshWorld7], ['w8', freshWorld8], ['w9', freshWorld9]].forEach(([k, fn]) => { const d0 = fn(); if (!p[k] || typeof p[k] !== 'object') p[k] = d0; else { if (!p[k].stars) p[k].stars = {}; p[k].f = Object.assign(d0.f, p[k].f || {}); } }); return p; } // v0.9.0: also fills flags a newer version adds
Object.values(DB.profiles).forEach(migrate);
let S = (DB.cur && DB.profiles[DB.cur]) ? DB.profiles[DB.cur] : newProfile();
const X = (a, b) => (DB.lang === 'en' ? b : a);
let savedT = 0;
function save() {
  if (S.name) { DB.profiles[S.id] = S; DB.cur = S.id; }
  try { localStorage.setItem(STORE, JSON.stringify(DB)); } catch (e) { /* storage off */ }
  if (typeof active !== 'undefined' && active && Date.now() - savedT > 4000) { savedT = Date.now(); const el = document.getElementById('saved'); if (el) { el.classList.add('on'); setTimeout(() => el.classList.remove('on'), 1300); } }
}
const W = () => S.w, F = () => S.w.f, W2 = () => S.w2, F2 = () => S.w2.f, W3 = () => S.w3, F3 = () => S.w3.f, W4 = () => S.w4, F4 = () => S.w4.f, W5 = () => S.w5, F5 = () => S.w5.f, W6 = () => S.w6, F6 = () => S.w6.f, W7 = () => S.w7, F7 = () => S.w7.f, W8 = () => S.w8, F8 = () => S.w8.f, W9 = () => S.w9, F9 = () => S.w9.f;
const WORLD = () => (P.z > 1050 ? 9 : P.z > 750 ? 8 : P.z < -450 ? 6 : P.z > 450 ? 7 : P.z < -200 ? 5 : P.z > 200 ? 4 : P.x < -150 ? 2 : P.x > 250 ? 3 : 1);
const IN = (x) => x > 150 && x < 250;
let combo = 0, shieldOn = false;

/* ================= heroes ================= */
const HEROES = [
  { name: 'Kai', role: ['Penjelajah', 'Explorer'], skin: 0xe8b48a, hair: 0x5a3a28, shirt: 0x3caa6e, pants: 0x3d4f6b, acc: 0xc89b5a, hat: 'explorer', g: { skin: 0xf1c9a5, hair: 0x3b2a20, shirt: 0xf2994a, pants: 0x6b4f36, acc: 0xc89b5a } },
  { name: 'Luna', role: ['Penyihir Bulan', 'Moon Mage'], skin: 0xc98d64, hair: 0x222630, shirt: 0x4f6bd8, pants: 0x2f3a7a, acc: 0xffe08a, hat: 'mage', g: { skin: 0xf1c9a5, hair: 0xdfe2f7, shirt: 0x7b62d8, pants: 0x4b3f8a, acc: 0xffe08a } },
  { name: 'Blaze', role: ['Ninja', 'Ninja'], skin: 0xc98d64, hair: 0x222630, shirt: 0x30364a, pants: 0x23262f, acc: 0xff9a4a, hat: 'ninja', g: { skin: 0xf1c9a5, hair: 0x2b2429, shirt: 0x7a3a5e, pants: 0x2a2430, acc: 0xff8fb1 } },
  { name: 'Nova', role: ['Pilot Bintang', 'Star Pilot'], skin: 0xa86b4c, hair: 0x2b2429, shirt: 0xf2f5fa, pants: 0x7fa8de, acc: 0x4fa3ff, hat: 'helmet', g: { skin: 0xe8b48a, hair: 0x5a3a28, shirt: 0xf2f5fa, pants: 0xd66ba0, acc: 0x4fa3ff } },
  { name: 'Arka', role: ['Ksatria', 'Knight'], skin: 0xe6b287, hair: 0x8a5a34, shirt: 0xbdc8d9, pants: 0x5a6b85, acc: 0x3f6fd8, hat: 'knight', g: { skin: 0xf6d2b0, hair: 0xd9b46a, shirt: 0xbdc8d9, pants: 0x5a6b85, acc: 0xd66ba0 } },
  { name: 'Zara', role: ['Pemanah Hutan', 'Ranger'], skin: 0xe6b287, hair: 0x5a3a28, shirt: 0x2f7f5a, pants: 0x6b4f36, acc: 0x9ad66b, hat: 'hood', g: { skin: 0xd9a07a, hair: 0x3b2a20, shirt: 0x2f7f5a, pants: 0x6b4f36, acc: 0x9ad66b } }
];
/* one special ability per hero; charges with 3 first-try answers, used in duels */
const ABIL = [
  { k: 'compass', n: ['Kompas Ajaib', 'Magic Compass'], d: ['Menghapus 2 pilihan yang salah.', 'Removes 2 wrong options.'], ic: '🧭', needQ: true },
  { k: 'moon', n: ['Sinar Bulan', 'Moonlight'], d: ['Memulihkan 2 energi.', 'Restores 2 energy.'], ic: '🌙' },
  { k: 'shadow', n: ['Langkah Bayangan', 'Shadow Step'], d: ['Ganti soal dengan soal baru, combo tetap aman.', 'Swap for a new question; your combo stays safe.'], ic: '💨', needQ: true },
  { k: 'rocket', n: ['Roket Bintang', 'Star Rocket'], d: ['Serangan berikutnya 3× lebih kuat.', 'Your next hit is 3× stronger.'], ic: '🚀' },
  { k: 'shield', n: ['Perisai Cahaya', 'Light Shield'], d: ['2 jawaban salah berikutnya tidak mengurangi energi.', 'Your next 2 wrong answers cost no energy.'], ic: '🛡️' },
  { k: 'twin', n: ['Panah Kembar', 'Twin Arrows'], d: ['2 soal berikutnya: serangan +1 dan koin 2×.', 'Next 2 questions: +1 damage and 2× coins.'], ic: '🏹' }
];
const CHARGE_MAX = 3;
const abil = () => ABIL[S.hero] || ABIL[0];
const chargeHTML = () => { const c = Math.min(CHARGE_MAX, S.charge || 0); const a = abil(); return `<div class="abar ${c >= CHARGE_MAX ? 'ready' : ''}" title="${esc(X(a.d[0], a.d[1]))}"><span class="aic">${a.ic}</span><span class="an">${esc(X(a.n[0], a.n[1]))}</span><span class="dots">${Array.from({ length: CHARGE_MAX }, (_, i) => `<i class="${i < c ? 'on' : ''}"></i>`).join('')}</span></div>`; };
const SKINS = [0xf6d2b0, 0xe8b48a, 0xc98d64, 0x8d5a3b];
const HAIRS = [0x2b2429, 0x5a3a28, 0x8a5a34, 0xd9b46a, 0xdfe2f7, 0xc0563a];
const SHIRTS = [0x3caa6e, 0x4f86e8, 0xf2994a, 0xd66ba0, 0x7b62d8, 0x30364a, 0xf2f5fa];
const HATS = { cap: [['Topi Bisbol', 'Baseball Cap'], 60], flower: [['Mahkota Bunga', 'Flower Crown'], 90], wizard: [['Topi Penyihir', 'Wizard Hat'], 120], phones: [['Headphone', 'Headphones'], 150], crown: [['Mahkota Raja', 'Royal Crown'], 300] };
const HAT_SPECIAL = { sun: [['Mahkota Matahari', 'Sun Crown'], 0], holo: [['Kacamata Hologram', 'Hologram Glasses'], 0], hero: [['Mahkota Pahlawan', 'Hero Crown'], 0], rainbow: [['Lingkaran Pelangi', 'Rainbow Halo'], 0], bubble: [['Helm Gelembung', 'Bubble Helmet'], 0] };
const hatName = (k) => nm((HATS[k] || HAT_SPECIAL[k] || [['?', '?']])[0]);
const nm = (a) => X(a[0], a[1]);
const PETS = { cat: [['Kucing Oren', 'Orange Cat'], 0], dog: [['Anjing', 'Puppy'], 0], bird: [['Burung', 'Bird'], 0], chick: [['Anak Ayam', 'Chick'], 100], rabbit: [['Kelinci', 'Bunny'], 150], fox: [['Rubah Kecil', 'Little Fox'], 250], panda: [['Panda', 'Panda'], 300], dragon: [['Naga Kecil', 'Baby Dragon'], 400] };
const PET_SPECIAL = { cloud: [['Awan Kecil', 'Little Cloud'], 0], turtle: [['Tukik', 'Baby Turtle'], 0] };
const STARTER = ['cat', 'dog', 'bird'];
const petLevel = () => ((S.petXp || 0) >= 900 ? 3 : (S.petXp || 0) >= 300 ? 2 : 1);
const EVO = { turtle: [['Tukik', 'Baby Turtle'], ['Penyu Muda', 'Young Turtle'], ['Penyu Karang', 'Reef Turtle']], cloud: [['Awan Kecil', 'Little Cloud'], ['Awan Pelangi', 'Rainbow Cloud'], ['Awan Bintang', 'Star Cloud']], cat: [['Kucing Oren', 'Orange Cat'], ['Singa Muda', 'Young Lion'], ['Singa Bintang', 'Star Lion']], dog: [['Anjing', 'Puppy'], ['Serigala Muda', 'Young Wolf'], ['Serigala Bulan', 'Moon Wolf']], bird: [['Burung', 'Bird'], ['Elang', 'Eagle'], ['Phoenix', 'Phoenix']], chick: [['Anak Ayam', 'Chick'], ['Ayam Jago', 'Rooster'], ['Ayam Emas', 'Golden Rooster']], rabbit: [['Kelinci', 'Bunny'], ['Kelinci Salju', 'Snow Bunny'], ['Kelinci Bulan', 'Moon Bunny']], fox: [['Rubah Kecil', 'Little Fox'], ['Rubah Api', 'Fire Fox'], ['Rubah Bintang', 'Star Fox']], panda: [['Panda', 'Panda'], ['Panda Kungfu', 'Kung Fu Panda'], ['Panda Emas', 'Golden Panda']], dragon: [['Naga Kecil', 'Baby Dragon'], ['Naga Muda', 'Young Dragon'], ['Naga Langit', 'Sky Dragon']] };
const petName = () => nm((EVO[S.pet] || EVO.cat)[petLevel() - 1]);
const ITEMS = { hint: [['Petunjuk', 'Hint'], 15, ['Hapus 1 pilihan salah', 'Remove 1 wrong option']], f50: [['50 : 50', '50 : 50'], 25, ['Hapus 2 pilihan salah', 'Remove 2 wrong options']], shield: [['Perisai', 'Shield'], 35, ['Combo aman saat salah sekali', 'Keeps your combo once']] };
function heroSpec() { const h = HEROES[S.hero]; const b = S.girl && h.g ? h.g : h; return { skin: S.skin ?? b.skin, hair: S.hair ?? b.hair, shirt: S.shirt ?? b.shirt, pants: b.pants, acc: b.acc, hat: S.hat === 'default' ? h.hat : S.hat, girl: !!S.girl }; }

/* ================= question engine (PintarKu) ================= */
function loadScript(src) {
  return new Promise((res, rej) => {
    const s = document.createElement('script'); s.src = src; let done = false;
    const t = setTimeout(() => { if (!done) { done = true; s.remove(); rej(new Error('timeout')); } }, 6000);
    s.onload = () => { if (!done) { done = true; clearTimeout(t); res(); } };
    s.onerror = () => { if (!done) { done = true; clearTimeout(t); s.remove(); rej(new Error('blocked')); } };
    document.head.appendChild(s);
  });
}
async function loadPintarKu() {
  for (const base of PK_SOURCES) {
    try {
      delete window.PK_LATIH; delete window.PK_CONTENT; delete window.PK_GAMES;
      await Promise.all(['latih.js', 'content.js', 'games.js'].map((f) => loadScript(base + f)));
      if (window.PK_LATIH && window.PK_CONTENT && window.PK_GAMES) return base;
    } catch (e) { /* next source */ }
  }
  return null;
}
let PK = null;
const used = new Set();
const gradePair = () => ({ 0: [1, 2, 3], 1: [4, 5], 2: [5, 6], 3: [6, 7] }[S.level] || [4, 5]);
const grade = () => pick(gradePair());
const JURUS = {
  hitung: { n: ['Hitung', 'Count'], d: ['Matematika', 'Math'], c: '#ffd9a8' },
  kata: { n: ['Kata', 'Words'], d: ['Bahasa', 'Language'], c: '#cfe3ff' },
  alam: { n: ['Alam', 'Nature'], d: ['IPAS & Umum', 'Science'], c: '#c9f2d9' },
  logika: { n: ['Logika', 'Logic'], d: ['TPA', 'Aptitude'], c: '#e3d7ff' }
};
const CATNAME = { mtk: ['Matematika', 'Math'], tka: ['TKA', 'TKA'], tpa: ['TPA · Asah Otak', 'Aptitude'], pu: ['Pengetahuan Umum', 'General knowledge'], bindo: ['Bahasa Indonesia', 'Indonesian'], eng: ['English', 'English'], ipas: ['IPAS', 'Science'] };
const CAT2J = { mtk: 'hitung', tka: 'hitung', bindo: 'kata', eng: 'kata', ipas: 'alam', pu: 'alam', tpa: 'logika' };
const TIPS = {
  mtk: ['Hitung pelan-pelan dan cek lagi setiap langkahnya.', 'Count slowly and check each step.'],
  tka: ['Baca soalnya sekali lagi dan tandai angka pentingnya.', 'Read again and mark the key numbers.'],
  tpa: ['Cari polanya dulu: apa yang berubah dan apa yang tetap?', 'Find the pattern: what changes, what stays?'],
  pu: ['Ingat-ingat lagi pelajaran IPAS dan buku yang pernah kamu baca.', 'Think back to science lessons and books.'],
  bindo: ['Perhatikan kata kuncinya, lalu baca lagi pilihannya.', 'Look for the key word, then reread the options.'],
  eng: ['Say the word slowly and think of each letter.', 'Say the word slowly and think of each letter.'],
  ipas: ['Bayangkan benda atau kejadiannya di dunia nyata.', 'Picture it in real life.']
};
function normGen(r, cat) {
  if (!r || !r.q) return null;
  let q = r.q, opts, ans;
  if (r.kind === 'pgk' && Array.isArray(r.items)) {
    const ok = r.items.filter((i) => i.ok), no = r.items.filter((i) => !i.ok);
    if (!ok.length || !no.length) return null;
    const right = pick(ok); opts = shuffle([right.t, ...no.slice(0, 3).map((i) => i.t)]); ans = opts.indexOf(right.t);
    q = q.replace(/SEMUA\s*/i, '').replace(/^Pilih/, 'Pilih satu');
  } else if (r.kind === 'bs' && Array.isArray(r.rows)) {
    const row = pick(r.rows); q = `Benar atau salah?\n${row.t}`; opts = ['Benar', 'Salah']; ans = row.ok ? 0 : 1;
  } else {
    if (!Array.isArray(r.options) || r.answer == null) return null;
    opts = r.options.map(String); ans = opts.indexOf(String(r.answer)); if (ans < 0) return null;
  }
  return { cat, q, vis: r.visual || '', opts, ans, html: !!r.optHtml, hint: r.hint || '', exp: r.explain || '' };
}
function triple(cat, q, a, wrongs, exp, vis) { const opts = shuffle([a, ...wrongs.slice(0, 3)].map(String)); return { cat, q, vis: vis || '', opts, ans: opts.indexOf(String(a)), html: false, hint: '', exp: exp || '' }; }
// Pemula (kelas 1-3) question pools, all from PintarKu grade 1-3 material
function makersPemula(kind) {
  const C = window.PK_CONTENT, G = window.PK_GAMES;
  const topic = (id, cat, re) => () => { const s = C.SUBJECTS.find((x) => x.id === id); const g = pick([1, 2, 3]); let ts = s && s.grades[g]; if (ts && re) { const f = ts.filter((t) => !re.test(t.name || t.title || '')); if (f.length) ts = f; } return ts && ts.length ? normGen(pick(ts).gen(), cat) : null; };
  const list = []; const add = (w, f) => { for (let i = 0; i < w; i++) list.push(f); };
  const H = () => {
    add(5, topic('mtk', 'mtk'));
    if (C.quickMath) add(2, () => { const r = C.quickMath(pick([1, 2, 3])); if (!r) return null; const ans = Number(r.answer); let o = (r.options || []).map(Number).filter((v) => v >= 0); for (let d = 1; o.length < 4 && d < 9; d++) for (const v of [ans + d, ans - d]) if (v >= 0 && o.length < 4 && !o.includes(v)) o.push(v); if (!o.includes(ans)) o[0] = ans; return normGen({ q: `${r.q} = …`, answer: ans, options: shuffle(o), explain: r.explain || `${r.q} = ${ans}` }, 'mtk'); });
  };
  const K = () => {
    add(2, topic('bindo', 'bindo')); add(2, topic('eng', 'eng'));
    if (G.SPELL && G.SPELL.length) add(1, () => { const r = pick(G.SPELL); return triple('eng', 'Tulisan yang benar untuk gambar ini adalah …', r[1], r[2], `${r[0]} = ${r[1]}`, r[0]); });
    if (G.EMOJI && G.EMOJI.length) add(1, () => { const r = pick(G.EMOJI); return triple('bindo', 'Tebak kata dari gambar ini:', r[1], r[2], `${r[0]} = ${r[1]}`, r[0]); });
    if (G.ANTONYM && G.ANTONYM.id) add(1, () => { const arr = G.ANTONYM.id; const r = pick(arr); return triple('bindo', `Lawan kata "${r[0]}" adalah …`, r[1], shuffle(arr.filter((x) => x !== r && x[1] !== r[1])).slice(0, 3).map((x) => x[1]), `${r[0]} lawan katanya ${r[1]}.`); });
  };
  const tr1 = (cats) => (G.TRIVIA || []).filter((r) => (r[1] || 1) <= 1 && (!cats || cats.includes(r[0])));
  const A = () => {
    add(3, topic('ipas', 'ipas'));
    const t = tr1(); if (t.length) add(2, () => { const r = pick(t); return triple('pu', r[2], r[3], r[4], r[5]); });
    if (G.FACTS && G.FACTS.length) add(1, () => { const r = pick(G.FACTS); return { cat: 'pu', q: `Benar atau salah?\n${r[0]}`, vis: '', opts: ['Benar', 'Salah'], ans: r[1] ? 0 : 1, html: false, hint: '', exp: r[2] }; });
    if (G.MORE && G.MORE.length) add(1, () => { const r = pick(G.MORE); return { cat: 'pu', q: r[0], vis: '', opts: [r[1], r[2]], ans: r[3], html: false, hint: '', exp: r[4] }; });
  };
  const pola = () => {
    const step = pick([1, 2, 5, 10]); const down = Math.random() < 0.3; const n = 4;
    const start = down ? step * (n + 2 + R(0, 5)) : R(0, 10);
    const seq = []; for (let i = 0; i < n + 1; i++) seq.push(down ? start - i * step : start + i * step);
    const ans = seq[n]; const w = new Set(); for (const d of [step, -step, 1, -1, 2 * step, 10]) { const v = ans + d; if (v >= 0 && v !== ans) w.add(v); }
    return triple('tpa', `Lengkapi polanya:\n${seq.slice(0, n).join(', ')}, …`, ans, shuffle([...w]).slice(0, 3), `Setiap angka ${down ? 'dikurangi' : 'ditambah'} ${step}, jadi jawabannya ${ans}.`);
  };
  const Lg = () => {
    if (G.ODD && G.ODD.length) add(3, () => { const r = pick(G.ODD); return { cat: 'tpa', q: 'Mana yang berbeda dari yang lain?', vis: '', opts: r[0].map(String), ans: r[1], html: false, hint: '', exp: r[2] }; });
    if (G.KELOMPOK && G.KELOMPOK.length) add(1, () => { const r = pick(G.KELOMPOK); const it = pick(r[2]); const opts = r[1].map(String); return { cat: 'tpa', q: `${r[0]}\nMasuk kelompok mana: ${it[0]}?`, vis: '', opts, ans: it[1], html: false, hint: '', exp: `${it[0]} masuk kelompok ${opts[it[1]]}.` }; });
    add(3, pola);
  };
  const Si = () => { if (G.WHO && G.WHO.length) add(4, () => { const r = pick(G.WHO); return triple('pu', `Siapakah aku?\n• ${r[3].join('\n• ')}`, r[1], r[4], `Jawabannya ${r[1]} ${r[2]}.`); }); };
  const Sj = () => { const t = tr1(['indonesia', 'dunia']); if (t.length) add(4, () => { const r = pick(t); return triple('pu', r[2], r[3], r[4], r[5]); }); Si(); };
  if (kind === 'hitung') H(); else if (kind === 'kata') K(); else if (kind === 'alam') A(); else if (kind === 'logika') Lg();
  else if (kind === 'sejarah') { Sj(); A(); }
  else if (kind === 'sains') { const t = tr1(['hewan', 'tubuh', 'sains']); if (t.length) add(4, () => { const r = pick(t); return triple('pu', r[2], r[3], r[4], r[5]); }); add(3, topic('ipas', 'ipas')); }
  else if (kind === 'angkasa') { const t = tr1(['angkasa']); if (t.length) add(5, () => { const r = pick(t); return triple('pu', r[2], r[3], r[4], r[5]); }); else A(); }
  else if (kind === 'nusantara') { Sj(); if (G.PETA && G.PETA.length) add(3, () => { const r = pick(G.PETA); const nm2 = G.ISLANDS; return triple('pu', r[0], nm2[r[1]], shuffle(Object.keys(nm2).filter((k) => k !== r[1])).slice(0, 3).map((k) => nm2[k]), r[2]); }); }
  else if (kind === 'siapa') { Si(); A(); }
  else if (kind === 'hard') { H(); Lg(); }
  else {
    const acc = (j) => { const [c, t] = S.mastery[j]; return t < 5 ? 0.6 : c / t; };
    const reps = (j) => Math.round(1 + (1 - acc(j)) * 2);
    for (let i = 0; i < reps('hitung'); i++) H(); for (let i = 0; i < reps('kata'); i++) K(); for (let i = 0; i < reps('alam'); i++) A(); for (let i = 0; i < reps('logika'); i++) Lg();
  }
  return list;
}
function makers(kind) {
  if (S.level === 0) return makersPemula(kind);
  const LT = window.PK_LATIH, C = window.PK_CONTENT, G = window.PK_GAMES;
  const gc = Math.min(6, grade());
  const topic = (id, cat) => () => { const s = C.SUBJECTS.find((x) => x.id === id); const ts = s && s.grades[gc]; return ts && ts.length ? normGen(pick(ts).gen(), cat) : null; };
  const list = []; const add = (w, f) => { for (let i = 0; i < w; i++) list.push(f); };
  const H = () => { add(4, topic('mtk', 'mtk')); add(4, () => normGen(pick(LT.MAT).gen(gc), 'tka')); };
  const K = () => {
    add(2, topic('bindo', 'bindo')); add(2, topic('eng', 'eng'));
    add(1, () => { const r = pick(G.PERIBAHASA); return triple('bindo', `Lengkapi peribahasa ini:\n"${r[0]}"`, r[1], r[2], `Artinya: ${r[3]}`); });
    add(1, () => { const r = pick(G.SPELL2); return triple('eng', `Ejaan bahasa Inggris yang benar untuk "${r[3]}" adalah …`, r[1], r[2], `${r[1]} artinya ${r[3]}.`, r[0]); });
    add(1, () => { const l = Math.random() < 0.7 ? 'id' : 'en'; const arr = G.ANTONYM[l]; const r = pick(arr); return triple(l === 'id' ? 'bindo' : 'eng', `Lawan kata "${r[0]}" adalah …`, r[1], shuffle(arr.filter((x) => x !== r)).slice(0, 3).map((x) => x[1]), `${r[0]} lawan katanya ${r[1]}.`); });
    add(1, () => { const r = pick(G.EMOJI); return triple('bindo', 'Tebak kata dari gambar ini:', r[1], r[2], `${r[0]} = ${r[1]}`, r[0]); });
  };
  const A = () => {
    add(2, topic('ipas', 'ipas')); add(4, () => { const r = pick(G.TRIVIA); return triple('pu', r[2], r[3], r[4], r[5]); });
    add(1, () => { const r = pick(G.WHO); return triple('pu', `Siapakah aku?\n• ${r[3].join('\n• ')}`, r[1], r[4], `Jawabannya ${r[1]} ${r[2]}.`); });
    add(1, () => { const r = pick(G.FACTS); return { cat: 'pu', q: `Benar atau salah?\n${r[0]}`, vis: '', opts: ['Benar', 'Salah'], ans: r[1] ? 0 : 1, html: false, hint: '', exp: r[2] }; });
    add(1, () => { const r = pick(G.MORE); return { cat: 'pu', q: r[0], vis: '', opts: [r[1], r[2]], ans: r[3], html: false, hint: '', exp: r[4] }; });
    add(1, () => { const r = pick(G.PETA); const nm = G.ISLANDS; return triple('pu', r[0], nm[r[1]], shuffle(Object.keys(nm).filter((k) => k !== r[1])).slice(0, 3).map((k) => nm[k]), r[2]); });
  };
  const Lg = () => { add(5, () => normGen(pick(LT.AO).gen(gc), 'tpa')); add(1, () => { const r = pick(G.ODD); return { cat: 'tpa', q: 'Mana yang berbeda dari yang lain?', vis: '', opts: r[0].map(String), ans: r[1], html: false, hint: '', exp: r[2] }; }); };
  // Ancient Ruins: history & geography, and "who am I" riddles, read from PintarKu by category (no fixed counts)
  const Sj = () => {
    const lv = Math.min(2, S.level); const cats = ['indonesia', 'dunia'];
    const tr = G.TRIVIA.filter((r) => cats.includes(r[0])); const trL = tr.filter((r) => (r[1] || 1) <= lv);
    if (tr.length) add(5, () => { const r = pick(trL.length ? trL : tr); return triple('pu', r[2], r[3], r[4], r[5]); });
    const wh = G.WHO.filter((r) => ['tempat', 'indonesia'].includes(r[0]));
    if (wh.length) add(2, () => { const r = pick(wh); return triple('pu', `Siapakah aku?\n• ${r[3].join('\n• ')}`, r[1], r[4], `Jawabannya ${r[1]} ${r[2]}.`); });
    if (G.PETA && G.PETA.length) add(2, () => { const r = pick(G.PETA); const nm2 = G.ISLANDS; return triple('pu', r[0], nm2[r[1]], shuffle(Object.keys(nm2).filter((k) => k !== r[1])).slice(0, 3).map((k) => nm2[k]), r[2]); });
  };
  const Si = () => { if (G.WHO && G.WHO.length) add(6, () => { const r = pick(G.WHO); return triple('pu', `Siapakah aku?\n• ${r[3].join('\n• ')}`, r[1], r[4], `Jawabannya ${r[1]} ${r[2]}.`); }); };
  if (kind === 'hitung') H(); else if (kind === 'kata') K(); else if (kind === 'alam') A(); else if (kind === 'logika') Lg();
  else if (kind === 'sejarah') { Sj(); if (!list.length) A(); }
  else if (kind === 'sains' || kind === 'angkasa') { const lv = Math.min(2, S.level); const cats = kind === 'sains' ? ['hewan', 'tubuh', 'sains'] : ['angkasa']; const tr = G.TRIVIA.filter((r) => cats.includes(r[0])); const trL = tr.filter((r) => (r[1] || 1) <= lv); if (tr.length) add(kind === 'sains' ? 5 : 6, () => { const r = pick(trL.length ? trL : tr); return triple('pu', r[2], r[3], r[4], r[5]); }); if (kind === 'sains') add(2, topic('ipas', 'ipas')); if (!list.length) A(); }
  else if (kind === 'nusantara') { Sj(); if (!list.length) A(); }
  else if (kind === 'siapa') { Si(); if (!list.length) A(); }
  else if (kind === 'hard') { add(3, () => normGen(pick(LT.AO).gen(gc), 'tpa')); add(3, () => normGen(pick(LT.MAT).gen(gc), 'tka')); add(1, topic('mtk', 'mtk')); }
  else {
    // adaptive: weaker skills appear more often
    const acc = (j) => { const [c, t] = S.mastery[j]; return t < 5 ? 0.6 : c / t; };
    const reps = (j) => Math.round(1 + (1 - acc(j)) * 2);
    for (let i = 0; i < reps('hitung'); i++) H(); for (let i = 0; i < reps('kata'); i++) K(); for (let i = 0; i < reps('alam'); i++) A(); for (let i = 0; i < reps('logika'); i++) Lg();
  }
  return list;
}
const FALLBACK = [
  { cat: 'mtk', q: 'Berapa hasil 48 : 6 + 7?', vis: '', opts: ['15', '14', '13', '16'], ans: 0, html: false, hint: 'Bagi dulu, baru tambah.', exp: '48 : 6 = 8, lalu 8 + 7 = 15.' },
  { cat: 'pu', q: 'Planet yang paling dekat dengan Matahari adalah …', vis: '', opts: ['Venus', 'Merkurius', 'Mars', 'Bumi'], ans: 1, html: false, hint: '', exp: 'Merkurius adalah planet terdekat dari Matahari.' },
  { cat: 'tpa', q: 'Lengkapi pola: 3, 6, 12, 24, …', vis: '', opts: ['30', '36', '48', '42'], ans: 2, html: false, hint: '', exp: 'Setiap angka dikali 2: 24 × 2 = 48.' },
  { cat: 'bindo', q: 'Kata baku yang benar adalah …', vis: '', opts: ['praktek', 'praktik', 'praktis', 'prakteik'], ans: 1, html: false, hint: '', exp: 'Bentuk baku menurut KBBI adalah praktik.' }
];
function getQ(kind = 'any') {
  if (!PK) return Object.assign({}, pick(FALLBACK));
  const ms = makers(kind);
  for (let i = 0; i < 30; i++) {
    let q = null; try { q = pick(ms)(); } catch (e) { q = null; }
    if (!q || q.ans < 0 || q.opts.length < 2 || new Set(q.opts).size !== q.opts.length) continue;
    if (used.has(q.q) && i < 24) continue;
    used.add(q.q); return q;
  }
  return Object.assign({}, pick(FALLBACK));
}
function readingSet() {
  if (!PK) return null;
  if (S.level === 0) {
    const C = window.PK_CONTENT; const s = C.SUBJECTS.find((x) => x.id === 'bindo'); const qs = [];
    const ts = [1, 2, 3].flatMap((g) => (s && s.grades[g]) || []).filter((t) => /cerita|bacaan|dongeng|membaca/i.test(t.name || t.title || ''));
    for (let i = 0; i < 20 && qs.length < 5 && ts.length; i++) { let r = null; try { r = normGen(pick(ts).gen(), 'bindo'); } catch (e) { r = null; } if (r && r.ans >= 0 && new Set(r.opts).size === r.opts.length && !qs.some((x) => x.q === r.q)) qs.push(r); }
    return qs.length ? { title: X('Cerita Pendek', 'Short Stories'), text: '', qs } : null;
  }
  const LT = window.PK_LATIH; const g = Math.min(6, grade());
  const pool = LT.TEKS.filter((t) => (t.lv || 4) <= g + 1); const tx = pick(pool.length ? pool : LT.TEKS);
  let qs = []; try { qs = LT.teksQs(tx).map((r) => normGen(r, 'bindo')).filter(Boolean); } catch (e) { qs = []; }
  if (!qs.length) return null;
  return { title: tx.judul, text: tx.teks, qs: qs.slice(0, 5) };
}

/* ================= reward bookkeeping ================= */
const levelOf = (xp) => Math.floor(Math.sqrt(xp / 60)) + 1;
const xpFor = (lv) => 60 * (lv - 1) * (lv - 1);
function gain(coins, xp) {
  const before = levelOf(S.xp); S.coins += coins; S.xp += xp; if (coins > 0) S.earned = (S.earned || 0) + coins; const pl = petLevel(); S.petXp = (S.petXp || 0) + Math.round(xp / 2); if (petLevel() > pl) setTimeout(() => { flash(); toast(X(`Evolusi! Peliharaanmu menjadi ${petName()}!`, `Evolution! Your pet became ${petName()}!`)); makePet(); checkBadges(); }, 700);
  if (levelOf(S.xp) > before) setTimeout(() => toast(X(`Naik level! Sekarang Level ${levelOf(S.xp)}`, `Level up! Now level ${levelOf(S.xp)}`)), 400);
}
function noteAnswer(q, firstOk) {
  const j = CAT2J[q.cat] || 'alam'; const m = S.mastery[j]; m[1]++; if (firstOk) m[0]++;
  if (firstOk && (S.charge || 0) < CHARGE_MAX) { S.charge = (S.charge || 0) + 1; if (S.charge === CHARGE_MAX) setTimeout(() => toast(X(`${abil().ic} ${abil().n[0]} siap dipakai saat duel!`, `${abil().ic} ${abil().n[1]} is ready for your next duel!`)), 300); }
  if (firstOk) { combo++; S.best = Math.max(S.best, combo); dailyHit('correct'); dailyMax('combo', combo); } else if (shieldOn) { shieldOn = false; toast(X('Perisai menjaga combo-mu!', 'Your shield kept the combo!')); } else combo = 0;
  if (firstOk) S.review = S.review.filter((r) => r.q !== q.q);
  else if (q.opts && q.opts.length && !S.review.some((r) => r.q === q.q)) { S.review.push(q); if (S.review.length > 60) S.review.shift(); }
}
const STAR_STAGES = ['c1', 'c2', 'c3', 'm1', 'm2', 'm3', 'bridge', 'path', 'code', 'market', 'read', 'kilat', 'school'];
const starsTotal = () => STAR_STAGES.reduce((a, k) => a + (W().stars[k] || 0), 0);
const stagesDone = () => STAR_STAGES.filter((k) => W().stars[k]).length;
const BOSS_STARS = 20;
const STAR2 = ['p_c1', 'p_c2', 'p_c3', 'p_m1', 'p_m2', 'p_m3', 'p_coord', 'p_cargo', 'p_sail', 'p_peta', 'p_read', 'p_code', 'p_market'];
const stars2Total = () => STAR2.reduce((a, k) => a + (W2().stars[k] || 0), 0);
const stages2Done = () => STAR2.filter((k) => W2().stars[k]).length;
const STAR3 = ['c_c1', 'c_c2', 'c_m1', 'c_m2', 'c_m3', 'c_pattern', 'c_cart', 'c_scale', 'c_door', 'c_logic', 'c_path', 'c_read', 'c_mirror'];
const stars3Total = () => STAR3.reduce((a, k) => a + (W3().stars[k] || 0), 0);
const stages3Done = () => STAR3.filter((k) => W3().stars[k]).length;
const STAR4 = ['f_c1', 'f_c2', 'f_m1', 'f_m2', 'f_m3', 'f_thermo', 'f_time', 'f_measure', 'f_market', 'f_read', 'f_science', 'f_path', 'f_code'];
const stars4Total = () => STAR4.reduce((a, k) => a + (W4().stars[k] || 0), 0);
const stages4Done = () => STAR4.filter((k) => W4().stars[k]).length;
const STAR5 = ['r_c1', 'r_c2', 'r_m1', 'r_m2', 'r_m3', 'r_market', 'r_roman', 'r_read', 'r_trivia', 'r_who', 'r_geo', 'r_path', 'r_code'];
const stars5Total = () => STAR5.reduce((a, k) => a + (W5().stars[k] || 0), 0);
const stages5Done = () => STAR5.filter((k) => W5().stars[k]).length;
const STAR6 = ['n_c1', 'n_c2', 'n_m1', 'n_m2', 'n_m3', 'n_volt', 'n_code', 'n_lab', 'n_drone', 'n_orion', 'n_graph', 'n_path', 'n_door'];
const stars6Total = () => STAR6.reduce((a, k) => a + (W6().stars[k] || 0), 0);
const stages6Done = () => STAR6.filter((k) => W6().stars[k]).length;
const STAR7 = ['k_c1', 'k_c2', 'k_m1', 'k_m2', 'k_m3', 'k_word', 'k_frac', 'k_pepatah', 'k_money', 'k_map', 'k_mirror', 'k_path', 'k_door'];
const stars7Total = () => STAR7.reduce((a, k) => a + (W7().stars[k] || 0), 0);
const stages7Done = () => STAR7.filter((k) => W7().stars[k]).length;
const STAR8 = ['s_c1', 's_c2', 's_m1', 's_m2', 's_m3', 's_rain', 's_post', 's_spell', 's_weather', 's_star', 's_shelf', 's_path', 's_door'];
const stars8Total = () => STAR8.reduce((a, k) => a + (W8().stars[k] || 0), 0);
const stages8Done = () => STAR8.filter((k) => W8().stars[k]).length;
const STAR9 = ['o_c1', 'o_c2', 'o_m1', 'o_m2', 'o_m3', 'o_turtle', 'o_shell', 'o_bubble', 'o_chain', 'o_coral', 'o_map', 'o_path', 'o_door'];
const stars9Total = () => STAR9.reduce((a, k) => a + (W9().stars[k] || 0), 0);
const stages9Done = () => STAR9.filter((k) => W9().stars[k]).length;
const curStars = () => (WORLD() === 9 ? stars9Total() : WORLD() === 8 ? stars8Total() : WORLD() === 7 ? stars7Total() : WORLD() === 6 ? stars6Total() : WORLD() === 5 ? stars5Total() : WORLD() === 2 ? stars2Total() : WORLD() === 3 ? stars3Total() : WORLD() === 4 ? stars4Total() : starsTotal());
function setStars(id, st) { const w = id.startsWith('o_') ? S.w9 : id.startsWith('s_') ? S.w8 : id.startsWith('n_') ? S.w6 : id.startsWith('k_') ? S.w7 : id.startsWith('p_') ? S.w2 : id.startsWith('c_') ? S.w3 : id.startsWith('f_') ? S.w4 : id.startsWith('r_') ? S.w5 : S.w; const first = !w.stars[id]; if (st > 0) sfx('star'); w.stars[id] = Math.max(w.stars[id] || 0, st); dailyHit('stage'); save(); checkBadges(); }
const starStr = (n) => '★'.repeat(n) + '☆'.repeat(3 - n);
const ratioStars = (ok, n) => { const r = ok / n; return r >= 0.999 ? 3 : r >= 0.79 ? 2 : r >= 0.59 ? 1 : 0; };

/* ================= 3D ================= */
let THREE, scene, camera, renderer, hemi, sun, world = false, active = false, modal = null;
let boxGeo, player, pet;
const mats = new Map();
const P = { x: 0, z: 23, y: 0, vy: 0, ground: true, safe: { x: 0, z: 23 }, rot: Math.PI, plat: null };
const cam = { yaw: 0, dist: 17, target: null };
const areas = [], waters = [], plats = [], colliders = [], targets = [], markers = [], doors = [], anims = [], occl = [];
let seed = 11; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
function mat(c, o = {}, keep = false) {
  const k = c + JSON.stringify(o) + keep;
  if (!mats.has(k)) { const m = new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.85 }, o)); m.userData.base = new THREE.Color(c); m.userData.keep = keep; mats.set(k, m); }
  return mats.get(k);
}
function box(par, x, y, z, w, h, d, c, shadow = true, o, keep) { const m = new THREE.Mesh(boxGeo, mat(c, o, keep)); m.position.set(x, y, z); m.scale.set(w, h, d); m.castShadow = shadow; m.receiveShadow = true; par.add(m); return m; }
function grp(x, y, z, par = scene) { const g = new THREE.Group(); g.position.set(x, y, z); par.add(g); return g; }
function gem(par, x, y, z, s, c, keep = true) { const m = new THREE.Mesh(new THREE.OctahedronGeometry(s, 0), mat(c, { roughness: 0.35, metalness: 0.1, emissive: c, emissiveIntensity: 0.3 }, keep)); m.position.set(x, y, z); m.scale.set(0.7, 1.4, 0.7); m.castShadow = true; par.add(m); return m; }
function sprite(text, bg = '#ffcb59', fg = '#14324a', size = 1.1) {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  g.fillStyle = '#14324a'; g.beginPath(); g.arc(64, 64, 58, 0, 7); g.fill(); g.fillStyle = bg; g.beginPath(); g.arc(64, 64, 50, 0, 7); g.fill();
  g.fillStyle = fg; g.font = `900 ${String(text).length > 2 ? 44 : 60}px system-ui, -apple-system, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 64, 68);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthTest: false })); sp.scale.set(size, size, 1); sp.renderOrder = 5; return sp;
}
const area = (x0, x1, z0, z1, tag) => areas.push({ x0, x1, z0, z1, tag, on: true });
function plat(x, z, w, d, h, top, side, extra = {}) {
  const p = Object.assign({ x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2, h, on: true }, extra); plats.push(p);
  p.mesh = grp(x, 0, z); box(p.mesh, 0, h / 2 - 0.05, 0, w, h + 0.1, d, side); box(p.mesh, 0, h - 0.06, 0, w + 0.02, 0.14, d + 0.02, top, false);
  return p;
}
const solid = (x0, x1, z0, z1, h = 99) => colliders.push({ rect: true, x0, x1, z0, z1, h });
const circ = (x, z, r, h = 99) => colliders.push({ x, z, r, h });

function tree(x, z, s = 1, base = 0) { const g = grp(x, base, z); occl.push(g); g.scale.setScalar(s); box(g, 0, 1.5, 0, 0.75, 3, 0.75, 0x8c6348); box(g, 0, 3.1, 0, 2.8, 1.6, 2.8, 0x3f9a62); box(g, 0.3, 4.2, -0.1, 2.2, 1.2, 2.2, 0x52b878); box(g, -0.3, 4.95, 0.1, 1.3, 0.8, 1.3, 0x7dcd88); circ(x, z, 0.7 * s, base + 3); }
function pine(x, z, s = 1, base = 0) { const g = grp(x, base, z); occl.push(g); g.scale.setScalar(s); box(g, 0, 1, 0, 0.6, 2, 0.6, 0x7a5338); box(g, 0, 2.3, 0, 2.6, 1, 2.6, 0x2f8a58); box(g, 0, 3.2, 0, 1.9, 0.9, 1.9, 0x3ea067); box(g, 0, 4, 0, 1.1, 0.8, 1.1, 0x55b878); circ(x, z, 0.6 * s, base + 3); }
function rock(x, z, s, c = 0x8e9aa6) { const g = grp(x, 0, z); box(g, 0, s * 0.42, 0, s * 1.3, s * 0.84, s, c); box(g, -s * 0.3, s * 0.75, s * 0.05, s * 0.7, s * 0.5, s * 0.7, c); circ(x, z, s * 0.55); }
function flowers(x, z, c) { for (let j = 0; j < 3; j++) { const dx = (rnd() - 0.5) * 1.2, dz = (rnd() - 0.5) * 1.2; box(scene, x + dx, 0.18, z + dz, 0.07, 0.34, 0.07, 0x428b57, false); box(scene, x + dx, 0.38, z + dz, 0.25, 0.18, 0.25, c, false); } }
function path(x, z, w, d, c = 0xeedcaa) { box(scene, x, 0.03, z, w, 0.06, d, c, false); }
function house(x, z, w, d, wall, roof, doorSide = 'n') {
  const g = grp(x, 0, z); occl.push(g); box(g, 0, 1.6, 0, w, 3.2, d, wall); box(g, 0, 3.45, 0, w + 0.6, 0.5, d + 0.6, roof); box(g, 0, 4.0, 0, w - 0.6, 0.6, d - 0.8, roof); box(g, 0, 4.5, 0, w - 2, 0.5, d - 2.2, roof);
  const dz = doorSide === 'n' ? -d / 2 - 0.02 : d / 2 + 0.02; box(g, 0, 1.05, dz, 1.3, 2.1, 0.1, 0x7a5338, false); box(g, 0.4, 1.05, dz + (doorSide === 'n' ? -0.04 : 0.04), 0.12, 0.12, 0.06, 0xffd978, false);
  for (const xx of [-w / 2 + 1.2, w / 2 - 1.2]) box(g, xx, 1.9, dz, 0.9, 0.8, 0.1, 0xbfe6ff, false, { emissive: 0xbfe6ff, emissiveIntensity: 0.15 });
  solid(x - w / 2, x + w / 2, z - d / 2, z + d / 2);
  return g;
}

/* ----- characters & creatures ----- */
function character(c, kind = 'hero') {
  const g = new THREE.Group();
  const l = grp(-0.28, 0.65, 0, g), r = grp(0.28, 0.65, 0, g);
  for (const leg of [l, r]) { box(leg, 0, -0.25, 0, 0.48, 0.76, 0.52, c.pants); box(leg, 0, -0.6, 0.12, 0.5, 0.24, 0.74, 0x253b4a); }
  box(g, 0, 1.13, 0, 1.05, 0.94, 0.65, c.shirt);
  const la = grp(-0.74, 1.48, 0, g), ra = grp(0.74, 1.48, 0, g);
  for (const a of [la, ra]) { box(a, 0, -0.24, 0, 0.36, 0.5, 0.45, c.shirt); box(a, 0, -0.61, 0, 0.33, 0.29, 0.39, c.skin); }
  box(g, 0, 2.01, 0, 1.01, 0.87, 0.82, c.skin);
  box(g, 0, 2.42, -0.04, 1.08, 0.25, 0.9, c.hair); box(g, -0.45, 2.22, -0.26, 0.18, 0.36, 0.49, c.hair); box(g, 0.45, 2.22, -0.26, 0.18, 0.36, 0.49, c.hair);
  for (const x of [-0.22, 0.22]) { box(g, x, 2.08, 0.419, 0.1, 0.13, 0.025, 0x29394a, false); box(g, x, 2.11, 0.435, 0.03, 0.035, 0.012, 0xffffff, false); }
  box(g, 0, 1.86, 0.423, 0.2, 0.045, 0.03, 0x935a49, false);
  if (c.girl) {
    box(g, 0, 1.92, -0.4, 1.06, 1.05, 0.16, c.hair); for (const x of [-0.53, 0.53]) box(g, x, 1.98, -0.08, 0.12, 0.82, 0.62, c.hair);
    box(g, 0, 0.62, 0, 1.15, 0.34, 0.74, c.pants);
    for (const x of [-0.34, 0.34]) box(g, x, 1.96, 0.418, 0.16, 0.07, 0.02, 0xff9eb5, false);
    box(g, 0.36, 2.5, 0.36, 0.2, 0.14, 0.12, 0xff8fb1, false);
  }
  const h = c.hat;
  if (h === 'explorer') { box(g, 0, 2.58, 0, 1.5, 0.08, 1.4, c.acc); box(g, 0, 2.76, -0.05, 1.05, 0.32, 0.95, c.acc); box(g, 0, 2.63, 0, 1.07, 0.08, 0.97, 0x6b4a2a); box(g, 0, 1.2, -0.48, 0.8, 0.75, 0.32, 0xd9a85e); }
  if (h === 'mage' || h === 'wizard') { const col = h === 'mage' ? c.shirt : 0x5a49b0; box(g, 0, 2.6, 0, 1.3, 0.12, 1.2, col); box(g, 0, 2.85, 0, 0.85, 0.4, 0.8, col); box(g, 0, 3.15, -0.05, 0.45, 0.35, 0.45, col); box(g, 0, 3.4, -0.1, 0.2, 0.2, 0.2, 0xffd978); if (h === 'mage') { box(g, 0, 1.25, 0.34, 0.25, 0.25, 0.05, c.acc, false); box(g, 0, 1.1, -0.42, 1.1, 1.2, 0.1, 0x5a49b0); } }
  if (h === 'ninja') { box(g, 0, 2.32, 0.02, 1.05, 0.13, 0.86, c.acc); box(g, 0.45, 2.3, -0.5, 0.12, 0.12, 0.5, c.acc); box(g, 0, 1.82, 0.42, 1.0, 0.3, 0.04, c.shirt, false); box(g, 0.3, 1.5, -0.42, 0.12, 1.2, 0.08, 0x9aa5b5); }
  if (h === 'helmet') { box(g, 0, 2.1, 0, 1.22, 1.08, 1.0, 0xe8eef6); box(g, 0, 2.1, 0.46, 0.9, 0.55, 0.12, c.acc, false, { emissive: c.acc, emissiveIntensity: 0.25 }); box(g, 0, 1.2, 0.34, 0.3, 0.3, 0.04, c.acc, false); box(g, 0, 1.15, -0.45, 0.7, 0.8, 0.28, 0xb9c6d8); }
  if (h === 'knight') { box(g, 0, 2.5, 0, 1.12, 0.32, 0.94, 0xc9d3e2); box(g, 0, 2.74, 0, 0.18, 0.28, 0.7, c.acc); box(g, 0, 1.0, -0.42, 1.15, 1.5, 0.08, c.acc); box(g, 0.95, 1.1, 0.1, 0.12, 0.9, 0.7, 0xc9d3e2); }
  if (h === 'hood') { box(g, 0, 2.45, -0.05, 1.12, 0.35, 0.95, c.shirt); box(g, 0, 2.15, -0.45, 1.1, 0.7, 0.12, c.shirt); box(g, 0.3, 1.45, -0.45, 0.28, 1.0, 0.28, 0x7a5338); box(g, 0.3, 2.0, -0.45, 0.3, 0.12, 0.3, c.acc); }
  if (h === 'cap') { box(g, 0, 2.58, -0.02, 1.1, 0.28, 0.94, 0x3f7fe0); box(g, 0, 2.48, 0.6, 0.9, 0.08, 0.5, 0x3f7fe0); }
  if (h === 'flower') { box(g, 0, 2.56, 0, 1.12, 0.12, 0.94, 0x52b878); for (const [x, z, col] of [[-0.4, 0.4, 0xffb3c7], [0, 0.45, 0xffffff], [0.4, 0.4, 0xffe08a], [-0.5, 0, 0xffe08a], [0.5, 0, 0xffb3c7]]) box(g, x, 2.66, z, 0.2, 0.18, 0.2, col); }
  if (h === 'phones') { box(g, 0, 2.6, 0, 1.2, 0.12, 0.2, 0x30364a); for (const x of [-0.58, 0.58]) box(g, x, 2.1, 0, 0.18, 0.45, 0.45, 0xff9a4a); }
  if (h === 'holo') { box(g, 0, 2.08, 0.47, 1.06, 0.26, 0.08, 0x4fc3f7, false, { transparent: true, opacity: 0.75, emissive: 0x4fc3f7, emissiveIntensity: 0.9 }, true); for (const x of [-0.56, 0.56]) box(g, x, 2.08, 0.1, 0.08, 0.12, 0.75, 0xc9d3e2); box(g, 0, 2.6, 0, 1.0, 0.08, 0.8, 0xc9d3e2); }
  if (h === 'hero') { box(g, 0, 2.62, 0, 1.12, 0.2, 0.92, 0xffc850); for (const [x, z] of [[-0.44, 0.34], [0, 0.36], [0.44, 0.34], [-0.44, -0.34], [0.44, -0.34], [0, -0.36]]) box(g, x, 2.9, z, 0.18, 0.4, 0.18, 0xffd84a, false, { emissive: 0xffb000, emissiveIntensity: 0.4 }, true); box(g, 0, 2.66, 0.5, 0.22, 0.2, 0.08, 0x7b4fd6, false, { emissive: 0x7b4fd6, emissiveIntensity: 0.6 }, true); for (const x of [-0.35, 0.35]) box(g, x, 2.66, 0.48, 0.14, 0.14, 0.06, 0xff6a9a, false, { emissive: 0xff3a7a, emissiveIntensity: 0.5 }, true); }
  if (h === 'sun') { box(g, 0, 2.62, 0, 1.08, 0.18, 0.87, 0xffb020); for (const [x, z] of [[-0.42, 0.32], [0, 0.32], [0.42, 0.32], [-0.42, -0.32], [0.42, -0.32]]) box(g, x, 2.86, z, 0.16, 0.36, 0.16, 0xffd84a, false, { emissive: 0xffa000, emissiveIntensity: 0.5 }, true); box(g, 0, 2.7, 0.48, 0.3, 0.3, 0.1, 0xff6a2a, false, { emissive: 0xff5000, emissiveIntensity: 0.6 }, true); }
  if (h === 'bubble') { box(g, 0, 2.05, 0.02, 1.5, 1.45, 1.35, 0xdff8ff, false, { transparent: true, opacity: 0.32, depthWrite: false }, true); box(g, 0, 1.36, 0.02, 1.56, 0.14, 1.4, 0xffd36b); box(g, 0.55, 2.7, 0.3, 0.2, 0.2, 0.2, 0xffffff, false, { transparent: true, opacity: 0.8 }, true); box(g, 0, 2.86, 0, 0.3, 0.12, 0.3, 0x9fe0ea); }
  if (h === 'rainbow') [0xff9aa2, 0xffc48c, 0xffe58f, 0xa8e6b0, 0x9fd3ff, 0xa7b4f5, 0xc9a7f5].forEach((col, i) => { const a = Math.PI * (i + 0.5) / 7; box(g, Math.cos(a) * 0.78, 2.5 + Math.sin(a) * 0.78, -0.08, 0.26, 0.26, 0.22, col, false, { emissive: col, emissiveIntensity: 0.25 }); });
  if (h === 'crown') { box(g, 0, 2.62, 0, 1.08, 0.18, 0.87, 0xffc850); for (const x of [-0.42, 0, 0.42]) box(g, x, 2.82, 0.32, 0.18, 0.28, 0.18, 0xffc850); box(g, 0, 2.66, 0.48, 0.17, 0.16, 0.1, 0x8261d8); }
  if (kind === 'elder') { box(g, 0, 1.72, 0.43, 0.7, 0.32, 0.1, 0xf2f2f2, false); box(g, 0, 2.52, 0, 1.12, 0.12, 0.95, 0xe8e3d8); box(g, 0.95, 1.2, 0.2, 0.14, 2.4, 0.14, 0x8c6348); }
  if (kind === 'king') { box(g, 0, 2.62, 0, 1.08, 0.18, 0.87, 0xffc850); for (const x of [-0.42, 0, 0.42]) box(g, x, 2.8, 0.32, 0.18, 0.28, 0.18, 0xffc850); box(g, 0, 1.1, -0.43, 1.14, 1.35, 0.13, 0x7b62d8); box(g, 0, 1.72, 0.43, 0.6, 0.3, 0.1, 0xf2f2f2, false); }
  if (kind === 'apron') box(g, 0, 1.05, 0.34, 0.8, 0.8, 0.05, 0xffffff, false);
  if (kind === 'hatnpc') { box(g, 0, 2.58, 0, 1.5, 0.08, 1.4, 0xe0c27a); box(g, 0, 2.74, 0, 0.95, 0.3, 0.85, 0xe0c27a); }
  g.userData = { l, r, la, ra };
  return g;
}
function evolvePet(g, kind, lv) {
  g.scale.setScalar(1 + (lv - 1) * 0.22); if (lv < 2) return;
  const tint = { cat: 0xd88a3a, dog: 0x9aa5b5, bird: 0xff8a3d, chick: 0xffc850, rabbit: 0xeaf4ff, fox: 0xff6a3a, panda: 0x2b2d36, dragon: 0x3f8fd8, cloud: 0xc9a7f5, turtle: 0x5aa070 }[kind] || 0xffc850;
  const sc = box(g, 0, 0.62, 0.32, 0.6, 0.14, 0.2, lv === 3 ? 0xffd978 : 0x6ec6f2, false, {}, true); sc.userData.evo = 1;
  if (kind === 'cat') box(g, 0, 0.78, 0.36, 0.78, 0.66, 0.42, tint);
  if (kind === 'dog') for (const x of [-0.17, 0.17]) box(g, x, 1.12, 0.45, 0.12, 0.28, 0.12, 0x6c7488);
  if (kind === 'bird') box(g, 0, 0.84, 0.12, 0.1, 0.24, 0.24, tint);
  if (kind === 'chick') box(g, 0, 1.0, 0.16, 0.12, 0.2, 0.26, 0xe8584a);
  if (kind === 'fox') box(g, 0, 0.75, -0.75, 0.26, 0.26, 0.5, tint);
  if (lv === 3) {
    const crown = grp(0, kind === 'bird' ? 0.85 : 1.25, kind === 'bird' ? 0.18 : 0.38, g); box(crown, 0, 0, 0, 0.42, 0.12, 0.34, 0xffc850, false, {}, true); for (const x of [-0.14, 0, 0.14]) box(crown, x, 0.12, 0, 0.08, 0.14, 0.08, 0xffc850, false, {}, true);
    if (kind !== 'bird' && kind !== 'dragon' && kind !== 'cloud' && kind !== 'turtle') { const wl = grp(-0.32, 0.6, 0, g), wr = grp(0.32, 0.6, 0, g); box(wl, -0.25, 0, 0, 0.5, 0.06, 0.5, 0xffffff, false, { emissive: 0xb6e0ff, emissiveIntensity: 0.6, transparent: true, opacity: 0.85 }, true); box(wr, 0.25, 0, 0, 0.5, 0.06, 0.5, 0xffffff, false, { emissive: 0xb6e0ff, emissiveIntensity: 0.6, transparent: true, opacity: 0.85 }, true); g.userData.wings = [wl, wr]; }
    const aura = box(g, 0, 0.5, 0, 1.4, 1.4, 1.6, 0xffe9a8, false, { transparent: true, opacity: 0.12, emissive: 0xffd060, emissiveIntensity: 0.6, depthWrite: false }, true); aura.castShadow = false;
  }
}
function petModel(kind) {
  const g = new THREE.Group();
  if (kind === 'bird') { box(g, 0, 0.3, 0, 0.42, 0.4, 0.55, 0x4fa3ff); box(g, 0, 0.6, 0.18, 0.34, 0.32, 0.32, 0x4fa3ff); box(g, 0, 0.56, 0.4, 0.12, 0.08, 0.16, 0xffb03a); for (const x of [-0.1, 0.1]) box(g, x, 0.66, 0.345, 0.05, 0.06, 0.02, 0x29394a, false); const wl = grp(-0.24, 0.35, 0, g), wr = grp(0.24, 0.35, 0, g); box(wl, -0.16, 0, 0, 0.32, 0.06, 0.34, 0x2f86e0); box(wr, 0.16, 0, 0, 0.32, 0.06, 0.34, 0x2f86e0); box(g, 0, 0.32, -0.36, 0.2, 0.06, 0.24, 0x2f86e0); g.userData.wings = [wl, wr]; return g; }
  if (kind === 'rabbit') { box(g, 0, 0.3, 0, 0.5, 0.45, 0.65, 0xf6f6f6); box(g, 0, 0.62, 0.3, 0.44, 0.4, 0.4, 0xf6f6f6); for (const x of [-0.1, 0.1]) { box(g, x, 1.0, 0.25, 0.12, 0.45, 0.1, 0xf6f6f6); box(g, x, 1.0, 0.31, 0.06, 0.32, 0.02, 0xffc0d0, false); box(g, x, 0.66, 0.505, 0.05, 0.06, 0.02, 0x29394a, false); } box(g, 0, 0.35, -0.36, 0.18, 0.18, 0.12, 0xffffff); return g; }
  if (kind === 'panda') { box(g, 0, 0.38, 0, 0.6, 0.55, 0.75, 0xf4f4f4); box(g, 0, 0.38, 0, 0.62, 0.3, 0.4, 0x2b2d36); box(g, 0, 0.8, 0.34, 0.55, 0.48, 0.45, 0xf4f4f4); for (const x of [-0.2, 0.2]) { box(g, x, 1.08, 0.3, 0.16, 0.16, 0.14, 0x2b2d36); box(g, x * 0.6, 0.84, 0.565, 0.13, 0.14, 0.02, 0x2b2d36, false); } for (const [x, z] of [[-0.18, 0.25], [0.18, 0.25], [-0.18, -0.25], [0.18, -0.25]]) box(g, x, 0.1, z, 0.18, 0.2, 0.18, 0x2b2d36); return g; }
  if (kind === 'dog') { box(g, 0, 0.38, 0, 0.5, 0.42, 0.9, 0xc89b6e); box(g, 0, 0.75, 0.45, 0.5, 0.46, 0.46, 0xc89b6e); box(g, 0, 0.66, 0.74, 0.26, 0.2, 0.16, 0xe8d0b0); box(g, 0, 0.72, 0.83, 0.1, 0.08, 0.04, 0x29394a, false); for (const x of [-0.29, 0.29]) box(g, x, 0.74, 0.42, 0.1, 0.36, 0.22, 0x8a623d); for (const x of [-0.12, 0.12]) box(g, x, 0.82, 0.685, 0.06, 0.07, 0.02, 0x29394a, false); box(g, 0, 0.62, -0.5, 0.12, 0.12, 0.36, 0x8a623d); for (const [x, z] of [[-0.15, 0.3], [0.15, 0.3], [-0.15, -0.3], [0.15, -0.3]]) box(g, x, 0.09, z, 0.14, 0.18, 0.14, 0x8a623d); return g; }
  if (kind === 'turtle') { box(g, 0, 0.32, 0, 0.8, 0.34, 0.9, 0x6fbf7f); box(g, 0, 0.52, 0, 0.6, 0.16, 0.7, 0x5aa070); for (const [x, z] of [[-0.15, -0.15], [0.15, -0.15], [-0.15, 0.15], [0.15, 0.15]]) box(g, x, 0.61, z, 0.2, 0.03, 0.2, 0x4f8f5f, false); box(g, 0, 0.36, 0.56, 0.36, 0.3, 0.3, 0xb9d98a); for (const x of [-0.1, 0.1]) box(g, x, 0.42, 0.715, 0.06, 0.08, 0.02, 0x29394a, false); box(g, 0, 0.32, 0.715, 0.12, 0.03, 0.02, 0xff9eb5, false); for (const [x, z] of [[-0.46, 0.25], [0.46, 0.25], [-0.4, -0.3], [0.4, -0.3]]) box(g, x, 0.2, z, 0.3, 0.1, 0.22, 0xb9d98a); return g; }
  if (kind === 'cloud') { box(g, 0, 0.35, 0, 0.8, 0.45, 0.6, 0xffffff); box(g, -0.28, 0.5, 0, 0.4, 0.4, 0.5, 0xffffff); box(g, 0.26, 0.55, 0, 0.45, 0.45, 0.5, 0xf6f3ff); for (const x of [-0.14, 0.14]) box(g, x, 0.44, 0.305, 0.06, 0.08, 0.02, 0x29394a, false); box(g, 0, 0.33, 0.305, 0.14, 0.04, 0.02, 0xff9eb5, false); [0xff9aa2, 0xffe58f, 0x9fd3ff, 0xc9a7f5].forEach((col, i) => box(g, -0.24 + i * 0.16, 0.1, 0, 0.12, 0.1, 0.12, col, false)); return g; }
  if (kind === 'chick') { box(g, 0, 0.35, 0, 0.5, 0.5, 0.5, 0xffe08a); box(g, 0, 0.75, 0.1, 0.4, 0.35, 0.4, 0xffe08a); box(g, 0, 0.72, 0.36, 0.14, 0.08, 0.14, 0xf28f3b); for (const x of [-0.11, 0.11]) box(g, x, 0.82, 0.305, 0.06, 0.07, 0.02, 0x29394a, false); return g; }
  const col = kind === 'fox' ? 0xf28f3b : kind === 'dragon' ? 0x4dc4a2 : 0xffb86b, dark = kind === 'fox' ? 0xd4752a : kind === 'dragon' ? 0x36a585 : 0xf2984a;
  box(g, 0, 0.35, 0, 0.5, 0.4, 0.9, col); box(g, 0, 0.72, 0.42, 0.55, 0.5, 0.5, col);
  for (const x of [-0.17, 0.17]) { box(g, x, 1.03, 0.42, 0.14, 0.18, 0.14, dark); box(g, x, 0.76, 0.675, 0.07, 0.08, 0.02, 0x29394a, false); }
  box(g, 0, 0.62, -0.55, 0.14, 0.14, 0.5, kind === 'fox' ? 0xffffff : dark);
  if (kind === 'fox') box(g, 0, 0.6, 0.7, 0.2, 0.14, 0.12, 0xffffff, false);
  if (kind === 'dragon') { for (const x of [-0.42, 0.42]) box(g, x, 0.7, 0, 0.4, 0.06, 0.5, 0xa584f2); }
  for (const [x, z] of [[-0.15, 0.3], [0.15, 0.3], [-0.15, -0.3], [0.15, -0.3]]) box(g, x, 0.08, z, 0.14, 0.16, 0.14, dark);
  return g;
}
function monsterModel(kind) {
  const g = new THREE.Group(), K = 0x6b5a8a;
  if (kind === 'jamur') { box(g, 0, 0.6, 0, 0.9, 1.2, 0.9, 0xe8e0f0); box(g, 0, 1.5, 0, 2.2, 0.8, 2.2, 0x8a6ab0); box(g, 0, 1.95, 0, 1.4, 0.4, 1.4, 0x9b7dc4); for (const [x, z] of [[-0.6, 0.6], [0.5, -0.4], [0.2, 0.8]]) box(g, x, 1.92, z, 0.3, 0.12, 0.3, 0xe8e0f0); }
  if (kind === 'serigala') { box(g, 0, 0.9, 0, 0.9, 0.8, 1.8, 0x7a7090); box(g, 0, 1.4, 0.95, 0.8, 0.7, 0.8, 0x7a7090); box(g, 0, 1.25, 1.45, 0.4, 0.3, 0.4, 0x5a5070); for (const x of [-0.28, 0.28]) box(g, x, 1.9, 0.85, 0.2, 0.35, 0.2, 0x5a5070); for (const [x, z] of [[-0.3, 0.6], [0.3, 0.6], [-0.3, -0.6], [0.3, -0.6]]) box(g, x, 0.3, z, 0.24, 0.6, 0.24, 0x5a5070); box(g, 0, 1.2, -1.1, 0.25, 0.25, 0.7, 0x5a5070); }
  if (kind === 'golem') { box(g, 0, 1.6, 0, 1.8, 1.8, 1.2, 0x7d7896); box(g, 0, 3, 0, 1.2, 1, 1, 0x8e89a6); for (const x of [-1.2, 1.2]) box(g, x, 1.5, 0, 0.6, 1.8, 0.6, 0x6c6784); for (const x of [-0.45, 0.45]) box(g, x, 0.4, 0, 0.6, 0.8, 0.7, 0x6c6784); gem(g, 0, 1.8, 0.62, 0.25, 0xb6a0ff); }
  if (kind === 'akar') { box(g, 0, 2, 0, 2.2, 4, 1.6, 0x6b5236); box(g, 0, 4.6, 0, 3.6, 1.6, 3.2, 0x3f7a52); box(g, 0.6, 5.6, 0, 2.4, 1, 2.2, 0x52905f); for (const x of [-1.6, 1.6]) box(g, x, 2.6, 0, 0.6, 2.6, 0.6, 0x5a4430); for (const x of [-0.6, 0.6]) box(g, x, 0.4, 0.4, 0.7, 0.8, 0.7, 0x5a4430); }
  if (kind === 'kepiting') { box(g, 0, 0.6, 0, 1.8, 0.7, 1.3, 0xe8896a); box(g, 0, 1.0, 0, 1.3, 0.3, 0.9, 0xf0a080); for (const x of [-1.25, 1.25]) { box(g, x, 0.8, 0.6, 0.6, 0.5, 0.6, 0xe8896a); box(g, x * 1.1, 1.05, 0.95, 0.35, 0.3, 0.35, 0xd0705a); } for (const x of [-0.7, -0.25, 0.25, 0.7]) box(g, x, 0.2, -0.3, 0.15, 0.45, 0.15, 0xd0705a); for (const x of [-0.25, 0.25]) box(g, x, 1.35, 0.45, 0.12, 0.4, 0.12, 0xd0705a); }
  if (kind === 'pirate') { const c = character({ skin: 0xb9a8c8, hair: 0x2b2429, shirt: 0x4a3f6a, pants: 0x2c2a3a, acc: 0, hat: '' }); g.add(c); box(g, 0, 2.62, 0, 1.5, 0.2, 1.0, 0x2b2436); box(g, 0, 2.85, 0, 0.9, 0.3, 0.8, 0x2b2436); box(g, 0.24, 2.08, 0.43, 0.22, 0.2, 0.03, 0x14141c, false); box(g, 0.95, 1.2, 0.3, 0.12, 1.2, 0.12, 0xbfc8d6); }
  if (kind === 'gurita') { box(g, 0, 1.7, 0, 1.6, 1.5, 1.5, 0xa07ad0); box(g, 0, 2.6, -0.1, 1.2, 0.6, 1.2, 0xb08ae0); for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; box(g, Math.sin(a) * 0.9, 0.45, Math.cos(a) * 0.9, 0.35, 0.9, 0.35, 0x8a64c0); } }
  if (kind === 'captain') { const c = character({ skin: 0xb9a8c8, hair: 0x14141c, shirt: 0x3a2f5a, pants: 0x2c2a3a, acc: 0, hat: '' }); c.scale.setScalar(1.6); g.add(c); box(g, 0, 4.2, 0, 2.4, 0.3, 1.6, 0x1c1828); box(g, 0, 4.55, 0, 1.4, 0.5, 1.3, 0x1c1828); box(g, 0, 4.45, 0.82, 0.5, 0.25, 0.05, 0xffd978, false); box(g, 0, 1.8, -0.62, 1.9, 2.4, 0.14, 0x2a2140); box(g, 1.5, 2.0, 0.5, 0.18, 2.0, 0.18, 0xbfc8d6); }
  if (kind === 'bat') { const b = grp(0, 2.2, 0, g); box(b, 0, 0, 0, 0.9, 0.9, 0.8, 0x5a4a7a); for (const x of [-0.25, 0.25]) box(b, x, 0.55, 0, 0.2, 0.35, 0.2, 0x5a4a7a); const wl = grp(-0.45, 0.1, 0, b), wr = grp(0.45, 0.1, 0, b); box(wl, -0.7, 0, 0, 1.4, 0.08, 0.8, 0x3e3258); box(wr, 0.7, 0, 0, 1.4, 0.08, 0.8, 0x3e3258); g.userData.wings = [wl, wr]; }
  if (kind === 'spider') { box(g, 0, 0.8, 0, 1.4, 0.8, 1.6, 0x7a68b8); box(g, 0, 1.0, 1.0, 0.9, 0.7, 0.7, 0x8a78c8); gem(g, 0, 1.45, -0.3, 0.3, 0xb6a0ff); for (let i = 0; i < 4; i++) for (const sd of [-1, 1]) { const l = box(g, sd * 1.05, 0.5, -0.6 + i * 0.45, 0.9, 0.14, 0.14, 0x5a4a8a); l.rotation.z = sd * 0.6; } }
  if (kind === 'cgolem') { box(g, 0, 1.6, 0, 1.8, 1.8, 1.2, 0x8a7ad0); box(g, 0, 3, 0, 1.2, 1, 1, 0x9b8be0); for (const x of [-1.2, 1.2]) box(g, x, 1.5, 0, 0.6, 1.8, 0.6, 0x7a6ac0); for (const x of [-0.45, 0.45]) box(g, x, 0.4, 0, 0.6, 0.8, 0.7, 0x7a6ac0); gem(g, 0.6, 3.7, 0, 0.35, 0x8de1ef); gem(g, -0.5, 3.6, 0.1, 0.28, 0xb6a0ff); gem(g, 1.2, 2.6, 0, 0.3, 0x7de0b0); }
  if (kind === 'vex') { const c = character({ skin: 0xb6a0ff, hair: 0x3a2f5a, shirt: 0x5a3f8a, pants: 0x2c2a3a, acc: 0, hat: '' }); c.scale.setScalar(1.7); g.add(c); for (const [x, y, sc] of [[0, 4.6, 0.5], [-0.6, 4.3, 0.35], [0.6, 4.3, 0.35], [1.3, 2.6, 0.4], [-1.3, 2.6, 0.4]]) gem(g, x, y, 0, sc, 0xb6a0ff); box(g, 0, 1.9, -0.66, 2, 2.6, 0.14, 0x3a2a5a); box(g, 1.55, 2.0, 0.5, 0.2, 2.4, 0.2, 0x8de1ef, false, { emissive: 0x8de1ef, emissiveIntensity: 0.5 }, true); }
  if (kind === 'snowwolf') { box(g, 0, 0.9, 0, 0.9, 0.8, 1.8, 0xe8eef6); box(g, 0, 1.4, 0.95, 0.8, 0.7, 0.8, 0xf4f8fc); box(g, 0, 1.25, 1.45, 0.4, 0.3, 0.4, 0xc9d6e6); for (const x of [-0.28, 0.28]) box(g, x, 1.9, 0.85, 0.2, 0.35, 0.2, 0xc9d6e6); for (const [x, z] of [[-0.3, 0.6], [0.3, 0.6], [-0.3, -0.6], [0.3, -0.6]]) box(g, x, 0.3, z, 0.24, 0.6, 0.24, 0xc9d6e6); box(g, 0, 1.2, -1.1, 0.25, 0.25, 0.7, 0xc9d6e6); }
  if (kind === 'yeti') { box(g, 0, 1.6, 0, 2, 2.2, 1.4, 0xf2f6fa); box(g, 0, 3.1, 0, 1.4, 1.1, 1.2, 0xf2f6fa); box(g, 0, 3.0, 0.61, 0.9, 0.7, 0.05, 0x8fb8e8, false); for (const x of [-1.3, 1.3]) box(g, x, 1.6, 0.1, 0.6, 2.0, 0.6, 0xe8eef6); for (const x of [-0.5, 0.5]) box(g, x, 0.4, 0, 0.7, 0.8, 0.8, 0xe8eef6); }
  if (kind === 'lavagolem') { box(g, 0, 1.6, 0, 1.9, 1.8, 1.3, 0x3a3038); box(g, 0, 3, 0, 1.3, 1, 1.1, 0x4a3e46); for (const x of [-1.25, 1.25]) box(g, x, 1.5, 0, 0.65, 1.8, 0.65, 0x3a3038); for (const x of [-0.45, 0.45]) box(g, x, 0.4, 0, 0.6, 0.8, 0.7, 0x3a3038); for (const [x, y] of [[-0.4, 1.9], [0.5, 1.3], [0.1, 2.3], [-0.6, 1.0]]) box(g, x, y, 0.66, 0.35, 0.12, 0.04, 0xff8a3a, false, { emissive: 0xff6a1a, emissiveIntensity: 1 }, true); }
  if (kind === 'wyrm') { box(g, 0, 1.6, 0, 1.6, 1.3, 3.2, 0x8fd0f0); box(g, 0, 2.6, 2.0, 1.2, 1.1, 1.3, 0xa9ddf5); box(g, 0, 2.35, 2.8, 0.8, 0.5, 0.6, 0x8fd0f0); for (const x of [-0.35, 0.35]) box(g, x, 3.35, 1.8, 0.2, 0.5, 0.2, 0xffffff); box(g, 0, 1.3, -2.1, 0.6, 0.6, 1.4, 0x8fd0f0); box(g, 0, 1.1, -3.0, 0.4, 0.4, 0.8, 0x6ec6f2); for (const x of [-0.6, 0.6]) box(g, x, 0.5, 0.8, 0.4, 1, 0.4, 0x6ec6f2); for (const x of [-0.6, 0.6]) box(g, x, 0.5, -0.8, 0.4, 1, 0.4, 0x6ec6f2); const wl = grp(-0.8, 2.3, 0.2, g), wr = grp(0.8, 2.3, 0.2, g); box(wl, -1.2, 0, 0, 2.4, 0.1, 1.8, 0xd9f3ff); box(wr, 1.2, 0, 0, 2.4, 0.1, 1.8, 0xd9f3ff); g.userData.wings = [wl, wr]; for (const z of [-1, 0, 1]) gem(g, 0, 2.45, z, 0.25, 0xffffff); }
  if (kind === 'scorpion') { box(g, 0, 0.55, 0, 1.6, 0.6, 1.8, 0xc9934a); box(g, 0, 0.75, 0.95, 1.1, 0.5, 0.6, 0xd9a35a); for (const x of [-0.95, 0.95]) { box(g, x, 0.6, 1.3, 0.35, 0.3, 0.8, 0xc9934a); box(g, x * 1.05, 0.65, 1.85, 0.55, 0.35, 0.4, 0xb07a38); } for (let i = 0; i < 3; i++) for (const sd of [-1, 1]) box(g, sd * 1.0, 0.3, -0.5 + i * 0.5, 0.6, 0.14, 0.14, 0xa06a30); for (let i = 0; i < 4; i++) box(g, 0, 0.9 + i * 0.45, -1.0 - Math.sin(i * 0.6) * 0.5, 0.4, 0.4, 0.4, i === 3 ? 0x6a3f1a : 0xc9934a); }
  if (kind === 'mummy') { const c = character({ skin: 0xe8dcc0, hair: 0xe8dcc0, shirt: 0xe2d4b4, pants: 0xd4c4a0, acc: 0, hat: '' }); g.add(c); for (let i = 0; i < 6; i++) box(g, 0, 0.5 + i * 0.36, 0.3, 0.98, 0.06, 0.06, 0xb8a888, false); for (const x of [-0.75, 0.75]) box(g, x, 1.55, 0.45, 0.3, 0.3, 0.7, 0xe2d4b4); }
  if (kind === 'statue') { box(g, 0, 1.6, 0, 1.8, 1.8, 1.2, 0xd9b26a); box(g, 0, 3, 0, 1.2, 1, 1, 0xe2c27e); box(g, 0, 3.65, 0, 1.4, 0.3, 1.2, 0x3f6fd8); for (const x of [-1.2, 1.2]) box(g, x, 1.5, 0, 0.6, 1.8, 0.6, 0xc49a5e); for (const x of [-0.45, 0.45]) box(g, x, 0.4, 0, 0.6, 0.8, 0.7, 0xc49a5e); for (let i = 0; i < 3; i++) box(g, -0.4 + i * 0.4, 1.8, 0.61, 0.2, 0.5, 0.03, 0x3f6fd8, false); }
  if (kind === 'sphinx') { box(g, 0, 1.0, -0.4, 2.6, 1.8, 4.4, 0xd9b26a); for (const x of [-0.8, 0.8]) box(g, x, 0.45, 2.1, 0.7, 0.9, 1.6, 0xd9b26a); box(g, 0, 2.6, 1.3, 1.6, 1.8, 1.2, 0xe2c27e); box(g, 0, 2.6, 1.15, 2.4, 2.2, 0.9, 0x3f6fd8); for (let i = 0; i < 4; i++) box(g, 0, 1.7 + i * 0.5, 1.62, 2.42, 0.12, 0.92, 0xffc850, false); box(g, 0, 2.55, 1.9, 1.3, 1.4, 0.05, 0xe2c27e, false); box(g, 0, 1.9, 2.0, 0.4, 0.6, 0.2, 0x3f6fd8); box(g, 0, 0.9, -2.8, 0.3, 0.3, 1.2, 0xc49a5e); }
  if (kind === 'drone') { const b = grp(0, 2.0, 0, g); box(b, 0, 0, 0, 1.2, 0.6, 1.2, 0x9fb6d8); box(b, 0, -0.45, 0, 0.5, 0.3, 0.5, 0x5d77a6); box(b, 0, 0.05, 0.61, 0.9, 0.34, 0.04, 0x2c3e66, false); for (const [x, z] of [[-0.8, -0.8], [0.8, -0.8], [-0.8, 0.8], [0.8, 0.8]]) { box(b, x, 0.3, z, 0.12, 0.25, 0.12, 0x5d77a6); box(b, x, 0.46, z, 0.9, 0.05, 0.18, 0xcfe9ff, false, { emissive: 0x4fc3f7, emissiveIntensity: 0.4 }, true); } }
  if (kind === 'sweeper') { box(g, 0, 0.9, 0, 1.6, 1.2, 1.4, 0x7de0b0); box(g, 0, 1.7, 0, 1.0, 0.5, 1.0, 0x5aa070); box(g, 0, 0.25, 0.85, 1.8, 0.3, 0.4, 0xffd36b); for (const x of [-0.9, 0.9]) box(g, x, 0.35, -0.2, 0.25, 0.7, 0.7, 0x30364a); box(g, 0, 2.1, 0, 0.1, 0.4, 0.1, 0x5aa070); box(g, 0, 2.35, 0, 0.22, 0.22, 0.22, 0xff6a9a, false, { emissive: 0xff3a7a, emissiveIntensity: 0.8 }, true); }
  if (kind === 'mecha') { box(g, 0, 1.6, 0, 1.8, 1.8, 1.2, 0x9aa6bd); box(g, 0, 3, 0, 1.2, 1, 1, 0xb6c1d6); for (const x of [-1.2, 1.2]) box(g, x, 1.5, 0, 0.6, 1.8, 0.6, 0x7a86a0); for (const x of [-0.45, 0.45]) box(g, x, 0.4, 0, 0.6, 0.8, 0.7, 0x7a86a0); gem(g, 0, 1.8, 0.62, 0.25, 0x4fc3f7); box(g, 0, 3.7, 0, 0.1, 0.5, 0.1, 0x7a86a0); box(g, 0, 4.0, 0, 0.22, 0.22, 0.22, 0x4fc3f7, false, { emissive: 0x4fc3f7, emissiveIntensity: 0.8 }, true); }
  if (kind === 'omega') { box(g, 0, 2.2, 0, 2.6, 2.6, 1.8, 0x5d77a6); box(g, 0, 4.3, 0, 1.8, 1.4, 1.4, 0x7a93bd); for (const x of [-1.8, 1.8]) box(g, x, 2.2, 0, 0.8, 2.4, 0.8, 0x46547b); for (const x of [-0.7, 0.7]) box(g, x, 0.5, 0, 0.8, 1.0, 0.9, 0x46547b); gem(g, 0, 2.6, 0.92, 0.4, 0x4fc3f7); for (const x of [-0.6, 0.6]) box(g, x, 5.2, 0, 0.15, 0.6, 0.15, 0x46547b); box(g, 0, 5.4, 0, 0.3, 0.3, 0.3, 0xb6a0ff, false, { emissive: 0x8a6ad8, emissiveIntensity: 1 }, true); }
  if (kind === 'knight') { const c = character({ skin: 0xb9a8c8, hair: 0x2b2429, shirt: 0x8a93a8, pants: 0x46547b, acc: 0, hat: '' }); g.add(c); box(g, 0, 2.6, 0, 1.15, 0.3, 0.95, 0x9aa6bd); box(g, 0, 2.9, -0.1, 0.18, 0.35, 0.6, 0xff6a9a); box(g, 0.95, 1.2, 0.3, 0.12, 1.4, 0.12, 0xcfd6e2); box(g, -0.85, 1.4, 0.3, 0.15, 1.0, 0.8, 0x7b4fd6); }
  if (kind === 'dragonling') { box(g, 0, 1.6, 0, 1.6, 1.3, 3.2, 0xb6a0ff); box(g, 0, 2.6, 2.0, 1.2, 1.1, 1.3, 0xc9b6ff); box(g, 0, 2.35, 2.8, 0.8, 0.5, 0.6, 0xb6a0ff); for (const x of [-0.35, 0.35]) box(g, x, 3.35, 1.8, 0.2, 0.5, 0.2, 0xffe08a); box(g, 0, 1.3, -2.1, 0.6, 0.6, 1.4, 0xb6a0ff); box(g, 0, 1.1, -3.0, 0.4, 0.4, 0.8, 0x8a6ad8); for (const z of [0.8, -0.8]) for (const x of [-0.6, 0.6]) box(g, x, 0.5, z, 0.4, 1, 0.4, 0x8a6ad8); const wl = grp(-0.8, 2.3, 0.2, g), wr = grp(0.8, 2.3, 0.2, g); box(wl, -1.2, 0, 0, 2.4, 0.1, 1.8, 0xe8ddff); box(wr, 1.2, 0, 0, 2.4, 0.1, 1.8, 0xe8ddff); g.userData.wings = [wl, wr]; }
  if (kind === 'shadowknight') { const c = character({ skin: 0x8a7ab0, hair: 0x14141c, shirt: 0x3a2f5a, pants: 0x2c2a3a, acc: 0, hat: '' }); c.scale.setScalar(1.5); g.add(c); box(g, 0, 3.9, 0, 1.75, 0.45, 1.45, 0x2c2a3a); box(g, 0, 4.35, -0.1, 0.25, 0.5, 0.9, 0x8a6ad8); box(g, 0, 1.8, -0.62, 1.7, 2.3, 0.12, 0x2a2140); box(g, 1.45, 1.9, 0.4, 0.16, 2.2, 0.16, 0xb6a0ff, false, { emissive: 0x8a6ad8, emissiveIntensity: 0.5 }, true); }
  if (kind === 'nebula') { const c = character({ skin: 0xb6a0ff, hair: 0x2a1f44, shirt: 0x46307a, pants: 0x2c2a3a, acc: 0, hat: '' }); c.scale.setScalar(1.7); g.add(c); box(g, 0, 4.45, 0, 1.9, 0.3, 1.5, 0xffc850); for (const [x, z] of [[-0.7, 0.55], [0, 0.6], [0.7, 0.55], [-0.7, -0.55], [0.7, -0.55]]) box(g, x, 4.8, z, 0.25, 0.45, 0.25, 0xffc850); box(g, 0, 4.5, 0.78, 0.35, 0.3, 0.06, 0x8a6ad8, false, { emissive: 0x8a6ad8, emissiveIntensity: 0.8 }, true); box(g, 0, 1.9, -0.72, 2.3, 2.9, 0.14, 0x2a1f44); for (const [x, y, sc] of [[-1.3, 2.8, 0.35], [1.3, 2.8, 0.35]]) gem(g, x, y, 0, sc, 0x8a6ad8); box(g, 1.6, 2.1, 0.5, 0.2, 2.8, 0.2, 0x3a2a5a); gem(g, 1.6, 3.7, 0.5, 0.4, 0xb6a0ff); }
  if (kind === 'crow') { const b = grp(0, 1.4, 0, g); box(b, 0, 0, 0, 0.9, 0.9, 1.3, 0x5d6a8a); box(b, 0, 0.5, 0.6, 0.75, 0.7, 0.7, 0x6b7a9a); box(b, 0, 0.4, 1.05, 0.3, 0.18, 0.4, 0xffc850); box(b, 0, 0.2, -0.85, 0.6, 0.12, 0.6, 0x46547b); box(b, 0, 0.95, 0.5, 0.2, 0.3, 0.2, 0x46547b); for (const x of [-0.2, 0.2]) box(g, x, 0.7, 0.1, 0.12, 1.4, 0.12, 0xffc850); const wl = grp(-0.45, 0.2, 0, b), wr = grp(0.45, 0.2, 0, b); box(wl, -0.8, 0, 0, 1.6, 0.1, 0.9, 0x46547b); box(wr, 0.8, 0, 0, 1.6, 0.1, 0.9, 0x46547b); gem(g, 0, 2.9, 0, 0.22, 0xffe58f); g.userData.wings = [wl, wr]; }
  if (kind === 'fairy') { const c = character({ skin: 0xd9c8f0, hair: 0x46307a, shirt: 0x7b62d8, pants: 0x46547b, acc: 0, hat: '' }); g.add(c); const wl = grp(-0.3, 1.5, -0.4, g), wr = grp(0.3, 1.5, -0.4, g); box(wl, -0.6, 0.25, 0, 1.2, 1.4, 0.06, 0xbfe6ff, false, { transparent: true, opacity: 0.7, emissive: 0x9fd3ff, emissiveIntensity: 0.4 }, true); box(wr, 0.6, 0.25, 0, 1.2, 1.4, 0.06, 0xbfe6ff, false, { transparent: true, opacity: 0.7, emissive: 0x9fd3ff, emissiveIntensity: 0.4 }, true); g.userData.wings = [wl, wr]; for (const [x, y] of [[0, 2.85], [0.12, 3.05]]) box(g, x, y, 0, 0.16, 0.3, 0.1, 0xffe58f, false, { emissive: 0xffd060, emissiveIntensity: 0.8 }, true); box(g, 0.95, 1.3, 0.3, 0.1, 1.2, 0.1, 0xffe58f); }
  if (kind === 'cloudgolem') { box(g, 0, 1.6, 0, 1.8, 1.8, 1.2, 0xd9d4ee); box(g, 0, 3, 0, 1.2, 1, 1, 0xe8e4f6); for (const x of [-1.2, 1.2]) box(g, x, 1.5, 0, 0.6, 1.8, 0.6, 0xc4bce0); for (const x of [-0.45, 0.45]) box(g, x, 0.4, 0, 0.6, 0.8, 0.7, 0xc4bce0); for (const [x, y, z] of [[-0.9, 2.5, 0], [0.9, 2.6, 0.1], [0, 3.6, 0], [0, 1.0, 0.5]]) box(g, x, y, z, 0.8, 0.6, 0.8, 0xf4f2ff); gem(g, 0, 1.8, 0.62, 0.25, 0x9fd3ff); }
  if (kind === 'mendung') { box(g, 0, 2.6, 0, 5, 3, 4, 0x7d86a6); box(g, -2.2, 3.4, 0.2, 2.6, 2.4, 3.2, 0x8a93b0); box(g, 2.2, 3.6, -0.2, 2.8, 2.6, 3.2, 0x6f789a); box(g, 0, 4.4, 0, 3, 1.6, 3, 0x9aa2bd); box(g, 0, 1.0, 0, 4, 0.6, 3, 0x6f789a); for (const x of [-1.4, 0, 1.4]) box(g, x, 0.35, 0.6, 0.12, 0.7, 0.12, 0x9fd3ff, false, { emissive: 0x6fa8ff, emissiveIntensity: 0.6 }, true); for (const x of [-0.7, 0.7]) box(g, x, 3.2, 2.02, 0.6, 0.5, 0.04, 0xe9e4ff, false); box(g, 0, 2.25, 2.03, 1.2, 0.14, 0.04, 0x3a3f5a, false); for (const x of [-0.62, 0.62]) box(g, x, 2.15, 2.03, 0.14, 0.14, 0.04, 0x3a3f5a, false); gem(g, 2.8, 5.2, 0, 0.45, 0xffe58f); gem(g, -2.6, 4.9, 0.3, 0.35, 0xffe58f); }
  if (kind === 'shark') { const b = grp(0, 0, 0, g); box(b, 0, 1.5, 0, 1.1, 1.0, 2.6, 0x7f93a8); box(b, 0, 1.15, 0.1, 1.0, 0.35, 2.3, 0xdfe8f0); box(b, 0, 2.25, -0.1, 0.16, 0.8, 0.8, 0x6b7f96); for (const x of [-0.75, 0.75]) { const f = box(b, x, 1.2, 0.3, 0.6, 0.12, 0.6, 0x6b7f96); f.rotation.z = x > 0 ? -0.4 : 0.4; } box(b, 0, 1.25, 1.31, 0.6, 0.08, 0.04, 0xffffff, false); for (const x of [-0.2, 0, 0.2]) box(b, x, 1.17, 1.31, 0.08, 0.1, 0.04, 0xffffff, false); const t = grp(0, 1.6, -1.3, b); box(t, 0, 0.2, -0.4, 0.14, 1.2, 0.6, 0x6b7f96); g.userData.tail = t; }
  if (kind === 'jelly') { box(g, 0, 2.5, 0, 1.8, 1.0, 1.8, 0xc9a7f5, false, { transparent: true, opacity: 0.85, emissive: 0xb080ff, emissiveIntensity: 0.35 }, true); box(g, 0, 3.1, 0, 1.2, 0.3, 1.2, 0xe2d2ff, false, { transparent: true, opacity: 0.85 }, true); const tn = []; for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2, t = grp(Math.cos(a) * 0.55, 2.0, Math.sin(a) * 0.55, g); box(t, 0, -0.8, 0, 0.14, 1.6, 0.14, 0xe2d2ff, false, { transparent: true, opacity: 0.8, emissive: 0xffe58f, emissiveIntensity: 0.3 }, true); tn.push(t); } g.userData.tent = tn; }
  if (kind === 'eel') { for (let i = 0; i < 5; i++) box(g, 0, 0.35 + Math.min(i, 3) * 0.45, -2 + i * 0.6, 0.6, 0.6, 0.7, i % 2 ? 0x6fbf7f : 0x5aa070); box(g, 0, 2.3, 0.9, 0.8, 0.8, 1.0, 0x6fbf7f); box(g, 0, 2.05, 1.3, 0.7, 0.2, 0.25, 0x4f8f5f); for (let i = 0; i < 4; i++) box(g, 0, 0.7 + i * 0.4, -1.6 + i * 0.6, 0.62, 0.1, 0.1, 0xffe58f, false, { emissive: 0xffd040, emissiveIntensity: 0.8 }, true); box(g, 0, 2.75, 0.6, 0.12, 0.3, 0.8, 0xffe58f, false, { emissive: 0xffd040, emissiveIntensity: 0.6 }, true); }
  if (kind === 'okto') { box(g, 0, 3.2, 0, 3.4, 3.0, 3.2, 0x6d55b0); box(g, 0, 4.9, -0.2, 2.6, 0.8, 2.6, 0x7d65c0); box(g, 0, 1.6, 0, 3.0, 0.6, 2.8, 0x5d4aa0); for (const x of [-0.7, 0.7]) { box(g, x, 3.4, 1.605, 0.75, 0.75, 0.04, 0x29394a, false); } box(g, 0, 2.6, 1.605, 0.8, 0.14, 0.04, 0x29394a, false); const arms = []; for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, arm = grp(Math.sin(a) * 1.4, 0.5, Math.cos(a) * 1.4, g); arm.rotation.y = a; for (let k = 0; k < 3; k++) box(arm, 0, 0.1 + (k === 2 ? 0.2 : 0), 0.5 + k * 0.7, 0.5 - k * 0.08, 0.4, 0.8, k % 2 ? 0x8a72d0 : 0x6d55b0); const ink = box(arm, 0, 0.35, 1.2, 0.7, 0.6, 1.1, 0x2b2148, false, { transparent: true, opacity: 0.75 }, true); arms.push({ arm, ink }); } g.userData.arms = arms; }
  const eyeY = { jamur: 0.8, serigala: 1.5, golem: 3.05, akar: 3.2, kepiting: 1.6, pirate: 2.08, gurita: 2.0, captain: 3.34, bat: 2.3, spider: 1.1, cgolem: 3.05, vex: 3.55, snowwolf: 1.5, yeti: 3.15, lavagolem: 3.05, wyrm: 2.75, scorpion: 1.0, mummy: 2.08, statue: 3.05, sphinx: 2.95, drone: 2.05, sweeper: 1.3, mecha: 3.05, omega: 4.35, knight: 2.08, dragonling: 2.75, shadowknight: 3.12, nebula: 3.55, crow: 1.95, fairy: 2.08, cloudgolem: 3.05, mendung: 3.2, shark: 1.6, jelly: 2.5, eel: 2.35, okto: 3.4 }[kind], eyeZ = { jamur: 0.46, serigala: 1.36, golem: 0.51, akar: 0.81, kepiting: 0.5, pirate: 0.43, gurita: 0.76, captain: 0.68, bat: 0.42, spider: 1.36, cgolem: 0.51, vex: 0.72, snowwolf: 1.36, yeti: 0.62, lavagolem: 0.56, wyrm: 2.66, scorpion: 1.26, mummy: 0.43, statue: 0.51, sphinx: 1.94, drone: 2.64, sweeper: 0.71, mecha: 0.51, omega: 0.71, knight: 0.43, dragonling: 2.66, shadowknight: 0.65, nebula: 0.72, crow: 0.96, fairy: 0.43, cloudgolem: 0.51, mendung: 2.05, shark: 1.31, jelly: 0.91, eel: 1.41, okto: 1.62 }[kind];
  const ex = kind === 'mendung' || kind === 'okto' ? 0.7 : kind === 'captain' || kind === 'vex' || kind === 'omega' || kind === 'nebula' ? 0.36 : kind === 'sphinx' || kind === 'shadowknight' ? 0.32 : 0.22; for (const x of [-ex, ex]) box(g, x, eyeY, eyeZ, 0.16, 0.16, 0.04, 0xd0a0ff, false, { emissive: 0xb080ff, emissiveIntensity: 0.9 }, true);
  const fog = []; for (let i = 0; i < 6; i++) { const f = box(g, (rnd() - 0.5) * 3, 0.5 + rnd() * 2.5, (rnd() - 0.5) * 3, 0.6, 0.6, 0.6, K, false, { transparent: true, opacity: 0.35, emissive: 0x6b4b9a, emissiveIntensity: 0.3 }, true); fog.push(f); }
  g.userData.fog = fog; return g;
}

/* ================= world ================= */
const NPC = {};
const BOSS_POS = { x: 0, z: -24 };
const stones = [];
function buildWorld() {
  scene = new THREE.Scene(); scene.background = new THREE.Color(0xa3ddf6); scene.fog = new THREE.Fog(0xb8d6e8, 50, 140);
  camera = new THREE.PerspectiveCamera(52, innerWidth / innerHeight, 0.1, 260);
  renderer = new THREE.WebGLRenderer({ canvas: $('scene'), antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6)); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.outputColorSpace = THREE.SRGBColorSpace;
  boxGeo = new THREE.BoxGeometry(1, 1, 1);
  hemi = new THREE.HemisphereLight(0xf7faff, 0x8eaf8e, 2.0); scene.add(hemi);
  sun = new THREE.DirectionalLight(0xfff2dc, 2.3); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -26, right: 26, top: 26, bottom: -26, near: 0.5, far: 90 }); sun.shadow.bias = -0.0004; scene.add(sun); scene.add(sun.target);

  // sea
  box(scene, 0, -2.6, 0, 380, 0.4, 320, 0x58b8dc, false);
  for (let i = 0; i < 110; i++) { const x = (rnd() - 0.5) * 240, z = (rnd() - 0.5) * 180; if (Math.abs(x) < 38 && Math.abs(z) < 38) continue; box(scene, x, -2.36, z, 1.4 + rnd() * 2, 0.03, 0.12, 0x9be2f3, false); }

  // island 64 x 64
  area(-31.6, 31.6, -31.6, 31.6, 'island');
  box(scene, 0, -1.4, 0, 64, 2.6, 64, 0xb08660); box(scene, 0, -0.15, 0, 64, 0.3, 64, 0x86cc7a);
  for (let i = 0; i < 29; i++) { const v = -31 + i * 2.2; box(scene, v, -0.7, 32.1, 1.9, 0.7, 0.4, 0x9a7352, false); box(scene, 32.1, -0.7, v, 0.4, 0.7, 1.9, 0x9a7352, false); }
  // river (z 0..10) with sandy banks
  waters.push({ x0: -32, x1: 32, z0: 0, z1: 10 });
  box(scene, 0, 0.0, 5, 64, 0.1, 10, 0x5fc3e6, false, { roughness: 0.2, metalness: 0.05 });
  box(scene, 0, 0.02, -0.4, 64, 0.06, 0.8, 0xe8d8a6, false); box(scene, 0, 0.02, 10.4, 64, 0.06, 0.8, 0xe8d8a6, false);
  for (let i = 0; i < 26; i++) box(scene, -30 + i * 2.4 + rnd(), 0.07, 1 + rnd() * 8, 0.9 + rnd(), 0.02, 0.1, 0xbfeaf7, false);
  // village paths
  path(0, 20, 34, 3.2); path(0, 15, 3.2, 10); path(-14, 13.5, 3.2, 7); path(12, 13.5, 3.2, 7); path(-17, 18.5, 3.2, 3); path(18, 18.5, 3.2, 3);
  // forest paths
  path(-14, -6, 3.2, 12); path(12, -6, 3.2, 12); path(-1, -11, 30, 3.2); path(0, -18, 3.2, 12); path(-6, -16, 9, 2.8);

  /* village */
  const plaza = grp(0, 0, 20); box(plaza, 0, 0.5, 0, 2.4, 1, 2.4, 0xb6b3c4); box(plaza, 0, 1.0, 0, 1.8, 0.2, 1.8, 0x5fc3e6, false); for (const x of [-1, 1]) box(plaza, x, 1.8, 0, 0.2, 1.6, 0.2, 0x8c6348); box(plaza, 0, 2.7, 0, 2.8, 0.3, 1.4, 0xd88a6a); circ(0, 20, 1.5);
  house(-17, 24.5, 8, 6, 0xf3e6c8, 0x6a9ad8, 'n'); // school
  house(18, 24.5, 7, 6, 0xf6dcc0, 0xd88a6a, 'n'); // shop
  house(-6, 28.5, 6, 4.5, 0xeee2d0, 0xc97a5a, 'n'); house(7, 28.5, 6, 4.5, 0xe9e4d8, 0x5aa070, 'n'); house(-26, 22, 5, 5, 0xf0e2c8, 0x8a6ab0, 'n'); house(26, 15, 5, 5, 0xefe6d6, 0x6a9ad8, 'n');
  const stall = grp(9, 0, 18); box(stall, 0, 0.5, 0, 3.4, 1, 1.4, 0xb9844c); for (const x of [-1.6, 1.6]) box(stall, x, 1.5, 0.6, 0.14, 3, 0.14, 0x7a5338); box(stall, 0, 3, 0.4, 3.8, 0.2, 2, 0xff9e8a); box(stall, 0, 3.12, 0.4, 3.8, 0.06, 0.4, 0xffffff);
  for (const [x, c] of [[-1.1, 0xff6b6b], [-0.4, 0xffd978], [0.4, 0xf28f3b], [1.1, 0x8ee08a]]) box(stall, x, 1.15, 0, 0.45, 0.3, 0.45, c, false);
  solid(7.2, 10.8, 17.2, 18.8);
  [[-29, 28, 1], [-22, 30, 0.9], [-29, 14, 0.9], [29, 29, 1], [22, 30.5, 0.8], [29, 22, 0.9], [-10, 31, 0.8], [14, 31, 0.9], [-29, 19, 0.8]].forEach((p) => tree(...p));
  [[-8, 22], [6, 22], [-4, 15], [4, 15], [-22, 16], [22, 20], [14, 27], [-13, 29]].forEach((p) => flowers(...p, pick([0xffde74, 0xffb3c7, 0xffffff])));
  for (let i = 0; i < 6; i++) box(scene, -27 + i * 1.2, 0.5, 26, 0.15, 1, 0.15, 0x9a7352); box(scene, -24, 0.8, 26, 7.2, 0.12, 0.12, 0xb38959);

  /* broken / repairable bridge at x = -14 */
  const bg = grp(-14, 0, 5); NPC.bridgeG = bg; NPC.planks = [];
  for (let i = 0; i < 12; i++) { const pl = box(bg, 0, 0.12, -4.95 + i * 0.9, 3.2, 0.2, 0.82, i % 2 ? 0xd9a76c : 0xe7bc86); NPC.planks.push(pl); }
  for (const s of [-1, 1]) { for (let i = 0; i < 5; i++) box(bg, s * 1.7, 0.3, -5 + i * 2.5, 0.25, 1.4, 0.25, 0x866448); box(bg, s * 1.7, 0.95, 0, 0.16, 0.16, 10.4, 0xb38959); }
  areas.push(NPC.bridgeArea = { x0: -15.5, x1: -12.5, z0: -0.6, z1: 10.6, tag: 'bridge', on: false });

  /* number path stones at x ~ 12 */
  const cols = [10.6, 12, 13.4], rowsZ = [9.2, 7.8, 6.4, 5.0, 3.6, 2.2, 0.8];
  rowsZ.forEach((z, r) => cols.forEach((x, c) => { const p = plat(x, z, 1.15, 1.15, 0.35, 0xd3d0e0, 0x9c97b2, { stone: true, r, c, bad: false, sunk: false }); p.on = false; p.mesh.position.y = -0.45; stones.push(p); }));

  /* north forest */
  [[-28, -2, 1], [-24, -6, 0.9], [-20, -1.5, 0.85], [-8, -3, 0.9], [-3, -6, 0.8], [5, -3, 0.95], [18, -2.5, 0.9], [24, -6, 1], [28, -2, 0.85], [-22, -12, 0.95], [-10, -15, 0.9], [8, -15, 0.85], [-2, -28, 1.1], [6, -29, 0.95], [-12, -27, 0.9], [26, -11, 0.9], [-27, -10, 0.85]].forEach((p) => tree(...p));
  [[16, -8], [20, -12], [-17, -24], [11, -26], [4, -22]].forEach(([x, z]) => pine(x, z, 1.05));
  [[-6, -8], [4, -10], [-18, -4], [14, -4], [-2, -20], [8, -20], [-24, -16]].forEach((p) => flowers(...p, pick([0xffde74, 0xffb3c7, 0xffffff, 0xb6a0ff])));
  [[-30, -6, 0.8], [30, -8, 0.7], [-8, -22, 0.6], [22, -14, 0.7]].forEach((p) => rock(...p));

  /* NW cliff with waterfall + stair */
  plat(-26.5, -24.5, 10, 13, 4, 0x9fd88a, 0x9a8f86);
  plat(-20.5, -21, 2, 2, 1, 0xb6b3c4, 0x9c97b2); plat(-20.5, -23.2, 2, 2, 2, 0xb6b3c4, 0x9c97b2); plat(-20.5, -25.4, 2, 2, 3, 0xb6b3c4, 0x9c97b2);
  const wf = grp(-27, 0, -17.9); NPC.falls = [];
  for (let i = 0; i < 5; i++) { const b = box(wf, -1 + i * 0.5, 2, 0, 0.5, 4, 0.3, i % 2 ? 0x8fd8f5 : 0x6ec6f2, false, { transparent: true, opacity: 0.85 }, true); NPC.falls.push(b); }
  box(scene, -27, 0.03, -16.5, 5, 0.06, 3, 0x5fc3e6, false); waters.push({ x0: -29.5, x1: -24.5, z0: -18, z1: -15 });
  box(scene, -27, 0.03, -7.5, 2.4, 0.06, 15, 0x5fc3e6, false); waters.push({ x0: -28.2, x1: -25.8, z0: -15, z1: 0 });
  plat(-27, -9, 3, 1.4, 0.35, 0xb9844c, 0x8a5a34);
  tree(-29.5, -29.5, 0.85, 4); tree(-23, -30, 0.8, 4);

  /* tree house */
  const tg = grp(-6, 0, -22); occl.push(tg); box(tg, 0, 2.2, 0, 1.6, 4.4, 1.6, 0x8c6348); circ(-6, -22, 1.0, 4.3);
  plat(-6, -22, 6, 6, 4.4, 0xd9a76c, 0x9a6d3c);
  const th = grp(-7.2, 4.4, -23.2); box(th, 0, 1.1, 0, 2.6, 2.2, 2.4, 0xe9c99a); box(th, 0, 2.4, 0, 3.2, 0.4, 3, 0x5aa070); box(th, 0, 2.8, 0, 2.2, 0.4, 2, 0x5aa070); solid(-8.5, -5.9, -24.4, -22, 7);
  box(tg, 0, 6.2, 0, 5, 1.4, 5, 0x3f9a62); box(tg, 1, 7.2, 0.5, 3, 1, 3, 0x52b878);
  plat(-2.2, -18.6, 1.8, 1.8, 1.1, 0xd9a76c, 0x9a6d3c); plat(-2.2, -20.8, 1.8, 1.8, 2.2, 0xd9a76c, 0x9a6d3c); plat(-2.2, -23, 1.8, 1.8, 3.3, 0xd9a76c, 0x9a6d3c);

  /* cave mountain (NE) */
  const mt = grp(22, 0, -24.5); occl.push(mt);
  for (const [x, z, w, d, h, c] of [[0, 0, 18, 14, 5, 0x8f8aa6], [-2, -1, 12, 9, 8, 0x9c97b2], [1, -2, 7, 5, 10.5, 0xa7a3bb], [6, 2, 5, 6, 6.5, 0x857f9c]]) box(mt, x, h / 2, z, w, h, d, c);
  box(mt, 1, 10.9, -2, 4, 0.6, 3, 0xffffff);
  box(mt, -2, 1.6, 7.05, 3.4, 3.2, 0.2, 0x2c2f45); box(mt, -2, 3.5, 7.1, 4.4, 0.6, 0.4, 0x6c667b);
  for (const x of [-4.1, 0.1]) box(mt, x, 1.8, 7.1, 0.8, 3.6, 0.6, 0x6c667b);
  NPC.caveSeal = box(mt, -2, 1.6, 7.2, 3.2, 3.0, 0.15, 0xb6a0ff, false, { transparent: true, opacity: 0.6, emissive: 0x8a6ab0, emissiveIntensity: 0.6 }, true);
  for (const [x, z, s] of [[-7, 7.6, 0.7], [4, 7.4, 0.6], [8, 6, 0.8]]) { gem(mt, x, s * 0.9, z, s, 0x8de1ef); gem(mt, x + 0.5, s * 0.5, z + 0.3, s * 0.55, 0xb6a0ff); }
  solid(13, 31, -31.5, -17.5);
  const panel = grp(17.8, 0, -16.6); box(panel, 0, 0.8, 0, 0.9, 1.6, 0.5, 0x6c667b); box(panel, 0, 1.45, 0.26, 0.7, 0.5, 0.05, 0x7de0b0, false, { emissive: 0x7de0b0, emissiveIntensity: 0.5 }, true); circ(17.8, -16.6, 0.6);

  /* ancient tree + boss + north gate */
  const at = grp(0, 0, -29); occl.push(at); box(at, 0, 3, 0, 3, 6, 3, 0x6b5236); box(at, 0, 7, 0, 9, 3, 7, 0x3f7a52); box(at, 0, 9, 0, 6, 2, 5, 0x52905f); circ(0, -29, 2.2);
  const gate = grp(0, 0, -31.3); box(gate, -2.6, 2, 0, 0.7, 4, 0.7, 0x6c667b); box(gate, 2.6, 2, 0, 0.7, 4, 0.7, 0x6c667b); box(gate, 0, 4.1, 0, 6, 0.6, 0.8, 0x9b94ae);
  NPC.gateBars = grp(0, 0, 0, gate); for (let i = 0; i < 8; i++) box(NPC.gateBars, -1.95 + i * 0.56, 1.7, 0, 0.18, 3.2, 0.22, 0xe0b85d);
  for (let i = 0; i < 9; i++) box(scene, 0, 0.05, -32 - i * 0.55, 5, 0.18, 0.5, i % 2 ? 0xd9a76c : 0xc89660, false);
  NPC.ship1 = shipModel(0, -41, 0);

  /* distant islands */
  const far = [[0, -95, 0x6ec6f2, 0xe6c47e, 'pirate'], [95, -45, 0xb2a6d1, 0x827792, 'cave'], [100, 40, 0xffffff, 0xc7d8ea, 'frost'], [-100, 35, 0xe6c47e, 0xb89157, 'ruins'], [-95, -50, 0xc9d6e6, 0x5a6b85, 'city'], [10, 110, 0xffffff, 0xb89cff, 'castle']];
  for (const [x, z, top, side, k] of far) {
    const g = grp(x, k === 'castle' ? 16 : 0, z); box(g, 0, -1.2, 0, 18, 2.4, 18, side, false); box(g, 0, 0.05, 0, 18, 0.3, 18, top, false);
    if (k === 'pirate') { box(g, 0, 0.3, 0, 12, 0.3, 12, 0xf7e3a6, false); box(g, 2, 1.2, 0, 6, 1.2, 2.4, 0x8a5a34, false); box(g, 2, 3.5, 0, 0.3, 4, 0.3, 0x5a3a28, false); box(g, 2.6, 3.8, 0, 1.6, 2, 0.1, 0xffffff, false); }
    if (k === 'cave') { box(g, 0, 3, 0, 9, 6, 9, 0x746d98, false); gem(g, 4, 1.4, 5, 1.2, 0x8de1ef); }
    if (k === 'frost') { box(g, 0, 3, 0, 9, 6, 9, 0xc9d6e6, false); box(g, 0, 6.8, 0, 5, 1.6, 5, 0xffffff, false); }
    if (k === 'ruins') { box(g, 0, 1.5, 0, 8, 3, 8, 0xd2ab6c, false); box(g, 0, 3.6, 0, 5, 1.2, 5, 0xe6c47e, false); box(g, 0, 4.8, 0, 2, 1.2, 2, 0xebc98e, false); }
    if (k === 'city') { for (const [a, b2, h] of [[-4, -3, 8], [0, 2, 12], [4, -2, 6], [3, 4, 9]]) box(g, a, h / 2, b2, 2.6, h, 2.6, 0x9fb6d8, false, { emissive: 0x4fa3ff, emissiveIntensity: 0.15 }); }
    if (k === 'castle') { box(g, 0, 3, 0, 8, 6, 8, 0xdfe5f0, false); for (const [a, b2] of [[-4, -4], [4, -4], [-4, 4], [4, 4]]) { box(g, a, 4.5, b2, 2, 9, 2, 0xdfe5f0, false); box(g, a, 9.5, b2, 2.4, 1.2, 2.4, 0xb89cff, false); } box(g, 0, 7, 0, 2, 2, 2, 0xffd978, false); }
  }
  for (const [x, z, y] of [[-40, -40, 17], [-5, -48, 19], [32, -42, 16], [60, 25, 18], [-55, 28, 16], [10, 50, 18]]) { const g = grp(x, y, z); box(g, 0, 0, 0, 7, 1.3, 2.6, 0xf5fbff, false, {}, true); box(g, -1.3, 0.9, 0, 3.5, 1.4, 2.4, 0xffffff, false, {}, true); }

  /* interiors (far away, reached through doors) */
  // school
  area(193, 207, -6, 6, 'school');
  box(scene, 200, -0.25, 0, 15, 0.5, 13, 0xd9b48a); for (let i = 0; i < 7; i++) box(scene, 194 + i * 2, 0.01, 0, 1.9, 0.02, 12.6, i % 2 ? 0xcfa678 : 0xd9b48a, false);
  box(scene, 200, 1.8, -6.6, 15, 3.6, 0.4, 0xf3e6c8); box(scene, 192.8, 1.8, 0, 0.4, 3.6, 13, 0xf3e6c8); box(scene, 207.2, 1.8, 0, 0.4, 3.6, 13, 0xf3e6c8);
  box(scene, 200, 2.2, -6.35, 6, 2, 0.1, 0x2f5a46); box(scene, 200, 2.2, -6.3, 5.6, 1.6, 0.05, 0x356b52, false);
  for (const [x, z] of [[196, -1], [200, -1], [204, -1], [196, 2.5], [200, 2.5], [204, 2.5]]) { box(scene, x, 0.7, z, 1.8, 0.1, 1.1, 0xb9844c); box(scene, x, 0.35, z, 1.6, 0.7, 0.9, 0x946238); solid(x - 0.9, x + 0.9, z - 0.55, z + 0.55); }
  box(scene, 200, 0.5, -4.5, 2.4, 1, 1, 0x8a5a34); solid(198.8, 201.2, -5, -4);
  // cave
  area(192, 210, 28, 46, 'cave');
  box(scene, 201, -0.25, 37, 19, 0.5, 19, 0x4a4660);
  for (const [x, z, w, d, h] of [[201, 27.6, 19, 0.8, 4], [201, 46.4, 19, 0.8, 0.6], [191.6, 37, 0.8, 19, 2.2], [210.4, 37, 0.8, 19, 2.2]]) box(scene, x, h / 2, z, w, h, d, 0x5a5574);
  for (let i = 0; i < 14; i++) { const x = 193 + rnd() * 16, z = 29 + rnd() * 16; if (Math.abs(x - 201) < 3 && z > 42) continue; const s = 0.4 + rnd() * 0.6; gem(scene, x, s, z, s, pick([0x8de1ef, 0xb6a0ff, 0x7de0b0])); }
  for (const [x, z] of [[195, 31], [207, 31], [195, 43], [207, 43]]) { const l = new THREE.PointLight(0xb6a0ff, 6, 14); l.position.set(x, 2.5, z); scene.add(l); }

  /* doors */
  doors.push({ id: 'schoolIn', x: -17, z: 20.8, to: { x: 200, z: 4.5, rot: Math.PI }, label: () => X('Masuk sekolah', 'Enter school') });
  doors.push({ id: 'schoolOut', x: 200, z: 5.6, to: { x: -17, z: 19.6, rot: 0 }, label: () => X('Keluar', 'Exit') });
  doors.push({ id: 'caveIn', x: 20, z: -16.6, to: { x: 201, z: 44, rot: Math.PI }, label: () => X('Masuk gua', 'Enter cave'), lock: () => !F().code });
  doors.push({ id: 'caveOut', x: 201, z: 45.6, to: { x: 20, z: -15.2, rot: 0 }, label: () => X('Keluar gua', 'Exit cave') });

  /* NPCs */
  const npc = (id, x, z, spec, kind, rot = 0) => { const g = character(spec, kind); g.position.set(x, 0, z); g.rotation.y = rot; scene.add(g); circ(x, z, 0.6); NPC[id] = g; return g; };
  npc('kakek', -3, 16, { skin: 0xe2ad84, hair: 0xeeeeee, shirt: 0x8a6a4a, pants: 0x5a4a3a, acc: 0, hat: '' }, 'elder', 0.3);
  npc('lala', 5, 24.5, { skin: 0xf1c9a5, hair: 0x3a2a20, shirt: 0xffa9cf, pants: 0x6a8ad8, acc: 0, hat: '' }, '', -0.3); NPC.lala.scale.setScalar(0.8);
  npc('lumut', -9, 25, { skin: 0xb88057, hair: 0x3a2a20, shirt: 0x6a9a5a, pants: 0x4a5a6a, acc: 0, hat: '' }, 'hatnpc', 0.4);
  npc('sari', 9, 19.4, { skin: 0xe9b991, hair: 0x2b2429, shirt: 0xd88a6a, pants: 0x6a5a8a, acc: 0, hat: '' }, 'apron', 0);
  npc('bayu', 16, 20.4, { skin: 0xc98d64, hair: 0x2b2429, shirt: 0x4f86e8, pants: 0x3d4f6b, acc: 0, hat: '' }, 'apron', 0.2);
  npc('bima', -16.6, 12, { skin: 0xc98d64, hair: 0x5a3a28, shirt: 0xc89b5a, pants: 0x5a4a3a, acc: 0, hat: '' }, 'hatnpc', 0.6);
  npc('udin', 15, 12, { skin: 0xa86b4c, hair: 0x2b2429, shirt: 0x3f8fd8, pants: 0x3d4f6b, acc: 0, hat: '' }, 'hatnpc', -0.5);
  npc('daun', 4, -14, { skin: 0xe9b991, hair: 0xd9d4cc, shirt: 0x9b7dc4, pants: 0x6a5a8a, acc: 0, hat: '' }, '', 0.2);
  npc('batu', 16.4, -15.6, { skin: 0xd9a07a, hair: 0xd9d4cc, shirt: 0x7a7090, pants: 0x4a4a5a, acc: 0, hat: '' }, 'elder', 0.3);
  npc('ratna', 200, -5.4, { skin: 0xf1c9a5, hair: 0x5a3a28, shirt: 0x5aa070, pants: 0x4a5a6a, acc: 0, hat: '' }, '', 0);
  npc('raja', -2, 21.5, { skin: 0xe6b287, hair: 0x8a5a34, shirt: 0xbb527a, pants: 0x46547b, acc: 0, hat: '' }, 'king', 0); NPC.raja.visible = false;

  /* monsters */
  const mon = (id, kind, x, z, rot = 0) => { const g = monsterModel(kind); g.position.set(x, 0, z); g.rotation.y = rot; scene.add(g); NPC[id] = g; circ(x, z, kind === 'akar' ? 2 : 1.2); return g; };
  mon('m1', 'jamur', -12, -6, 0.4); mon('m2', 'serigala', 12, -9, -0.5); mon('m3', 'golem', 201, 33, 0); mon('boss', 'akar', BOSS_POS.x, BOSS_POS.z, 0); NPC.boss.scale.setScalar(1.1);

  /* chests (stage) + secret chests */
  const chest = (x, z, y = 0, secret = false) => { const g = grp(x, y, z); if (!secret) box(g, 0, 0.1, 0, 2.4, 0.2, 2.0, 0xe4b75b); box(g, 0, 0.62, 0, 1.6, 0.8, 1.05, secret ? 0x5a4a8a : 0x8d5639); const lid = grp(0, 1.02, -0.52, g); box(lid, 0, 0.12, 0.52, 1.66, 0.28, 1.1, secret ? 0x7a68b8 : 0xbc7947); for (const xx of [-0.6, 0.6]) box(g, xx, 0.64, 0.54, 0.16, 0.86, 0.08, 0xf4c355); box(g, 0, 0.8, 0.56, 0.26, 0.3, 0.1, 0xffda72); g.userData.lid = lid; if (!y) circ(x, z, 0.9); return g; };
  NPC.c1 = chest(-21, 13.5); NPC.c2 = chest(2.5, -13.5); NPC.c3 = chest(-19, -7.5);
  NPC.x1 = chest(-28.5, -27.5, 4, true); NPC.x2 = chest(207, 30, 0, true);
  /* gems + chicks */
  NPC.gems = [[-27, -21, 5.2], [-4.6, -20.6, 5.6], [195, 30, 1.2]].map(([x, z, y], k) => { const g = grp(x, y, z); const m = gem(g, 0, 0, 0, 0.42, 0x3fe08a); return { k, g, m, x, z, y }; });
  NPC.chicks = [[14, 28.5], [-22.5, 27.5], [25, 11.5], [-25, 12]].map(([x, z], k) => { const g = petModel('chick'); g.position.set(x, 0, z); g.scale.setScalar(0.8); scene.add(g); return { k, g, x, z }; });

  buildPirate(); buildCavern(); buildFrozen(); buildRuins(); buildCity(); buildKingdom(); buildSky(); buildOcean();
  defineTargets(); defineTargets2(); defineTargets3(); defineTargets4(); defineTargets5(); defineTargets6(); defineTargets7(); defineTargets8(); defineTargets9();
  pet = petModel(S.pet); scene.add(pet); makeArrow(); makeBeacons();
  makePlayer(); refreshWorld();
  world = true; addEventListener('resize', resize); resize();
}
function makePlayer() { if (!scene) return; if (player) scene.remove(player); player = character(heroSpec()); scene.add(player); player.position.set(P.x, P.y, P.z); }
function makePet() { if (!scene) return; const p = pet ? pet.position.clone() : null; if (pet) scene.remove(pet); pet = petModel(S.pet || 'cat'); evolvePet(pet, S.pet || 'cat', petLevel()); if (p) pet.position.copy(p); scene.add(pet); }
function resize() { if (!renderer) return; renderer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.fov = camera.aspect < 0.9 ? 60 : 50; camera.updateProjectionMatrix(); }

/* fog of forgetting: the world loses colour until knowledge returns */
let greyNow = -1;
function applyGrey() {
  const g = WORLD() === 9 ? (F9().boss ? 0 : 0.5 * (1 - stages9Done() / STAR9.length * 0.85)) : WORLD() === 8 ? (F8().boss ? 0 : 0.5 * (1 - stages8Done() / STAR8.length * 0.85)) : WORLD() === 7 ? (F7().boss ? 0 : 0.5 * (1 - stages7Done() / STAR7.length * 0.85)) : WORLD() === 6 ? (F6().boss ? 0 : 0.5 * (1 - stages6Done() / STAR6.length * 0.85)) : WORLD() === 5 ? (F5().boss ? 0 : 0.5 * (1 - stages5Done() / STAR5.length * 0.85)) : WORLD() === 4 ? (F4().boss ? 0 : 0.5 * (1 - stages4Done() / STAR4.length * 0.85)) : WORLD() === 3 ? (F3().boss ? 0 : 0.45 * (1 - stages3Done() / STAR3.length * 0.85)) : WORLD() === 2 ? (F2().boss ? 0 : 0.55 * (1 - stages2Done() / STAR2.length * 0.85)) : (F().boss ? 0 : 0.55 * (1 - stagesDone() / STAR_STAGES.length * 0.85));
  if (Math.abs(g - greyNow) < 0.005) return; greyNow = g;
  const tmp = new THREE.Color();
  mats.forEach((m) => { if (m.userData.keep) return; const b = m.userData.base; const l = b.r * 0.3 + b.g * 0.59 + b.b * 0.11; tmp.setRGB(l * 0.95 + 0.04, l * 0.95 + 0.03, l + 0.06); m.color.copy(b).lerp(tmp, g); });
  if (WORLD() === 6) { scene.fog.color.set(0xdfe9f7); scene.fog.near = 45; scene.fog.far = 130; scene.background.set(0xbfd6f2).lerp(new THREE.Color(0xc4c8d0), g); }
  else if (WORLD() === 9) { scene.fog.color.set(0x9fe0ea).lerp(new THREE.Color(0x6f8a96), g); scene.fog.near = 30; scene.fog.far = 110; scene.background.set(0x5fb3d0).lerp(new THREE.Color(0x3a5a6a), g); }
  else if (WORLD() === 8) { scene.fog.color.set(0xf6f1ff); scene.fog.near = 45; scene.fog.far = 135; scene.background.set(0xcfe6ff).lerp(new THREE.Color(0xc8c4d0), g); }
  else if (WORLD() === 7) { scene.fog.color.set(0xf0e6f7); scene.fog.near = 45; scene.fog.far = 130; scene.background.set(0xd9c8ff).lerp(new THREE.Color(0xc8c4d0), g); }
  else if (WORLD() === 5) { scene.fog.color.set(0xf3e2bf); scene.fog.near = 45; scene.fog.far = 130; scene.background.set(0xf7d9a0).lerp(new THREE.Color(0xcfc8bc), g); }
  else if (WORLD() === 4) { scene.fog.color.set(0xe4f0f8); scene.fog.near = 40; scene.fog.far = 120; scene.background.set(0xcfe8f7).lerp(new THREE.Color(0xc4c8d0), g); }
  else if (WORLD() === 3) { scene.fog.color.set(0x2e2a48); scene.fog.near = 26; scene.fog.far = 80; scene.background.set(0x2b2745).lerp(new THREE.Color(0x3a3a48), g); }
  else { scene.fog.near = 50; scene.fog.far = 140; scene.fog.color.setRGB(0.72 + 0.1 * (1 - g), 0.78 + 0.08 * (1 - g), 0.86); scene.background.copy(new THREE.Color(0xa3ddf6)).lerp(new THREE.Color(0xb9bfd0), g); }
}

/* ================= targets ================= */
function T(o) { o.i = targets.length; targets.push(o); return o; }
function defineTargets() {
  const st = (id) => !W().stars[id];
  T({ id: 'kakek', x: -3, z: 16, mark: () => !F().prologue || F().gemsQ === 0 || (F().gemsQ === 1 && F().gems.length === 3), label: () => X('Elder Rowan · bicara', 'Elder Rowan · talk'), act: talkKakek });
  T({ id: 'lala', x: 5, z: 24.5, mark: () => F().chicksQ === 0 || (F().chicksQ === 1 && F().chicks.length === 4), label: () => X('Lily · bicara', 'Lily · talk'), act: talkLala });
  T({ id: 'kilat', x: -9, z: 25, num: 1, mark: () => st('kilat'), label: () => X(`Coach Max · ${kilatName()}`, 'Coach Max · Speed Math'), act: talkLumut });
  T({ id: 'market', x: 9, z: 19.4, num: 2, mark: () => st('market'), label: () => X('Mrs. Sally · Tantangan Pasar', 'Mrs. Sally · Market'), act: talkSari });
  T({ id: 'shop', x: 16, z: 20.4, label: () => X('Mr. Ben · Toko', 'Mr. Ben · Shop'), act: openShop });
  T({ id: 'c1', x: -21, z: 13.5, num: 3, mark: () => st('c1'), label: () => X('Peti Harta · 5 soal', 'Treasure Chest · 5 questions'), act: () => chestStage('c1') });
  T({ id: 'bridge', x: -16.6, z: 12, num: 4, mark: () => !F().bridge, label: () => X('Builder Bram · Bangun Jembatan', 'Builder Bram · Build the Bridge'), act: talkBima });
  T({ id: 'path', x: 15, z: 12, num: 5, mark: () => !F().path, label: () => X('Fisher Finn · Jalur Angka', 'Fisher Finn · Number Path'), act: talkUdin });
  T({ id: 'school', x: 200, z: -5.2, r: 2.8, num: 6, mark: () => st('school'), label: () => X('Ms. Rachel · Kelas', 'Ms. Rachel · Class'), act: talkRatna });
  T({ id: 'm1', x: -12, z: -6, num: 7, r: 3, mark: () => !F().monsters.m1, avail: () => !F().monsters.m1, label: () => X('Jamur Kabut · duel', 'Fog Mushroom · duel'), act: () => startDuel('m1') });
  T({ id: 'c2', x: 2.5, z: -13.5, num: 8, mark: () => st('c2'), label: () => X('Peti Harta · 5 soal', 'Treasure Chest · 5 questions'), act: () => chestStage('c2') });
  T({ id: 'read', x: 4, z: -14, num: 9, mark: () => st('read'), label: () => X('Granny Willow · Cerita', 'Granny Willow · Story'), act: talkDaun });
  T({ id: 'm2', x: 12, z: -9, num: 10, r: 3, mark: () => !F().monsters.m2, avail: () => !F().monsters.m2, label: () => X('Serigala Kabut · duel', 'Fog Wolf · duel'), act: () => startDuel('m2') });
  T({ id: 'c3', x: -19, z: -7.5, num: 11, mark: () => st('c3'), label: () => X('Peti Harta · 5 soal', 'Treasure Chest · 5 questions'), act: () => chestStage('c3') });
  T({ id: 'code', x: 17.8, z: -16, num: 12, mark: () => !F().code, label: () => X('Pintu Kode Gua', 'Cave Code Door'), act: talkBatu });
  T({ id: 'm3', x: 201, z: 33, num: 13, r: 3.4, mark: () => !F().monsters.m3, avail: () => !F().monsters.m3, label: () => X('Golem Kabut · duel', 'Fog Golem · duel'), act: () => startDuel('m3') });
  T({ id: 'x1', x: -28.5, z: -27.5, y: 4, mark: () => !F().secrets.includes('x1'), avail: () => !F().secrets.includes('x1'), label: () => X('Peti Rahasia', 'Secret Chest'), act: () => secretChest('x1') });
  T({ id: 'x2', x: 207, z: 30, mark: () => !F().secrets.includes('x2'), avail: () => !F().secrets.includes('x2'), label: () => X('Peti Rahasia', 'Secret Chest'), act: () => secretChest('x2') });
  T({ id: 'boss', x: BOSS_POS.x, z: BOSS_POS.z, r: 4.2, mark: () => !F().boss && starsTotal() >= BOSS_STARS, avail: () => !F().boss, label: () => X('Old Root · Penjaga Hutan', 'Old Root · Forest Guardian'), act: talkBoss });
  T({ id: 'gate', x: 0, z: -27, r: 4.6, avail: () => F().boss, label: () => X('Kapal ke Pirate Bay', 'Ship to Pirate Bay'), act: () => shipMenu(1) });
  doors.forEach((d) => T({ id: d.id, x: d.x, z: d.z, r: 2, door: d, label: () => d.lock && d.lock() ? X('Pintu gua masih tersegel', 'The cave is sealed') : d.label(), act: () => useDoor(d) }));
  targets.forEach((t) => { if (t.mark) addMarker(t); });
}
function addMarker(t) {
  const big = ['m1', 'm2', 'm3', 'boss'].includes(t.id);
  const y = (t.y || 0) + (t.id === 'boss' ? 7.8 : t.id === 's_boss' ? 6.6 : t.id === 'o_boss' ? 6.8 : big ? 3.9 : t.id.startsWith('c') || t.id.startsWith('x') ? 2.3 : 3.5);
  const g = grp(t.x, y, t.z); const d = gem(g, 0, 0, 0, 0.32, 0xffcf60);
  if (t.num) { const sp = sprite(String(t.num)); sp.position.set(0, 0.95, 0); g.add(sp); }
  const ring = new THREE.Mesh(new THREE.RingGeometry(1.15, 1.3, 32), new THREE.MeshBasicMaterial({ color: 0xffd96c, transparent: true, opacity: 0.85, side: THREE.DoubleSide }));
  ring.rotation.x = -Math.PI / 2; ring.position.set(t.x, (t.y || 0) + 0.08, t.z); scene.add(ring);
  markers.push({ g, d, ring, t, y });
}
function refreshWorld() {
  const f = F();
  markers.forEach((m) => { const on = !!m.t.mark(); m.g.visible = on; m.ring.visible = on; });
  ['c1', 'c2', 'c3', 'x1', 'x2'].forEach((k) => { const done = k.startsWith('x') ? f.secrets.includes(k) : !!W().stars[k]; NPC[k].userData.lid.rotation.x = done ? -1.1 : 0; });
  NPC.planks.forEach((p, i) => { p.visible = f.bridge || [0, 1, 4, 9, 11].includes(i); });
  NPC.bridgeArea.on = f.bridge;
  stones.forEach((s) => { if (f.path && !pathRun) { s.on = true; s.sunk = false; s.bad = false; s.mesh.position.y = 0; if (s.label) { s.mesh.remove(s.label); s.label = null; } } else if (!pathRun) { s.on = false; s.mesh.position.y = -0.45; } });
  NPC.caveSeal.visible = !f.code;
  ['m1', 'm2', 'm3'].forEach((k) => { if (!(duel && duel.id === k)) NPC[k].visible = !f.monsters[k]; colliders.forEach((c) => { if (!c.rect && Math.abs(c.x - NPC[k].position.x) < 0.01 && Math.abs(c.z - NPC[k].position.z) < 0.01) c.off = !!f.monsters[k]; }); });
  NPC.boss.visible = !f.boss; NPC.gateBars.visible = !f.boss;
  colliders.forEach((c) => { if (!c.rect && Math.abs(c.x - BOSS_POS.x) < 0.01 && Math.abs(c.z - BOSS_POS.z) < 0.01) c.off = f.boss; });
  NPC.gems.forEach((g) => { g.g.visible = !f.gems.includes(g.k); });
  NPC.chicks.forEach((c) => { const got = f.chicks.includes(c.k); c.g.visible = !got || f.chicksQ === 2; if (got && f.chicksQ === 2) c.g.position.set(5 + (c.k - 1.5) * 0.9, 0, 26); });
  NPC.raja.visible = f.boss;
  if (PB.ship) refreshWorld2();
  if (CV.ship) refreshWorld3();
  if (FP.ship) refreshWorld4();
  if (RU.ship) refreshWorld5();
  if (FC.ship) refreshWorld6();
  if (FK.ship) refreshWorld7();
  if (FS.ship) refreshWorld8();
  if (FO.ship) refreshWorld9();
  applyGrey();
}

/* ================= HUD ================= */
let near = null, hudKey = '';
function objective() {
  const f = F();
  if (!guide && nextReady()) return shipObjective();
  if (!guide && WORLD() === 2) return objective2();
  if (!guide && WORLD() === 3) return objective3();
  if (!guide && WORLD() === 4) return objective4();
  if (!guide && WORLD() === 5) return objective5();
  if (!guide && WORLD() === 6) return objective6();
  if (!guide && WORLD() === 7) return objective7();
  if (!guide && WORLD() === 8) return objective8();
  if (!guide && WORLD() === 9) return objective9();
  if (guide) { const g = guidePoint(); const d = g ? Math.round(Math.hypot(g.x - P.x, g.z - P.z)) : 0; return [X('Tujuan: ', 'Goal: ') + stageName(guide), g && g !== guide ? X(`Lewat pintu dulu · ${d} m`, `Go through the door first · ${d} m`) : `${d} m · ${X('ikuti panah emas', 'follow the golden arrow')}`]; }
  if (!f.prologue) return [X('Temui Elder Rowan', 'Meet Elder Rowan'), X('Ia menunggu di dekat sumur desa.', 'He waits by the village well.')];
  if (f.boss) return [X('Kristal Alam kembali!', 'Nature Crystal restored!'), X('Kapal di gerbang utara (di belakang pohon purba) bisa membawamu ke pulau lain.', 'The ship at the north gate (behind the ancient tree) can take you to other islands.')];
  const s = starsTotal();
  if (s >= BOSS_STARS) return [X('Tantang Old Root', 'Challenge Old Root'), X('Penjaga Hutan menunggu di pohon purba utara.', 'The guardian waits at the ancient tree up north.')];
  if (!f.path && !f.bridge) return [X('Seberangi sungai', 'Cross the river'), X('Bantu Fisher Finn (5) atau Builder Bram (4).', 'Help Fisher Finn (5) or Builder Bram (4).')];
  return [X(`Kumpulkan ${BOSS_STARS}★ untuk menantang Penjaga`, `Collect ${BOSS_STARS}★ to face the Guardian`), X('Ikuti penanda emas bernomor.', 'Follow the numbered golden markers.')];
}
function areaName() { if (WORLD() === 9) return P.z < OZ - 23.6 && P.x > 14 ? X('Gua Okto', "Okto's Cave") : P.x > 14 ? X('Tebing Timur', 'East Reef') : P.x > 6 ? X('Palung Bercahaya', 'Glowing Trench') : P.z < OZ - 10 ? X('Kapal Karam', 'Shipwreck') : P.z > OZ + 22 ? X('Dermaga Gelembung', 'Bubble Dock') : X('Taman Karang', 'Coral Garden');
  if (WORLD() === 8) return P.z < SZ - 23.6 && P.x > 14 ? X('Aula Perpustakaan', 'Library Hall') : P.x > 8 ? X('Pulau Perpustakaan', 'Library Isle') : P.z < SZ - 10 ? X('Menara Bintang', 'Star Tower') : X('Kota Awan', 'Cloud Town');
  if (WORLD() === 6) return P.x > 8 ? X('Distrik Sains', 'Science District') : P.z < NZ - 23.6 ? X('Lab Rahasia', 'Secret Lab') : P.z < NZ - 10 ? X('Observatorium', 'Observatory') : X('Alun-alun Kota', 'City Square');
  if (WORLD() === 7) return P.z < KZ - 23.6 && P.x > 14 ? X('Ruang Singgasana', 'Throne Room') : P.x > 8 ? X('Halaman Dalam', 'Inner Courtyard') : P.z < KZ - 10 ? X('Perpustakaan Raja', 'Royal Library') : X('Kota Kerajaan', 'Royal Town');
  if (WORLD() === 5) return P.x > 8 ? X('Lembah Raja', 'Valley of Kings') : P.z < RZ - 23.6 ? X('Makam Rahasia', 'Secret Tomb') : P.z < RZ - 10 ? X('Kuil Piramida', 'Pyramid Temple') : X('Pasar Oasis', 'Oasis Bazaar');
  if (WORLD() === 4) return P.x > 8 ? X('Thunder Volcano', 'Thunder Volcano') : P.z < 290 ? X('Puncak Salju', 'Snow Peaks') : X('Desa Salju', 'Snow Village');
  if (WORLD() === 3) return P.x < 272 ? X('Lorong Rahasia', 'Secret Tunnel') : P.z < -16 ? X('Mesin Kristal', 'Crystal Engine') : P.z > 10 ? X('Kemah Tambang', 'Mining Camp') : X('Gua Utama', 'Main Cavern');
  if (WORLD() === 2) return P.x > -262 ? X('Pulau Tengkorak', 'Skull Isle') : P.z > 10 ? X('Pelabuhan', 'Harbour') : X('Pantai Karang', 'Coral Beach');
 return IN(P.x) ? (P.z > 20 ? X('Gua Kristal', 'Crystal Grotto') : X('Sekolah Desa', 'Village School')) : P.z > 0 ? X('Desa Zamrud', 'Emerald Village') : X('Hutan Utara', 'North Woods'); }
function updateHUD() {
  hudKey = '';
  $('hudArea').textContent = `World ${WORLD()} · ${areaName()}`;
  const lv = levelOf(S.xp); $('hudName').textContent = `${S.name} · Lv ${lv}`;
  $('xpbar').style.width = Math.min(100, ((S.xp - xpFor(lv)) / (xpFor(lv + 1) - xpFor(lv))) * 100) + '%';
  $('coins').textContent = S.coins; $('crystals').textContent = `${S.crystals}/7`;
  const [a, b] = objective(); $('mTitle').textContent = `${a} · ★ ${curStars()}/39`; $('mHint').textContent = b;
  $('comboBox').classList.toggle('hidden', combo < 2 && !shieldOn); $('comboBox').textContent = `${combo >= 2 ? `Combo x${combo}` : ''}${shieldOn ? X('  · Perisai', '  · Shield') : ''}`;
  $('actBtn').disabled = !near; $('near').textContent = near ? near.label() : IN(P.x) ? X('Pintu keluar: gerbang hijau KELUAR 🚪', 'Exit: the green EXIT gate 🚪') : X('Ikuti penanda emas ✦', 'Follow the golden markers ✦');
  $('runLbl').textContent = X('Lari', 'Run'); $('jumpLbl').textContent = X('Lompat', 'Jump'); $('actLbl').textContent = X('Interaksi', 'Interact');
  $('keys').textContent = X('WASD jalan (tahan = lari) · Shift lari · Spasi lompat · E interaksi · M peta', 'WASD move (hold = run) · Shift run · Space jump · E interact · M map');
}
let toastT = null;
/* ================= sound (v0.8.3): short gentle tones made in the browser, no sound files =================
   iPhone only allows sound after a tap, so the audio starts on the first touch or key press.
   Menu > "Suara" turns it off and on (saved on this device). */
let AC = null, ACout = null; const lastSfx = {};
const soundOn = () => DB.sound !== false;
function audioUnlock() {
  if (!soundOn() && !musicOn()) return;
  try {
    if (!AC) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return; AC = new C(); ACout = AC.createGain(); ACout.gain.value = 0.22; ACout.connect(AC.destination); }
    if (AC.state !== 'running') AC.resume();
    musicWake();
    if (!audioUnlock.done) { const b = AC.createBuffer(1, 1, 22050), s = AC.createBufferSource(); s.buffer = b; s.connect(AC.destination); s.start(0); audioUnlock.done = true; }
  } catch (e) { /* no audio on this device */ }
}
['pointerdown', 'touchend', 'keydown', 'click'].forEach((n) => addEventListener(n, audioUnlock, { capture: true, passive: true }));
function tone(f0, f1, t0, dur, type, vol) {
  const o = AC.createOscillator(), gn = AC.createGain(); o.type = type || 'sine';
  o.frequency.setValueAtTime(f0, t0); if (f1 && f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t0 + dur);
  gn.gain.setValueAtTime(0.0001, t0); gn.gain.exponentialRampToValueAtTime(vol || 0.6, t0 + 0.012); gn.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(gn); gn.connect(ACout); o.start(t0); o.stop(t0 + dur + 0.03);
}
const SFX = {
  jump: (t) => tone(330, 640, t, 0.14, 'sine', 0.6),
  right: (t) => { tone(1047, 0, t, 0.12, 'triangle', 0.7); tone(1568, 0, t + 0.09, 0.22, 'triangle', 0.7); },
  wrong: (t) => tone(250, 175, t, 0.22, 'sine', 0.4),
  star: (t) => [1047, 1319, 1568, 2093].forEach((f, i) => tone(f, 0, t + i * 0.08, 0.24, 'triangle', 0.55)),
  boss: (t) => { [523, 659, 784].forEach((f, i) => tone(f, 0, t + i * 0.14, 0.2, 'triangle', 0.75)); [[1047, 'triangle', 0.8], [784, 'sine', 0.45], [659, 'sine', 0.35]].forEach(([f, ty, v]) => tone(f, 0, t + 0.44, 0.75, ty, v)); },
  // v0.8.4: splash, pickup, door, ship horn, crystal restored, button click
  splash: (t) => { noise(t, 0.38, 900, 0.5); tone(520, 140, t, 0.2, 'sine', 0.35); tone(700, 1100, t + 0.16, 0.08, 'sine', 0.2); tone(820, 1300, t + 0.24, 0.07, 'sine', 0.16); },
  pickup: (t) => { tone(1568, 0, t, 0.09, 'triangle', 0.55); tone(2093, 0, t + 0.07, 0.2, 'triangle', 0.5); },
  door: (t) => { noise(t, 0.12, 400, 0.35); tone(196, 147, t, 0.12, 'triangle', 0.45); tone(392, 0, t + 0.1, 0.16, 'sine', 0.3); },
  horn: (t) => { tone(220, 0, t, 0.5, 'triangle', 0.4); tone(277, 0, t, 0.5, 'sine', 0.3); tone(220, 0, t + 0.62, 0.7, 'triangle', 0.4); tone(277, 0, t + 0.62, 0.7, 'sine', 0.3); },
  crystal: (t) => { [784, 988, 1175, 1568, 1976, 2349].forEach((f, i) => tone(f, 0, t + i * 0.07, 0.5, 'triangle', 0.4)); [[1047, 'sine'], [1319, 'sine'], [1568, 'triangle']].forEach(([f, ty]) => tone(f, 0, t + 0.5, 1.1, ty, 0.35)); },
  click: (t) => tone(1200, 900, t, 0.035, 'sine', 0.25)
};
function noise(t0, dur, cut, vol) { // soft filtered noise for splash and door
  const n = Math.floor(AC.sampleRate * dur), b = AC.createBuffer(1, n, AC.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
  const s = AC.createBufferSource(), f = AC.createBiquadFilter(), gn = AC.createGain(); s.buffer = b; f.type = 'lowpass'; f.frequency.value = cut;
  gn.gain.setValueAtTime(vol, t0); gn.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  s.connect(f); f.connect(gn); gn.connect(ACout); s.start(t0); s.stop(t0 + dur + 0.02);
}
// soft click on on-screen buttons (jump has its own sound; answers get right/wrong instead)
addEventListener('pointerdown', (e) => { const b = e.target && e.target.closest && e.target.closest('button'); if (!b || b.disabled || b.id === 'jumpBtn') return; audioUnlock(); sfx('click'); }, { capture: true, passive: true });
function sfx(name) {
  if (!soundOn() || !AC || AC.state !== 'running' || document.hidden || !SFX[name]) return;
  const now = AC.currentTime; if (lastSfx[name] && now - lastSfx[name] < 0.06) return; lastSfx[name] = now;
  try { SFX[name](now + 0.01); } catch (e) { /* ignore */ }
  if (name !== 'click' && MU.master) { musicDuck(); musicTick(); }
}
/* ================= background music (v0.8.5): soft tunes made in the browser, no music files =================
   Each island has its own gentle loop (own key, speed and instrument); the cave, the school and boss duels have their own.
   It starts after the first tap (iPhone rule), stays well under the sound effects, dips a little while a question is open
   and when an effect plays, and stops while the game is in the background. Menu > "Musik" turns it off and on, separately from "Suara". */
const musicOn = () => DB.music !== false;
const MUSIC_VOL = 0.07; // whole music level (sound effects use 0.22)
const MID = (m) => 440 * Math.pow(2, (m - 69) / 12);
// scale = semitones from the root; prog = chord roots as scale steps; mel = lead voice wave; feel: 'bell' long ring, 'arp' arpeggio, 'pulse' soft beat
const THEMES = {
  w1: { root: 60, scale: [0, 2, 4, 7, 9], prog: [0, 5, 3, 4], bpm: 84, mel: 'sine', pad: 'sine', bright: 1500, seed: 11 },          // Emerald Forest: C pentatonic, flute
  w2: { root: 62, scale: [0, 2, 4, 5, 7, 9, 10], prog: [0, 3, 6, 4], bpm: 100, mel: 'triangle', pad: 'triangle', bright: 1300, seed: 23, swing: 0.18 }, // Pirate Bay: D mixolydian sway
  w3: { root: 57, scale: [0, 3, 5, 7, 10], prog: [0, 3, 4, 0], bpm: 68, mel: 'sine', pad: 'sine', bright: 1100, seed: 37, feel: 'bell', sparse: 0.55 }, // Crystal Cavern: A minor bells
  w4: { root: 64, scale: [0, 2, 4, 6, 7, 9, 11], prog: [0, 3, 1, 4], bpm: 72, mel: 'sine', pad: 'sine', bright: 1800, seed: 41, feel: 'bell', sparse: 0.5 }, // Frozen Peaks: E lydian celesta
  w5: { root: 62, scale: [0, 1, 4, 5, 7, 8, 10], prog: [0, 1, 3, 0], bpm: 80, mel: 'triangle', pad: 'sine', bright: 1200, seed: 53 },  // Ancient Ruins: D desert scale
  w6: { root: 65, scale: [0, 2, 4, 7, 9], prog: [0, 3, 4, 5], bpm: 96, mel: 'triangle', pad: 'sine', bright: 1600, seed: 67, feel: 'arp' }, // Future City: F arpeggios
  w7: { root: 58, scale: [0, 2, 4, 5, 7, 9, 11], prog: [0, 3, 4, 0], bpm: 88, mel: 'triangle', pad: 'triangle', bright: 1400, seed: 71 }, // Royal Kingdom: Bb major, regal
  w9: { root: 57, scale: [0, 2, 3, 7, 9], prog: [0, 5, 3, 4], bpm: 70, mel: 'sine', pad: 'sine', bright: 1300, seed: 97, feel: 'bell', sparse: 0.55 }, // Ocean Deep: slow, watery bells
  w8: { root: 63, scale: [0, 2, 4, 7, 9], prog: [0, 3, 4, 2], bpm: 76, mel: 'sine', pad: 'sine', bright: 1700, seed: 89, feel: 'bell', sparse: 0.5 }, // Rainbow Sky: Eb pentatonic, dreamy bells
  cave: { root: 53, scale: [0, 3, 5, 7, 10], prog: [0, 4, 3, 0], bpm: 62, mel: 'sine', pad: 'sine', bright: 900, seed: 83, feel: 'bell', sparse: 0.62 }, // cave: low and calm
  school: { root: 65, scale: [0, 2, 4, 5, 7, 9, 11], prog: [0, 3, 4, 0], bpm: 96, mel: 'triangle', pad: 'sine', bright: 1700, seed: 97 }, // school: cheerful F major
  boss: { root: 57, scale: [0, 2, 3, 5, 7, 8, 10], prog: [0, 5, 6, 4], bpm: 110, mel: 'triangle', pad: 'triangle', bright: 1300, seed: 101, feel: 'pulse' } // boss: A minor, brave but soft
};
const MU = { key: null, bus: null, step: 0, next: 0, theme: null, tune: null, timer: null, master: null, duck: 1 };
function makeTune(th) { // a fixed 8-bar melody per theme, so each island has its own recognisable song that loops
  let s = th.seed; const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  const n = th.scale.length, bars = [];
  for (let b = 0; b < 8; b++) {
    const chord = th.prog[b % 4], notes = []; let last = chord;
    for (let i = 0; i < 8; i++) {
      const rest = (i % 2 === 1 && rnd() < (th.sparse || 0.35)) || (b % 4 === 3 && i >= 6);
      if (rest) { notes.push(null); continue; }
      const tones = [chord, chord + 2, chord + 4]; // chord tones in scale steps
      const st = (i % 4 === 0) ? tones[Math.floor(rnd() * 3)] : last + (rnd() < 0.5 ? -1 : 1) * (rnd() < 0.7 ? 1 : 2);
      last = Math.max(-2, Math.min(n + 4, st)); notes.push(last);
    }
    bars.push(notes);
  }
  return bars;
}
const deg = (th, d, oct) => { const n = th.scale.length; const o = Math.floor(d / n), k = ((d % n) + n) % n; return th.root + th.scale[k] + 12 * (o + (oct || 0)); };
function mNote(bus, f, t, dur, type, vol, att, cut) {
  const o = AC.createOscillator(), gn = AC.createGain(); o.type = type; o.frequency.setValueAtTime(f, t);
  gn.gain.setValueAtTime(0.0001, t); gn.gain.linearRampToValueAtTime(vol, t + (att || 0.02)); gn.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  if (cut) { const fl = AC.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = cut; o.connect(fl); fl.connect(gn); } else o.connect(gn);
  gn.connect(bus); o.start(t); o.stop(t + dur + 0.05);
}
function mSchedule() {
  if (!MU.bus || !MU.theme || !AC || AC.state !== 'running') return;
  const th = MU.theme, eighth = 60 / th.bpm / 2;
  if (MU.next < AC.currentTime) MU.next = AC.currentTime + 0.05;
  while (MU.next < AC.currentTime + 0.45) {
    const t = MU.next, i = MU.step % 8, bar = Math.floor(MU.step / 8) % 8, chord = th.prog[bar % 4];
    const sw = th.swing && i % 2 === 1 ? eighth * th.swing : 0;
    if (i === 0) { // soft pad chord and bass at the start of each bar
      [0, 2, 4].forEach((d) => mNote(MU.bus, MID(deg(th, chord + d, -1)), t, eighth * 8.4, th.pad, 0.09, 0.5, th.bright * 0.7));
      mNote(MU.bus, MID(deg(th, chord, -2)), t, eighth * 3.5, 'triangle', 0.16, 0.03, 600);
    }
    if (th.feel === 'pulse' && i % 2 === 0) mNote(MU.bus, MID(deg(th, chord, -2)), t, eighth * 0.9, 'triangle', 0.1, 0.01, 500);
    if (th.feel === 'arp') mNote(MU.bus, MID(deg(th, chord + [0, 2, 4, 7][i % 4], 0)), t, eighth * 1.2, 'sine', 0.06, 0.01, th.bright);
    const m = MU.tune[bar][i];
    if (m !== null) {
      const bell = th.feel === 'bell';
      mNote(MU.bus, MID(deg(th, m, bell ? 1 : 0)), t + sw, bell ? eighth * 5 : eighth * 1.7, th.mel, bell ? 0.12 : 0.14, bell ? 0.005 : 0.03, th.bright);
      if (bell) mNote(MU.bus, MID(deg(th, m, 2)), t + sw, eighth * 3, 'sine', 0.03, 0.005);
    }
    MU.step++; MU.next += eighth;
  }
}
function musicKey() {
  if (typeof active === 'undefined' || !active) return 'w1';
  if (duel && /boss$/.test(duel.id)) return 'boss';
  if (IN(P.x)) return inSchool(P.x, P.z) ? 'school' : 'cave';
  return 'w' + WORLD();
}
function musicSetKey(k) { // fade the old tune out and start the new one from its first bar
  if (k === MU.key && MU.bus) return; MU.key = k;
  const now = AC.currentTime;
  if (MU.bus) { const old = MU.bus; old.gain.cancelScheduledValues(now); old.gain.setValueAtTime(old.gain.value, now); old.gain.linearRampToValueAtTime(0.0001, now + 1.2); setTimeout(() => { try { old.disconnect(); } catch (e) {} }, 1800); }
  const bus = AC.createGain(); bus.gain.setValueAtTime(0.0001, now); bus.gain.linearRampToValueAtTime(1, now + 1.6); bus.connect(MU.master);
  MU.bus = bus; MU.theme = THEMES[k] || THEMES.w1; MU.tune = makeTune(MU.theme); MU.step = 0; MU.next = now + 0.25;
}
function musicLevel() { return musicOn() && !document.hidden ? MUSIC_VOL * (modal ? 0.7 : 1) * MU.duck : 0; }
function musicWake() { // called on every tap: makes the music bus and the scheduler once the audio is allowed
  try {
    if (!AC || !musicOn()) return;
    if (!MU.master) { MU.master = AC.createGain(); MU.master.gain.value = 0; MU.master.connect(AC.destination); }
    if (!MU.timer) MU.timer = setInterval(musicTick, 120);
  } catch (e) { /* no music on this device */ }
}
let muLevel = -1;
function musicTick() {
  try {
    if (!AC || !MU.master) return;
    if (!musicOn() || document.hidden) { if (muLevel !== 0) { const t = AC.currentTime; MU.master.gain.cancelScheduledValues(t); MU.master.gain.setTargetAtTime(0, t, 0.25); muLevel = 0; } if (!musicOn() && MU.bus) { const b = MU.bus; MU.bus = null; MU.key = null; setTimeout(() => { try { b.disconnect(); } catch (e) {} }, 1500); } return; }
    if (AC.state !== 'running') return;
    musicSetKey(musicKey());
    const lv = musicLevel(); if (Math.abs(lv - muLevel) > 1e-4) { const t = AC.currentTime; MU.master.gain.cancelScheduledValues(t); MU.master.gain.setTargetAtTime(lv, t, 0.3); muLevel = lv; }
    mSchedule();
  } catch (e) { /* ignore */ }
}
function musicDuck() { MU.duck = 0.6; clearTimeout(musicDuck.t); musicDuck.t = setTimeout(() => { MU.duck = 1; }, 350); }
function toast(s) { $('toast').textContent = s; $('toast').classList.remove('hidden'); clearTimeout(toastT); toastT = setTimeout(() => $('toast').classList.add('hidden'), 2600); }
function flash() { const f = $('flash'); f.style.opacity = 0.6; setTimeout(() => { f.style.opacity = 0; }, 120); }

/* ================= sheet system ================= */
let SH = null;
function speakQ(q) {
  try { const sy = window.speechSynthesis; if (!sy || !q) return; sy.cancel(); const txt = `${q.q}. ${q.html ? '' : q.opts.map((o, k) => `${'ABCD'[k]}, ${o}.`).join(' ')}`.replace(/[•…]/g, ' ').replace(/\n/g, '. ');
    const u = new SpeechSynthesisUtterance(txt); u.lang = DB.lang === 'en' && /^[\x00-\x7F]*$/.test(txt) ? 'en-US' : 'id-ID'; u.rate = 0.9; sy.speak(u); } catch (e) { /* no speech */ }
}
const speakBtn = () => (S.level === 0 ? `<button class="speak" data-a="speak" aria-label="${esc(X('Bacakan soal', 'Read aloud'))}">🔊 ${esc(X('Bacakan', 'Read aloud'))}</button>` : '');
function openSheet(handler, low = false) { $('sheetPanel').classList.toggle('pemula', S.level === 0); SH = handler; modal = 'sheet'; resetInput(); $('sheet').classList.toggle('low', !!low); $('sheet').classList.remove('hidden'); renderSheet(); }
function renderSheet() { if (!SH) return; const xb = SH.x ? `<button class="xclose" data-a="${SH.x}" aria-label="${esc(X('Nanti dulu', 'Later'))}" title="${esc(X('Nanti dulu', 'Later'))}">✕</button>` : ''; $('sheetPanel').innerHTML = xb + SH.render(); if (SH.after) SH.after(); }
function closeSheet() { if (SH && SH.close) SH.close(); SH = null; modal = null; $('sheet').classList.add('hidden'); refreshWorld(); updateHUD(); save(); if (window.__kwReload) setTimeout(() => location.reload(), 300); }
$('sheetPanel').addEventListener('click', (e) => { const b = e.target.closest('[data-a]'); if (!b || b.disabled || !SH) return; SH.on(b.dataset.a, b.dataset.v); });
const who = (name, role, color) => `<div class="who"><div class="ava" style="background:${color}">${esc(name.charAt(0))}</div><div><div class="eyebrow">${esc(role)}</div><div class="h2">${esc(name)}</div></div></div>`;

/* dialogue: a list of pages, optional final buttons */
function talk(pages, buttons) {
  let i = 0;
  openSheet({
    render() { const p = pages[i]; const last = i === pages.length - 1; return `${who(p.n, p.r, p.c)}<p class="say">${esc(p.t)}</p>${p.extra || ''}${last && buttons ? buttons.map((b, k) => `<button class="${k ? 'secondary' : 'primary'}" data-a="btn" data-v="${k}">${esc(b.label)}</button>`).join('') : `<button class="primary" data-a="next">${esc(last ? X('Siap!', 'Got it!') : X('Lanjut', 'Next'))}</button>`}`; },
    on(a, v) { if (a === 'next') { if (i < pages.length - 1) { i++; renderSheet(); } else closeSheet(); } if (a === 'btn') { const b = buttons[+v]; closeSheet(); if (b.fn) b.fn(); } }
  });
}
const P_ = (n, r, c, t, extra) => ({ n, r, c, t, extra });
const K_ = () => ['Elder Rowan', X('Tetua desa', 'Village elder'), '#8a6a4a'];

/* ================= quiz stage (5 questions, pass 3) ================= */
function runQuiz(o) {
  const n = o.qs ? o.qs.length : (o.n || 5);
  const st = { qs: o.qs ? o.qs.slice() : Array.from({ length: n }, () => getQ(o.kind || 'any')), i: 0, ok: 0, wrong: new Set(), gone: new Set(), solved: false, res: [], done: false };
  const pass = o.pass ?? Math.ceil(n * 0.6);
  openSheet({
    x: 'quit',
    render() {
      if (st.done) {
        const stars = ratioStars(st.ok, n), won = st.ok >= pass;
        return `${o.whoHtml || ''}<div class="center" style="margin-top:10px"><div class="eyebrow">${esc(o.title)}</div><div class="big">${st.ok}/${n}</div><div class="stars">${won ? starStr(Math.max(1, stars)) : '☆☆☆'}</div>
          <div class="fb ${won ? 'good' : 'retry'}"><b>${won ? esc(X('Tahap selesai!', 'Stage complete!')) : esc(X('Hampir! Coba tahap ini lagi', 'So close! Try this stage again'))}</b>${won ? esc(X(`Benar di percobaan pertama: ${st.ok} soal.`, `Right on the first try: ${st.ok}.`)) : esc(X(`Perlu minimal ${pass} benar di percobaan pertama.`, `You need at least ${pass} right on the first try.`))}</div></div>
          ${won ? `<button class="primary" data-a="finish">${esc(X('Lanjutkan petualangan', 'Continue'))}</button>` : `<button class="primary" data-a="retry">${esc(X('Coba lagi', 'Try again'))}</button><button class="secondary" data-a="finish">${esc(X('Nanti dulu', 'Later'))}</button>`}`;
      }
      const q = st.qs[st.i];
      const dots = st.qs.map((_, k) => `<i class="${st.res[k] === true ? 'ok' : st.res[k] === false ? 'no' : ''} ${k === st.i ? 'cur' : ''}"></i>`).join('');
      const opts = q.opts.map((t, k) => `<button class="opt ${st.wrong.has(k) ? 'wrong' : ''} ${st.solved && k === q.ans ? 'right' : ''} ${st.gone.has(k) ? 'gone' : ''}" data-a="opt" data-v="${k}" ${st.solved || st.wrong.has(k) || st.gone.has(k) ? 'disabled' : ''}><span class="k">${'ABCD'[k]}</span><span>${q.html ? t : esc(cap(t))}</span></button>`).join('');
      const pw = st.solved ? '' : `<div class="pows">${[['hint', 1], ['f50', 2], ['shield', 0]].map(([id]) => `<button class="pow" data-a="pow" data-v="${id}" ${S.inv[id] < 1 || (id === 'f50' && q.opts.length < 4) || (id === 'shield' && shieldOn) ? 'disabled' : ''}>${esc(nm(ITEMS[id][0]))}<b>x${S.inv[id]}</b></button>`).join('')}<button class="pow" data-a="quit">${esc(X('Nanti dulu', 'Later'))}<b>&nbsp;</b></button></div>`;
      let fb = '';
      if (st.solved) fb = `<div class="fb good"><b>${esc(st.res[st.i] ? X('Benar, hebat!', 'Correct, great!') : X('Nah, begitu!', 'There you go!'))}</b>${q.exp ? esc(X('Penjelasan: ', 'Why: ') + q.exp) : ''}</div>`;
      else if (st.wrong.size) fb = `<div class="fb retry"><b>${esc(X('Coba lagi ya!', 'Try again!'))}</b>${esc(X('Petunjuk: ', 'Hint: ') + (q.hint || (TIPS[q.cat] || TIPS.pu)[DB.lang === 'en' ? 1 : 0]))}</div>`;
      return `${o.whoHtml || ''}<div class="qhead" style="margin-top:${o.whoHtml ? 10 : 0}px"><span class="pill">${esc(o.title)}</span><span class="pill b">${esc((CATNAME[q.cat] || [q.cat])[DB.lang === 'en' ? 1 : 0])}</span><div class="dots">${dots}</div></div>${chargeHTML()}
        ${o.reading && o.reading.text ? `<div class="read"><b>${esc(o.reading.title)}</b>\n\n${esc(o.reading.text)}</div>` : ''}
        <div class="qt">${esc(q.q)}</div>${speakBtn()}${q.vis ? `<div class="vis">${q.vis}</div>` : ''}<div class="opts grid2">${opts}</div>${pw}${fb}
        ${st.solved ? `<button class="primary" data-a="next">${esc(st.i < n - 1 ? X('Soal berikutnya', 'Next question') : X('Lihat hasil', 'See result'))}</button>` : ''}`;
    },
    on(a, v) {
      const q = st.qs[st.i];
      if (a === 'speak') { speakQ(q); return; }
      if (a === 'opt') {
        const k = +v;
        if (k !== q.ans) { sfx('wrong'); if (!st.wrong.size) { st.res[st.i] = false; noteAnswer(q, false); } st.wrong.add(k); renderSheet(); updateHUD(); return; }
        sfx('right'); st.solved = true; if (!st.wrong.size) { st.res[st.i] = true; st.ok++; noteAnswer(q, true); gain(5 + (combo >= 3 ? 2 : 0), 10); } else gain(1, 4);
        renderSheet(); updateHUD(); return;
      }
      if (a === 'pow') {
        const wr = q.opts.map((_, k) => k).filter((k) => k !== q.ans && !st.wrong.has(k) && !st.gone.has(k));
        if (v === 'hint' && wr.length) { S.inv.hint--; st.gone.add(pick(wr)); }
        if (v === 'f50' && wr.length >= 2) { S.inv.f50--; shuffle(wr).slice(0, 2).forEach((k) => st.gone.add(k)); }
        if (v === 'shield' && !shieldOn) { S.inv.shield--; shieldOn = true; toast(X('Perisai aktif.', 'Shield on.')); }
        save(); renderSheet(); updateHUD(); return;
      }
      if (a === 'next') { if (st.i < n - 1) { st.i++; st.wrong = new Set(); st.gone = new Set(); st.solved = false; } else { st.done = true; if (st.ok >= pass) { gain(o.bonus ?? 20, 20); if (o.onWin) o.onWin(Math.max(1, ratioStars(st.ok, n)), st.ok); } } renderSheet(); updateHUD(); return; }
      if (a === 'retry') { closeSheet(); setTimeout(() => runQuiz(o.regen ? o.regen() : o), 50); return; }
      if (a === 'finish' || a === 'quit') { closeSheet(); if (st.done && st.ok >= pass && o.after) o.after(); }
    }
  });
}
function chestStage(id) { runQuiz({ title: X('Peti Harta', 'Treasure Chest'), kind: 'any', onWin: (s) => { dailyHit('chest'); setStars(id, s); }, after: () => { sfx('pickup'); toast(X('Peti terbuka! Isinya koin.', 'Chest opened! Coins inside.')); } }); }
function secretChest(id) { runQuiz({ title: X('Peti Rahasia', 'Secret Chest'), kind: 'hard', n: 3, pass: 2, bonus: 40, onWin: () => { (id.startsWith('o_') ? F9() : id.startsWith('s_') ? F8() : id.startsWith('n_') ? F6() : id.startsWith('k_') ? F7() : id.startsWith('p_') ? F2() : id.startsWith('c_') ? F3() : id.startsWith('f_') ? F4() : id.startsWith('r_') ? F5() : F()).secrets.push(id); S.inv.hint++; dailyHit('chest'); save(); checkBadges(); }, after: () => { sfx('pickup'); toast(X('Peti rahasia: +40 koin dan 1 Petunjuk!', 'Secret chest: +40 coins and 1 Hint!')); } }); }

/* ================= story & NPC talks ================= */
function prologue() {
  const raja = ['King Kensei', X('Penguasa Kerajaan Pengetahuan', 'Ruler of the Kingdom of Knowledge'), '#bb527a'];
  const neb = ['Lord Nebula', X('Si Kabut Lupa', 'The Fog of Forgetting'), '#5a3f8a'];
  talk([
    P_(...raja, X(`${S.name}, syukurlah kamu datang! Dahulu Kensei Island adalah kerajaan pengetahuan yang damai. Tujuh Kristal Pengetahuan menjaga kita semua.`, `${S.name}, thank goodness you came! Kensei Island was once a peaceful kingdom of knowledge, guarded by seven Knowledge Crystals.`)),
    P_(...neb, X('Hahaha! Kristal-kristal itu sekarang milikku. Kabutku membuat semua orang lupa cara berhitung, membaca, dan berpikir!', 'Hahaha! The crystals are mine now. My fog makes everyone forget how to count, read and think!')),
    P_(...raja, X('Lihat, warna pulau memudar dan jembatan-jembatan terputus. Pulihkan Emerald Forest dan temukan Kristal Alam. Kumpulkan bintang dengan membantu warga, lalu kalahkan Penjaga Hutan yang dikuasai kabut.', 'Look, the island is losing its colours and the bridges are broken. Restore Emerald Forest and find the Nature Crystal. Earn stars by helping villagers, then free the fog-bound Forest Guardian.')),
    P_(...K_(), X('Selamat datang, petualang. Warga desa butuh bantuanmu: lihat penanda emas bernomor. Dan tolong carikan 3 Zamrud Bercahaya: satu di atas tebing air terjun, satu di rumah pohon, satu di dalam gua.', 'Welcome, hero. The villagers need you: look for the numbered golden markers. And please find 3 Glowing Emeralds: on the waterfall cliff, in the tree house and inside the cave.'))
  ]);
  F().prologue = true; F().gemsQ = 1; save();
}
function talkKakek() {
  const f = F();
  if (!f.prologue) return prologue();
  if (f.gemsQ === 1 && f.gems.length === 3) { f.gemsQ = 2; sfx('pickup'); gain(60, 40); S.inv.shield++; save(); return talk([P_(...K_(), X('Ketiga zamrud kembali! Hutan mulai bercahaya. Ini 60 koin dan sebuah Perisai untukmu.', 'All three emeralds are back! The forest glows again. Here are 60 coins and a Shield.'))]); }
  if (f.gemsQ === 1) return talk([P_(...K_(), X(`Zamrud yang sudah ditemukan: ${f.gems.length}/3. Tebing air terjun, rumah pohon, dan gua. Gunakan tombol Lompat!`, `Emeralds found: ${f.gems.length}/3. Waterfall cliff, tree house and cave. Use the Jump button!`))]);
  talk([P_(...K_(), X(`Bintangmu ${starsTotal()}/39. Kumpulkan ${BOSS_STARS} bintang untuk membebaskan Old Root.`, `You have ${starsTotal()}/39 stars. Collect ${BOSS_STARS} to free Old Root.`))]);
}
function talkLala() {
  const f = F(), L = ['Lily', X('Anak desa', 'Village kid'), '#e07aa8'];
  if (f.chicksQ === 0) { f.chicksQ = 1; save(); refreshWorld(); return talk([P_(...L, X('Kak, tolong! Empat anak ayamku kabur karena takut kabut. Mereka bersembunyi di sekitar desa. Dekati saja, nanti mereka ikut.', 'Please help! My four chicks ran off, scared of the fog. They are hiding around the village. Just walk up to them.'))]); }
  if (f.chicksQ === 1 && f.chicks.length === 4) { f.chicksQ = 2; sfx('pickup'); gain(40, 30); if (!S.owned.pets.includes('chick')) S.owned.pets.push('chick'); save(); refreshWorld(); return talk([P_(...L, X('Semuanya pulang! Terima kasih, Kak! Ambil ini: 40 koin, dan satu anak ayam boleh jadi peliharaanmu (pasang di Tas).', 'They are all home! Thank you! Take 40 coins, and one chick can be your pet (equip it in the Bag).'))]); }
  if (f.chicksQ === 1) return talk([P_(...L, X(`Sudah ketemu ${f.chicks.length}/4. Coba cari di pojok-pojok desa.`, `Found ${f.chicks.length}/4. Check the corners of the village.`))]);
  talk([P_(...L, X('Anak ayamku sehat semua. Kakak hebat!', 'My chicks are all fine. You are awesome!'))]);
}
// right answers needed in 60 s for 1, 2 and 3 stars, per level (Pemula, 1, 2, 3)
const KILAT_STARS = [[5, 7, 9], [6, 8, 10], [8, 10, 12], [10, 12, 15]];
const kilatStars = (n, ks) => (n >= ks[2] ? 3 : n >= ks[1] ? 2 : n >= ks[0] ? 1 : 0);
function talkLumut() {
  const ks = KILAT_STARS[S.level] || KILAT_STARS[1], tgt = ks[0];
  talk([P_('Coach Max', X('Juara hitung desa', 'Village maths champ'), '#6a9a5a', X(`Kabut membuatku lupa ${S.level === 0 ? 'cara berhitung' : 'perkalian'}! Bantu aku: jawab sebanyak mungkin soal ${S.level === 0 ? 'tambah-kurang' : 'kali-bagi'} dalam 60 detik. Target: ${tgt} benar. Dapat ${ks[2]} benar untuk 3 bintang!`, `The fog made me forget my times tables! Answer as many as you can in 60 seconds. Target: ${tgt}. Get ${ks[2]} for 3 stars!`))],
    [{ label: X('Mulai!', 'Start!'), fn: () => runKilat(ks) }, { label: X('Nanti dulu', 'Later') }]);
}
function talkSari() { talk([P_('Mrs. Sally', X('Pedagang pasar', 'Market seller'), '#d88a6a', X('Aduh, aku lupa cara menghitung belanjaan dan kembalian! Bantu aku melayani 3 pembeli, ya.', 'Oh no, I forgot how to count totals and change! Help me serve 3 customers.'))], [{ label: X('Ayo bantu', "Let's help"), fn: () => runMarket() }, { label: X('Nanti dulu', 'Later') }]); }
function talkBima() {
  if (F().bridge) return talk([P_('Builder Bram', X('Tukang kayu', 'Carpenter'), '#c89b5a', X(`Jembatannya kokoh berkat hitunganmu! ${starStr(W().stars.bridge || 0)}`, `The bridge is solid thanks to your maths! ${starStr(W().stars.bridge || 0)}`))], (W().stars.bridge || 0) < 3 ? [{ label: X('Main lagi untuk bintang', 'Play again for stars'), fn: runBridge }, { label: X('Tidak', 'No') }] : null);
  talk([P_('Builder Bram', X('Tukang kayu', 'Carpenter'), '#c89b5a', X('Kabut merusak jembatanku. Aku punya papan, tapi lupa menghitung berapa yang dibutuhkan. Bantu aku 3 kali hitung, lalu jembatan kubangun lagi.', 'The fog broke my bridge. I have planks but forgot how to count what I need. Help me with 3 calculations and I will rebuild it.'))], [{ label: X('Bangun jembatan', 'Build the bridge'), fn: runBridge }, { label: X('Nanti dulu', 'Later') }]);
}
function talkUdin() {
  if (F().path) return talk([P_('Fisher Finn', X('Penjaga batu sungai', 'River stone keeper'), '#3f8fd8', X('Batu-batu sudah aman diinjak. Mau main lagi untuk bintang lebih banyak?', 'The stones are safe now. Play again for more stars?'))], [{ label: X('Main lagi', 'Play again'), fn: startPath }, { label: X('Tidak', 'No') }]);
  startPath();
}
function talkRatna() { runQuiz({ title: X('Kelas Ms. Rachel', "Ms. Rachel's class"), kind: 'any', whoHtml: who('Ms. Rachel', X('Guru sekolah desa', 'Village teacher'), '#5aa070'), onWin: (s) => setStars('school', s) }); }
function talkDaun() {
  const set = readingSet();
  if (!set) return runQuiz({ title: X('Cerita Granny Willow', "Granny Willow's story"), kind: 'kata', onWin: (s) => setStars('read', s) });
  runQuiz({ title: X('Cerita Granny Willow', "Granny Willow's story"), qs: set.qs, reading: set, whoHtml: who('Granny Willow', X('Pendongeng desa', 'Storyteller'), '#9b7dc4'), onWin: (s) => setStars('read', s), regen: () => { const s2 = readingSet(); return { title: X('Cerita Granny Willow', "Granny Willow's story"), qs: s2.qs, reading: s2, onWin: (s) => setStars('read', s) }; } });
}
function talkBatu() {
  if (F().code) return talk([P_('Grandpa Flint', X('Penjaga gua', 'Cave keeper'), '#7a7090', X(`Gua sudah terbuka. Hati-hati, ada Golem Kabut di dalam! ${starStr(W().stars.code || 0)}`, `The cave is open. Careful, a Fog Golem lurks inside! ${starStr(W().stars.code || 0)}`))], (W().stars.code || 0) < 3 ? [{ label: X('Pecahkan kode lagi untuk bintang', 'Crack codes again for stars'), fn: () => runCode() }, { label: X('Tidak', 'No') }] : null);
  talk([P_('Grandpa Flint', X('Penjaga gua', 'Cave keeper'), '#7a7090', X('Pintu gua ini terkunci tiga kode pola angka. Temukan angka berikutnya pada setiap pola untuk membukanya.', 'This cave door has three number-pattern codes. Find the next number in each pattern to open it.'))], [{ label: X('Pecahkan kode', 'Crack the code'), fn: () => runCode() }, { label: X('Nanti dulu', 'Later') }]);
}
function talkBoss() {
  const s = starsTotal(), A = ['Old Root', X('Penjaga Hutan · dikuasai kabut', 'Forest Guardian · fog-bound'), '#6b5236'];
  if (s < BOSS_STARS) return talk([P_(...A, X(`Grrr… kabut Nebula terlalu kuat. Kumpulkan ${BOSS_STARS} bintang dulu (sekarang ${s}).`, `Grrr… Nebula's fog is too strong. Collect ${BOSS_STARS} stars first (now ${s}).`))]);
  talk([P_(...A, X('Ilmumu sudah cukup kuat. Kalahkan aku dalam duel, dan kabut di hatiku akan hilang!', 'Your knowledge is strong enough. Beat me in a duel and the fog in my heart will lift!'))], [{ label: X('Mulai duel', 'Start duel'), fn: () => startDuel('boss') }, { label: X('Nanti dulu', 'Later') }]);
}
function gateSoon() { talk([P_('Pirate Bay', X('World 2 · segera hadir', 'World 2 · coming soon'), '#3f8fd8', X('Kapal ke Pirate Bay sedang disiapkan. World 2 hadir di versi berikutnya!\n\nSementara itu, kejar 39 bintang, temukan peti rahasia, dan latih soal yang salah di Buku Ulang.', 'The ship to Pirate Bay is being prepared. World 2 arrives in the next version!\n\nMeanwhile, chase all 39 stars, find the secret chests and practise in the Review Book.'), sumHTML())]); }
function sumHTML() { return `<div class="sumgrid"><div><b>${starsTotal()}/39</b>${esc(X('bintang', 'stars'))}</div><div><b>${S.coins}</b>${esc(X('koin', 'coins'))}</div><div><b>Lv ${levelOf(S.xp)}</b>${esc(X('level', 'level'))}</div></div>`; }
function useDoor(d) {
  if (d.lock && d.lock()) return toast(X('Pecahkan kode di panel samping pintu dulu.', 'Crack the code on the panel first.'));
  sfx('door'); Object.assign(P, { x: d.to.x, z: d.to.z, y: 0, vy: 0, rot: d.to.rot }); P.safe = { x: P.x, z: P.z }; cam.yaw = 0; camReady = false;
  if (pet) pet.position.set(P.x + 1, 0, P.z + 1); refreshWorld(); updateHUD();
  if (IN(d.to.x)) setTimeout(() => toast(X('Pintu keluar ada di gerbang hijau KELUAR 🚪', 'The way out is the green EXIT gate 🚪')), 600);
}

/* ================= speed challenge (Kali-Bagi Kilat) ================= */
const kilatName = () => (S.level === 0 ? 'Hitung Kilat' : 'Kali-Bagi Kilat');
function kilatQ() {
  if (S.level === 0) { if (Math.random() < 0.5) { const a = R(1, 10), b = R(1, 10); return { t: `${a} + ${b}`, a: a + b }; } const a = R(5, 20), b = R(1, a); return { t: `${a} − ${b}`, a: a - b }; }
  const max = [9, 12, 20][S.level - 1];
  const a = R(2, max), b = R(2, Math.min(max, 10 + S.level * 2));
  return Math.random() < (S.level === 1 ? 0.3 : 0.5) ? { t: `${a * b} : ${a}`, a: b } : { t: `${a} × ${b}`, a: a * b };
}
function runKilat(ks) {
  const tgt = ks[0];
  const st = { left: 60, score: 0, q: kilatQ(), inp: '', fb: '', done: false, timer: null };
  openSheet({
    x: 'close',
    render() {
      if (st.done) { const s = kilatStars(st.score, ks);
        return `<div class="center"><div class="eyebrow">${kilatName()}</div><div class="big">${st.score}</div><div class="stars">${s ? starStr(s) : '☆☆☆'}</div><div class="fb ${s ? 'good' : 'retry'}"><b>${esc(s ? X('Coach Max ingat lagi!', 'Coach Max remembers!') : X('Hampir! Coba lagi', 'So close! Try again'))}</b>${esc(X(`Target ${tgt} benar.`, `Target ${tgt} correct.`))}</div></div>${s ? '' : `<button class="primary" data-a="again">${esc(X('Coba lagi', 'Try again'))}</button>`}<button class="${s ? 'primary' : 'secondary'}" data-a="close">${esc(X('Selesai', 'Done'))}</button>`; }
      return `<div class="qhead"><span class="pill">${kilatName()}</span><span class="pill o">${esc(X('Benar', 'Correct'))}: ${st.score}</span><span class="pill b" style="margin-left:auto">${st.left}s</span></div><div class="timer"><i style="width:${st.left / 60 * 100}%"></i></div>
        <div class="qt center" style="font-size:40px;margin:16px 0 4px">${esc(st.q.t)} = ?</div><div class="display">${esc(st.inp || ' ')}</div><div class="note" style="min-height:18px">${esc(st.fb)}</div>
        <div class="keypad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button data-a="k" data-v="${n}">${n}</button>`).join('')}<button data-a="del">⌫</button><button data-a="k" data-v="0">0</button><button class="ok" data-a="ok">OK</button></div>`;
    },
    after() { if (!st.timer && !st.done) st.timer = setInterval(() => { st.left--; if (st.left <= 0) { clearInterval(st.timer); st.done = true; const s = kilatStars(st.score, ks); if (s) { setStars('kilat', s); gain(20 + st.score, 20 + st.score * 2); } } renderSheet(); }, 1000); },
    on(a, v) {
      if (a === 'k' && st.inp.length < 4) st.inp += v; if (a === 'del') st.inp = st.inp.slice(0, -1);
      if (a === 'ok' && st.inp) { if (+st.inp === st.q.a) { sfx('right'); st.score++; st.fb = X('Benar!', 'Correct!'); combo++; } else { sfx('wrong'); st.fb = X(`Jawabannya ${st.q.a}`, `It was ${st.q.a}`); } st.q = kilatQ(); st.inp = ''; }
      if (a === 'again') { clearInterval(st.timer); closeSheet(); setTimeout(() => runKilat(ks), 50); return; }
      if (a === 'close') { clearInterval(st.timer); closeSheet(); return; }
      renderSheet(); updateHUD();
    },
    close() { clearInterval(st.timer); }
  });
}

/* ================= keypad puzzles (bridge, code, market) ================= */
function keypadPuzzle(o) {
  // o.rounds: [{q, a, hint, exp, visual}], scored by first-try correct
  const st = { i: 0, inp: '', wrong: 0, ok: 0, solved: false, res: [], done: false };
  const n = o.rounds.length;
  openSheet({
    x: 'close',
    render() {
      if (st.done) { const s = st.ok === n ? 3 : st.ok >= n - 1 ? 2 : 1; return `${o.whoHtml}<div class="center" style="margin-top:8px"><div class="big">${st.ok}/${n}</div><div class="stars">${starStr(s)}</div><div class="fb good"><b>${esc(o.winTitle)}</b>${esc(o.winText)}</div></div><button class="primary" data-a="close">${esc(X('Lanjutkan petualangan', 'Continue'))}</button>`; }
      const r = o.rounds[st.i];
      const dots = o.rounds.map((_, k) => `<i class="${st.res[k] === true ? 'ok' : st.res[k] === false ? 'no' : ''} ${k === st.i ? 'cur' : ''}"></i>`).join('');
      let fb = '';
      if (st.solved) fb = `<div class="fb good"><b>${esc(st.res[st.i] ? X('Tepat!', 'Exactly!') : X('Nah, begitu!', 'There you go!'))}</b>${esc(r.exp)}</div>`;
      else if (st.wrong) fb = `<div class="fb retry"><b>${esc(X('Belum tepat, coba lagi', 'Not quite, try again'))}</b>${esc(X('Petunjuk: ', 'Hint: ') + r.hint)}</div>`;
      let input;
      if (r.opts) input = `<div class="opts grid2">${r.opts.map((t, k) => `<button class="opt ${st.picked && st.picked.has(k) ? 'wrong' : ''} ${st.solved && k === r.a ? 'right' : ''}" data-a="pick" data-v="${k}" ${st.solved || (st.picked && st.picked.has(k)) ? 'disabled' : ''}><span class="k">${'ABCD'[k]}</span><span>${r.html ? t : esc(t)}</span></button>`).join('')}</div>`;
      else if (r.grid) { const gN = r.grid.n; input = `<div class="gridmap"><div class="compass">${esc(X('U', 'N'))}<small>${esc(X('utara ↑', 'north ↑'))}</small></div><div class="cells" style="grid-template-columns:repeat(${gN},minmax(0,1fr))">${Array.from({ length: gN * gN }, (_, i) => { const c = i % gN, rr = Math.floor(i / gN); const isS = c === r.grid.start[0] && rr === r.grid.start[1]; const tried = st.picked && st.picked.has(i); const ok = st.solved && c === r.grid.target[0] && rr === r.grid.target[1]; return `<button class="cell ${isS ? 'start' : ''} ${tried ? 'wrong' : ''} ${ok ? 'right' : ''}" data-a="cell" data-v="${i}" ${st.solved || isS || tried ? 'disabled' : ''}>${isS ? '⚓' : ok ? '✕' : `${'ABCDEFGH'[c]}${rr + 1}`}</button>`; }).join('')}</div></div>`; }
      else if (r.words) { const ws = st.wsel || []; const jn = r.sep ? ` ${r.sep} ` : ' '; input = `<div class="display" style="white-space:normal;min-height:52px;font-size:17px;line-height:1.35">${esc(ws.map((j) => r.words[j].t).join(jn) || '…')}</div><div class="opts grid2">${r.words.map((w, k) => `<button class="opt ${st.solved ? 'right' : ''}" data-a="w" data-v="${k}" ${st.solved || ws.includes(k) ? 'disabled' : ''}><span>${esc(w.t)}</span></button>`).join('')}</div>${st.solved ? '' : `<button class="secondary" data-a="wdel">${esc(X('⌫ Hapus kata terakhir', '⌫ Undo last word'))}</button>`}`; }
      else if (r.mirror) { const mn = r.mirror.n, ms = st.mset || new Set(), half = mn / 2; input = `<div style="display:grid;gap:4px;max-width:${mn * 40}px;margin:10px auto;grid-template-columns:repeat(${mn},minmax(0,1fr))">${r.mirror.rows.map((row, y) => [...row].map((ch, x) => { const left = x < half, lit = left ? ch === '#' : ms.has(y * mn + x); const edge = Math.ceil(half) === x ? 'box-shadow:-3px 0 0 #ff6a9a;' : ''; return `<button data-a="mir" data-v="${y * mn + x}" ${left || st.solved ? 'disabled' : ''} style="aspect-ratio:1;min-height:0;padding:0;margin:0;border-radius:7px;border:2px solid ${left ? '#d9d0f2' : '#b6a0ff'};${edge}background:${lit ? '#7b4fd6' : left ? '#f4f1fb' : '#ffffff'};opacity:1" aria-label="${x + 1},${y + 1}"></button>`; }).join('')).join('')}</div>${st.solved ? '' : `<button class="primary" data-a="mok">${esc(X('Periksa lukisan', 'Check the picture'))}</button>`}`; }
      else input = `<div class="display">${esc(st.inp || ' ')}</div><div class="keypad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => `<button data-a="k" data-v="${d}">${d}</button>`).join('')}<button data-a="del">⌫</button><button data-a="k" data-v="0">0</button><button class="ok" data-a="ok">OK</button></div>`;
      return `${o.whoHtml}<div class="qhead" style="margin-top:10px"><span class="pill">${esc(o.title)}</span><div class="dots">${dots}</div></div>${r.visual || ''}<div class="qt">${esc(r.q)}</div>
        ${st.solved ? (r.opts || r.grid || r.words || r.mirror ? input : '') + fb + `<button class="primary" data-a="next">${esc(st.i < n - 1 ? X('Berikutnya', 'Next') : X('Selesai', 'Finish'))}</button>` : `${input}${fb}<button class="secondary" data-a="close">${esc(X('Nanti dulu', 'Later'))}</button>`}`;
    },
    on(a, v) {
      const r = o.rounds[st.i];
      if (a === 'k' && st.inp.length < 7) st.inp += v; if (a === 'del') st.inp = st.inp.slice(0, -1);
      if (a === 'pick' || a === 'cell') { st.picked = st.picked || new Set(); const k = +v; const okv = a === 'pick' ? k === r.a : (k % r.grid.n === r.grid.target[0] && Math.floor(k / r.grid.n) === r.grid.target[1]); st.inp = okv ? '1' : ''; if (!okv) st.picked.add(k); r.__ok = okv; }
      if (a === 'w' && r.words && !st.solved) { st.wsel = st.wsel || []; const k = +v; if (!st.wsel.includes(k)) st.wsel.push(k); if (st.wsel.length === r.words.length) { const okw = st.wsel.map((j) => r.words[j].t).join(' ') === r.order.join(' '); r.__ok = okw; if (!okw) st.wsel = []; a = 'judge'; } }
      if (a === 'wdel' && st.wsel) st.wsel.pop();
      if (a === 'mir' && r.mirror && !st.solved) { st.mset = st.mset || new Set(); const k = +v; if (st.mset.has(k)) st.mset.delete(k); else st.mset.add(k); }
      if (a === 'mok' && r.mirror && !st.solved) { const mn = r.mirror.n, ms = st.mset || new Set(); let okm = true; r.mirror.rows.forEach((row, y) => { for (let x = 0; x < mn; x++) if (!(x < mn / 2) && ms.has(y * mn + x) !== (row[mn - 1 - x] === '#')) okm = false; }); r.__ok = okm; a = 'judge'; }
      if ((a === 'ok' && st.inp) || a === 'pick' || a === 'cell' || a === 'judge') {
        const okv = a === 'pick' || a === 'cell' || a === 'judge' ? r.__ok : +st.inp === r.a; const q = { q: r.q, cat: 'mtk' };
        if (okv) { sfx('right'); st.solved = true; if (!st.wrong) { st.res[st.i] = true; st.ok++; noteAnswer({ ...q, opts: [], ans: 0 }, true); gain(6, 12); } else gain(2, 4); }
        else { sfx('wrong'); if (!st.wrong) { st.res[st.i] = false; const m = S.mastery.hitung; m[1]++; combo = shieldOn ? combo : 0; } st.wrong++; st.inp = ''; }
      }
      if (a === 'next') { if (st.i < n - 1) { st.i++; st.inp = ''; st.wrong = 0; st.solved = false; st.picked = null; st.wsel = null; st.mset = null; } else { st.done = true; const s = st.ok === n ? 3 : st.ok >= n - 1 ? 2 : 1; gain(20, 25); dailyHit('puzzle'); o.onWin(s); } }
      if (a === 'close') { closeSheet(); if (st.done && o.after) o.after(); return; }
      renderSheet(); updateHUD();
    }
  });
}
function runBridge() {
  const L = S.level, rounds = [];
  const need = R(10, 14), have = R(3, need - 4);
  rounds.push({ q: X(`Jembatan butuh ${need} papan. Sudah ada ${have} papan. Berapa papan lagi yang harus dipasang?`, `The bridge needs ${need} planks. ${have} are already there. How many more?`), a: need - have, hint: X('Kurangi yang dibutuhkan dengan yang sudah ada.', 'Subtract what you have from what you need.'), exp: `${need} − ${have} = ${need - have}`,
    visual: `<div class="planks">${Array.from({ length: need }, (_, i) => `<i class="${i < have ? '' : 'miss'}"></i>`).join('')}</div>` });
  if (L === 0) { const a = R(3, 9), b = R(2, 8); rounds.push({ q: X(`Bram punya ${a} papan panjang dan ${b} papan pendek. Berapa papan semuanya?`, `Bram has ${a} long planks and ${b} short planks. How many planks in all?`), a: a + b, hint: X('Jumlahkan kedua kelompok papan.', 'Add both groups of planks.'), exp: `${a} + ${b} = ${a + b}` }); }
  else if (L === 1) { const p = pick([2, 3, 4, 5]), k = R(4, 9); rounds.push({ q: X(`Setiap papan panjangnya ${p} jengkal. Sungai selebar ${p * k} jengkal. Berapa papan yang dibutuhkan?`, `Each plank is ${p} spans long. The river is ${p * k} spans wide. How many planks?`), a: k, hint: X('Bagi lebar sungai dengan panjang papan.', 'Divide the width by the plank length.'), exp: `${p * k} : ${p} = ${k}` }); }
  else if (L === 2) { const cm = pick([20, 25, 40, 50]), k = R(8, 20); const m = cm * k / 100; rounds.push({ q: X(`Sungai selebar ${String(m).replace('.', ',')} meter. Setiap papan lebarnya ${cm} cm. Berapa papan yang dibutuhkan?`, `The river is ${m} m wide. Each plank is ${cm} cm. How many planks?`), a: k, hint: X('Ubah meter ke cm dulu (1 m = 100 cm), lalu bagi.', 'Convert m to cm first (1 m = 100 cm), then divide.'), exp: `${m * 100} cm : ${cm} cm = ${k}` }); }
  else { const fr = pick([[3, 4], [2, 3], [3, 5], [5, 4]]), k = R(3, 8) * fr[1]; const len = k * fr[0] / fr[1]; rounds.push({ q: X(`Setiap papan panjangnya ${fr[0]}/${fr[1]} meter. Celah jembatan ${len} meter. Berapa papan yang dibutuhkan?`, `Each plank is ${fr[0]}/${fr[1]} m. The gap is ${len} m. How many planks?`), a: k, hint: X('Membagi dengan pecahan = mengalikan dengan kebalikannya.', 'Dividing by a fraction = multiplying by its reciprocal.'), exp: `${len} : ${fr[0]}/${fr[1]} = ${len} × ${fr[1]}/${fr[0]} = ${k}` }); }
  const nails = L === 0 ? 2 : R(3, 6), pl = L === 0 ? R(2, 5) : R(6, 12) + L * 2; rounds.push({ q: X(`Setiap papan butuh ${nails} paku. Ada ${pl} papan. Berapa paku seluruhnya?`, `Each plank needs ${nails} nails. There are ${pl} planks. How many nails?`), a: nails * pl, hint: X('Kalikan jumlah papan dengan paku per papan.', 'Multiply planks by nails per plank.'), exp: `${pl} × ${nails} = ${nails * pl}` });
  keypadPuzzle({ title: X('Bangun Jembatan', 'Build the Bridge'), rounds, whoHtml: who('Builder Bram', X('Tukang kayu', 'Carpenter'), '#c89b5a'),
    winTitle: X('Jembatan berdiri lagi!', 'The bridge stands again!'), winText: X('Sekarang kamu bisa menyeberang sungai lewat jembatan.', 'You can now cross the river by bridge.'),
    onWin: (s) => { F().bridge = true; setStars('bridge', s); }, after: () => { flash(); toast(X('Jembatan diperbaiki!', 'Bridge repaired!')); } });
}
function seqRound() {
  const L = S.level, kind = pick(L === 0 ? ['p'] : L === 1 ? ['add', 'mul', 'alt'] : L === 2 ? ['add2', 'mul', 'sq', 'fib'] : ['add2', 'mul3', 'sq', 'fib', 'alt2']);
  let s = [], nxt, hint;
  if (kind === 'p') { const d = pick([1, 2, 5, 10]); const down = Math.random() < 0.3; const a = down ? d * R(6, 10) : d * R(0, 5); s = [0, 1, 2, 3].map((i) => a + (down ? -d : d) * i); nxt = a + (down ? -d : d) * 4; hint = down ? X(`Setiap angka berkurang ${d}.`, `Each number goes down by ${d}.`) : X(`Setiap angka bertambah ${d}.`, `Each number goes up by ${d}.`); }
  if (kind === 'add') { const a = R(2, 12), d = R(3, 9); s = [0, 1, 2, 3].map((i) => a + d * i); nxt = a + d * 4; hint = X('Lihat selisih antar-angka.', 'Look at the difference.'); }
  if (kind === 'mul') { const a = R(2, 4), r = pick([2, 3]); s = [0, 1, 2, 3].map((i) => a * r ** i); nxt = a * r ** 4; hint = X('Angkanya dikali angka yang sama.', 'Each is multiplied by the same number.'); }
  if (kind === 'alt') { const a = R(10, 20), u = R(3, 6), dn = R(1, 2); s = [a, a + u, a + u - dn, a + 2 * u - dn]; nxt = a + 2 * u - 2 * dn; hint = X(`Polanya +${u}, −${dn}, bergantian.`, `The pattern alternates +${u}, −${dn}.`); }
  if (kind === 'add2') { const a = R(1, 8), d = R(2, 4); s = [a]; let inc = d; for (let i = 1; i < 5; i++) { s.push(s[i - 1] + inc); inc++; } nxt = s.pop(); hint = X('Selisihnya bertambah 1 setiap langkah.', 'The difference grows by 1 each step.'); }
  if (kind === 'sq') { const o = R(1, 4); s = [0, 1, 2, 3].map((i) => (i + o) ** 2); nxt = (4 + o) ** 2; hint = X('Coba bilangan kuadrat: 1, 4, 9, 16, …', 'Try square numbers: 1, 4, 9, 16, …'); }
  if (kind === 'fib') { const a = R(1, 4), b = R(2, 6); s = [a, b]; for (let i = 2; i < 5; i++) s.push(s[i - 1] + s[i - 2]); nxt = s.pop(); hint = X('Jumlahkan dua angka sebelumnya.', 'Add the two previous numbers.'); }
  if (kind === 'mul3') { const a = R(1, 3); s = [a]; for (let i = 1; i < 5; i++) s.push(s[i - 1] * 2 + 1); nxt = s.pop(); hint = X('Dikali 2 lalu ditambah 1.', 'Times 2, then plus 1.'); }
  if (kind === 'alt2') { const a = R(2, 5); s = [a, a * 2, a * 2 + 3, a * 4 + 6]; nxt = a * 4 + 9; hint = X('Bergantian: ×2, lalu +3.', 'Alternating: ×2, then +3.'); }
  return { q: X(`Kode: ${s.join(', ')}, … Angka berikutnya?`, `Code: ${s.join(', ')}, … What comes next?`), a: nxt, hint, exp: X(`Kode berikutnya ${nxt}.`, `The next code is ${nxt}.`), visual: `<div class="display" style="background:#2c2f45;color:#7de0b0;font-size:24px">${s.join('  ·  ')}  ·  ?</div>` };
}
function runCode(sid = 'code') {
  if (sid === 'p_code') return keypadPuzzle({ title: X('Brankas Harta', 'Treasure Vault'), rounds: [seqRound(), seqRound(), seqRound()], whoHtml: who(X('Brankas Harta', 'Treasure Vault'), X('Kode pola angka', 'Number codes'), '#7a7090'), winTitle: X('Brankas terbuka!', 'Vault open!'), winText: X('Emas Captain Fog berkilau di dalamnya.', "Captain Fog's gold glitters inside."), onWin: (s) => { F2().code = true; setStars('p_code', s); }, after: () => { flash(); toast(X('Brankas terbuka! +koin', 'Vault open! +coins')); gain(30, 10); } });
  keypadPuzzle({ title: X('Pintu Kode', 'Code Door'), rounds: [seqRound(), seqRound(), seqRound()], whoHtml: who('Grandpa Flint', X('Penjaga gua', 'Cave keeper'), '#7a7090'),
    winTitle: X('Segel gua terbuka!', 'The cave seal breaks!'), winText: X('Masuklah ke gua. Ada zamrud, peti rahasia, dan Golem Kabut di dalam.', 'Enter the cave. An emerald, a secret chest and a Fog Golem await.'),
    onWin: (s) => { F().code = true; setStars('code', s); }, after: () => { flash(); toast(X('Gua terbuka!', 'Cave opened!')); } });
}
const GOODS = [['Apel', 'Apple'], ['Roti', 'Bread'], ['Susu', 'Milk'], ['Telur', 'Eggs'], ['Pisang', 'Bananas'], ['Jeruk', 'Oranges'], ['Keju', 'Cheese'], ['Madu', 'Honey']];
const BUYERS = ['Tina', 'Bobby', 'Rani', 'Doni', 'Nadia', 'Raka', 'Ruby', 'Hugo', 'Daisy', 'Ollie', 'Mia', 'Leo'];
function runMarket(whoHtml, sid = 'market', goodsList = GOODS) {
  const L = S.level, unit = L === 0 ? 1000 : L === 1 ? 500 : L === 2 ? 250 : 100;
  const price = () => R(L <= 1 ? 2 : 3, L === 0 ? 5 : L === 1 ? 10 : 30) * unit;
  const goods = shuffle(goodsList).slice(0, 6).map((g) => ({ n: g, p: price() }));
  const gname = (g) => X(g.n[0], g.n[1]);
  const who3 = shuffle(BUYERS).slice(0, 3);
  const qty = () => R(1, L === 0 ? 2 : 3);
  const b1 = shuffle(goods).slice(0, L <= 1 ? 2 : 3).map((g) => ({ ...g, q: qty() })); const t1 = b1.reduce((a, g) => a + g.p * g.q, 0);
  const b2 = shuffle(goods).slice(0, 2).map((g) => ({ ...g, q: L === 0 ? 1 : qty() })); const t2 = b2.reduce((a, g) => a + g.p * g.q, 0);
  const pay = Math.ceil((t2 + 1) / 5000) * 5000 + (L === 3 ? 5000 : 0);
  const list = (b) => `<div class="items">${b.map((g) => `<div class="item">${g.q} × ${esc(gname(g))}<small>${rp(g.p)} ${esc(X('per buah', 'each'))}</small></div>`).join('')}</div>`;
  const joinAnd = (arr, w) => arr.length < 2 ? arr.join('') : `${arr.slice(0, -1).join(', ')} ${w} ${arr[arr.length - 1]}`;
  const buys = (b, w) => joinAnd(b.map((g) => `${g.q} ${gname(g)}`), w);
  const prices = (b, w) => joinAnd(b.map((g) => X(`${gname(g)} ${rp(g.p)} per buah`, `${gname(g)} costs ${rp(g.p)} each`)), w);
  const line = (b) => b.map((g) => (g.q > 1 ? `${g.q} × ${rp(g.p)}` : rp(g.p))).join(' + ');
  const rounds = [
    { q: X(`${who3[0]} membeli ${buys(b1, 'dan')}. Harga ${prices(b1, 'dan')}. Berapa total harganya? (tulis angkanya saja)`, `${who3[0]} buys ${buys(b1, 'and')}. ${prices(b1, 'and')}. What is the total? (numbers only)`), a: t1, hint: X('Kalikan dulu jumlah barang dengan harganya, lalu jumlahkan.', 'Multiply each quantity by its price, then add.'), exp: `${line(b1)} = ${rp(t1)}`, visual: list(b1) },
    { q: X(`${who3[1]} membeli ${buys(b2, 'dan')} (total ${rp(t2)}), lalu membayar ${rp(pay)}. Berapa kembaliannya?`, `${who3[1]} buys ${buys(b2, 'and')} (total ${rp(t2)}) and pays ${rp(pay)}. How much change?`), a: pay - t2, hint: X('Uang yang dibayar dikurangi total belanja.', 'Money paid minus the total.'), exp: `${rp(pay)} − ${rp(t2)} = ${rp(pay - t2)}`, visual: list(b2) }
  ];
  const g3 = pick(goods), n3 = L === 0 ? R(2, 4) : R(3, 6) + L; rounds.push({ q: X(`${who3[2]} ingin membeli ${n3} ${gname(g3)} seharga ${rp(g3.p)} per buah. Berapa yang harus dibayar?`, `${who3[2]} wants ${n3} × ${gname(g3)} at ${rp(g3.p)} each. How much to pay?`), a: n3 * g3.p, hint: L === 0 ? X(`Tambahkan ${rp(g3.p)} sebanyak ${n3} kali.`, `Add ${rp(g3.p)} ${n3} times.`) : X('Kalikan jumlah barang dengan harga satuannya.', 'Multiply the quantity by the unit price.'), exp: `${n3} × ${rp(g3.p)} = ${rp(n3 * g3.p)}`, visual: list([{ ...g3, q: n3 }]) });
  keypadPuzzle({ title: X('Tantangan Pasar', 'Market Challenge'), rounds, whoHtml: whoHtml || who('Mrs. Sally', X('Pedagang pasar', 'Market seller'), '#d88a6a'),
    winTitle: X('Semua pembeli puas!', 'Every customer is happy!'), winText: X(`${who3.join(', ')} pulang dengan senang.`, `${who3.join(', ')} go home happy.`), onWin: (s) => setStars(sid, s) });
}

/* ================= number path (in-world) ================= */
let pathRun = null, quietSplash = false, lastLava = false;
function startPath() {
  const k = S.level === 0 ? pick([2, 5, 10]) : [3, 4, 6, 7, 8, 9][R(0, 2) + S.level - 1] || 7;
  const rows = 7, cols = 3; let c = R(0, 2); const good = new Set();
  for (let r = 0; r < rows; r++) { good.add(r * 3 + c); if (Math.random() < 0.35 && r < rows - 1) { const c2 = Math.max(0, Math.min(2, c + pick([-1, 1]))); good.add(r * 3 + c2); c = c2; } else c = Math.max(0, Math.min(2, c + pick([-1, 0, 1]))); }
  pathRun = { k, mistakes: 0 };
  const top = S.level === 0 ? 10 : 12; const mult = () => k * R(2, top); const non = () => { let v; do { v = R(k + 1, k * top); } while (v % k === 0); return v; };
  stones.forEach((s, i) => { s.bad = !good.has(i); s.on = true; s.sunk = false; s.mesh.position.y = 0; s.val = s.bad ? non() : mult(); if (s.label) s.mesh.remove(s.label); s.label = sprite(String(s.val), s.bad ? '#ffffff' : '#ffffff', '#14324a', 0.9); s.label.position.set(0, 1.1, 0); s.mesh.add(s.label); });
  talk([P_('Fisher Finn', X('Penjaga batu sungai', 'River stone keeper'), '#3f8fd8', X(`Batu-batu sungai sudah muncul! Injak HANYA batu yang angkanya kelipatan ${k}. Batu yang salah akan tenggelam, tapi tenang, kamu kembali ke tepi. Sampai ke seberang untuk menang!`, `The river stones are up! Step ONLY on multiples of ${k}. Wrong stones sink, but you just return to the bank. Reach the far side to win!`))]);
  Object.assign(P, { x: 12, z: 11, y: 0, vy: 0, rot: Math.PI }); P.safe = { x: 12, z: 11 };
  updateHUD();
}
function checkPath() {
  if (!pathRun) return;
  if (P.ground && P.plat && P.plat.stone && P.plat.bad && !P.plat.sunk) {
    const s = P.plat; s.sunk = true; s.on = false; anims.push({ t: 0, d: 0.5, f: (p) => { s.mesh.position.y = -0.6 * p; } });
    sfx('wrong'); pathRun.mistakes++; const m = S.mastery.hitung; m[1]++; combo = shieldOn ? combo : 0;
    P.safe = { x: 12, z: 11 }; quietSplash = true;
    toast(X(`${s.val} bukan kelipatan ${pathRun.k}. Kembali ke tepi, coba lagi!`, `${s.val} is not a multiple of ${pathRun.k}. Back to the bank!`));
  }
  if (P.z < -0.4 && P.x > 9 && P.x < 15 && P.ground) {
    const s = pathRun.mistakes === 0 ? 3 : pathRun.mistakes <= 2 ? 2 : 1; const k = pathRun.k; pathRun = null;
    F().path = true; setStars('path', s); gain(25, 30); S.mastery.hitung[0]++; S.mastery.hitung[1]++; refreshWorld(); updateHUD(); flash();
    talk([P_('Fisher Finn', X('Penjaga batu sungai', 'River stone keeper'), '#3f8fd8', X(`Hebat! Kamu menyeberang dengan kelipatan ${k}. ${starStr(s)}\nSekarang batu-batunya aman diinjak siapa saja.`, `Great! You crossed on multiples of ${k}. ${starStr(s)}\nThe stones are now safe for everyone.`))]);
  }
}

/* ================= turn-based duel ================= */
const MON = {
  m1: { n: ['Jamur Kabut', 'Fog Mushroom'], hp: 5, weak: 'alam', c: '#8a6ab0' },
  m2: { n: ['Serigala Kabut', 'Fog Wolf'], hp: 6, weak: 'hitung', c: '#7a7090' },
  m3: { n: ['Golem Kabut', 'Fog Golem'], hp: 7, weak: 'logika', c: '#6c6784' },
  boss: { n: ['Old Root', 'Old Root'], hp: 10, weak: 'kata', c: '#6b5236', phases: ['kata', 'hitung', 'alam', 'logika'] },
  p_m1: { n: ['Kepiting Kabut', 'Fog Crab'], hp: 6, weak: 'hitung', c: '#e8896a' },
  p_m2: { n: ['Bajak Laut Kabut', 'Fog Pirate'], hp: 7, weak: 'kata', c: '#4a3f6a' },
  p_m3: { n: ['Gurita Kabut', 'Fog Octopus'], hp: 8, weak: 'logika', c: '#a07ad0' },
  p_boss: { n: ['Captain Fog', 'Captain Fog'], hp: 12, weak: 'hitung', c: '#3a2f5a', phases: ['hitung', 'alam', 'kata', 'logika'] },
  c_m1: { n: ['Kelelawar Kabut', 'Fog Bat'], hp: 7, weak: 'alam', c: '#5a4a7a' },
  c_m2: { n: ['Laba-laba Kristal', 'Crystal Spider'], hp: 8, weak: 'hitung', c: '#7a68b8' },
  c_m3: { n: ['Golem Kristal', 'Crystal Golem'], hp: 9, weak: 'logika', c: '#8261d8' },
  c_boss: { n: ['Gemlord Vex', 'Gemlord Vex'], hp: 14, weak: 'logika', c: '#5a3f8a', phases: ['logika', 'hitung', 'kata', 'alam', 'logika'] },
  f_m1: { n: ['Serigala Salju', 'Snow Wolf'], hp: 8, weak: 'alam', c: '#c9d6e6' },
  f_m2: { n: ['Yeti Kabut', 'Fog Yeti'], hp: 9, weak: 'kata', c: '#dfe8f2' },
  f_m3: { n: ['Golem Lava', 'Lava Golem'], hp: 10, weak: 'hitung', c: '#e0703a' },
  f_boss: { n: ['Blizzard Wyrm', 'Blizzard Wyrm'], hp: 15, weak: 'alam', c: '#6ec6f2', phases: ['alam', 'hitung', 'logika', 'kata', 'alam'] },
  r_m1: { n: ['Kalajengking Pasir', 'Sand Scorpion'], hp: 9, weak: 'hitung', c: '#c9934a' },
  r_m2: { n: ['Mumi Kabut', 'Fog Mummy'], hp: 10, weak: 'kata', c: '#e2d4b4' },
  r_m3: { n: ['Patung Penjaga', 'Guardian Statue'], hp: 11, weak: 'logika', c: '#d9b26a' },
  r_boss: { n: ['Sphinx Bayangan', 'Shadow Sphinx'], hp: 16, weak: 'logika', c: '#3f6fd8', phases: ['logika', 'alam', 'hitung', 'kata', 'logika'] },
  n_m1: { n: ['Drone Kabut', 'Fog Drone'], hp: 10, weak: 'hitung', c: '#7a93bd' },
  n_m2: { n: ['Robot Penyapu', 'Sweeper Bot'], hp: 11, weak: 'alam', c: '#5aa070' },
  n_m3: { n: ['Mecha Kabut', 'Fog Mecha'], hp: 12, weak: 'logika', c: '#7a86a0' },
  n_boss: { n: ['Robo Omega', 'Robo Omega'], hp: 17, weak: 'hitung', c: '#46547b', phases: ['hitung', 'alam', 'logika', 'hitung', 'alam'] },
  k_m1: { n: ['Ksatria Kabut', 'Fog Knight'], hp: 10, weak: 'kata', c: '#8a93a8' },
  k_m2: { n: ['Naga Kecil', 'Little Dragon'], hp: 11, weak: 'alam', c: '#8a6ad8' },
  k_m3: { n: ['Ksatria Bayangan', 'Shadow Knight'], hp: 12, weak: 'logika', c: '#3a2f5a' },
  k_boss: { n: ['Lord Nebula', 'Lord Nebula'], hp: 18, weak: 'kata', c: '#46307a', phases: ['hitung', 'kata', 'logika', 'alam', 'kata'] },
  s_m1: { n: ['Gagak Badai', 'Storm Crow'], hp: 12, weak: 'kata', c: '#5d6a8a' },
  s_m2: { n: ['Peri Petir', 'Thunder Fairy'], hp: 13, weak: 'alam', c: '#7b62d8' },
  s_m3: { n: ['Golem Awan', 'Cloud Golem'], hp: 14, weak: 'logika', c: '#a99fd0' },
  s_boss: { n: ['Mega Mendung', 'Mega Mendung'], hp: 19, weak: 'hitung', c: '#6f789a', phases: ['hitung', 'kata', 'alam', 'logika', 'kata', 'hitung'] },
  o_m1: { n: ['Hiu Kecil Usil', 'Cheeky Little Shark'], hp: 12, weak: 'hitung', c: '#7f93a8' },
  o_m2: { n: ['Ubur-ubur Setrum', 'Zappy Jellyfish'], hp: 13, weak: 'alam', c: '#b080ff' },
  o_m3: { n: ['Belut Listrik Besar', 'Big Electric Eel'], hp: 14, weak: 'logika', c: '#5aa070' },
  o_boss: { n: ['Okto', 'Okto'], hp: 20, weak: 'kata', c: '#6d55b0', phases: ['hitung', 'kata', 'alam', 'logika', 'kata', 'alam', 'hitung'] }
};
let duel = null;
function startDuel(id) {
  const m = MON[id]; const isBoss = /boss$/.test(id);
  const mhp = S.level === 0 ? Math.max(3, Math.round(m.hp * 0.6)) : m.hp;
  duel = { id, m, hp: mhp, max: mhp, en: 5, weak: m.weak, q: null, jur: null, wrong: new Set(), gone: new Set(), solved: false, hitFirst: false, log: '', done: false, lost: false, rocket: false, shieldN: 0, twinN: 0 };
  const g = NPC[id]; g.visible = true; cam.focus = { x: (P.x + g.position.x) / 2, z: (P.z + g.position.z) / 2 };
  P.rot = Math.atan2(g.position.x - P.x, g.position.z - P.z);
  openSheet({
    x: 'leave',
    render() {
      const d = duel, name = X(d.m.n[0], d.m.n[1]);
      const hp = `<div class="hp"><span style="width:92px">${esc(name)}</span><div class="track"><i style="width:${d.hp / d.max * 100}%;background:#b080ff"></i></div><span>${d.hp}/${d.max}</span></div>
        <div class="hp" style="margin-top:6px"><span style="width:92px">${esc(S.name)}</span><div class="track"><i style="width:${d.en / 5 * 100}%;background:#3fae66"></i></div><span>${d.en}/5</span></div>`;
      const ab = abil(), ready = (S.charge || 0) >= CHARGE_MAX && !d.done && (!ab.needQ || (d.q && !d.solved));
      const abilRow = `<div class="abrow">${chargeHTML()}${ready ? `<button class="abtn" data-a="abil">${ab.ic} ${esc(X('Pakai ', 'Use ') + X(ab.n[0], ab.n[1]))}</button>` : ''}</div>${d.rocket || d.shieldN || d.twinN ? `<div class="note" style="margin:2px 0 0">${esc([d.rocket ? X('Roket siap: serangan 3×', 'Rocket ready: 3× hit') : '', d.shieldN ? X(`Perisai: ${d.shieldN}×`, `Shield: ${d.shieldN}×`) : '', d.twinN ? X(`Panah Kembar: ${d.twinN} soal`, `Twin Arrows: ${d.twinN} questions`) : ''].filter(Boolean).join(' · '))}</div>` : ''}`;
      if (d.done) {
        const s = d.lost ? 0 : d.en >= 4 ? 3 : d.en >= 2 ? 2 : 1;
        return `${hp}<div class="fb ${d.lost ? 'retry' : 'good'}"><b>${esc(d.lost ? X('Mundur dulu, kumpulkan tenaga!', 'Retreat and recover!') : isBoss ? X(`${name} bebas dari kabut!`, `${name} is free of the fog!`) : X(`${name} lenyap jadi bunga!`, `${name} turns into flowers!`))}</b>${esc(d.lost ? X('Tidak apa-apa. Coba lagi kapan saja, pilih jurus yang tepat.', 'No problem. Try again any time and pick the right move.') : X(`Energi tersisa ${d.en}/5. `, `Energy left ${d.en}/5. `) + starStr(s))}</div>${d.lost ? `<button class="primary" data-a="again">${esc(X('Coba lagi', 'Try again'))}</button><button class="secondary" data-a="leave">${esc(X('Kembali ke pulau', 'Back to the island'))}</button>` : `<button class="primary" data-a="leave">${esc(X('Lanjutkan', 'Continue'))}</button>`}`;
      }
      if (!d.q) {
        return `${hp}${abilRow}<p class="say" style="margin-top:10px">${esc(d.log || X(`${name} menghalangi jalan! Pilih jurus. Jurus yang cocok dengan kelemahannya memberi 2× serangan.`, `${name} blocks the way! Pick a move. Its weakness deals 2× damage.`))}</p>
          <div class="jurus">${Object.entries(JURUS).map(([k, j]) => `<button data-a="jur" data-v="${k}" class="${k === d.weak ? 'weak' : ''}" style="background:${j.c}">${esc(X(j.n[0], j.n[1]))}<small>${esc(X(j.d[0], j.d[1]))}${k === d.weak ? ' · 2×' : ''}</small></button>`).join('')}</div>
          <button class="secondary" data-a="leave">${esc(X('Kabur dulu', 'Run away'))}</button>`;
      }
      const q = d.q;
      const opts = q.opts.map((t, k) => `<button class="opt ${d.wrong.has(k) ? 'wrong' : ''} ${d.solved && k === q.ans ? 'right' : ''} ${d.gone.has(k) ? 'gone' : ''}" data-a="opt" data-v="${k}" ${d.solved || d.wrong.has(k) || d.gone.has(k) ? 'disabled' : ''}><span class="k">${'ABCD'[k]}</span><span>${q.html ? t : esc(cap(t))}</span></button>`).join('');
      let fb = '';
      if (d.solved) fb = `<div class="fb ${d.hitFirst ? 'good' : 'info'}"><b>${esc(d.log)}</b>${q.exp ? esc(X('Penjelasan: ', 'Why: ') + q.exp) : ''}</div><button class="primary" data-a="cont">${esc(X('Lanjut', 'Continue'))}</button>`;
      else if (d.wrong.size) fb = `<div class="fb retry"><b>${esc(d.log)}</b>${esc(X('Petunjuk: ', 'Hint: ') + (q.hint || (TIPS[q.cat] || TIPS.pu)[DB.lang === 'en' ? 1 : 0]))}</div>`;
      return `${hp}${abilRow}<div class="qhead" style="margin-top:10px"><span class="pill">${esc(X('Jurus ', 'Move: ') + X(JURUS[d.jur].n[0], JURUS[d.jur].n[1]))}</span><span class="pill b">${esc((CATNAME[q.cat] || [q.cat])[DB.lang === 'en' ? 1 : 0])}</span></div><div class="qt">${esc(q.q)}</div>${speakBtn()}${q.vis ? `<div class="vis">${q.vis}</div>` : ''}<div class="opts grid2">${opts}</div>${fb}`;
    },
    on(a, v) {
      const d = duel, name = X(d.m.n[0], d.m.n[1]);
      if (a === 'speak') { speakQ(d.q); return; }
      if (a === 'abil' && (S.charge || 0) >= CHARGE_MAX) {
        const ab = abil(); const an = X(ab.n[0], ab.n[1]); let used = true;
        if (ab.k === 'compass') { const wr = d.q && !d.solved ? d.q.opts.map((_, k) => k).filter((k) => k !== d.q.ans && !d.wrong.has(k) && !d.gone.has(k)) : []; if (wr.length) shuffle(wr).slice(0, 2).forEach((k) => d.gone.add(k)); else used = false; }
        else if (ab.k === 'moon') d.en = Math.min(5, d.en + 2);
        else if (ab.k === 'shadow') { if (d.q && !d.solved) { d.q = getQ(d.jur); d.wrong = new Set(); d.gone = new Set(); } else used = false; }
        else if (ab.k === 'rocket') d.rocket = true;
        else if (ab.k === 'shield') d.shieldN = 2;
        else if (ab.k === 'twin') d.twinN = 2;
        if (used) { S.charge = 0; d.log = X(`${ab.ic} ${an} aktif!`, `${ab.ic} ${an} activated!`); toast(d.log); flash(); save(); }
      }
      if (a === 'jur') { d.jur = v; d.q = getQ(isBoss && Math.random() < 0.3 ? 'hard' : v); d.wrong = new Set(); d.gone = new Set(); d.solved = false; d.log = ''; }
      if (a === 'opt') {
        const k = +v, q = d.q;
        if (k !== q.ans) {
          sfx('wrong'); if (!d.wrong.size) { noteAnswer(q, false); if (d.shieldN > 0) { d.shieldN--; d.log = X(`🛡️ Perisai Cahaya menahan serangan ${name}!`, `🛡️ Light Shield blocks ${name}!`); } else { d.en--; d.log = X(`${name} menyerang! Energi −1.`, `${name} strikes! Energy −1.`); shake(player); if (d.en <= 0) { d.done = true; d.lost = true; } } }
          d.wrong.add(k);
        } else {
          sfx('right'); d.solved = true; d.hitFirst = !d.wrong.size;
          const twin = d.twinN > 0; if (twin) d.twinN--;
          if (d.hitFirst) { noteAnswer(q, true); let dmg = (d.jur === d.weak ? 2 : 1) + (combo >= 4 ? 1 : 0) + (twin ? 1 : 0); const rk = d.rocket; if (rk) { dmg *= 3; d.rocket = false; } d.hp = Math.max(0, d.hp - dmg); d.log = X(`${rk ? '🚀 ' : twin ? '🏹 ' : ''}Jurus kena! ${name} −${dmg}${d.jur === d.weak ? ' (kelemahan!)' : ''}`, `${rk ? '🚀 ' : twin ? '🏹 ' : ''}Hit! ${name} −${dmg}${d.jur === d.weak ? ' (weakness!)' : ''}`); gain(twin ? 8 : 4, 10); shake(NPC[d.id]); flash(); }
          else { d.log = X('Kamu menemukan jawabannya, tapi serangannya terlambat.', 'You found it, but the attack came too late.'); gain(1, 3); }
        }
      }
      if (a === 'cont') {
        if (d.hp <= 0) { d.done = true; const s = d.en >= 4 ? 3 : d.en >= 2 ? 2 : 1; finishDuel(s); }
        else { d.q = null; if (d.m.phases) { const hit = d.max - d.hp; d.weak = d.m.phases[Math.min(d.m.phases.length - 1, Math.floor(hit / 3))]; } }
      }
      if (a === 'again') { closeSheet(); setTimeout(() => startDuel(d.id), 50); return; }
      if (a === 'leave') { const won = d.done && !d.lost; closeSheet(); duel = null; cam.focus = null; if (won && isBoss) (id === 'boss' ? bossWin() : id === 'p_boss' ? bossWin2() : id === 'c_boss' ? bossWin3() : id === 'r_boss' ? bossWin5() : id === 'n_boss' ? bossWin6() : id === 'k_boss' ? bossWin7() : id === 's_boss' ? bossWin8() : id === 'o_boss' ? bossWin9() : bossWin4()); return; }
      renderSheet(); updateHUD();
    },
    close() { cam.focus = null; }
  }, true);
}
function finishDuel(s) {
  const id = duel.id;
  if (/(^|_)boss$/.test(id)) sfx('boss');
  dailyHit('duel');
  if (id === 'boss') { F().boss = true; S.crystals = Math.max(S.crystals, 1); gain(100, 80); }
  else if (id === 'p_boss') { F2().boss = true; S.crystals = Math.max(S.crystals, 2); gain(120, 100); }
  else if (id === 'c_boss') { F3().boss = true; S.crystals = Math.max(S.crystals, 3); gain(140, 120); }
  else if (id === 'f_boss') { F4().boss = true; S.crystals = Math.max(S.crystals, 4); gain(160, 140); }
  else if (id === 'r_boss') { F5().boss = true; S.crystals = Math.max(S.crystals, 5); gain(200, 160); if (!S.owned.hats.includes('sun')) S.owned.hats.push('sun'); }
  else if (id === 'n_boss') { F6().boss = true; S.crystals = Math.max(S.crystals, 6); gain(250, 180); if (!S.owned.hats.includes('holo')) S.owned.hats.push('holo'); }
  else if (id === 'k_boss') { F7().boss = true; S.crystals = Math.max(S.crystals, 7); gain(300, 200); if (!S.owned.hats.includes('hero')) S.owned.hats.push('hero'); }
  else if (id === 's_boss') { F8().boss = true; gain(300, 200); if (!S.owned.hats.includes('rainbow')) S.owned.hats.push('rainbow'); if (!S.owned.pets.includes('cloud')) S.owned.pets.push('cloud'); }
  else if (id === 'o_boss') { F9().boss = true; gain(300, 200); if (!S.owned.hats.includes('bubble')) S.owned.hats.push('bubble'); if (!S.owned.pets.includes('turtle')) S.owned.pets.push('turtle'); }
  else { if (id.startsWith('o_')) addSeaCard({ o_m1: 'hiu', o_m2: 'ubur', o_m3: 'belut' }[id] || 'lumi'); const fl = id.startsWith('o_') ? F9() : id.startsWith('s_') ? F8() : id.startsWith('n_') ? F6() : id.startsWith('k_') ? F7() : id.startsWith('p_') ? F2() : id.startsWith('c_') ? F3() : id.startsWith('f_') ? F4() : id.startsWith('r_') ? F5() : F(); const again = fl.monsters[id]; fl.monsters[id] = true; setStars(id, s); gain(again ? 10 : 25, 30); }
  save(); checkBadges();
}
function bossWin() {
  sfx('crystal');
  refreshWorld(); updateHUD(); flash();
  const raja = ['King Kensei', X('Penguasa Kerajaan Pengetahuan', 'Ruler of the Kingdom of Knowledge'), '#bb527a'];
  talk([
    P_('Old Root', X('Penjaga Hutan', 'Forest Guardian'), '#6b5236', X('Terima kasih, petualang… Kabutnya hilang. Ambillah Kristal Alam yang dicuri Nebula dariku.', 'Thank you, hero… The fog is gone. Take the Nature Crystal that Nebula hid in me.')),
    P_(...raja, X('Lihat! Emerald Forest kembali berwarna! Satu kristal sudah pulang, enam lagi tersebar. Gerbang utara di belakang pohon purba kini terbuka, kapal ke Pirate Bay menunggu di sana. Ikuti panah emas!', 'Look! Emerald Forest has its colours back! One crystal is home, six more remain. The north gate behind the ancient tree is open and the ship to Pirate Bay waits there. Follow the golden arrow!'), sumHTML()),
    P_('Lord Nebula', X('Si Kabut Lupa', 'The Fog of Forgetting'), '#5a3f8a', X('Hmph. Itu baru satu kristal. Kita lihat apakah kamu bisa membaca peta di Pirate Bay…', 'Hmph. That is only one crystal. Let us see if you can read a map in Pirate Bay…'))
  ]);
}
const shakes = [];
function shake(o) { if (o && !shakes.some((s2) => s2.o === o)) shakes.push({ o, t: 0, x: o.position.x }); }


/* ================= WORLD 2 · PIRATE BAY ================= */
const CX = -300;
function palm(x, z, s = 1) { const g = grp(x, 0, z); occl.push(g); g.scale.setScalar(s); for (let i = 0; i < 5; i++) box(g, i * 0.12, 0.5 + i * 0.9, 0, 0.55, 0.95, 0.55, 0x9a7352); for (const [dx, dz] of [[1.4, 0], [-1.2, 0], [0, 1.3], [0, -1.3], [0.9, 0.9], [-0.9, -0.9]]) box(g, 0.5 + dx * 0.6, 4.7, dz * 0.6, Math.abs(dx) > 0.5 ? 1.8 : 0.6, 0.18, Math.abs(dz) > 0.5 ? 1.8 : 0.6, 0x4fb35f); box(g, 0.5, 4.8, 0, 0.5, 0.4, 0.5, 0x6b4a2a); circ(x, z, 0.5); }
function shipModel(x, z, rot = 0) { const g = grp(x, -0.6, z); g.rotation.y = rot; box(g, 0, 0.6, 0, 3.4, 1.6, 9, 0x8a5a34); box(g, 0, 1.5, 0, 3.6, 0.3, 9.2, 0x6b4a2a); box(g, 0, 1.6, -3.6, 3.2, 1.2, 1.6, 0x9a6a40); for (const z2 of [-1.5, 1.8]) { box(g, 0, 5, z2, 0.3, 7, 0.3, 0x5a3a28); box(g, 0, 5.4, z2, 4, 3.4, 0.12, 0xfff8e8); } box(g, 0, 8.7, 1.8, 1.2, 0.7, 0.05, 0x3f8fd8); return g; }
const PB = {};
function buildPirate() {
  area(CX - 28, CX + 28, -24, 24, 'pirate'); area(CX - 3, CX + 3, 24, 31, 'dock'); area(-262, -242, -16, 4, 'islet');
  box(scene, CX, -1.4, 0, 56, 2.6, 48, 0xc9a26a); box(scene, CX, -0.15, 0, 56, 0.3, 48, 0xf3dfa2);
  for (const [x, z, w, d] of [[-316, -12, 16, 14], [-286, -6, 14, 18], [-304, 6, 18, 10], [-322, 8, 8, 10]]) box(scene, x, 0.0, z, w, 0.06, d, 0x9fd88a, false);
  box(scene, -252, -1.4, -6, 20, 2.6, 20, 0xb89a6a); box(scene, -252, -0.15, -6, 20, 0.3, 20, 0xeedaa0); box(scene, -253, 0, -8, 12, 0.06, 10, 0xa0c890, false);
  for (let i = 0; i < 12; i++) box(scene, CX, 0.05, 24.5 + i * 0.55, 6, 0.18, 0.5, i % 2 ? 0xd9a76c : 0xc89660);
  for (const sx of [-3, 3]) for (let i = 0; i < 3; i++) box(scene, CX + sx, -0.6, 25 + i * 2.8, 0.4, 2, 0.4, 0x6b4a2a);
  PB.ship = shipModel(CX, 35, 0);
  path(CX, 18, 3.2, 12, 0xe6c88e); path(-302, 10, 40, 3.2, 0xe6c88e); path(-302, -1, 3.2, 20, 0xe6c88e); path(-290, -6, 26, 3.2, 0xe6c88e);
  house(-318, 16, 6, 5, 0xf5f0e6, 0x3f8fd8, 'n'); house(-280, 20, 6, 5, 0xf2e6d2, 0xd88a6a, 'n'); house(-327, 2, 5, 5, 0xefe6d6, 0x5aa070, 'n');
  const stall = grp(-307, 0, 18); box(stall, 0, 0.5, 0, 3.4, 1, 1.4, 0xb9844c); for (const x of [-1.6, 1.6]) box(stall, x, 1.5, 0.6, 0.14, 3, 0.14, 0x7a5338); box(stall, 0, 3, 0.4, 3.8, 0.2, 2, 0x8fd0f0); for (const [x, c] of [[-1.1, 0x5fc3e6], [-0.4, 0xffd978], [0.4, 0x8ee08a], [1.1, 0xc89b6e]]) box(stall, x, 1.15, 0, 0.45, 0.3, 0.45, c, false); solid(-308.8, -305.2, 17.2, 18.8);
  // lighthouse
  const lh = grp(-322, 0, -18); occl.push(lh); for (let i = 0; i < 6; i++) box(lh, 0, 0.75 + i * 1.5, 0, 3 - i * 0.15, 1.5, 3 - i * 0.15, i % 2 ? 0xd96b6b : 0xffffff); box(lh, 0, 9.6, 0, 2.4, 1.2, 2.4, 0xffe08a, false, { emissive: 0xffd060, emissiveIntensity: 0.6 }, true); box(lh, 0, 10.5, 0, 2.8, 0.5, 2.8, 0x3f8fd8); solid(-323.6, -320.4, -19.6, -16.4);
  // rock pillar with secret chest + islet pillar
  plat(-324, -4, 3.2, 3.2, 3, 0xb6b3c4, 0x8f8aa6); plat(-321, -1, 1.6, 1.6, 1, 0xc9c6d6, 0x9c97b2); plat(-321, -3, 1.6, 1.6, 2, 0xc9c6d6, 0x9c97b2);
  plat(-246, -13, 2.6, 2.6, 2, 0xb6b3c4, 0x8f8aa6); plat(-248.6, -11.2, 1.6, 1.6, 1, 0xc9c6d6, 0x9c97b2);
  // shipwreck
  const wr = grp(-287, 0, -18); occl.push(wr); wr.rotation.y = 0.5; const hull = box(wr, 0, 0.7, 0, 3, 1.4, 7, 0x6b4a2a); hull.rotation.z = 0.25; box(wr, 0.6, 2.5, 0.6, 0.25, 4, 0.25, 0x5a3a28).rotation.z = 0.5; circ(-287, -18, 2.6);
  // skull rock + vault on islet
  const sk = grp(-251, 0, 1.5); occl.push(sk); box(sk, 0, 1.6, 0, 4.4, 3.2, 3, 0xbfc0c8); box(sk, 0, 3.6, 0, 3.4, 1.2, 2.6, 0xcfd0d8); for (const x of [-0.9, 0.9]) box(sk, x, 2.3, 1.52, 0.9, 0.8, 0.1, 0x2c2f45, false); box(sk, 0, 1.2, 1.52, 1.4, 0.3, 0.1, 0x2c2f45, false); solid(-253.2, -248.8, 0, 3);
  const vt = grp(-244, 0, -8.5); occl.push(vt); box(vt, 0, 1.2, 0, 3.2, 2.4, 2.6, 0x9c97b2); box(vt, 0, 2.6, 0, 3.6, 0.4, 3, 0x7f7a98); PB.vaultDoor = box(vt, -1.62, 1.0, 0, 0.1, 2, 1.2, 0x7a5338); box(vt, -1.66, 1.6, 0, 0.06, 0.4, 0.4, 0x7de0b0, false, { emissive: 0x7de0b0, emissiveIntensity: 0.6 }, true); solid(-245.6, -242.4, -9.8, -7.2);
  PB.gold = grp(-244, 0, -8.5); for (let i = 0; i < 6; i++) box(PB.gold, -0.5 + (i % 3) * 0.5, 2.9 + Math.floor(i / 3) * 0.3, -0.3, 0.4, 0.25, 0.4, 0xffd978, false, {}, true);
  // rope bridge to skull isle
  PB.bridge = grp(-267, 0, -6); PB.bridgePlanks = []; for (let i = 0; i < 20; i++) PB.bridgePlanks.push(box(PB.bridge, -4.75 + i * 0.5, 0.05, 0, 0.45, 0.14, 2.8, i % 2 ? 0xd9a76c : 0xc89660));
  for (const sz of [-1.5, 1.5]) { box(PB.bridge, 0, 0.9, sz, 10, 0.08, 0.08, 0xc8a878); for (const x of [-5, 5]) box(PB.bridge, x, 0.5, sz, 0.25, 1.2, 0.25, 0x6b4a2a); }
  areas.push(PB.bridgeArea = { x0: -272.6, x1: -261.4, z0: -7.4, z1: -4.6, tag: 'rope', on: false });
  [[-326, 21, 1], [-274, 23, 0.9], [-327, -22, 1.05], [-274, -22, 0.9], [-312, -22, 0.85], [-296, -21, 1], [-276, 6, 0.95], [-326, 12, 0.9], [-310, 22, 0.85], [-243, 2.5, 0.9], [-259, -14, 1], [-256, 2.5, 0.85]].forEach((q) => palm(...q));
  [[-292, 2, 0.7], [-314, -6, 0.6], [-245, -2, 0.7], [-279, -14, 0.6]].forEach((q) => rock(...q));
  for (let i = 0; i < 14; i++) box(scene, CX - 26 + rnd() * 52, 0.03, -22 + rnd() * 44, 0.3, 0.06, 0.3, pick([0xffb3c7, 0xffffff, 0xf7e3a6]), false);
  // NPCs
  const npc = (id, x, z, spec, kind, rot = 0) => { const g = character(spec, kind); g.position.set(x, 0, z); g.rotation.y = rot; scene.add(g); circ(x, z, 0.6); NPC[id] = g; return g; };
  npc('rosa', -296, 19.5, { skin: 0xc98d64, hair: 0x5a2a20, shirt: 0xbb527a, pants: 0x3d4f6b, acc: 0, hat: '' }, 'hatnpc', 0.3);
  npc('leo', -310, 4.5, { skin: 0xe8b48a, hair: 0xd9b46a, shirt: 0x4f86e8, pants: 0x3d4f6b, acc: 0, hat: '' }, '', 0.2);
  npc('martha', -317, 12.2, { skin: 0xf1c9a5, hair: 0x8a5a34, shirt: 0xffffff, pants: 0x6a5a8a, acc: 0, hat: '' }, 'apron', 0.1);
  npc('tom', -307, 16.2, { skin: 0xa86b4c, hair: 0x2b2429, shirt: 0xf2994a, pants: 0x3d4f6b, acc: 0, hat: '' }, 'apron', 0);
  npc('nina', -280, 16.8, { skin: 0xe9b991, hair: 0x2b2429, shirt: 0x5aa070, pants: 0x3d4f6b, acc: 0, hat: '' }, 'apron', 0);
  npc('mia', -290, 21.5, { skin: 0xf1c9a5, hair: 0xc0563a, shirt: 0xffd978, pants: 0x6a8ad8, acc: 0, hat: '' }, '', -0.3); NPC.mia.scale.setScalar(0.8);
  npc('ada', -318, -14.2, { skin: 0xd9a07a, hair: 0xdfe2f7, shirt: 0x7b62d8, pants: 0x4b3f8a, acc: 0, hat: '' }, '', 0.4);
  npc('ned', -300, -9.5, { skin: 0xe2ad84, hair: 0xeeeeee, shirt: 0x3f6fd8, pants: 0x3d4f6b, acc: 0, hat: '' }, 'elder', 0);
  npc('jack', -274.6, -8.4, { skin: 0xc98d64, hair: 0x2b2429, shirt: 0xf2f5fa, pants: 0x3f6fd8, acc: 0, hat: '' }, 'hatnpc', -0.6);
  const mon = (id, kind, x, z, rot = 0, sc = 1) => { const g = monsterModel(kind); g.position.set(x, 0, z); g.rotation.y = rot; g.scale.setScalar(sc); scene.add(g); NPC[id] = g; circ(x, z, kind === 'captain' ? 1.6 : 1.2); return g; };
  mon('p_m1', 'kepiting', -305, -5, 0.3); mon('p_m2', 'pirate', -285, -1.5, -0.4, 1.15); mon('p_m3', 'gurita', -251, -12, 0); mon('p_boss', 'captain', -253, -3.5, 0);
  const chest = (x, z, y = 0, secret = false) => { const g = grp(x, y, z); if (!secret) box(g, 0, 0.1, 0, 2.4, 0.2, 2.0, 0xe4b75b); box(g, 0, 0.62, 0, 1.6, 0.8, 1.05, secret ? 0x5a4a8a : 0x8d5639); const lid = grp(0, 1.02, -0.52, g); box(lid, 0, 0.12, 0.52, 1.66, 0.28, 1.1, secret ? 0x7a68b8 : 0xbc7947); for (const xx of [-0.6, 0.6]) box(g, xx, 0.64, 0.54, 0.16, 0.86, 0.08, 0xf4c355); box(g, 0, 0.8, 0.56, 0.26, 0.3, 0.1, 0xffda72); g.userData.lid = lid; if (!y) circ(x, z, 0.9); return g; };
  NPC.p_c1 = chest(-325, 18); NPC.p_c2 = chest(-291, -13.5); NPC.p_c3 = chest(-246.5, -2.5);
  NPC.p_x1 = chest(-324, -4, 3, true); NPC.p_x2 = chest(-246, -13, 2, true);
  PB.shells = [[-326.5, 23], [-273.5, 22.5], [-327, -19.5], [-276, -22.8], [-243.2, -15]].map(([x, z], k) => { const g = grp(x, 0.15, z); box(g, 0, 0, 0, 0.5, 0.18, 0.4, 0xffd1dc, false, {}, true); box(g, 0, 0.12, -0.05, 0.36, 0.12, 0.26, 0xffe8ee, false, {}, true); return { k, g, x, z }; });
}
function defineTargets2() {
  const st = (id) => !W2().stars[id];
  const T2 = (o) => { o.w = 2; return T(o); };
  T2({ id: 'p_rosa', x: -296, z: 19.5, mark: () => !F2().intro, label: () => X('Captain Rosa · bicara', 'Captain Rosa · talk'), act: talkRosa });
  T2({ id: 'p_mia', x: -290, z: 21.5, mark: () => F2().intro && (F2().shellsQ === 0 || (F2().shellsQ === 1 && F2().shells.length === 5)), label: () => X('Mia · bicara', 'Mia · talk'), act: talkMia });
  T2({ id: 'p_shop', x: -280, z: 16.8, label: () => X('Trader Nina · Toko', 'Trader Nina · Shop'), act: openShop });
  T2({ id: 'p_ship', x: CX, z: 28.5, r: 3.4, label: () => X('Kapal · berlayar', 'Ship · sail'), act: () => shipMenu(2) });
  T2({ id: 'p_c1', x: -325, z: 18, num: 1, mark: () => st('p_c1'), label: () => X('Peti Harta · 5 soal', 'Treasure Chest · 5 questions'), act: () => chestStage('p_c1') });
  T2({ id: 'p_coord', x: -310, z: 4.5, num: 2, mark: () => st('p_coord'), label: () => X('Navigator Leo · Peta Harta Karun', 'Navigator Leo · Treasure Map'), act: talkLeo });
  T2({ id: 'p_cargo', x: -317, z: 12.2, num: 3, mark: () => st('p_cargo'), label: () => X('Cook Martha · Bagi Muatan', 'Cook Martha · Share the Cargo'), act: talkMartha });
  T2({ id: 'p_market', x: -307, z: 16.2, num: 4, mark: () => st('p_market'), label: () => X('Baker Tom · Pasar Pelabuhan', 'Baker Tom · Harbour Market'), act: talkTom });
  T2({ id: 'p_m1', x: -305, z: -5, num: 5, r: 3, mark: () => !F2().monsters.p_m1, avail: () => !F2().monsters.p_m1, label: () => X('Kepiting Kabut · duel', 'Fog Crab · duel'), act: () => startDuel('p_m1') });
  T2({ id: 'p_peta', x: -318, z: -14.2, num: 6, mark: () => st('p_peta'), label: () => X('Professor Ada · Peta Indonesia', 'Professor Ada · Map of Indonesia'), act: talkAda });
  T2({ id: 'p_c2', x: -291, z: -13.5, num: 7, mark: () => st('p_c2'), label: () => X('Peti Harta · 5 soal', 'Treasure Chest · 5 questions'), act: () => chestStage('p_c2') });
  T2({ id: 'p_read', x: -300, z: -9.5, num: 8, mark: () => st('p_read'), label: () => X('Grandpa Ned · Buku Kapten', "Grandpa Ned · Captain's Log"), act: talkNed });
  T2({ id: 'p_m2', x: -285, z: -1.5, num: 9, r: 3, mark: () => !F2().monsters.p_m2, avail: () => !F2().monsters.p_m2, label: () => X('Bajak Laut Kabut · duel', 'Fog Pirate · duel'), act: () => startDuel('p_m2') });
  T2({ id: 'p_sail', x: -274.6, z: -8.4, num: 10, mark: () => !F2().sail, label: () => X('Sailor Jack · Berlayar', 'Sailor Jack · Set Sail'), act: talkJack });
  T2({ id: 'p_c3', x: -246.5, z: -2.5, num: 11, mark: () => st('p_c3'), label: () => X('Peti Harta · 5 soal', 'Treasure Chest · 5 questions'), act: () => chestStage('p_c3') });
  T2({ id: 'p_m3', x: -251, z: -12, num: 12, r: 3, mark: () => !F2().monsters.p_m3, avail: () => !F2().monsters.p_m3, label: () => X('Gurita Kabut · duel', 'Fog Octopus · duel'), act: () => startDuel('p_m3') });
  T2({ id: 'p_code', x: -246, z: -8.5, num: 13, mark: () => !F2().code, label: () => X('Brankas Harta · kode', 'Treasure Vault · code'), act: talkVault });
  T2({ id: 'p_x1', x: -324, z: -4, y: 3, mark: () => !F2().secrets.includes('p_x1'), avail: () => !F2().secrets.includes('p_x1'), label: () => X('Peti Rahasia', 'Secret Chest'), act: () => secretChest('p_x1') });
  T2({ id: 'p_x2', x: -246, z: -13, y: 2, mark: () => !F2().secrets.includes('p_x2'), avail: () => !F2().secrets.includes('p_x2'), label: () => X('Peti Rahasia', 'Secret Chest'), act: () => secretChest('p_x2') });
  T2({ id: 'p_boss', x: -253, z: -3.5, r: 4, mark: () => !F2().boss && stars2Total() >= BOSS_STARS, avail: () => !F2().boss, label: () => X('Captain Fog · bos', 'Captain Fog · boss'), act: talkCaptain });
  targets.filter((t) => t.w === 2 && t.mark).forEach(addMarker);
}
function objective2() {
  const f = F2();
  if (!f.intro) return [X('Temui Captain Rosa', 'Meet Captain Rosa'), X('Ia menunggu di dermaga.', 'She is waiting on the dock.')];
  if (f.boss) return [X('Kristal Arah kembali!', 'Compass Crystal restored!'), X('Kapal di dermaga selatan bisa membawamu ke pulau lain.', 'The ship at the south dock can take you to other islands.')];
  if (stars2Total() >= BOSS_STARS) return [X('Tantang Captain Fog', 'Challenge Captain Fog'), X('Ia menunggu di Pulau Tengkorak.', 'He waits on Skull Isle.')];
  if (!f.sail) return [X(`Kumpulkan ${BOSS_STARS}★`, `Collect ${BOSS_STARS}★`), X('Sailor Jack (10) bisa membuka jembatan ke Pulau Tengkorak.', 'Sailor Jack (10) can open the bridge to Skull Isle.')];
  return [X(`Kumpulkan ${BOSS_STARS}★ untuk menantang Captain Fog`, `Collect ${BOSS_STARS}★ to face Captain Fog`), X('Ikuti penanda emas bernomor.', 'Follow the numbered golden markers.')];
}
function refreshWorld2() {
  const f = F2();
  ['p_c1', 'p_c2', 'p_c3', 'p_x1', 'p_x2'].forEach((k) => { const done = k.includes('x') ? f.secrets.includes(k) : !!W2().stars[k]; NPC[k].userData.lid.rotation.x = done ? -1.1 : 0; });
  PB.bridgeArea.on = f.sail; PB.bridgePlanks.forEach((pl, i) => { pl.visible = f.sail || i % 5 === 0; });
  PB.vaultDoor.visible = !f.code; PB.gold.visible = f.code;
  ['p_m1', 'p_m2', 'p_m3', 'p_boss'].forEach((k) => { const gone = k === 'p_boss' ? f.boss : !!f.monsters[k]; if (!(duel && duel.id === k)) NPC[k].visible = !gone; colliders.forEach((c) => { if (!c.rect && Math.abs(c.x - NPC[k].position.x) < 0.01 && Math.abs(c.z - NPC[k].position.z) < 0.01) c.off = gone; }); });
  PB.shells.forEach((sh) => { sh.g.visible = !f.shells.includes(sh.k); });
}
const ROSA = () => ['Captain Rosa', X('Kepala pelabuhan', 'Harbour master'), '#bb527a'];
function intro2() {
  F2().intro = true; save(); refreshWorld();
  talk([
    P_(...ROSA(), X(`Selamat datang di Pirate Bay, ${S.name}! Kabut Lord Nebula juga sampai ke sini. Para pelaut lupa cara membaca peta, membagi muatan, dan menentukan arah.`, `Welcome to Pirate Bay, ${S.name}! Lord Nebula's fog reached us too. Sailors forgot how to read maps, share cargo and find directions.`)),
    P_('Lord Nebula', X('Si Kabut Lupa', 'The Fog of Forgetting'), '#5a3f8a', X('Captain Fog, pengawal setiaku, menyimpan Kristal Arah di Pulau Tengkorak. Tanpa peta, kamu tak akan pernah sampai!', 'Captain Fog, my loyal guard, keeps the Compass Crystal on Skull Isle. Without a map, you will never get there!')),
    P_(...ROSA(), X(`Bantu warga pelabuhan, kumpulkan ${BOSS_STARS} bintang, lalu minta Sailor Jack memasang jembatan ke Pulau Tengkorak.`, `Help the harbour folk, collect ${BOSS_STARS} stars, then ask Sailor Jack to set up the bridge to Skull Isle.`))
  ]);
}
function talkRosa() { if (!F2().intro) return intro2(); talk([P_(...ROSA(), X(`Bintangmu di Pirate Bay ${stars2Total()}/39. Butuh ${BOSS_STARS} untuk melawan Captain Fog.`, `Your Pirate Bay stars: ${stars2Total()}/39. You need ${BOSS_STARS} to face Captain Fog.`))]); }
function talkMia() {
  const f = F2(), M = ['Mia', X('Anak pelabuhan', 'Harbour kid'), '#e0a020'];
  if (f.shellsQ === 0) { f.shellsQ = 1; save(); refreshWorld(); return talk([P_(...M, X('Ombak kabut menghanyutkan 5 kerang ajaibku ke pantai! Satu bahkan sampai ke Pulau Tengkorak. Bisa bantu cari?', 'The foggy waves washed my 5 magic shells along the beach! One even reached Skull Isle. Can you find them?'))]); }
  if (f.shellsQ === 1 && f.shells.length === 5) { f.shellsQ = 2; sfx('pickup'); gain(60, 40); S.inv.f50++; save(); refreshWorld(); return talk([P_(...M, X('Lengkap! Terima kasih! Ini 60 koin dan bantuan 50:50.', 'All of them! Thank you! Here are 60 coins and a 50:50 helper.'))]); }
  if (f.shellsQ === 1) return talk([P_(...M, X(`Sudah ketemu ${f.shells.length}/5. Cek pojok-pojok pantai, ya.`, `Found ${f.shells.length}/5. Check the corners of the beach.`))]);
  talk([P_(...M, X('Kerang-kerangku bersinar lagi!', 'My shells are shining again!'))]);
}
function talkLeo() { talk([P_('Navigator Leo', X('Ahli peta', 'Map expert'), '#4f86e8', X('Peta harta karun kami tinggal petunjuk arah. Mulai dari jangkar ⚓, ikuti langkahnya, lalu ketuk kotak tempat harta tersembunyi. Ingat: utara = atas peta.', 'Our treasure maps only have directions left. Start at the anchor ⚓, follow the steps, then tap the square where the treasure hides. Remember: north = top of the map.'))], [{ label: X('Cari harta', 'Find the treasure'), fn: runCoord }, { label: X('Nanti dulu', 'Later') }]); }
function talkMartha() { talk([P_('Cook Martha', X('Juru masak kapal', 'Ship cook'), '#e9a070', X('Muatan kapal harus dibagi adil, tapi aku lupa cara menghitung pecahan! Bantu aku 3 kali, ya.', 'The cargo must be shared fairly, but I forgot fractions! Help me 3 times.'))], [{ label: X('Bantu bagi', 'Help share'), fn: runCargo }, { label: X('Nanti dulu', 'Later') }]); }
function talkTom() { talk([P_('Baker Tom', X('Penjual roti pelabuhan', 'Harbour baker'), '#f2994a', X('Para pelaut antre belanja! Bantu aku menghitung harga dan kembalian.', 'Sailors are queuing up! Help me count prices and change.'))], [{ label: X('Ayo bantu', "Let's help"), fn: () => runMarket(who('Baker Tom', X('Penjual roti pelabuhan', 'Harbour baker'), '#f2994a'), 'p_market', [['Roti', 'Bread'], ['Ikan', 'Fish'], ['Kelapa', 'Coconut'], ['Tali', 'Rope'], ['Lampu', 'Lantern'], ['Garam', 'Salt'], ['Jeruk', 'Oranges'], ['Kue', 'Cake']]) }, { label: X('Nanti dulu', 'Later') }]); }
function talkAda() {
  const G = window.PK_GAMES;
  const qs = PK && G && G.PETA ? shuffle(G.PETA).slice(0, 5).map((r) => { const nmI = G.ISLANDS; return triple('pu', r[0], nmI[r[1]], shuffle(Object.keys(nmI).filter((k) => k !== r[1])).slice(0, 3).map((k) => nmI[k]), r[2]); }) : null;
  runQuiz({ title: X('Peta Indonesia', 'Map of Indonesia'), qs: qs || undefined, kind: 'alam', whoHtml: who('Professor Ada', X('Penjaga mercusuar', 'Lighthouse keeper'), '#7b62d8'), onWin: (s) => setStars('p_peta', s) });
}
function talkNed() {
  const mk = () => { const set = readingSet(); return set ? { title: X('Buku Kapten', "Captain's Log"), qs: set.qs, reading: set, whoHtml: who('Grandpa Ned', X('Pelaut tua', 'Old sailor'), '#3f6fd8'), onWin: (s) => setStars('p_read', s), regen: mk } : { title: X('Buku Kapten', "Captain's Log"), kind: 'kata', onWin: (s) => setStars('p_read', s) }; };
  runQuiz(mk());
}
function talkJack() {
  const J = ['Sailor Jack', X('Pelaut', 'Sailor'), '#3f8fd8'];
  if (F2().sail) return talk([P_(...J, X(`Jembatan tali ke Pulau Tengkorak sudah terpasang. ${starStr(W2().stars.p_sail || 0)}`, `The rope bridge to Skull Isle is up. ${starStr(W2().stars.p_sail || 0)}`))], (W2().stars.p_sail || 0) < 3 ? [{ label: X('Main lagi untuk bintang', 'Play again for stars'), fn: runSail }, { label: X('Tidak', 'No') }] : null);
  talk([P_(...J, X('Untuk memasang jembatan ke Pulau Tengkorak, aku harus menentukan arah, jarak, dan waktu berlayar. Bantu aku!', 'To rig the bridge to Skull Isle I need the direction, distance and sailing time. Help me!'))], [{ label: X('Ayo berlayar', "Let's sail"), fn: runSail }, { label: X('Nanti dulu', 'Later') }]);
}
function talkVault() {
  const V = [X('Brankas Harta', 'Treasure Vault'), X('Terkunci kode pola', 'Locked by number codes'), '#7a7090'];
  if (F2().code) return talk([P_(...V, X(`Brankas sudah terbuka, isinya emas berkilau! ${starStr(W2().stars.p_code || 0)}`, `The vault is open, full of shining gold! ${starStr(W2().stars.p_code || 0)}`))], (W2().stars.p_code || 0) < 3 ? [{ label: X('Pecahkan kode lagi', 'Crack codes again'), fn: () => runCode('p_code') }, { label: X('Tidak', 'No') }] : null);
  talk([P_(...V, X('Tiga kode pola angka mengunci brankas Captain Fog.', "Three number-pattern codes lock Captain Fog's vault."))], [{ label: X('Pecahkan kode', 'Crack the code'), fn: () => runCode('p_code') }, { label: X('Nanti dulu', 'Later') }]);
}
function talkCaptain() {
  const C = ['Captain Fog', X('Pengawal Lord Nebula', "Lord Nebula's guard"), '#3a2f5a'];
  if (stars2Total() < BOSS_STARS) return talk([P_(...C, X(`Arrr! Kembali kalau sudah punya ${BOSS_STARS} bintang Pirate Bay (sekarang ${stars2Total()}).`, `Arrr! Come back with ${BOSS_STARS} Pirate Bay stars (now ${stars2Total()}).`))]);
  talk([P_(...C, X('Arrr! Kau berani juga. Kalahkan aku, kalau bisa!', 'Arrr! Brave little sailor. Beat me, if you can!'))], [{ label: X('Mulai duel', 'Start duel'), fn: () => startDuel('p_boss') }, { label: X('Nanti dulu', 'Later') }]);
}
function bossWin2() {
  sfx('crystal');
  refreshWorld(); updateHUD(); flash();
  talk([
    P_('Captain Fog', X('Pengawal Lord Nebula', "Lord Nebula's guard"), '#3a2f5a', X('Arrr… kabutku hilang. Ambillah Kristal Arah ini.', 'Arrr… my fog is gone. Take the Compass Crystal.')),
    P_(...ROSA(), X('Pirate Bay kembali berwarna! Dua kristal sudah pulang. Kapal di dermaga selatan siap membawamu ke Crystal Cavern.', 'Pirate Bay has its colours back! Two crystals are home. The ship at the south dock can take you to Crystal Cavern.'), sumHTML2()),
    P_('Lord Nebula', X('Si Kabut Lupa', 'The Fog of Forgetting'), '#5a3f8a', X('Grr… Di Crystal Cavern, teka-tekiku jauh lebih sulit!', 'Grr… In Crystal Cavern my riddles are much harder!'))
  ]);
}
function sumHTML2() { return `<div class="sumgrid"><div><b>${stars2Total()}/39</b>${esc(X('bintang', 'stars'))}</div><div><b>${S.coins}</b>${esc(X('koin', 'coins'))}</div><div><b>${S.crystals}/7</b>${esc(X('kristal', 'crystals'))}</div></div>`; }
function shipMenu(from) {
  const b = [];
  if (from !== 1) b.push({ label: X('Ke Emerald Forest', 'To Emerald Forest'), fn: () => travel(1) });
  if (from !== 2 && F().boss) b.push({ label: X('Ke Pirate Bay', 'To Pirate Bay'), fn: () => travel(2) });
  if (from !== 3 && F2().boss) b.push({ label: X('Ke Crystal Cavern', 'To Crystal Cavern'), fn: () => travel(3) });
  if (from !== 4 && F3().boss) b.push({ label: X('Ke Frozen Peaks', 'To Frozen Peaks'), fn: () => travel(4) });
  if (from !== 5 && F4().boss) b.push({ label: X('Ke Ancient Ruins', 'To Ancient Ruins'), fn: () => travel(5) });
  if (from !== 6 && F5().boss) b.push({ label: X('Ke Future City', 'To Future City'), fn: () => travel(6) });
  if (from !== 7 && F6().boss) b.push({ label: X('Ke Royal Kingdom', 'To Royal Kingdom'), fn: () => travel(7) });
  if (from !== 8 && F7().boss) b.push({ label: X('Ke Rainbow Sky ✨', 'To Rainbow Sky ✨'), fn: () => travel(8) });
  if (from !== 9 && F8().boss) b.push({ label: X('Ke Ocean Deep 🌊', 'To Ocean Deep 🌊'), fn: () => travel(9) });
  b.push({ label: X('Tutup', 'Close') });
  talk([P_(X('Kapal Kensei', 'The Kensei'), X('Kapal antar pulau', 'Island ship'), '#3f8fd8', X('Mau berlayar ke mana?', 'Where shall we sail?'))], b);
}
function travel(w) {
  sfx('horn');
  if (w === 9) Object.assign(P, { x: 0, z: OZ + 25.5, rot: Math.PI }); else if (w === 8) Object.assign(P, { x: 0, z: SZ + 25.5, rot: Math.PI }); else if (w === 7) Object.assign(P, { x: 0, z: KZ + 25.5, rot: Math.PI }); else if (w === 6) Object.assign(P, { x: 0, z: NZ + 25.5, rot: Math.PI }); else if (w === 5) Object.assign(P, { x: 0, z: RZ + 25.5, rot: Math.PI }); else if (w === 4) Object.assign(P, { x: 0, z: FZ + 25.5, rot: Math.PI }); else if (w === 3) Object.assign(P, { x: CX3, z: 25.5, rot: Math.PI }); else if (w === 2) Object.assign(P, { x: CX, z: 25.5, rot: Math.PI }); else Object.assign(P, { x: 4, z: -27, rot: 0 });
  P.y = 0; P.vy = 0; P.safe = { x: P.x, z: P.z }; camReady = false; greyNow = -1; guide = null;
  if (pet) pet.position.set(P.x + 1, 0, P.z + 1); flash(); refreshWorld(); updateHUD();
  if (w === 2 && !F2().intro) setTimeout(intro2, 400);
  if (w === 3 && !F3().intro) setTimeout(intro3, 400);
  if (w === 4 && !F4().intro) setTimeout(intro4, 400);
  if (w === 5 && !F5().intro) setTimeout(intro5, 400);
  if (w === 6 && !F6().intro) setTimeout(intro6, 400);
  if (w === 7 && !F7().intro) setTimeout(intro7, 400);
  if (w === 8 && !F8().intro) setTimeout(intro8, 400);
  if (w === 9 && !F9().intro) setTimeout(intro9, 400);
}
/* treasure map: grid directions */
const DIRS = { U: [0, -1], S: [0, 1], T: [1, 0], B: [-1, 0], TL: [1, -1], BL: [-1, -1], TG: [1, 1], BD: [-1, 1] };
const DIRN = { U: ['utara', 'north'], S: ['selatan', 'south'], T: ['timur', 'east'], B: ['barat', 'west'], TL: ['timur laut', 'north-east'], BL: ['barat laut', 'north-west'], TG: ['tenggara', 'south-east'], BD: ['barat daya', 'south-west'] };
function coordRound() {
  const n = 6, L = S.level, keys = L === 3 ? ['U', 'S', 'T', 'B', 'TL', 'BL', 'TG', 'BD'] : ['U', 'S', 'T', 'B'];
  for (let tries = 0; tries < 200; tries++) {
    const sx = R(0, n - 1), sy = R(0, n - 1); let x = sx, y = sy; const steps = [];
    const count = L <= 1 ? 2 : 3; let ok = true;
    for (let i = 0; i < count; i++) { const k = pick(keys), d = R(1, L <= 1 ? 3 : 2); x += DIRS[k][0] * d; y += DIRS[k][1] * d; if (x < 0 || y < 0 || x >= n || y >= n) { ok = false; break; } steps.push([k, d]); }
    if (!ok || (x === sx && y === sy)) continue;
    const txt = steps.map(([k, d]) => X(`${d} langkah ke ${DIRN[k][0]}`, `${d} step${d > 1 ? 's' : ''} ${DIRN[k][1]}`)).join(', ');
    return { q: X(`Dari jangkar ⚓: ${txt}. Di kotak mana hartanya?`, `From the anchor ⚓: ${txt}. Which square hides the treasure?`), grid: { n, start: [sx, sy], target: [x, y] }, a: 0,
      hint: X('Utara = ke atas, selatan = ke bawah, timur = ke kanan, barat = ke kiri. Timur laut = serong kanan-atas.', 'North = up, south = down, east = right, west = left. North-east = up-right.'), exp: X(`Hartanya di ${'ABCDEF'[x]}${y + 1}.`, `The treasure is at ${'ABCDEF'[x]}${y + 1}.`) };
  }
}
function runCoord() { keypadPuzzle({ title: X('Peta Harta Karun', 'Treasure Map'), rounds: [coordRound(), coordRound(), coordRound()], whoHtml: who('Navigator Leo', X('Ahli peta', 'Map expert'), '#4f86e8'), winTitle: X('Harta ditemukan!', 'Treasure found!'), winText: X('Leo bisa membaca peta lagi.', 'Leo can read maps again.'), onWin: (s) => setStars('p_coord', s) }); }
/* cargo: fractions */
function fracBar(a, b) { return `<div class="planks">${Array.from({ length: b }, (_, i) => `<i style="width:${Math.max(12, Math.min(26, 240 / b))}px;height:30px;${i < a ? 'background:#ffcb59;border-color:#c98a1a' : ''}" class="${i < a ? '' : 'miss'}"></i>`).join('')}</div>`; }
function runCargo() {
  const L = S.level, rounds = [];
  if (L === 0) {
    const N = R(2, 10) * 2; rounds.push({ q: X(`Ada ${N} karung beras. Setengahnya (1/2) untuk dapur kapal. Berapa karung untuk dapur?`, `There are ${N} sacks of rice. Half (1/2) goes to the galley. How many sacks?`), a: N / 2, hint: X('Setengah artinya dibagi 2 sama banyak.', 'Half means split into 2 equal parts.'), exp: `1/2 × ${N} = ${N / 2}`, visual: fracBar(1, 2) });
    const b = pick([2, 3, 4]); const right = `1/${b}`; const sh = shuffle(['1/2', '1/3', '1/4', `${b}/1`].filter((v, i, a) => a.indexOf(v) === i)).slice(0, 4); if (!sh.includes(right)) sh[0] = right;
    rounds.push({ q: X(`Roti dipotong ${b} sama besar. Martha makan 1 potong. Bagian yang dimakan Martha adalah …`, `A loaf is cut into ${b} equal pieces. Martha eats 1. What part did she eat?`), opts: sh, a: sh.indexOf(right), hint: X(`1 potong dari ${b} potong ditulis 1/${b}.`, `1 piece out of ${b} is written 1/${b}.`), exp: X(`1 dari ${b} potong = 1/${b}`, `1 of ${b} pieces = 1/${b}`), visual: fracBar(1, b) });
    const k = R(2, 5) * 4; rounds.push({ q: X(`Ada ${k} apel dibagi 4 pelaut sama banyak (1/4 bagian). Berapa apel untuk setiap pelaut?`, `${k} apples are shared equally by 4 sailors (1/4 each). How many apples each?`), a: k / 4, hint: X('Bagi apelnya menjadi 4 kelompok sama banyak.', 'Split the apples into 4 equal groups.'), exp: `${k} : 4 = ${k / 4}`, visual: fracBar(1, 4) });
    return keypadPuzzle({ title: X('Bagi Muatan', 'Share the Cargo'), rounds, whoHtml: who('Cook Martha', X('Juru masak kapal', 'Ship cook'), '#e9a070'), winTitle: X('Muatan terbagi adil!', 'Cargo shared fairly!'), winText: X('Martha ingat lagi cara menghitung pecahan.', 'Martha remembers her fractions.'), onWin: (sv) => setStars('p_cargo', sv) });
  }
  const b1 = pick([3, 4, 5, 6, 8]), a1 = R(1, b1 - 1), k1 = R(2, L === 1 ? 4 : 8), N = b1 * k1;
  rounds.push({ q: X(`Ada ${N} karung beras. ${a1}/${b1} bagian untuk dapur kapal. Berapa karung untuk dapur?`, `There are ${N} sacks of rice. ${a1}/${b1} goes to the galley. How many sacks?`), a: a1 * k1, hint: X(`Bagi dulu ${N} menjadi ${b1} bagian, lalu ambil ${a1} bagian.`, `Split ${N} into ${b1} parts, then take ${a1}.`), exp: `${N} : ${b1} = ${k1}, ${k1} × ${a1} = ${a1 * k1}`, visual: fracBar(a1, b1) });
  if (L === 1) { const opts = ['1/2', '1/3', '1/4', '1/6']; const sh = shuffle(opts); rounds.push({ q: X('Peti mana yang isinya PALING BANYAK jika semua peti sama besar?', 'Which crate holds the MOST if all crates are the same size?'), opts: sh, a: sh.indexOf('1/2'), hint: X('Penyebut makin kecil, bagiannya makin besar.', 'The smaller the denominator, the bigger the part.'), exp: X('1/2 adalah bagian terbesar.', '1/2 is the biggest part.') }); }
  else { const d = pick([4, 6, 8, 10, 12]), x1 = R(1, d / 2 - 1), x2 = R(1, d / 2); const g = (a, b) => { while (b) [a, b] = [b, a % b]; return a; }; const sum = x1 + x2, gg = g(sum, d), right = `${sum / gg}/${d / gg}`; const wrongs = [`${sum}/${d * 2}`, `${x1 + x2 + 1}/${d}`, `${sum}/${d + d}`].filter((w) => w !== right); const sh = shuffle([right, ...new Set(wrongs)].slice(0, 4)); rounds.push({ q: X(`Kapal A memuat ${x1}/${d} muatan, kapal B memuat ${x2}/${d}. Berapa bagian muatan keduanya? (bentuk paling sederhana)`, `Ship A carries ${x1}/${d} of the cargo and ship B ${x2}/${d}. Together? (simplest form)`), opts: sh, a: sh.indexOf(right), hint: X('Penyebut sama: jumlahkan pembilangnya, lalu sederhanakan.', 'Same denominator: add the numerators, then simplify.'), exp: `${x1}/${d} + ${x2}/${d} = ${sum}/${d} = ${right}` }); }
  if (L === 1) { const k = R(2, 6) * 3; rounds.push({ q: X(`1/3 dari ${k} tong air dipakai untuk mencuci dek. Berapa tong?`, `1/3 of ${k} water barrels are used to wash the deck. How many barrels?`), a: k / 3, hint: X('Bagi dengan 3.', 'Divide by 3.'), exp: `${k} : 3 = ${k / 3}` }); }
  else { const b = pick([4, 5, 8]), a = R(1, b - 1), unit = R(3, 9) * (L === 3 ? 3 : 1), part = a * unit; rounds.push({ q: X(`${a}/${b} muatan kapal sama dengan ${part} peti. Berapa peti muatan penuhnya?`, `${a}/${b} of the cargo equals ${part} crates. How many crates is the full cargo?`), a: unit * b, hint: X(`Cari dulu 1/${b} bagian: ${part} : ${a}.`, `First find 1/${b}: ${part} : ${a}.`), exp: `${part} : ${a} = ${unit}, ${unit} × ${b} = ${unit * b}`, visual: fracBar(a, b) }); }
  keypadPuzzle({ title: X('Bagi Muatan', 'Share the Cargo'), rounds, whoHtml: who('Cook Martha', X('Juru masak kapal', 'Ship cook'), '#e9a070'), winTitle: X('Muatan terbagi adil!', 'Cargo shared fairly!'), winText: X('Martha ingat lagi cara menghitung pecahan.', 'Martha remembers her fractions.'), onWin: (s) => setStars('p_cargo', s) });
}
/* sailing: direction, scale, time */
function compassSVG(dirKey) {
  const v = DIRS[dirKey]; const cx = 110, cy = 80;
  const ix = cx + v[0] * 58, iy = cy + v[1] * 52;
  return `<svg viewBox="0 0 220 160" style="width:100%;max-width:300px;display:block;margin:6px auto;background:#bfe6f7;border-radius:14px" role="img" aria-label="${esc(X('Peta laut', 'Sea chart'))}"><text x="110" y="16" text-anchor="middle" font-size="13" font-weight="900" fill="#14324a">${esc(X('U', 'N'))}</text><path d="M110 22 L104 34 L116 34 Z" fill="#14324a"/><rect x="${cx - 12}" y="${cy - 7}" width="24" height="14" rx="4" fill="#8a5a34"/><rect x="${cx - 2}" y="${cy - 22}" width="4" height="16" fill="#5a3a28"/><path d="M${cx + 2} ${cy - 21} l12 8 l-12 4 z" fill="#fff"/><circle cx="${ix}" cy="${iy}" r="14" fill="#eedaa0" stroke="#14324a" stroke-width="2"/><circle cx="${ix - 4}" cy="${iy - 3}" r="2.5" fill="#14324a"/><circle cx="${ix + 4}" cy="${iy - 3}" r="2.5" fill="#14324a"/></svg>`;
}
function runSail() {
  const L = S.level, rounds = [];
  const keys = L <= 1 ? ['U', 'S', 'T', 'B'] : ['U', 'S', 'T', 'B', 'TL', 'BL', 'TG', 'BD'];
  const k = pick(keys); const opts = shuffle([k, ...shuffle(keys.filter((x) => x !== k)).slice(0, 3)]);
  rounds.push({ q: X('Pulau Tengkorak ada di arah mana dari kapal?', 'In which direction is Skull Isle from the ship?'), opts: opts.map((o) => X(cap(DIRN[o][0]), cap(DIRN[o][1]))), a: opts.indexOf(k), visual: compassSVG(k), hint: X('Lihat panah U (utara) di atas peta.', 'Look at the N (north) arrow at the top.'), exp: X(`Pulau ada di ${DIRN[k][0]}.`, `The island is to the ${DIRN[k][1]}.`) });
  if (L <= 1) { const per = L === 0 ? pick([2, 5, 10]) : pick([2, 3, 5]), n = L === 0 ? R(2, 5) : R(3, 9); rounds.push({ q: X(`Di peta, 1 kotak = ${per} km. Pulau berjarak ${n} kotak. Berapa km jaraknya?`, `On the chart 1 square = ${per} km. The island is ${n} squares away. How many km?`), a: per * n, hint: X('Kalikan jumlah kotak dengan km per kotak.', 'Multiply squares by km per square.'), exp: `${n} × ${per} = ${per * n} km` }); }
  else if (L === 2) { const per = pick([2, 5, 10]), cm = R(3, 9); rounds.push({ q: X(`Skala peta 1 cm : ${per} km. Jarak di peta ${cm} cm. Berapa km jarak sebenarnya?`, `Map scale 1 cm : ${per} km. The chart distance is ${cm} cm. Real distance in km?`), a: per * cm, hint: X('Kalikan jarak di peta dengan skalanya.', 'Multiply the chart distance by the scale.'), exp: `${cm} × ${per} = ${per * cm} km` }); }
  else { const sc = pick([100000, 200000, 500000]), cm = R(2, 8); rounds.push({ q: X(`Skala peta 1 : ${sc.toLocaleString('id-ID')}. Jarak di peta ${cm} cm. Berapa km jarak sebenarnya?`, `Scale 1 : ${sc.toLocaleString('en-US')}. Chart distance ${cm} cm. Real distance in km?`), a: cm * sc / 100000, hint: X('1 km = 100.000 cm. Kalikan dulu, lalu ubah ke km.', '1 km = 100,000 cm. Multiply, then convert to km.'), exp: `${cm} × ${sc.toLocaleString('id-ID')} cm = ${(cm * sc).toLocaleString('id-ID')} cm = ${cm * sc / 100000} km` }); }
  if (L <= 1) { const sp = L === 0 ? pick([2, 5, 10]) : R(4, 9), h = L === 0 ? R(2, 4) : R(2, 5); rounds.push({ q: X(`Kapal melaju ${sp} km setiap jam selama ${h} jam. Berapa km yang ditempuh?`, `The ship sails ${sp} km every hour for ${h} hours. How far?`), a: sp * h, hint: X('Kecepatan × waktu.', 'Speed × time.'), exp: `${sp} × ${h} = ${sp * h} km` }); }
  else { const sp = pick([10, 12, 15, 20]), h = R(2, 6); rounds.push({ q: X(`Kapal melaju ${sp} km/jam. Jaraknya ${sp * h} km. Berapa jam perjalanannya?`, `The ship sails at ${sp} km/h. The distance is ${sp * h} km. How many hours?`), a: h, hint: X('Waktu = jarak : kecepatan.', 'Time = distance : speed.'), exp: `${sp * h} : ${sp} = ${h} ${X('jam', 'hours')}` }); }
  keypadPuzzle({ title: X('Berlayar', 'Set Sail'), rounds, whoHtml: who('Sailor Jack', X('Pelaut', 'Sailor'), '#3f8fd8'), winTitle: X('Jembatan tali terpasang!', 'Rope bridge rigged!'), winText: X('Sekarang kamu bisa menyeberang ke Pulau Tengkorak.', 'You can now cross to Skull Isle.'), onWin: (s) => { F2().sail = true; setStars('p_sail', s); }, after: () => { flash(); toast(X('Jembatan ke Pulau Tengkorak terbuka!', 'The bridge to Skull Isle is open!')); } });
}

/* ================= WORLD 3 · CRYSTAL CAVERN ================= */
const CX3 = 300; const CV = {};
const stones3 = []; let path3Run = null;
function crystalCluster(x, z, s = 1, col = 0x8de1ef) { const g = grp(x, 0, z); gem(g, 0, 0.9 * s, 0, 0.9 * s, col); gem(g, 0.6 * s, 0.55 * s, 0.3 * s, 0.55 * s, 0xb6a0ff); gem(g, -0.5 * s, 0.4 * s, 0.2 * s, 0.45 * s, 0x7de0b0); circ(x, z, 0.7 * s); return g; }
function buildCavern() {
  area(CX3 - 28, CX3 + 28, -24, 24, 'cavern'); area(CX3 - 3, CX3 + 3, 24, 31, 'dock3');
  box(scene, CX3, -1.4, 0, 56, 2.6, 48, 0x4a4466); box(scene, CX3, -0.15, 0, 56, 0.3, 48, 0x6c6784);
  for (const [x, z, w, d] of [[288, 12, 18, 12], [316, 6, 14, 14], [286, -6, 14, 12], [310, -20, 24, 8]]) box(scene, x, 0.0, z, w, 0.06, d, 0x5d6f7a, false);
  for (let i = 0; i < 26; i++) box(scene, CX3 - 26 + rnd() * 52, 0.03, -22 + rnd() * 44, 0.6 + rnd(), 0.05, 0.6 + rnd(), 0x4fb38a, false, { emissive: 0x3fa070, emissiveIntensity: 0.4 }, true);
  for (let i = 0; i < 12; i++) box(scene, CX3, 0.05, 24.5 + i * 0.55, 6, 0.18, 0.5, i % 2 ? 0xa0805a : 0x8a6a4a);
  CV.ship = shipModel(CX3, 35, 0);
  // cavern walls around north and sides
  const walls = grp(0, 0, 0); occl.push(walls);
  for (let i = 0; i < 14; i++) { const h = 5 + rnd() * 5; box(walls, 274 + i * 4, h / 2, -25.5, 4.2, h, 2.5, i % 2 ? 0x57516f : 0x4c4664); }
  for (let i = 0; i < 11; i++) { const h = 4 + rnd() * 4; if (i !== 5) box(walls, 270.5, h / 2, -22 + i * 4.2, 2.6, h, 4.4, 0x524c6a); box(walls, 329.5, h / 2, -22 + i * 4.2, 2.6, h, 4.4, 0x524c6a); }
  // rock ridge so the lake is the only way north
  for (const [x0, x1] of [[272, 296], [314, 328]]) { const w = x1 - x0; box(walls, (x0 + x1) / 2, 1.4, -16, w, 2.8, 1.2, 0x5a5574); solid(x0, x1, -16.6, -15.4); }
  // underground lake
  waters.push({ x0: 296, x1: 314, z0: -16, z1: -8 }); box(scene, 305, 0.01, -12, 18, 0.08, 8, 0x4fa3d8, false, { roughness: 0.2, emissive: 0x2a6a9a, emissiveIntensity: 0.25 }, true);
  const cols = [303.6, 305, 306.4], rowsZ = [-8.8, -10.1, -11.4, -12.7, -14.0, -15.3];
  rowsZ.forEach((z, r) => cols.forEach((x, c) => { const pl = plat(x, z, 1.1, 1.1, 0.35, 0xd3d0e0, 0x9c97b2, { stone: true, r, c, bad: false, sunk: false }); pl.on = false; pl.mesh.position.y = -0.45; stones3.push(pl); }));
  // mining camp
  for (const [x, z, c] of [[288, 17, 0xd88a6a], [312, 17, 0x5aa070]]) { const t = grp(x, 0, z); occl.push(t); box(t, 0, 1, 0, 5, 2, 4, c); box(t, 0, 2.3, 0, 4, 0.6, 3.4, c); box(t, 0, 2.8, 0, 2.6, 0.4, 2.4, c); box(t, 0, 0.9, -2.02, 1.2, 1.8, 0.05, 0x2c2f45, false); solid(x - 2.5, x + 2.5, z - 2, z + 2); }
  for (let i = 0; i < 4; i++) { const l = new THREE.PointLight(0xffc870, 5, 12); l.position.set(282 + i * 12, 3, 13); scene.add(l); box(scene, 282 + i * 12, 1.5, 13.6, 0.15, 3, 0.15, 0x6b4a2a); box(scene, 282 + i * 12, 3.05, 13.6, 0.35, 0.35, 0.35, 0xffd080, false, { emissive: 0xffc060, emissiveIntensity: 1 }, true); }
  for (const [x, z] of [[290, -12], [318, -12], [300, -20], [284, 4], [320, 4]]) { const l = new THREE.PointLight(0xb6a0ff, 7, 15); l.position.set(x, 3, z); scene.add(l); }
  // mine rails loop with moving cart
  const rail = (x0, z0, x1, z1) => { const len = Math.hypot(x1 - x0, z1 - z0), horiz = Math.abs(x1 - x0) > Math.abs(z1 - z0); for (const o of [-0.5, 0.5]) box(scene, (x0 + x1) / 2 + (horiz ? 0 : o), 0.08, (z0 + z1) / 2 + (horiz ? o : 0), horiz ? len : 0.1, 0.08, horiz ? 0.1 : len, 0x8a8a9a, false); for (let i = 0; i <= len; i += 1.2) box(scene, horiz ? Math.min(x0, x1) + i : x0, 0.04, horiz ? z0 : Math.min(z0, z1) + i, horiz ? 0.2 : 1.4, 0.06, horiz ? 1.4 : 0.2, 0x6b4a2a, false); };
  CV.loop = [[280, 8], [320, 8], [320, 0], [280, 0]]; for (let i = 0; i < 4; i++) rail(...CV.loop[i], ...CV.loop[(i + 1) % 4]);
  CV.cart = grp(280, 0, 8); box(CV.cart, 0, 0.6, 0, 1.4, 0.8, 1.0, 0x6c6784); box(CV.cart, 0, 1.05, 0, 1.2, 0.2, 0.8, 0xffd978, false, {}, true); for (const [x, z] of [[-0.5, 0.5], [0.5, 0.5], [-0.5, -0.5], [0.5, -0.5]]) box(CV.cart, x, 0.2, z, 0.3, 0.3, 0.1, 0x2c2f45);
  // crystals everywhere
  [[276, 22, 1], [326, 21, 0.9], [276, 10, 0.8], [326, 12, 1.1], [278, -10, 1.2], [324, -8, 1], [292, 2, 0.6], [310, -4, 0.7], [276, -20, 1.1], [324, -21, 1.2], [292, -21, 0.8], [316, 13, 0.6]].forEach(([x, z, sc]) => crystalCluster(x, z, sc, pick([0x8de1ef, 0xb6a0ff, 0x7de0b0])));
  // crystal engine (north) with 4 sockets
  const eng = grp(300, 0, -22); occl.push(eng); box(eng, 0, 1.5, 0, 8, 3, 4, 0x5a5574); box(eng, 0, 3.6, 0, 6, 1.2, 3, 0x6c6784); CV.core = gem(eng, 0, 5.2, 0, 1.0, 0x8261d8, true); CV.sockets = [-3, -1, 1, 3].map((x) => box(eng, x, 3.2, 2.05, 0.7, 0.7, 0.12, 0x3a3456, false, {}, true)); solid(296, 304, -24, -20);
  // pillar steps + secret room
  plat(325, -2, 3, 3, 2.6, 0xb6b3c4, 0x8f8aa6); plat(322.2, 0.2, 1.6, 1.6, 0.9, 0xc9c6d6, 0x9c97b2); plat(322.2, -2.2, 1.6, 1.6, 1.8, 0xc9c6d6, 0x9c97b2);
  areas.push(CV.room = { x0: 262, x1: 272.4, z0: -8, z1: 4, tag: 'secretroom', on: false });
  box(scene, 267, -0.25, -2, 10.4, 0.5, 12, 0x4a4466); const rw = grp(0, 0, 0); for (const [x, z, w, d] of [[267, -8.3, 10.4, 0.6], [267, 4.3, 10.4, 0.6], [261.7, -2, 0.6, 12.6]]) box(rw, x, 1.2, z, w, 2.4, d, 0x524c6a);
  CV.door = box(scene, 271.3, 1.5, -2, 0.6, 3, 2.6, 0x7a5338); box(scene, 271.0, 2.2, -2, 0.1, 0.5, 0.5, 0x7de0b0, false, { emissive: 0x7de0b0, emissiveIntensity: 0.7 }, true);
  crystalCluster(264, 2, 0.8, 0xffd978);
  // NPCs
  const npc = (id, x, z, spec, kind, rot = 0) => { const g = character(spec, kind); g.position.set(x, 0, z); g.rotation.y = rot; scene.add(g); circ(x, z, 0.6); NPC[id] = g; return g; };
  npc('gus', 300, 19.5, { skin: 0xc98d64, hair: 0x5a3a28, shirt: 0xc89b5a, pants: 0x4a4a5a, acc: 0, hat: '' }, 'hatnpc', 0);
  npc('opal', 306, 11, { skin: 0xf1c9a5, hair: 0x2b2429, shirt: 0x7b62d8, pants: 0x4b3f8a, acc: 0, hat: '' }, '', 0.2);
  npc('lena', 284, 10.5, { skin: 0xe9b991, hair: 0xd9b46a, shirt: 0xf2994a, pants: 0x3d4f6b, acc: 0, hat: '' }, 'hatnpc', 0.4);
  npc('bolt', 292, -3.5, { skin: 0xd9a07a, hair: 0xd9d4cc, shirt: 0x8e89a6, pants: 0x4a4a5a, acc: 0, hat: '' }, 'elder', 0.2);
  npc('iris', 314, 6, { skin: 0xa86b4c, hair: 0x2b2429, shirt: 0x30364a, pants: 0x23262f, acc: 0, hat: '' }, 'hatnpc', -0.3);
  npc('quartz', 318, -5, { skin: 0xe6b287, hair: 0xdfe2f7, shirt: 0x3f8fd8, pants: 0x3d4f6b, acc: 0, hat: '' }, '', -0.4);
  npc('pearl', 282, -12, { skin: 0xe2ad84, hair: 0xeeeeee, shirt: 0xd66ba0, pants: 0x6a5a8a, acc: 0, hat: '' }, 'elder', 0.4);
  npc('sam', 303, -6.6, { skin: 0xc98d64, hair: 0x2b2429, shirt: 0x5aa070, pants: 0x3d4f6b, acc: 0, hat: '' }, 'hatnpc', 0);
  npc('kit', 322, 18, { skin: 0xf1c9a5, hair: 0x8a5a34, shirt: 0x4f86e8, pants: 0x3d4f6b, acc: 0, hat: '' }, 'apron', -0.2);
  const mon = (id, kind, x, z, rot = 0, sc = 1) => { const g = monsterModel(kind); g.position.set(x, 0, z); g.rotation.y = rot; g.scale.setScalar(sc); scene.add(g); NPC[id] = g; circ(x, z, kind === 'vex' ? 1.6 : 1.2); return g; };
  mon('c_m1', 'bat', 292, 6, 0.3); mon('c_m2', 'spider', 316, -1, -0.3); mon('c_m3', 'cgolem', 286, -20, 0.2); mon('c_boss', 'vex', 307, -19.5, -0.3);
  const chest = (x, z, y = 0, secret = false) => { const g = grp(x, y, z); if (!secret) box(g, 0, 0.1, 0, 2.4, 0.2, 2.0, 0xe4b75b); box(g, 0, 0.62, 0, 1.6, 0.8, 1.05, secret ? 0x5a4a8a : 0x8d5639); const lid = grp(0, 1.02, -0.52, g); box(lid, 0, 0.12, 0.52, 1.66, 0.28, 1.1, secret ? 0x7a68b8 : 0xbc7947); for (const xx of [-0.6, 0.6]) box(g, xx, 0.64, 0.54, 0.16, 0.86, 0.08, 0xf4c355); box(g, 0, 0.8, 0.56, 0.26, 0.3, 0.1, 0xffda72); g.userData.lid = lid; if (!y) circ(x, z, 0.9); return g; };
  NPC.c_c1 = chest(279, 21); NPC.c_c2 = chest(322, -12); NPC.c_x1 = chest(325, -2, 2.6, true); NPC.c_x2 = chest(265, -6, 0, true);
  CV.cores = [[275.5, 16], [325, -2, 3.8], [281, -21.5], [266, 2]].map(([x, z, y = 1.1], k) => { const g = grp(x, y, z); const m = gem(g, 0, 0, 0, 0.4, 0x7de0f0); return { k, g, m, x, z, y }; });
}
function defineTargets3() {
  const st = (id) => !W3().stars[id];
  const T3 = (o) => { o.w = 3; return T(o); };
  T3({ id: 'c_gus', x: 300, z: 19.5, mark: () => !F3().intro || (F3().coresQ === 1 && F3().cores.length === 4), label: () => X('Foreman Gus · bicara', 'Foreman Gus · talk'), act: talkGus });
  T3({ id: 'c_shop', x: 322, z: 18, label: () => X('Trader Kit · Toko', 'Trader Kit · Shop'), act: openShop });
  T3({ id: 'c_ship', x: CX3, z: 28.5, r: 3.4, label: () => X('Kapal · berlayar', 'Ship · sail'), act: () => shipMenu(3) });
  T3({ id: 'c_c1', x: 279, z: 21, num: 1, mark: () => st('c_c1'), label: () => X('Peti Harta · 5 soal', 'Treasure Chest · 5 questions'), act: () => chestStage('c_c1') });
  T3({ id: 'c_pattern', x: 306, z: 11, num: 2, mark: () => st('c_pattern'), label: () => X('Gemologist Opal · Pola Kristal', 'Gemologist Opal · Crystal Patterns'), act: talkOpal });
  T3({ id: 'c_cart', x: 284, z: 10.5, num: 3, mark: () => st('c_cart'), label: () => X('Miner Lena · Rute Gerobak', 'Miner Lena · Cart Route'), act: talkLena });
  T3({ id: 'c_m1', x: 292, z: 6, num: 4, r: 3, mark: () => !F3().monsters.c_m1, avail: () => !F3().monsters.c_m1, label: () => X('Kelelawar Kabut · duel', 'Fog Bat · duel'), act: () => startDuel('c_m1') });
  T3({ id: 'c_logic', x: 314, z: 6, num: 5, mark: () => st('c_logic'), label: () => X('Detective Iris · Kasus Tambang', 'Detective Iris · Mine Case'), act: talkIris });
  T3({ id: 'c_scale', x: 292, z: -3.5, num: 6, mark: () => st('c_scale'), label: () => X('Old Bolt · Timbangan Kristal', 'Old Bolt · Crystal Scale'), act: talkBolt });
  T3({ id: 'c_door', x: 273.5, z: -2, num: 7, r: 3, mark: () => !F3().door, label: () => X('Pintu Lorong · kode', 'Tunnel Door · code'), act: talkDoor });
  T3({ id: 'c_m2', x: 316, z: -1, num: 8, r: 3, mark: () => !F3().monsters.c_m2, avail: () => !F3().monsters.c_m2, label: () => X('Laba-laba Kristal · duel', 'Crystal Spider · duel'), act: () => startDuel('c_m2') });
  T3({ id: 'c_mirror', x: 318, z: -5, num: 9, mark: () => st('c_mirror'), label: () => X('Professor Quartz · Cermin Cahaya', 'Professor Quartz · Light Mirrors'), act: talkQuartz });
  T3({ id: 'c_read', x: 282, z: -12, num: 10, mark: () => st('c_read'), label: () => X('Grandma Pearl · Jurnal Tambang', "Grandma Pearl · Miner's Journal"), act: talkPearl });
  T3({ id: 'c_c2', x: 322, z: -12, num: 11, mark: () => st('c_c2'), label: () => X('Peti Harta · 5 soal', 'Treasure Chest · 5 questions'), act: () => chestStage('c_c2') });
  T3({ id: 'c_path', x: 303, z: -6.6, num: 12, mark: () => !F3().path, label: () => X('Ferryman Sam · Batu Danau', 'Ferryman Sam · Lake Stones'), act: talkSam });
  T3({ id: 'c_m3', x: 286, z: -20, num: 13, r: 3.2, mark: () => !F3().monsters.c_m3, avail: () => !F3().monsters.c_m3, label: () => X('Golem Kristal · duel', 'Crystal Golem · duel'), act: () => startDuel('c_m3') });
  T3({ id: 'c_x1', x: 325, z: -2, y: 2.6, mark: () => !F3().secrets.includes('c_x1'), avail: () => !F3().secrets.includes('c_x1'), label: () => X('Peti Rahasia', 'Secret Chest'), act: () => secretChest('c_x1') });
  T3({ id: 'c_x2', x: 265, z: -6, mark: () => !F3().secrets.includes('c_x2'), avail: () => !F3().secrets.includes('c_x2'), label: () => X('Peti Rahasia', 'Secret Chest'), act: () => secretChest('c_x2') });
  T3({ id: 'c_boss', x: 307, z: -19.5, r: 4, mark: () => !F3().boss && stars3Total() >= BOSS_STARS, avail: () => !F3().boss, label: () => X('Gemlord Vex · bos', 'Gemlord Vex · boss'), act: talkVex });
  targets.filter((t) => t.w === 3 && t.mark).forEach(addMarker);
}
function objective3() {
  const f = F3();
  if (!f.intro) return [X('Temui Foreman Gus', 'Meet Foreman Gus'), X('Ia menunggu di kemah tambang.', 'He waits at the mining camp.')];
  if (f.boss) return [X('Kristal Logika kembali!', 'Logic Crystal restored!'), X('Kapal di dermaga selatan bisa membawamu ke pulau lain.', 'The ship at the south dock can take you to other islands.')];
  if (stars3Total() >= BOSS_STARS) return [X('Tantang Gemlord Vex', 'Challenge Gemlord Vex'), X('Ia menjaga Mesin Kristal di utara danau.', 'He guards the Crystal Engine north of the lake.')];
  if (!f.path) return [X(`Kumpulkan ${BOSS_STARS}★`, `Collect ${BOSS_STARS}★`), X('Ferryman Sam (12) membuka jalan menyeberangi danau.', 'Ferryman Sam (12) opens the way across the lake.')];
  return [X(`Kumpulkan ${BOSS_STARS}★ untuk menantang Gemlord Vex`, `Collect ${BOSS_STARS}★ to face Gemlord Vex`), X('Ikuti penanda emas bernomor.', 'Follow the numbered golden markers.')];
}
function refreshWorld3() {
  const f = F3();
  ['c_c1', 'c_c2', 'c_x1', 'c_x2'].forEach((k) => { const done = k.includes('x') ? f.secrets.includes(k) : !!W3().stars[k]; NPC[k].userData.lid.rotation.x = done ? -1.1 : 0; });
  CV.room.on = f.door; CV.door.visible = !f.door;
  ['c_m1', 'c_m2', 'c_m3', 'c_boss'].forEach((k) => { const gone = k === 'c_boss' ? f.boss : !!f.monsters[k]; if (!(duel && duel.id === k)) NPC[k].visible = !gone; colliders.forEach((c) => { if (!c.rect && Math.abs(c.x - NPC[k].position.x) < 0.01 && Math.abs(c.z - NPC[k].position.z) < 0.01) c.off = gone; }); });
  CV.cores.forEach((co) => { co.g.visible = !f.cores.includes(co.k); });
  CV.sockets.forEach((so, i) => { so.material = mat(f.cores.length > i ? 0x7de0f0 : 0x3a3456, f.cores.length > i ? { emissive: 0x7de0f0, emissiveIntensity: 0.8 } : {}, true); });
  CV.core.material = mat(f.boss ? 0x7de0b0 : 0x8261d8, { emissive: f.boss ? 0x7de0b0 : 0x5a3f8a, emissiveIntensity: f.boss ? 1 : 0.3 }, true);
  stones3.forEach((st) => { if (f.path && !path3Run) { st.on = true; st.sunk = false; st.bad = false; st.mesh.position.y = 0; if (st.label) { st.mesh.remove(st.label); st.label = null; } } else if (!path3Run) { st.on = false; st.mesh.position.y = -0.45; } });
}
const GUS = () => ['Foreman Gus', X('Kepala tambang', 'Mine foreman'), '#c89b5a'];
function intro3() {
  F3().intro = true; F3().coresQ = 1; save(); refreshWorld();
  talk([
    P_(...GUS(), X(`${S.name}! Selamat datang di Crystal Cavern. Dulu gua ini terang benderang, tapi Gemlord Vex mencuri Kristal Logika dan Mesin Kristal kami padam.`, `${S.name}! Welcome to Crystal Cavern. It used to glow brightly, but Gemlord Vex stole the Logic Crystal and our Crystal Engine went dark.`)),
    P_('Lord Nebula', X('Si Kabut Lupa', 'The Fog of Forgetting'), '#5a3f8a', X('Di gua ini, pola dan teka-teki adalah segalanya. Tanpa logika, kau akan tersesat selamanya!', 'In this cavern, patterns and riddles are everything. Without logic, you will be lost forever!')),
    P_(...GUS(), X(`Bantu para penambang, kumpulkan ${BOSS_STARS} bintang, dan carikan 4 Inti Kristal untuk menyalakan mesin. Ferryman Sam akan membantumu menyeberangi danau.`, `Help the miners, collect ${BOSS_STARS} stars, and find 4 Crystal Cores to power the engine. Ferryman Sam will help you cross the lake.`))
  ]);
}
function talkGus() {
  const f = F3(); if (!f.intro) return intro3();
  if (f.coresQ === 1 && f.cores.length === 4) { f.coresQ = 2; sfx('pickup'); gain(80, 50); S.inv.shield++; save(); refreshWorld(); return talk([P_(...GUS(), X('Keempat Inti Kristal terpasang! Mesin mulai berdengung. Ini 80 koin dan sebuah Perisai.', 'All four Crystal Cores are in! The engine hums again. Here are 80 coins and a Shield.'))]); }
  talk([P_(...GUS(), X(`Bintang Crystal Cavern ${stars3Total()}/39. Inti Kristal ${f.cores.length}/4 (lihat di peta).`, `Crystal Cavern stars ${stars3Total()}/39. Crystal Cores ${f.cores.length}/4 (see the map).`))]);
}
const COLS = [['#ff8a8a', 'merah', 'red'], ['#6ec6f2', 'biru', 'blue'], ['#8ee08a', 'hijau', 'green'], ['#ffd978', 'kuning', 'yellow'], ['#b59bff', 'ungu', 'purple']];
const gemIcon = (c, n = 1) => `<span style="display:inline-flex;gap:2px;vertical-align:middle">${Array.from({ length: n }, () => `<svg width="18" height="24" viewBox="0 0 18 24" aria-hidden="true"><path d="M9 1 L17 9 L9 23 L1 9 Z" fill="${c}" stroke="#14324a" stroke-width="1.5"/></svg>`).join('')}</span>`;
function patternRound() {
  const L = S.level, cs = shuffle(COLS).slice(0, 3);
  const motifs = L <= 1 ? [[0, 1], [0, 1, 2]] : L === 2 ? [[0, 0, 1], [0, 1, 1, 2], [0, 1, 2, 1]] : [[0, 1], [0, 0, 1], [0, 1, 2]];
  const m = pick(motifs), len = m.length * 2 + 1, seq = Array.from({ length: len + 1 }, (_, i) => m[i % m.length]);
  const counts = L === 3 ? Array.from({ length: len + 1 }, (_, i) => (i % 3) + 1) : null;
  const icon = (i) => gemIcon(cs[seq[i]][0], counts ? counts[i] : 1);
  const ansC = seq[len], ansN = counts ? counts[len] : 1;
  const optsRaw = [[ansC, ansN]]; while (optsRaw.length < 4) { const o = [R(0, 2), counts ? R(1, 3) : 1]; if (!optsRaw.some((q) => q[0] === o[0] && q[1] === o[1])) optsRaw.push(o); if (!counts && optsRaw.length === 3) break; }
  const sh = shuffle(optsRaw);
  return { q: X('Kristal apa yang muncul berikutnya?', 'Which crystal comes next?'), visual: `<div class="vis" style="font-size:16px">${Array.from({ length: len }, (_, i) => icon(i)).join(' ')} <b style="font-size:22px">?</b></div>`, opts: sh.map(([c, n]) => gemIcon(cs[c][0], n)), html: true, a: sh.findIndex(([c, n]) => c === ansC && n === ansN),
    hint: X('Cari bagian yang berulang dari awal.', 'Find the part that repeats from the start.'), exp: X(`Polanya berulang setiap ${m.length} kristal${counts ? ', dan jumlahnya 1-2-3 berulang' : ''}.`, `The pattern repeats every ${m.length} crystals${counts ? ', and the count goes 1-2-3' : ''}.`) };
}
function talkOpal() { talk([P_('Gemologist Opal', X('Ahli batu mulia', 'Gem expert'), '#7b62d8', X('Kristal-kristal di gua ini menyala berpola. Bantu aku menebak kristal berikutnya!', 'The crystals here glow in patterns. Help me guess the next one!'))], [{ label: X('Ayo tebak', "Let's guess"), fn: () => keypadPuzzle({ title: X('Pola Kristal', 'Crystal Patterns'), rounds: [patternRound(), patternRound(), patternRound()], whoHtml: who('Gemologist Opal', X('Ahli batu mulia', 'Gem expert'), '#7b62d8'), winTitle: X('Kristal menyala!', 'Crystals glowing!'), winText: X('Polanya terpecahkan.', 'Patterns solved.'), onWin: (sv) => setStars('c_pattern', sv) }) }, { label: X('Nanti dulu', 'Later') }]); }
function cartRound() {
  const L = S.level;
  const mk = () => { if (L === 0) { const a = R(1, 10), b = R(1, 10); return Math.random() < 0.7 ? [`${a} + ${b}`, a + b] : [`${a + b} − ${b}`, a]; } if (L === 1) { const a = R(2, 12), b = R(2, 12), c = R(2, 12); return [`${a} + ${b} + ${c}`, a + b + c]; } if (L === 2) { const a = R(2, 9), b = R(2, 9), c = R(1, 15); return [`${a} × ${b} + ${c}`, a * b + c]; } const a = R(2, 20), b = R(2, 9), c = R(2, 9); return [`${a} + ${b} × ${c}`, a + b * c]; };
  const right = mk(); const opts = [right]; let guard = 0; while (opts.length < 4 && guard++ < 50) { const o = mk(); if (o[1] !== right[1] && !opts.some((q) => q[0] === o[0])) opts.push(o); }
  const sh = shuffle(opts);
  return { q: X(`Gerobak harus membawa tepat ${right[1]} kg batu kristal. Rute mana yang benar?`, `The cart must carry exactly ${right[1]} kg of crystal ore. Which route is right?`), opts: sh.map((o, i) => X(`Rute ${'ABCD'[i]}: ${o[0]}`, `Route ${'ABCD'[i]}: ${o[0]}`)), a: sh.indexOf(right),
    hint: L === 3 ? X('Kerjakan perkalian dulu, baru penjumlahan.', 'Multiply first, then add.') : X('Hitung setiap rute satu per satu.', 'Work out each route one by one.'), exp: `${right[0]} = ${right[1]} kg` };
}
function talkLena() { talk([P_('Miner Lena', X('Masinis gerobak', 'Cart driver'), '#f2994a', X('Gerobak tambang harus lewat rute yang muatannya pas. Pilih rute yang benar 3 kali!', 'The mine cart must take the route with the exact load. Pick the right route 3 times!'))], [{ label: X('Atur rute', 'Plan routes'), fn: () => keypadPuzzle({ title: X('Rute Gerobak', 'Cart Route'), rounds: [cartRound(), cartRound(), cartRound()], whoHtml: who('Miner Lena', X('Masinis gerobak', 'Cart driver'), '#f2994a'), winTitle: X('Gerobak melaju!', 'The cart rolls on!'), winText: X('Semua muatan sampai tepat.', 'Every load arrived exactly.'), onWin: (sv) => setStars('c_cart', sv) }) }, { label: X('Nanti dulu', 'Later') }]); }
function scaleSVG(left, right) { return `<svg viewBox="0 0 240 120" style="width:100%;max-width:300px;display:block;margin:6px auto" role="img" aria-label="${esc(X('Timbangan', 'Scale'))}"><rect x="116" y="30" width="8" height="70" fill="#6c6784"/><rect x="80" y="100" width="80" height="10" rx="4" fill="#5a5574"/><rect x="20" y="28" width="200" height="6" rx="3" fill="#8e89a6"/><rect x="20" y="60" width="80" height="8" rx="3" fill="#b6b3c4"/><rect x="140" y="60" width="80" height="8" rx="3" fill="#b6b3c4"/><line x1="30" y1="34" x2="30" y2="60" stroke="#8e89a6" stroke-width="2"/><line x1="90" y1="34" x2="90" y2="60" stroke="#8e89a6" stroke-width="2"/><line x1="150" y1="34" x2="150" y2="60" stroke="#8e89a6" stroke-width="2"/><line x1="210" y1="34" x2="210" y2="60" stroke="#8e89a6" stroke-width="2"/><text x="60" y="54" text-anchor="middle" font-size="15" font-weight="900" fill="#14324a">${esc(left)}</text><text x="180" y="54" text-anchor="middle" font-size="15" font-weight="900" fill="#14324a">${esc(right)}</text></svg>`; }
function scaleRound() {
  const L = S.level; let q, a, l, r, exp, hint;
  if (L <= 1) { const x = L === 0 ? R(1, 10) : R(2, 15), b = L === 0 ? R(1, 9) : R(2, 15); l = `◆ + ${b}`; r = `${x + b}`; a = x; q = X(`Timbangan seimbang: ◆ + ${b} = ${x + b}. Berapa berat ◆?`, `The scale balances: ◆ + ${b} = ${x + b}. What does ◆ weigh?`); hint = X('Kurangi kedua sisi dengan angka yang sama.', 'Subtract the same number from both sides.'); exp = `◆ = ${x + b} − ${b} = ${x}`; }
  else if (L === 2) { const x = R(2, 12), k = R(2, 5), b = R(1, 12); l = `${k}◆ + ${b}`; r = `${k * x + b}`; a = x; q = X(`${k} kristal ◆ ditambah ${b} = ${k * x + b}. Berapa berat satu ◆?`, `${k} crystals ◆ plus ${b} = ${k * x + b}. What does one ◆ weigh?`); hint = X(`Kurangi ${b} dulu, lalu bagi ${k}.`, `Subtract ${b}, then divide by ${k}.`); exp = `(${k * x + b} − ${b}) : ${k} = ${x}`; }
  else { const o = R(2, 9), x = R(2, 12), k = R(2, 4); l = `${k}◆ + ●`; r = `${k * x + o}`; a = x; q = X(`${k}◆ + ● = ${k * x + o}, dan ● = ${o}. Berapa nilai ◆?`, `${k}◆ + ● = ${k * x + o}, and ● = ${o}. What is ◆?`); hint = X('Ganti ● dengan nilainya, lalu selesaikan.', 'Replace ● with its value, then solve.'); exp = `${k}◆ = ${k * x + o} − ${o} = ${k * x}, ◆ = ${x}`; }
  return { q, a, hint, exp, visual: scaleSVG(l, r) };
}
function talkBolt() { talk([P_('Old Bolt', X('Penjaga timbangan', 'Scale keeper'), '#8e89a6', X('Timbangan kristal ini harus seimbang. Temukan berat kristal yang hilang!', 'This crystal scale must balance. Find the missing weight!'))], [{ label: X('Timbang', 'Weigh'), fn: () => keypadPuzzle({ title: X('Timbangan Kristal', 'Crystal Scale'), rounds: [scaleRound(), scaleRound(), scaleRound()], whoHtml: who('Old Bolt', X('Penjaga timbangan', 'Scale keeper'), '#8e89a6'), winTitle: X('Seimbang!', 'Balanced!'), winText: X('Old Bolt tersenyum lebar.', 'Old Bolt grins.'), onWin: (sv) => setStars('c_scale', sv) }) }, { label: X('Nanti dulu', 'Later') }]); }
function talkDoor() {
  const D = [X('Pintu Lorong', 'Tunnel Door'), X('Lorong rahasia', 'Secret tunnel'), '#7a7090'];
  if (F3().door) return talk([P_(...D, X(`Lorong rahasia sudah terbuka. ${starStr(W3().stars.c_door || 0)}`, `The secret tunnel is open. ${starStr(W3().stars.c_door || 0)}`))], (W3().stars.c_door || 0) < 3 ? [{ label: X('Pecahkan kode lagi', 'Crack codes again'), fn: runDoor }, { label: X('Tidak', 'No') }] : null);
  talk([P_(...D, X('Ada lorong rahasia di balik pintu ini! Pecahkan tiga kode pola untuk membukanya.', 'A secret tunnel hides behind this door! Crack three pattern codes to open it.'))], [{ label: X('Pecahkan kode', 'Crack the code'), fn: runDoor }, { label: X('Nanti dulu', 'Later') }]);
}
function runDoor() { keypadPuzzle({ title: X('Pintu Lorong', 'Tunnel Door'), rounds: [seqRound(), seqRound(), seqRound()], whoHtml: who(X('Pintu Lorong', 'Tunnel Door'), X('Lorong rahasia', 'Secret tunnel'), '#7a7090'), winTitle: X('Pintu terbuka!', 'The door opens!'), winText: X('Masuklah ke lorong rahasia di sebelah barat.', 'Step into the secret tunnel to the west.'), onWin: (sv) => { F3().door = true; setStars('c_door', sv); }, after: () => { flash(); toast(X('Lorong rahasia terbuka!', 'Secret tunnel opened!')); } }); }
function talkIris() { runQuiz({ title: X('Kasus Tambang', 'Mine Case'), kind: 'logika', whoHtml: who('Detective Iris', X('Detektif tambang', 'Mine detective'), '#30364a'), onWin: (sv) => setStars('c_logic', sv) }); }
const SHAPES = [[3, ['segitiga', 'triangle']], [4, ['persegi', 'square']], [5, ['segi lima', 'pentagon']], [6, ['segi enam', 'hexagon']]];
function shapeSVG(n) { const pts = Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n + (n === 4 ? Math.PI / 4 : 0); return `${(60 + 44 * Math.cos(a)).toFixed(1)},${(58 + 44 * Math.sin(a)).toFixed(1)}`; }).join(' '); return `<svg viewBox="0 0 120 116" style="width:120px;display:block;margin:6px auto" aria-hidden="true"><polygon points="${pts}" fill="#b6a0ff" stroke="#14324a" stroke-width="3"/></svg>`; }
function shapeRound(i) {
  const sh = pick(SHAPES);
  if (i === 0) { const opts = shuffle(SHAPES.map((x) => X(cap(x[1][0]), cap(x[1][1])))); const right = X(cap(sh[1][0]), cap(sh[1][1])); return { q: X('Kristal ini berbentuk apa?', 'What shape is this crystal?'), opts, a: opts.indexOf(right), visual: shapeSVG(sh[0]), hint: X('Hitung sisinya dulu.', 'Count the sides first.'), exp: X(`Bangun dengan ${sh[0]} sisi disebut ${sh[1][0]}.`, `A shape with ${sh[0]} sides is a ${sh[1][1]}.`) }; }
  if (i === 1) return { q: X(`Berapa banyak sisi ${sh[1][0]}?`, `How many sides does a ${sh[1][1]} have?`), a: sh[0], visual: shapeSVG(sh[0]), hint: X('Hitung garis lurus di tepinya.', 'Count the straight edges.'), exp: X(`${cap(sh[1][0])} punya ${sh[0]} sisi.`, `A ${sh[1][1]} has ${sh[0]} sides.`) };
  const sides = Array.from({ length: 3 }, () => R(2, 9)); const tot = sides.reduce((a, b) => a + b, 0);
  return { q: X(`Bingkai cermin berbentuk segitiga dengan sisi ${sides.join(' cm, ')} cm. Berapa cm jumlah panjang sisinya?`, `A triangle mirror frame has sides of ${sides.join(' cm, ')} cm. What is the total length of its sides?`), a: tot, visual: shapeSVG(3), hint: X('Jumlahkan ketiga sisinya.', 'Add all three sides.'), exp: `${sides.join(' + ')} = ${tot} cm` };
}
function mirrorRound(i) {
  const L = S.level;
  if (L === 0) return shapeRound(i);
  if (i === 0) { const ang = pick([20, 30, 35, 40, 45, 50, 60]); return { q: X(`Sinar cahaya mengenai cermin dengan sudut datang ${ang}°. Berapa sudut pantulnya?`, `A light ray hits a mirror at an angle of incidence of ${ang}°. What is the angle of reflection?`), a: ang, hint: X('Sudut datang sama dengan sudut pantul.', 'The angle of incidence equals the angle of reflection.'), exp: X(`Sudut pantul = sudut datang = ${ang}°.`, `Reflection = incidence = ${ang}°.`), visual: `<svg viewBox="0 0 220 110" style="width:100%;max-width:280px;display:block;margin:6px auto"><rect x="20" y="92" width="180" height="8" fill="#8de1ef"/><line x1="110" y1="92" x2="110" y2="20" stroke="#5d7385" stroke-dasharray="4 4"/><line x1="50" y1="30" x2="110" y2="92" stroke="#ffcb59" stroke-width="4"/><line x1="110" y1="92" x2="170" y2="30" stroke="#ffcb59" stroke-width="4" stroke-dasharray="6 4"/><text x="88" y="60" font-size="12" font-weight="900" fill="#14324a">${ang}°</text><text x="122" y="60" font-size="12" font-weight="900" fill="#14324a">?</text></svg>` }; }
  if (i === 1) { const ang = pick([25, 40, 60, 90, 110, 135, 150]); const kinds = [X('Lancip', 'Acute'), X('Siku-siku', 'Right'), X('Tumpul', 'Obtuse'), X('Lurus', 'Straight')]; const a = ang < 90 ? 0 : ang === 90 ? 1 : 2; return { q: X(`Sudut ${ang}° termasuk sudut …`, `A ${ang}° angle is …`), opts: kinds, a, hint: X('Lancip < 90°, siku-siku = 90°, tumpul antara 90° dan 180°.', 'Acute < 90°, right = 90°, obtuse between 90° and 180°.'), exp: X(`${ang}° adalah sudut ${kinds[a].toLowerCase()}.`, `${ang}° is ${kinds[a].toLowerCase()}.`) }; }
  const tot = L === 1 ? 90 : pick([90, 180]); const a1 = R(15, tot - 15); return { q: X(`Dua sudut cermin jumlahnya ${tot}°. Sudut pertama ${a1}°. Berapa sudut kedua?`, `Two mirror angles add up to ${tot}°. The first is ${a1}°. What is the second?`), a: tot - a1, hint: X(`Kurangi ${tot}° dengan ${a1}°.`, `Subtract ${a1}° from ${tot}°.`), exp: `${tot}° − ${a1}° = ${tot - a1}°` };
}
function talkQuartz() { talk([P_('Professor Quartz', X('Ilmuwan cahaya', 'Light scientist'), '#3f8fd8', (S.level === 0 ? X('Cermin-cermin kristal punya bentuk yang berbeda-beda. Bantu aku mengenali bentuknya!', 'The crystal mirrors come in different shapes. Help me name them!') : X('Cermin-cermin kristal harus diarahkan agar cahaya sampai ke Mesin Kristal. Bantu aku menghitung sudutnya!', 'The crystal mirrors must guide light to the Crystal Engine. Help me with the angles!')))], [{ label: X('Atur cermin', 'Aim the mirrors'), fn: () => keypadPuzzle({ title: X('Cermin Cahaya', 'Light Mirrors'), rounds: [mirrorRound(0), mirrorRound(1), mirrorRound(2)], whoHtml: who('Professor Quartz', X('Ilmuwan cahaya', 'Light scientist'), '#3f8fd8'), winTitle: X('Cahaya sampai!', 'The light gets through!'), winText: X('Cahaya memantul menuju Mesin Kristal.', 'Light bounces toward the Crystal Engine.'), onWin: (sv) => setStars('c_mirror', sv) }) }, { label: X('Nanti dulu', 'Later') }]); }
function talkPearl() { const mk = () => { const set = readingSet(); return set ? { title: X('Jurnal Tambang', "Miner's Journal"), qs: set.qs, reading: set, whoHtml: who('Grandma Pearl', X('Penulis jurnal', 'Journal keeper'), '#d66ba0'), onWin: (sv) => setStars('c_read', sv), regen: mk } : { title: X('Jurnal Tambang', "Miner's Journal"), kind: 'kata', onWin: (sv) => setStars('c_read', sv) }; }; runQuiz(mk()); }
function talkVex() {
  const V = ['Gemlord Vex', X('Panglima Lord Nebula', "Lord Nebula's general"), '#5a3f8a'];
  if (stars3Total() < BOSS_STARS) return talk([P_(...V, X(`Kristal-kristalku tak takut padamu. Kembali dengan ${BOSS_STARS} bintang (sekarang ${stars3Total()}).`, `My crystals do not fear you. Return with ${BOSS_STARS} stars (now ${stars3Total()}).`))]);
  talk([P_(...V, X('Logikamu tajam juga… tapi bisakah kau mengalahkanku?', 'Your logic is sharp… but can you beat me?'))], [{ label: X('Mulai duel', 'Start duel'), fn: () => startDuel('c_boss') }, { label: X('Nanti dulu', 'Later') }]);
}
function bossWin3() {
  sfx('crystal');
  refreshWorld(); updateHUD(); flash();
  talk([
    P_('Gemlord Vex', X('Panglima Lord Nebula', "Lord Nebula's general"), '#5a3f8a', X('Tidak mungkin… kristal-kristalku retak. Ambillah Kristal Logika itu.', 'Impossible… my crystals are cracking. Take the Logic Crystal.')),
    P_(...GUS(), X('Mesin Kristal menyala lagi! Tiga kristal sudah pulang. Kapal di dermaga selatan siap membawamu ke Frozen Peaks.', 'The Crystal Engine shines again! Three crystals are home. The ship at the south dock can take you to Frozen Peaks.'), sumHTML3()),
    P_('Lord Nebula', X('Si Kabut Lupa', 'The Fog of Forgetting'), '#5a3f8a', X('Hmph! Di Frozen Peaks, dinginnya akan membekukan ingatanmu!', 'Hmph! In Frozen Peaks the cold will freeze your memory!'))
  ]);
}
function sumHTML3() { return `<div class="sumgrid"><div><b>${stars3Total()}/39</b>${esc(X('bintang', 'stars'))}</div><div><b>${S.coins}</b>${esc(X('koin', 'coins'))}</div><div><b>${S.crystals}/7</b>${esc(X('kristal', 'crystals'))}</div></div>`; }
/* lake stones: rule depends on level */
function talkSam() {
  const Sm = ['Ferryman Sam', X('Penjaga danau', 'Lake keeper'), '#5aa070'];
  if (F3().path) return talk([P_(...Sm, X('Batu danau sudah aman. Main lagi untuk bintang?', 'The lake stones are safe now. Play again for stars?'))], [{ label: X('Main lagi', 'Play again'), fn: startPath3 }, { label: X('Tidak', 'No') }]);
  startPath3();
}
function startPath3() {
  const L = S.level; const isPrime = (n) => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
  const rule = L <= 1 ? { ok: (n) => n % 2 === 0, name: X('bilangan genap', 'even numbers'), gen: () => R(1, L === 0 ? 10 : 40) * 2, bad: () => R(0, L === 0 ? 9 : 39) * 2 + 1 } : L === 2 ? { ok: (n) => n % 6 === 0, name: X('kelipatan 6', 'multiples of 6'), gen: () => R(2, 15) * 6, bad: () => { let v; do { v = R(7, 90); } while (v % 6 === 0); return v; } } : { ok: isPrime, name: X('bilangan prima', 'prime numbers'), gen: () => pick([2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53]), bad: () => pick([4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 25, 27, 33, 35, 39, 49, 51]) };
  const rows = 6; let c = R(0, 2); const good = new Set();
  for (let r = 0; r < rows; r++) { good.add(r * 3 + c); c = Math.max(0, Math.min(2, c + pick([-1, 0, 1]))); }
  path3Run = { rule, mistakes: 0 };
  stones3.forEach((st, i) => { st.bad = !good.has(i); st.on = true; st.sunk = false; st.mesh.position.y = 0; st.val = st.bad ? rule.bad() : rule.gen(); if (st.label) st.mesh.remove(st.label); st.label = sprite(String(st.val), '#ffffff', '#14324a', 0.9); st.label.position.set(0, 1.1, 0); st.mesh.add(st.label); });
  Object.assign(P, { x: 305, z: -7, y: 0, vy: 0, rot: Math.PI }); P.safe = { x: 305, z: -7 };
  talk([P_('Ferryman Sam', X('Penjaga danau', 'Lake keeper'), '#5aa070', X(`Injak HANYA batu bertuliskan ${rule.name}. Batu yang salah tenggelam dan kamu kembali ke tepi. Sampai ke utara untuk menang!`, `Step ONLY on ${rule.name}. Wrong stones sink and you return to the shore. Reach the north side to win!`))]);
}
function checkPath3() {
  if (!path3Run) return;
  if (P.ground && P.plat && P.plat.stone && stones3.includes(P.plat) && P.plat.bad && !P.plat.sunk) {
    const st = P.plat; st.sunk = true; st.on = false; anims.push({ t: 0, d: 0.5, f: (q) => { st.mesh.position.y = -0.6 * q; } });
    sfx('wrong'); path3Run.mistakes++; S.mastery.logika[1]++; combo = shieldOn ? combo : 0; P.safe = { x: 305, z: -7 }; quietSplash = true;
    toast(X(`${st.val} bukan ${path3Run.rule.name}. Kembali ke tepi!`, `${st.val} is not one of the ${path3Run.rule.name}. Back to the shore!`));
  }
  if (P.z < -16.4 && P.x > 302 && P.x < 308 && P.ground) {
    const sv = path3Run.mistakes === 0 ? 3 : path3Run.mistakes <= 2 ? 2 : 1; const nm2 = path3Run.rule.name; path3Run = null;
    F3().path = true; setStars('c_path', sv); gain(25, 30); S.mastery.logika[0]++; S.mastery.logika[1]++; dailyHit('puzzle'); refreshWorld(); updateHUD(); flash();
    talk([P_('Ferryman Sam', X('Penjaga danau', 'Lake keeper'), '#5aa070', X(`Hebat! Kamu menyeberang dengan ${nm2}. ${starStr(sv)}\nSekarang batu-batunya aman.`, `Great! You crossed on ${nm2}. ${starStr(sv)}\nThe stones are safe now.`))]);
  }
}
/* free practice */
function openTraining() {
  openSheet({
    render() { return `<div class="toprow"><div><div class="eyebrow">${esc(X('Latihan bebas', 'Free practice'))}</div><div class="h2">${esc(X('Pilih jurus', 'Pick a skill'))}</div></div><button class="lang" data-a="close">${esc(X('Tutup', 'Close'))}</button></div><p class="sub">${esc(X('10 soal tanpa bintang. Bagus untuk melatih jurus yang masih lemah.', '10 questions, no stars. Great for training a weak skill.'))}</p><div class="jurus">${Object.entries(JURUS).map(([k, j]) => { const [c, t] = S.mastery[k]; return `<button data-a="go" data-v="${k}" style="background:${j.c}">${esc(X(j.n[0], j.n[1]))}<small>${t ? Math.round(c / t * 100) + '%' : '—'}</small></button>`; }).join('')}</div>`; },
    on(a, v) { if (a === 'close') return closeSheet(); if (a === 'go') { closeSheet(); setTimeout(() => runQuiz({ title: X('Latihan ', 'Practice: ') + X(JURUS[v].n[0], JURUS[v].n[1]), kind: v, n: 10, pass: 1, bonus: 10 }), 50); } }
  });
}

/* ================= WORLD 4 · FROZEN PEAKS (+ Thunder Volcano) ================= */
const FZ = 300; const FP = {}; const stones4 = []; let path4Run = null;
function chalet(x, z, roof) { const g = grp(x, 0, z); occl.push(g); box(g, 0, 1.4, 0, 5, 2.8, 4, 0xb9844c); box(g, 0, 3.0, 0, 5.8, 0.5, 4.8, 0xffffff); box(g, 0, 3.5, 0, 4.4, 0.5, 3.6, roof); box(g, 0, 3.95, 0, 3, 0.4, 2.4, 0xffffff); box(g, 0, 1.0, -2.02, 1.1, 2, 0.06, 0x6b4a2a, false); for (const xx of [-1.6, 1.6]) box(g, xx, 1.7, -2.02, 0.8, 0.7, 0.05, 0xffe9a8, false, { emissive: 0xffd080, emissiveIntensity: 0.4 }, true); solid(x - 2.5, x + 2.5, z - 2, z + 2); }
function snowPine(x, z, s = 1) { const g = grp(x, 0, z); occl.push(g); g.scale.setScalar(s); box(g, 0, 1, 0, 0.6, 2, 0.6, 0x7a5338); box(g, 0, 2.3, 0, 2.6, 1, 2.6, 0x2f8a58); box(g, 0, 2.85, 0, 2.7, 0.15, 2.7, 0xffffff); box(g, 0, 3.2, 0, 1.9, 0.9, 1.9, 0x3ea067); box(g, 0, 3.7, 0, 2.0, 0.15, 2.0, 0xffffff); box(g, 0, 4.1, 0, 1.1, 0.8, 1.1, 0x55b878); box(g, 0, 4.55, 0, 1.2, 0.2, 1.2, 0xffffff); circ(x, z, 0.6 * s); }
function penguin() { const g = new THREE.Group(); box(g, 0, 0.4, 0, 0.5, 0.7, 0.4, 0x2b2d36); box(g, 0, 0.4, 0.17, 0.36, 0.55, 0.1, 0xffffff); box(g, 0, 0.85, 0, 0.4, 0.34, 0.36, 0x2b2d36); box(g, 0, 0.82, 0.22, 0.14, 0.08, 0.12, 0xffb03a); for (const x of [-0.1, 0.1]) box(g, x, 0.9, 0.185, 0.05, 0.06, 0.02, 0xffffff, false); for (const x of [-0.12, 0.12]) box(g, x, 0.04, 0.08, 0.14, 0.08, 0.2, 0xffb03a); return g; }
function buildFrozen() {
  area(-28, 28, FZ - 24, FZ + 24, 'frozen'); area(-3, 3, FZ + 24, FZ + 31, 'dock4');
  box(scene, 0, -1.4, FZ, 56, 2.6, 48, 0x9fb6c8); box(scene, 0, -0.15, FZ, 56, 0.3, 48, 0xf4f8fc);
  box(scene, 20, 0.0, FZ, 16, 0.06, 48, 0x4a4048, false); for (let i = 0; i < 18; i++) box(scene, 15 + rnd() * 12, 0.05, FZ - 22 + rnd() * 44, 0.5, 0.05, 0.5, 0xff8a3a, false, { emissive: 0xff6a1a, emissiveIntensity: 0.8 }, true);
  box(scene, -8, 0.02, FZ + 2, 10, 0.05, 8, 0xbfe6f7, false, { roughness: 0.15, metalness: 0.1 });
  for (let i = 0; i < 12; i++) box(scene, 0, 0.05, FZ + 24.5 + i * 0.55, 6, 0.18, 0.5, i % 2 ? 0xd9a76c : 0xc89660);
  FP.ship = shipModel(0, FZ + 35, 0);
  path(-4, FZ + 18, 3.2, 12, 0xdfe8f2); path(-10, FZ + 10, 24, 3.2, 0xdfe8f2); path(-10, FZ - 2, 3.2, 22, 0xdfe8f2); path(-2, FZ - 12, 18, 3.2, 0xdfe8f2);
  // lava river (Thunder Volcano border)
  waters.push({ x0: 6, x1: 14, z0: FZ - 24, z1: FZ + 24, lava: true }); FP.lava = box(scene, 10, 0.02, FZ, 8, 0.1, 48, 0xff7a2a, false, { emissive: 0xff5a10, emissiveIntensity: 0.9, roughness: 0.6 }, true);
  const cols = [6.8, 8.1, 9.4, 10.7, 12.0, 13.3], rowsZ = [FZ - 1.3, FZ, FZ + 1.3];
  cols.forEach((x, c) => rowsZ.forEach((z, r) => { const pl = plat(x, z, 1.1, 1.1, 0.35, 0x6c6070, 0x4a4048, { stone: true, r, c, bad: false, sunk: false }); pl.on = false; pl.mesh.position.y = -0.45; stones4.push(pl); }));
  // snow peaks (NW) + cable car
  const pk = grp(-18, 0, FZ - 18); occl.push(pk);
  for (const [x, z, w, d, h, c] of [[0, 0, 20, 12, 5, 0xc9d6e6], [-3, -1, 13, 9, 9, 0xdfe8f2], [3, -2, 7, 6, 12.5, 0xffffff], [-7, 1, 6, 6, 7, 0xd3dfeb]]) box(pk, x, h / 2, z, w, h, d, c);
  solid(-28, -8, FZ - 24, FZ - 12);
  for (const z of [FZ - 4, FZ - 10]) box(scene, -22, 3.5, z, 0.4, 7, 0.4, 0x6c6784);
  FP.cable = grp(-22, 6.6, FZ - 4); box(FP.cable, 0, 0, 0, 1.6, 1.3, 1.6, 0xd96b6b); box(FP.cable, 0, 0.1, 0.81, 1.2, 0.6, 0.02, 0xbfe6ff, false); box(scene, -22, 7.5, FZ - 9, 0.08, 0.08, 14, 0x2c2f45, false);
  // volcano (NE)
  const vo = grp(21, 0, FZ - 13); occl.push(vo);
  for (const [w, h, y, c] of [[14, 3, 1.5, 0x4a4048], [10, 3, 4.5, 0x3e3540], [6, 3, 7.5, 0x352d36]]) box(vo, 0, y, 0, w, h, w * 0.85, c);
  box(vo, 0, 9.1, 0, 3.4, 0.3, 2.8, 0xff7a2a, false, { emissive: 0xff5a10, emissiveIntensity: 1.2 }, true); FP.vlight = new THREE.PointLight(0xff8a3a, 12, 26); FP.vlight.position.set(21, 11, FZ - 13); scene.add(FP.vlight);
  solid(14, 28, FZ - 19, FZ - 7);
  plat(26, FZ - 2, 3, 3, 3, 0x6c6070, 0x4a4048); plat(23.2, FZ + 0.2, 1.6, 1.6, 1, 0x7a6e80, 0x4a4048); plat(23.2, FZ - 2.2, 1.6, 1.6, 2, 0x7a6e80, 0x4a4048);
  // ice room behind the north door
  areas.push(FP.room = { x0: -6, x1: 6, z0: FZ - 34, z1: FZ - 23.6, tag: 'iceroom', on: false });
  box(scene, 0, -0.25, FZ - 29, 12, 0.5, 11, 0xd9f3ff); const iw = grp(0, 0, 0); for (const [x, z, w, d] of [[0, FZ - 34.3, 12.6, 0.6], [-6.3, FZ - 29, 0.6, 11], [6.3, FZ - 29, 0.6, 11]]) box(iw, x, 1.4, z, w, 2.8, d, 0xa9ddf5, true, { transparent: true, opacity: 0.85 });
  FP.door = box(scene, 0, 1.5, FZ - 23.7, 3, 3, 0.4, 0x8fd0f0, true, { emissive: 0x6ec6f2, emissiveIntensity: 0.4 }, true); for (const x of [-2, 2]) box(scene, x, 1.8, FZ - 23.7, 0.8, 3.6, 0.8, 0xc9d6e6);
  for (let i = 0; i < 6; i++) gem(scene, -4 + rnd() * 8, 0.6, FZ - 32 + rnd() * 6, 0.5, 0xd9f3ff);
  // village
  chalet(-16, FZ + 17, 0xd96b6b); chalet(-24, FZ + 8, 0x3f8fd8); chalet(-2, FZ + 22.5, 0x5aa070);
  const st = grp(-14, 0, FZ + 13.4); box(st, 0, 0.5, 0, 3.4, 1, 1.4, 0xb9844c); for (const x of [-1.6, 1.6]) box(st, x, 1.5, 0.6, 0.14, 3, 0.14, 0x7a5338); box(st, 0, 3, 0.4, 3.8, 0.2, 2, 0xd96b6b); box(st, 0, 3.12, 0.4, 3.8, 0.06, 0.4, 0xffffff); solid(-15.8, -12.2, FZ + 12.6, FZ + 14.2);
  const ws = grp(-21, 0, FZ + 1); occl.push(ws); box(ws, 0, 1.2, 0, 3, 2.4, 3, 0xdfe8f2); box(ws, 0, 3.4, 0, 0.2, 2, 0.2, 0x6c6784); box(ws, 0.5, 4.2, 0, 1, 0.2, 0.2, 0x6c6784); solid(-22.5, -19.5, FZ - 0.5, FZ + 2.5);
  const lodge = grp(-6, 0, FZ + 5); occl.push(lodge); box(lodge, 0, 0.4, 0, 6, 0.8, 4, 0xb9844c); for (const [x, z] of [[-2.8, -1.8], [2.8, -1.8], [-2.8, 1.8], [2.8, 1.8]]) box(lodge, x, 1.8, z, 0.3, 2.8, 0.3, 0x8a5a34); box(lodge, 0, 3.2, 1.8, 6, 0.2, 0.3, 0x8a5a34); solid(-9, -3, FZ + 3, FZ + 7);
  [[-26, FZ + 22, 1], [-20, FZ + 23, 0.9], [-27, FZ - 2, 0.9], [-4, FZ - 18, 1], [3, FZ - 20, 0.9], [-26, FZ + 14, 0.85], [4, FZ + 14, 0.8], [-12, FZ - 8, 0.9], [2, FZ - 6, 0.85]].forEach((q) => snowPine(...q));
  for (let i = 0; i < 8; i++) { const x = -26 + rnd() * 30, z = FZ - 10 + rnd() * 32; box(scene, x, 0.25, z, 0.8, 0.5, 0.8, 0xffffff); }
  // NPCs
  const npc = (id, x, z, spec, kind, rot = 0) => { const g = character(spec, kind); g.position.set(x, 0, z); g.rotation.y = rot; scene.add(g); circ(x, z, 0.6); NPC[id] = g; return g; };
  npc('bjorn', -4, FZ + 18.5, { skin: 0xe8b48a, hair: 0xd9b46a, shirt: 0x3f6fd8, pants: 0x3d4f6b, acc: 0, hat: '' }, 'hatnpc', 0);
  npc('penny', -9, FZ + 21, { skin: 0xf1c9a5, hair: 0x2b2429, shirt: 0xd66ba0, pants: 0x6a8ad8, acc: 0, hat: '' }, '', -0.3); NPC.penny.scale.setScalar(0.8);
  npc('clara', -14, FZ + 11.6, { skin: 0xc98d64, hair: 0x5a2a20, shirt: 0xffffff, pants: 0x6a5a8a, acc: 0, hat: '' }, 'apron', 0);
  npc('celsius', -21, FZ - 1.2, { skin: 0xf1c9a5, hair: 0xdfe2f7, shirt: 0xffffff, pants: 0x4b3f8a, acc: 0, hat: '' }, '', 0.2);
  npc('otto', -22, FZ - 6.5, { skin: 0xa86b4c, hair: 0x2b2429, shirt: 0xd96b6b, pants: 0x3d4f6b, acc: 0, hat: '' }, 'hatnpc', 0.3);
  npc('inga', -6, FZ + 8, { skin: 0xe9b991, hair: 0xc0563a, shirt: 0xf2994a, pants: 0x3d4f6b, acc: 0, hat: '' }, 'hatnpc', 0);
  npc('nils', 3, FZ + 10, { skin: 0xe2ad84, hair: 0xeeeeee, shirt: 0x8a6a4a, pants: 0x5a4a3a, acc: 0, hat: '' }, 'elder', -0.3);
  npc('freya', -14, FZ - 3, { skin: 0xd9a07a, hair: 0x3b2a20, shirt: 0x2f7f5a, pants: 0x6b4f36, acc: 0, hat: '' }, 'hatnpc', 0.2);
  npc('ash', 4, FZ + 2.5, { skin: 0xc98d64, hair: 0x2b2429, shirt: 0xe0703a, pants: 0x3a3038, acc: 0, hat: '' }, 'hatnpc', -0.5);
  npc('sven', -20, FZ + 20, { skin: 0xe6b287, hair: 0x8a5a34, shirt: 0x4f86e8, pants: 0x3d4f6b, acc: 0, hat: '' }, 'apron', 0.2);
  const mon = (id, kind, x, z, rot = 0, sc = 1) => { const g = monsterModel(kind); g.position.set(x, 0, z); g.rotation.y = rot; g.scale.setScalar(sc); scene.add(g); NPC[id] = g; circ(x, z, kind === 'wyrm' ? 2.2 : 1.2); return g; };
  mon('f_m1', 'snowwolf', -1, FZ - 1, 0.4); mon('f_m2', 'yeti', -17, FZ - 9, 0.2); mon('f_m3', 'lavagolem', 19, FZ + 4, -0.3); mon('f_boss', 'wyrm', 0, FZ - 16, 0);
  const chest = (x, z, y = 0, secret = false) => { const g = grp(x, y, z); if (!secret) box(g, 0, 0.1, 0, 2.4, 0.2, 2.0, 0xe4b75b); box(g, 0, 0.62, 0, 1.6, 0.8, 1.05, secret ? 0x5a4a8a : 0x8d5639); const lid = grp(0, 1.02, -0.52, g); box(lid, 0, 0.12, 0.52, 1.66, 0.28, 1.1, secret ? 0x7a68b8 : 0xbc7947); for (const xx of [-0.6, 0.6]) box(g, xx, 0.64, 0.54, 0.16, 0.86, 0.08, 0xf4c355); box(g, 0, 0.8, 0.56, 0.26, 0.3, 0.1, 0xffda72); g.userData.lid = lid; if (!y) circ(x, z, 0.9); return g; };
  NPC.f_c1 = chest(-26, FZ + 4); NPC.f_c2 = chest(23, FZ + 15); NPC.f_x1 = chest(26, FZ - 2, 3, true); NPC.f_x2 = chest(3.5, FZ - 31, 0, true);
  FP.peng = [[-26, FZ + 24], [-26.5, FZ - 6], [4, FZ - 21.5], [-12, FZ + 23.5], [-1, FZ + 7.5]].map(([x, z], k) => { const g = penguin(); g.position.set(x, 0, z); g.rotation.y = rnd() * 6; scene.add(g); return { k, g, x, z }; });
  // falling snow near the player
  FP.snow = []; for (let i = 0; i < 70; i++) { const b = box(scene, 0, -50, 0, 0.12, 0.12, 0.12, 0xffffff, false, {}, true); FP.snow.push({ b, ox: (rnd() - 0.5) * 34, oz: (rnd() - 0.5) * 30, y: rnd() * 14, sp: 1 + rnd() * 1.5 }); }
}
function defineTargets4() {
  const st = (id) => !W4().stars[id];
  const T4 = (o) => { o.w = 4; return T(o); };
  T4({ id: 'f_bjorn', x: -4, z: FZ + 18.5, mark: () => !F4().intro, label: () => X('Mayor Bjorn · bicara', 'Mayor Bjorn · talk'), act: talkBjorn });
  T4({ id: 'f_penny', x: -9, z: FZ + 21, mark: () => F4().intro && (F4().pengQ === 0 || (F4().pengQ === 1 && F4().peng.length === 5)), label: () => X('Penny · bicara', 'Penny · talk'), act: talkPenny });
  T4({ id: 'f_shop', x: -20, z: FZ + 20, label: () => X('Trader Sven · Toko', 'Trader Sven · Shop'), act: openShop });
  T4({ id: 'f_ship', x: 0, z: FZ + 28.5, r: 3.4, label: () => X('Kapal · berlayar', 'Ship · sail'), act: () => shipMenu(4) });
  T4({ id: 'f_c1', x: -26, z: FZ + 4, num: 1, mark: () => st('f_c1'), label: () => X('Peti Harta · 5 soal', 'Treasure Chest · 5 questions'), act: () => chestStage('f_c1') });
  T4({ id: 'f_market', x: -14, z: FZ + 11.6, num: 2, mark: () => st('f_market'), label: () => X('Cocoa Clara · Kedai Cokelat', 'Cocoa Clara · Cocoa Hut'), act: talkClara });
  T4({ id: 'f_measure', x: -6, z: FZ + 8, num: 3, mark: () => st('f_measure'), label: () => X('Builder Inga · Ukur Pondok', 'Builder Inga · Measure the Lodge'), act: talkInga });
  T4({ id: 'f_read', x: 3, z: FZ + 10, num: 4, mark: () => st('f_read'), label: () => X('Grandpa Nils · Dongeng Salju', 'Grandpa Nils · Snow Tale'), act: talkNils });
  T4({ id: 'f_thermo', x: -21, z: FZ - 1.2, num: 5, mark: () => st('f_thermo'), label: () => X('Dr. Celsius · Termometer', 'Dr. Celsius · Thermometer'), act: talkCelsius });
  T4({ id: 'f_m1', x: -1, z: FZ - 1, num: 6, r: 3, mark: () => !F4().monsters.f_m1, avail: () => !F4().monsters.f_m1, label: () => X('Serigala Salju · duel', 'Snow Wolf · duel'), act: () => startDuel('f_m1') });
  T4({ id: 'f_science', x: -14, z: FZ - 3, num: 7, mark: () => st('f_science'), label: () => X('Ranger Freya · Sains Alam', 'Ranger Freya · Nature Science'), act: talkFreya });
  T4({ id: 'f_time', x: -22, z: FZ - 6.5, num: 8, mark: () => st('f_time'), label: () => X('Conductor Otto · Jadwal Kereta Gantung', 'Conductor Otto · Cable Car Times'), act: talkOtto });
  T4({ id: 'f_m2', x: -17, z: FZ - 9, num: 9, r: 3, mark: () => !F4().monsters.f_m2, avail: () => !F4().monsters.f_m2, label: () => X('Yeti Kabut · duel', 'Fog Yeti · duel'), act: () => startDuel('f_m2') });
  T4({ id: 'f_path', x: 4, z: FZ + 2.5, num: 10, mark: () => !F4().path, label: () => X('Firekeeper Ash · Batu Lava', 'Firekeeper Ash · Lava Stones'), act: talkAsh });
  T4({ id: 'f_m3', x: 19, z: FZ + 4, num: 11, r: 3.2, mark: () => !F4().monsters.f_m3, avail: () => !F4().monsters.f_m3, label: () => X('Golem Lava · duel', 'Lava Golem · duel'), act: () => startDuel('f_m3') });
  T4({ id: 'f_c2', x: 23, z: FZ + 15, num: 12, mark: () => st('f_c2'), label: () => X('Peti Harta · 5 soal', 'Treasure Chest · 5 questions'), act: () => chestStage('f_c2') });
  T4({ id: 'f_code', x: 0, z: FZ - 22, num: 13, r: 3, mark: () => !F4().door, label: () => X('Pintu Es · kode', 'Ice Door · code'), act: talkIceDoor });
  T4({ id: 'f_x1', x: 26, z: FZ - 2, y: 3, mark: () => !F4().secrets.includes('f_x1'), avail: () => !F4().secrets.includes('f_x1'), label: () => X('Peti Rahasia', 'Secret Chest'), act: () => secretChest('f_x1') });
  T4({ id: 'f_x2', x: 3.5, z: FZ - 31, mark: () => !F4().secrets.includes('f_x2'), avail: () => !F4().secrets.includes('f_x2'), label: () => X('Peti Rahasia', 'Secret Chest'), act: () => secretChest('f_x2') });
  T4({ id: 'f_boss', x: 0, z: FZ - 16, r: 4.4, mark: () => !F4().boss && stars4Total() >= BOSS_STARS, avail: () => !F4().boss, label: () => X('Blizzard Wyrm · bos', 'Blizzard Wyrm · boss'), act: talkWyrm });
  targets.filter((t) => t.w === 4 && t.mark).forEach(addMarker);
}
function objective4() {
  const f = F4();
  if (!f.intro) return [X('Temui Mayor Bjorn', 'Meet Mayor Bjorn'), X('Ia menunggu di desa salju.', 'He waits in the snow village.')];
  if (f.boss) return [X('Kristal Ukur kembali!', 'Measure Crystal restored!'), X('Kapal di dermaga selatan bisa membawamu ke pulau lain.', 'The ship at the south dock can take you to other islands.')];
  if (stars4Total() >= BOSS_STARS) return [X('Tantang Blizzard Wyrm', 'Challenge Blizzard Wyrm'), X('Ia menunggu di utara, dekat Pintu Es.', 'It waits up north by the Ice Door.')];
  if (!f.path) return [X(`Kumpulkan ${BOSS_STARS}★`, `Collect ${BOSS_STARS}★`), X('Firekeeper Ash (10) membuka jalan ke Thunder Volcano.', 'Firekeeper Ash (10) opens the way to Thunder Volcano.')];
  return [X(`Kumpulkan ${BOSS_STARS}★ untuk menantang Blizzard Wyrm`, `Collect ${BOSS_STARS}★ to face Blizzard Wyrm`), X('Ikuti penanda emas bernomor.', 'Follow the numbered golden markers.')];
}
function refreshWorld4() {
  const f = F4();
  ['f_c1', 'f_c2', 'f_x1', 'f_x2'].forEach((k) => { const done = k.includes('x') ? f.secrets.includes(k) : !!W4().stars[k]; NPC[k].userData.lid.rotation.x = done ? -1.1 : 0; });
  FP.room.on = f.door; FP.door.visible = !f.door;
  ['f_m1', 'f_m2', 'f_m3', 'f_boss'].forEach((k) => { const gone = k === 'f_boss' ? f.boss : !!f.monsters[k]; if (!(duel && duel.id === k)) NPC[k].visible = !gone; colliders.forEach((c) => { if (!c.rect && Math.abs(c.x - NPC[k].position.x) < 0.01 && Math.abs(c.z - NPC[k].position.z) < 0.01) c.off = gone; }); });
  FP.peng.forEach((pg) => { const got = f.peng.includes(pg.k); pg.g.visible = !got || f.pengQ === 2; if (got && f.pengQ === 2) pg.g.position.set(-11 + pg.k * 0.8, 0, FZ + 22.5); });
  stones4.forEach((st) => { if (f.path && !path4Run) { st.on = true; st.sunk = false; st.bad = false; st.mesh.position.y = 0; if (st.label) { st.mesh.remove(st.label); st.label = null; } } else if (!path4Run) { st.on = false; st.mesh.position.y = -0.45; } });
}
const BJ = () => ['Mayor Bjorn', X('Kepala desa salju', 'Snow village mayor'), '#3f6fd8'];
function intro4() {
  F4().intro = true; save(); refreshWorld();
  talk([
    P_(...BJ(), X(`Brrr… selamat datang di Frozen Peaks, ${S.name}! Di timur ada Thunder Volcano yang panas. Blizzard Wyrm menyembunyikan Kristal Ukur, dan sejak itu kami lupa cara mengukur suhu, waktu, dan panjang.`, `Brrr… welcome to Frozen Peaks, ${S.name}! Thunder Volcano rumbles to the east. Blizzard Wyrm hid the Measure Crystal, and now we cannot measure temperature, time or length.`)),
    P_('Lord Nebula', X('Si Kabut Lupa', 'The Fog of Forgetting'), '#5a3f8a', X('Es dan api akan membingungkanmu. Termometer dan jam tak akan menolongmu!', 'Ice and fire will confuse you. No thermometer or clock will save you!')),
    P_(...BJ(), X(`Bantu warga, kumpulkan ${BOSS_STARS} bintang. Firekeeper Ash bisa membuka jalan melewati sungai lava ke gunung berapi.`, `Help the villagers and collect ${BOSS_STARS} stars. Firekeeper Ash can open the way across the lava river to the volcano.`))
  ]);
}
function talkBjorn() { if (!F4().intro) return intro4(); talk([P_(...BJ(), X(`Bintang Frozen Peaks ${stars4Total()}/39. Butuh ${BOSS_STARS} untuk melawan Blizzard Wyrm.`, `Frozen Peaks stars ${stars4Total()}/39. You need ${BOSS_STARS} to face Blizzard Wyrm.`))]); }
function talkPenny() {
  const f = F4(), Pn = ['Penny', X('Anak desa salju', 'Snow village kid'), '#d66ba0'];
  if (f.pengQ === 0) { f.pengQ = 1; save(); refreshWorld(); return talk([P_(...Pn, X('Lima anak pinguinku tersesat di salju! Ada yang sampai ke dekat pegunungan dan hutan cemara. Tolong bawa mereka pulang!', 'My five baby penguins got lost in the snow! Some went near the peaks and the pine woods. Please bring them home!'))]); }
  if (f.pengQ === 1 && f.peng.length === 5) { f.pengQ = 2; sfx('pickup'); gain(70, 40); S.inv.hint += 2; save(); refreshWorld(); return talk([P_(...Pn, X('Semuanya pulang! Ini 70 koin dan 2 Petunjuk untukmu.', 'They are all home! Here are 70 coins and 2 Hints.'))]); }
  if (f.pengQ === 1) return talk([P_(...Pn, X(`Sudah ketemu ${f.peng.length}/5. Lihat di peta, ya.`, `Found ${f.peng.length}/5. Check the map.`))]);
  talk([P_(...Pn, X('Pinguin-pinguinku senang sekali!', 'My penguins are so happy!'))]);
}
function thermoSVG(t, lo = -10, hi = 40) { const h = 150, y0 = 20, frac = (t - lo) / (hi - lo); const fy = y0 + h - frac * h; let ticks = ''; for (let v = lo; v <= hi; v += 10) { const y = y0 + h - (v - lo) / (hi - lo) * h; ticks += `<line x1="64" y1="${y}" x2="76" y2="${y}" stroke="#14324a" stroke-width="2"/><text x="82" y="${y + 4}" font-size="11" font-weight="800" fill="#14324a">${v}°</text>`; } for (let v = lo; v <= hi; v += 2) { const y = y0 + h - (v - lo) / (hi - lo) * h; ticks += `<line x1="64" y1="${y}" x2="70" y2="${y}" stroke="#14324a" stroke-width="1"/>`; } return `<svg viewBox="0 0 140 210" style="width:120px;display:block;margin:4px auto" role="img" aria-label="${esc(X('Termometer', 'Thermometer'))}"><rect x="44" y="${y0 - 6}" width="18" height="${h + 12}" rx="9" fill="#fff" stroke="#14324a" stroke-width="2"/><rect x="49" y="${fy}" width="8" height="${y0 + h - fy + 6}" fill="#e8584a"/><circle cx="53" cy="${y0 + h + 18}" r="14" fill="#e8584a" stroke="#14324a" stroke-width="2"/>${ticks}</svg>`; }
function thermoRound(i) {
  const L = S.level;
  if (i === 0) { const t = L === 0 ? R(0, 15) * 2 : L === 1 ? R(0, 18) * 2 : R(-4, 18) * 2; const rr = { q: X('Berapa derajat suhu yang ditunjukkan termometer ini?', 'What temperature does this thermometer show?'), ...(t < 0 ? { opts: (() => { const o = shuffle([`${t}°C`, `${-t}°C`, `${t + 2}°C`, `${t - 2}°C`]); return o; })() } : { a: t }), visual: thermoSVG(t), hint: X('Setiap garis kecil bernilai 2 derajat.', 'Each small line is 2 degrees.'), exp: X(`Termometer menunjukkan ${t}°C.`, `It shows ${t}°C.`) }; if (rr.opts) rr.a = rr.opts.indexOf(`${t}°C`); return rr; }
  if (i === 1) { if (L <= 1) { const a = L === 0 ? R(20, 30) : R(20, 34), b = L === 0 ? R(1, 9) : R(2, 15); return { q: X(`Siang ini ${a}°C. Malam suhunya turun ${b}°C. Berapa suhu malam ini?`, `It is ${a}°C this afternoon. Tonight it drops ${b}°C. What is tonight's temperature?`), a: a - b, hint: X('Turun berarti dikurangi.', 'Drop means subtract.'), exp: `${a} − ${b} = ${a - b}°C` }; } const d = R(2, 9), n = -R(2, 9); return { q: X(`Siang di puncak ${d}°C, malam ${n}°C. Berapa selisih suhunya?`, `On the peak it is ${d}°C by day and ${n}°C at night. What is the difference?`), a: d - n, hint: X('Dari suhu minus ke 0, lalu dari 0 ke suhu siang. Jumlahkan.', 'Count from the minus value up to 0, then from 0 up. Add them.'), exp: `${d} − (${n}) = ${d - n}°C` }; }
  const st = L === 3 ? -R(3, 12) : R(1, 10), ch = L === 0 ? R(2, 9) : R(4, 14); const res = st + ch; const opts = shuffle((L === 0 ? [res, res + 1, res - 1, res + 2] : [res, st - ch, ch - st, res + 2]).map((v) => `${v}°C`)).filter((v, k, arr) => arr.indexOf(v) === k);
  return { q: X(`Suhu awal ${st}°C, lalu naik ${ch}°C. Berapa suhu sekarang?`, `It starts at ${st}°C and rises ${ch}°C. What is it now?`), opts, a: opts.indexOf(`${res}°C`), hint: X('Naik berarti bergerak ke atas pada termometer.', 'Rising means moving up the thermometer.'), exp: `${st} + ${ch} = ${res}°C` };
}
function talkCelsius() { talk([P_('Dr. Celsius', X('Ilmuwan cuaca', 'Weather scientist'), '#6ec6f2', X('Stasiun cuacaku butuh pembacaan suhu yang tepat. Bantu aku membaca termometer!', 'My weather station needs exact readings. Help me read the thermometer!'))], [{ label: X('Baca suhu', 'Read temperatures'), fn: () => keypadPuzzle({ title: X('Termometer', 'Thermometer'), rounds: [thermoRound(0), thermoRound(1), thermoRound(2)], whoHtml: who('Dr. Celsius', X('Ilmuwan cuaca', 'Weather scientist'), '#6ec6f2'), winTitle: X('Pembacaan tepat!', 'Spot-on readings!'), winText: X('Stasiun cuaca bekerja lagi.', 'The weather station works again.'), onWin: (sv) => setStars('f_thermo', sv) }) }, { label: X('Nanti dulu', 'Later') }]); }
const hhmm = (m) => `${String(Math.floor(m / 60) % 24).padStart(2, '0')}.${String(m % 60).padStart(2, '0')}`;
function timeRound(i) {
  const L = S.level;
  if (i < 2) { const start = R(6, 15) * 60 + (L === 0 ? pick([0, 30]) : pick([0, 15, 30, 45])) + (L > 1 ? pick([0, 5, 10, 20]) : 0); const dur = L === 0 ? pick([30, 60]) : L === 1 ? pick([30, 60, 90, 120]) : R(2, 10) * 5 + (L === 3 ? 60 : 0); const end = start + dur; const opts = shuffle([end, end + 10, end - 10, end + 60].map(hhmm)).filter((v, k, arr) => arr.indexOf(v) === k); return { q: X(`Kereta gantung berangkat pukul ${hhmm(start)} dan perjalanannya ${dur} menit. Pukul berapa tiba di puncak?`, `The cable car leaves at ${hhmm(start)} and the ride takes ${dur} minutes. When does it reach the top?`), opts, a: opts.indexOf(hhmm(end)), hint: X('Tambahkan menitnya. 60 menit = 1 jam.', 'Add the minutes. 60 minutes = 1 hour.'), exp: `${hhmm(start)} + ${dur} ${X('menit', 'min')} = ${hhmm(end)}` }; }
  const a = R(7, 14) * 60 + (L === 0 ? 0 : pick([0, 10, 20, 40, 50])), d = L === 0 ? pick([30, 60]) : L === 1 ? pick([60, 90, 120]) : R(5, 20) * 5 + 30; return { q: X(`Otto mulai bekerja pukul ${hhmm(a)} dan istirahat pukul ${hhmm(a + d)}. Berapa menit ia bekerja?`, `Otto starts work at ${hhmm(a)} and takes a break at ${hhmm(a + d)}. How many minutes did he work?`), a: d, hint: X('Hitung jam penuh dulu, lalu sisa menitnya.', 'Count the whole hours first, then the minutes left.'), exp: `${hhmm(a + d)} − ${hhmm(a)} = ${d} ${X('menit', 'minutes')}` };
}
function talkOtto() { talk([P_('Conductor Otto', X('Masinis kereta gantung', 'Cable car conductor'), '#d96b6b', X('Jadwal kereta gantung kacau karena kabut! Bantu aku menghitung waktunya.', 'The fog scrambled the cable car timetable! Help me work out the times.'))], [{ label: X('Atur jadwal', 'Fix the timetable'), fn: () => keypadPuzzle({ title: X('Jadwal Kereta Gantung', 'Cable Car Times'), rounds: [timeRound(0), timeRound(1), timeRound(2)], whoHtml: who('Conductor Otto', X('Masinis kereta gantung', 'Cable car conductor'), '#d96b6b'), winTitle: X('Tepat waktu!', 'Right on time!'), winText: X('Kereta gantung berjalan sesuai jadwal.', 'The cable car runs on schedule.'), onWin: (sv) => setStars('f_time', sv) }) }, { label: X('Nanti dulu', 'Later') }]); }
function measureRound(i) {
  if (S.level === 0) {
    if (i === 0) { const a = R(10, 40), b = R(5, 30); return { q: X(`Papan pertama ${a} cm, papan kedua ${b} cm. Berapa cm panjang keduanya?`, `One plank is ${a} cm, the other ${b} cm. How many cm altogether?`), a: a + b, hint: X('Jumlahkan kedua panjangnya.', 'Add both lengths.'), exp: `${a} + ${b} = ${a + b} cm` }; }
    if (i === 1) { const v = R(1, 5); return { q: X(`${v} m = … cm`, `${v} m = … cm`), a: v * 100, hint: X('1 m = 100 cm.', '1 m = 100 cm.'), exp: `${v} × 100 = ${v * 100} cm` }; }
    const a = R(25, 60), b = R(5, 20); return { q: X(`Tali Inga ${a} cm. Ia memotong ${b} cm. Berapa cm sisa talinya?`, `Inga's rope is ${a} cm. She cuts off ${b} cm. How many cm are left?`), a: a - b, hint: X('Dikurangi bagian yang dipotong.', 'Subtract the part that was cut.'), exp: `${a} − ${b} = ${a - b} cm` };
  }
  const L = S.level, pairs = L === 1 ? [['m', 'cm', 100], ['kg', 'g', 1000], ['l', 'ml', 1000]] : L === 2 ? [['m', 'cm', 100], ['kg', 'g', 1000], ['km', 'm', 1000]] : [['km', 'm', 1000], ['l', 'ml', 1000], ['ton', 'kg', 1000]];
  const [u1, u2, f] = pairs[i % pairs.length]; const fmt = (v) => String(v).replace('.', ',');
  const v = L === 1 ? R(2, 9) : L === 2 ? R(5, 95) / 10 : R(105, 975) / 100;
  if (i === 2 && L >= 2) { const a = R(2, 6), b = R(150, 850); return { q: X(`Papan pertama ${a} m, papan kedua ${b} cm. Berapa cm panjang keduanya?`, `One plank is ${a} m, the other ${b} cm. How many cm altogether?`), a: a * 100 + b, hint: X('Ubah meter ke cm dulu (1 m = 100 cm), lalu jumlahkan.', 'Convert m to cm first (1 m = 100 cm), then add.'), exp: `${a * 100} + ${b} = ${a * 100 + b} cm` }; }
  return { q: X(`${fmt(v)} ${u1} = … ${u2}`, `${v} ${u1} = … ${u2}`), a: Math.round(v * f), hint: X(`1 ${u1} = ${f} ${u2}. Kalikan dengan ${f}.`, `1 ${u1} = ${f} ${u2}. Multiply by ${f}.`), exp: `${fmt(v)} × ${f} = ${Math.round(v * f)} ${u2}` };
}
function talkInga() { talk([P_('Builder Inga', X('Tukang pondok ski', 'Ski lodge builder'), '#f2994a', X('Pondok ski ini belum selesai karena aku lupa satuan ukuran! Bantu aku mengubah satuannya.', 'This ski lodge is unfinished because I forgot my units! Help me convert them.'))], [{ label: X('Ukur', 'Measure'), fn: () => keypadPuzzle({ title: X('Ukur Pondok', 'Measure the Lodge'), rounds: [measureRound(0), measureRound(1), measureRound(2)], whoHtml: who('Builder Inga', X('Tukang pondok ski', 'Ski lodge builder'), '#f2994a'), winTitle: X('Ukurannya pas!', 'Perfect measurements!'), winText: X('Pondok ski siap dibangun.', 'The ski lodge can be built.'), onWin: (sv) => setStars('f_measure', sv) }) }, { label: X('Nanti dulu', 'Later') }]); }
function talkClara() { talk([P_('Cocoa Clara', X('Penjual cokelat panas', 'Hot cocoa seller'), '#c98d64', X('Antrean cokelat panas panjang sekali! Bantu aku menghitung harga dan kembalian.', 'The hot cocoa queue is so long! Help me with prices and change.'))], [{ label: X('Ayo bantu', "Let's help"), fn: () => runMarket(who('Cocoa Clara', X('Penjual cokelat panas', 'Hot cocoa seller'), '#c98d64'), 'f_market', [['Cokelat Panas', 'Hot Cocoa'], ['Syal', 'Scarf'], ['Sarung Tangan', 'Gloves'], ['Kue Jahe', 'Gingerbread'], ['Teh Madu', 'Honey Tea'], ['Topi Wol', 'Wool Hat'], ['Marshmallow', 'Marshmallows'], ['Sup Jagung', 'Corn Soup']]) }, { label: X('Nanti dulu', 'Later') }]); }
function talkNils() { const mk = () => { const set = readingSet(); return set ? { title: X('Dongeng Salju', 'Snow Tale'), qs: set.qs, reading: set, whoHtml: who('Grandpa Nils', X('Pendongeng', 'Storyteller'), '#8a6a4a'), onWin: (sv) => setStars('f_read', sv), regen: mk } : { title: X('Dongeng Salju', 'Snow Tale'), kind: 'kata', onWin: (sv) => setStars('f_read', sv) }; }; runQuiz(mk()); }
function talkFreya() { runQuiz({ title: X('Sains Alam', 'Nature Science'), kind: 'alam', whoHtml: who('Ranger Freya', X('Penjaga hutan salju', 'Snow ranger'), '#2f7f5a'), onWin: (sv) => setStars('f_science', sv) }); }
function talkIceDoor() {
  const D = [X('Pintu Es', 'Ice Door'), X('Gua es rahasia', 'Secret ice cave'), '#6ec6f2'];
  if (F4().door) return talk([P_(...D, X(`Gua es sudah terbuka. ${starStr(W4().stars.f_code || 0)}`, `The ice cave is open. ${starStr(W4().stars.f_code || 0)}`))], (W4().stars.f_code || 0) < 3 ? [{ label: X('Pecahkan kode lagi', 'Crack codes again'), fn: runIceDoor }, { label: X('Tidak', 'No') }] : null);
  talk([P_(...D, X('Pintu es ini membeku dengan tiga kode pola. Pecahkan untuk membuka gua es rahasia!', 'This ice door is frozen shut by three pattern codes. Crack them to open the secret ice cave!'))], [{ label: X('Pecahkan kode', 'Crack the code'), fn: runIceDoor }, { label: X('Nanti dulu', 'Later') }]);
}
function runIceDoor() { keypadPuzzle({ title: X('Pintu Es', 'Ice Door'), rounds: [seqRound(), seqRound(), seqRound()], whoHtml: who(X('Pintu Es', 'Ice Door'), X('Gua es rahasia', 'Secret ice cave'), '#6ec6f2'), winTitle: X('Esnya mencair!', 'The ice melts!'), winText: X('Masuklah ke gua es di utara.', 'Enter the ice cave to the north.'), onWin: (sv) => { F4().door = true; setStars('f_code', sv); }, after: () => { flash(); toast(X('Gua es terbuka!', 'Ice cave opened!')); } }); }
function talkWyrm() {
  const Wm = ['Blizzard Wyrm', X('Naga badai salju', 'Snowstorm dragon'), '#6ec6f2'];
  if (stars4Total() < BOSS_STARS) return talk([P_(...Wm, X(`Hhhsss… badaiku terlalu kuat. Kembali dengan ${BOSS_STARS} bintang (sekarang ${stars4Total()}).`, `Hhhsss… my storm is too strong. Return with ${BOSS_STARS} stars (now ${stars4Total()}).`))]);
  talk([P_(...Wm, X('Kau berani menembus badaiku? Buktikan ilmumu!', 'You dare to cross my storm? Prove your knowledge!'))], [{ label: X('Mulai duel', 'Start duel'), fn: () => startDuel('f_boss') }, { label: X('Nanti dulu', 'Later') }]);
}
function bossWin4() {
  sfx('crystal');
  refreshWorld(); updateHUD(); flash();
  talk([
    P_('Blizzard Wyrm', X('Naga badai salju', 'Snowstorm dragon'), '#6ec6f2', X('Badaiku reda… Ambillah Kristal Ukur ini, petualang.', 'My storm calms… Take the Measure Crystal, hero.')),
    P_(...BJ(), X('Salju berkilau lagi dan gunung berapi tenang! Empat kristal sudah pulang. Kapal di dermaga selatan siap membawamu ke Ancient Ruins.', 'The snow sparkles and the volcano is calm! Four crystals are home. The ship at the south dock can take you to Ancient Ruins.'), sumHTML4()),
    P_('Lord Nebula', X('Si Kabut Lupa', 'The Fog of Forgetting'), '#5a3f8a', X('Grr… Di Ancient Ruins, sejarah akan kubuat terlupakan!', 'Grr… In Ancient Ruins I will make history forgotten!'))
  ]);
}
function sumHTML4() { return `<div class="sumgrid"><div><b>${stars4Total()}/39</b>${esc(X('bintang', 'stars'))}</div><div><b>${S.coins}</b>${esc(X('koin', 'coins'))}</div><div><b>${S.crystals}/7</b>${esc(X('kristal', 'crystals'))}</div></div>`; }
function talkAsh() {
  const A = ['Firekeeper Ash', X('Penjaga api', 'Fire keeper'), '#e0703a'];
  if (F4().path) return talk([P_(...A, X('Batu lava sudah aman. Main lagi untuk bintang?', 'The lava stones are safe now. Play again for stars?'))], [{ label: X('Main lagi', 'Play again'), fn: startPath4 }, { label: X('Tidak', 'No') }]);
  startPath4();
}
function startPath4() {
  const L = S.level; const target = L === 1 ? 12 : L === 2 ? 36 : 60;
  const factors = []; for (let i = 1; i <= target; i++) if (target % i === 0) factors.push(i);
  const nonf = []; for (let i = 2; i <= target + 10; i++) if (target % i !== 0) nonf.push(i);
  const rule = L === 0 ? { name: X('bilangan ganjil', 'odd numbers'), gen: () => R(0, 9) * 2 + 1, bad: () => R(1, 10) * 2 } : { name: X(`faktor dari ${target}`, `factors of ${target}`), gen: () => pick(factors), bad: () => pick(nonf) };
  let r = R(0, 2); const good = new Set();
  for (let c = 0; c < 6; c++) { good.add(c * 3 + r); r = Math.max(0, Math.min(2, r + pick([-1, 0, 1]))); }
  path4Run = { rule, mistakes: 0 };
  stones4.forEach((st, i) => { st.bad = !good.has(i); st.on = true; st.sunk = false; st.mesh.position.y = 0; st.val = st.bad ? rule.bad() : rule.gen(); if (st.label) st.mesh.remove(st.label); st.label = sprite(String(st.val), '#ffffff', '#14324a', 0.9); st.label.position.set(0, 1.1, 0); st.mesh.add(st.label); });
  Object.assign(P, { x: 5, z: FZ, y: 0, vy: 0, rot: Math.PI / 2 }); P.safe = { x: 5, z: FZ };
  talk([P_('Firekeeper Ash', X('Penjaga api', 'Fire keeper'), '#e0703a', X(`Sungai lava ini hanya bisa diseberangi lewat batu bertuliskan ${rule.name}. Batu yang salah meleleh dan kamu kembali ke tepi. Sampai ke sisi timur untuk menang!`, `Cross the lava river only on stones showing ${rule.name}. Wrong stones melt and you return to the bank. Reach the east side to win!`))]);
}
function checkPath4() {
  if (!path4Run) return;
  if (P.ground && P.plat && P.plat.stone && stones4.includes(P.plat) && P.plat.bad && !P.plat.sunk) {
    const st = P.plat; st.sunk = true; st.on = false; anims.push({ t: 0, d: 0.5, f: (q) => { st.mesh.position.y = -0.6 * q; } });
    sfx('wrong'); path4Run.mistakes++; S.mastery.hitung[1]++; combo = shieldOn ? combo : 0; P.safe = { x: 5, z: FZ }; quietSplash = true;
    toast(X(`${st.val} bukan ${path4Run.rule.name}. Kembali ke tepi!`, `${st.val} is not one of the ${path4Run.rule.name}. Back to the bank!`));
  }
  if (P.x > 14.4 && Math.abs(P.z - FZ) < 3 && P.ground) {
    const sv = path4Run.mistakes === 0 ? 3 : path4Run.mistakes <= 2 ? 2 : 1; const nm2 = path4Run.rule.name; path4Run = null;
    F4().path = true; setStars('f_path', sv); gain(25, 30); S.mastery.hitung[0]++; S.mastery.hitung[1]++; dailyHit('puzzle'); refreshWorld(); updateHUD(); flash();
    talk([P_('Firekeeper Ash', X('Penjaga api', 'Fire keeper'), '#e0703a', X(`Hebat! Kamu menyeberang dengan ${nm2}. ${starStr(sv)}\nSelamat datang di Thunder Volcano!`, `Great! You crossed on ${nm2}. ${starStr(sv)}\nWelcome to Thunder Volcano!`))]);
  }
}

/* ================= WORLD 5 · ANCIENT RUINS (+ Valley of Kings) ================= */
const RZ = -300; const RU = {}; const stones5 = []; let path5Run = null;
function mudHouse(x, z, roof) { const g = grp(x, 0, z); occl.push(g); box(g, 0, 1.4, 0, 5, 2.8, 4, 0xd9b27a); box(g, 0, 2.95, 0, 5.4, 0.3, 4.4, 0xc49a5e); box(g, 0, 3.25, 0, 4.2, 0.3, 3.2, roof); box(g, 0, 1.0, -2.02, 1.1, 2, 0.06, 0x6b4a2a, false); for (const xx of [-1.6, 1.6]) box(g, xx, 1.8, -2.02, 0.7, 0.6, 0.05, 0x3a2a1a, false); for (const xx of [-2.3, 2.3]) box(g, xx, 3.5, -1.9, 0.3, 0.4, 0.3, 0xc49a5e); solid(x - 2.5, x + 2.5, z - 2, z + 2); }
function palmTree(x, z, s = 1) { const g = grp(x, 0, z); occl.push(g); g.scale.setScalar(s); for (let i = 0; i < 5; i++) box(g, Math.sin(i * 0.5) * 0.12, 0.45 + i * 0.85, 0, 0.55, 0.85, 0.55, i % 2 ? 0x9a7048 : 0x8a6038); for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; const l = box(g, Math.sin(a) * 1.1, 4.4, Math.cos(a) * 1.1, 0.5, 0.12, 2.2, i % 2 ? 0x4fae66 : 0x3f9a58); l.rotation.y = a; l.rotation.x = 0.35; } box(g, 0, 4.5, 0, 0.6, 0.4, 0.6, 0x6b4a2a); circ(x, z, 0.6 * s); }
function obelisk(x, z, h = 5) { const g = grp(x, 0, z); occl.push(g); box(g, 0, 0.25, 0, 1.4, 0.5, 1.4, 0xc49a5e); box(g, 0, 0.5 + h / 2, 0, 0.8, h, 0.8, 0xe2c27e); box(g, 0, h + 0.75, 0, 0.5, 0.5, 0.5, 0xffc850, false, { emissive: 0xffb020, emissiveIntensity: 0.4 }, true); for (let i = 0; i < 4; i++) box(g, 0, 1.4 + i * 0.9, 0.41, 0.36, 0.12, 0.02, 0x3f6fd8, false); circ(x, z, 0.7); }
function tablet() { const g = new THREE.Group(); box(g, 0, 0.35, 0, 0.62, 0.62, 0.14, 0xd9c08a); for (let i = 0; i < 3; i++) box(g, -0.12 + i * 0.12, 0.42, 0.075, 0.07, 0.24, 0.02, 0x3f6fd8, false, { emissive: 0x3f6fd8, emissiveIntensity: 0.5 }, true); return g; }
function buildRuins() {
  area(-28, 28, RZ - 24, RZ + 24, 'ruins'); area(-3, 3, RZ + 24, RZ + 31, 'dock5');
  box(scene, 0, -1.4, RZ, 56, 2.6, 48, 0xb08a50); box(scene, 0, -0.15, RZ, 56, 0.3, 48, 0xf0d9a0);
  box(scene, 20, 0.0, RZ, 16, 0.06, 48, 0xd9a066, false); for (let i = 0; i < 14; i++) box(scene, 15 + rnd() * 12, 0.05, RZ - 22 + rnd() * 44, 0.8, 0.06, 0.8, 0xc48a50, false);
  // shallow oasis pool with palms
  RU.pool = box(scene, -8, 0.02, RZ + 2, 10, 0.05, 8, 0x5bbad5, false, { roughness: 0.15, metalness: 0.1 }); box(scene, -8, 0.01, RZ + 2, 11, 0.04, 9, 0xe2c27e, false);
  for (let i = 0; i < 12; i++) box(scene, 0, 0.05, RZ + 24.5 + i * 0.55, 6, 0.18, 0.5, i % 2 ? 0xd9a76c : 0xc89660);
  RU.ship = shipModel(0, RZ + 35, 0);
  path(-4, RZ + 18, 3.2, 12, 0xe2c896); path(-10, RZ + 10, 24, 3.2, 0xe2c896); path(-10, RZ - 2, 3.2, 22, 0xe2c896); path(-2, RZ - 12, 18, 3.2, 0xe2c896);
  // quicksand river (Valley of Kings border)
  waters.push({ x0: 6, x1: 14, z0: RZ - 24, z1: RZ + 24, sand: true }); RU.sand = box(scene, 10, 0.02, RZ, 8, 0.1, 48, 0xb8894a, false, { roughness: 1 }, true);
  RU.swirl = []; for (let i = 0; i < 8; i++) RU.swirl.push(box(scene, 7 + rnd() * 6, 0.09, RZ - 22 + i * 6, 1.4, 0.03, 0.3, 0x9a7038, false, {}, true));
  const cols = [6.8, 8.1, 9.4, 10.7, 12.0, 13.3], rowsZ = [RZ - 1.3, RZ, RZ + 1.3];
  cols.forEach((x, c) => rowsZ.forEach((z, r) => { const pl = plat(x, z, 1.1, 1.1, 0.35, 0xe2c27e, 0xa8824e, { stone: true, r, c, bad: false, sunk: false }); pl.on = false; pl.mesh.position.y = -0.45; stones5.push(pl); }));
  // great step pyramid (NW)
  const py = grp(-18, 0, RZ - 18); occl.push(py);
  [[20, 12], [16, 9.6], [12, 7.2], [8, 4.8], [4, 2.4]].forEach(([w, d], i) => box(py, 0, 1 + i * 2, 0, w, 2, d, i % 2 ? 0xd9b26a : 0xe2c27e));
  box(py, 0, 10.6, 0, 1.6, 1.2, 1.2, 0xffc850, false, { emissive: 0xffb020, emissiveIntensity: 0.5 }, true); box(py, 0, 1.6, 6.02, 2.2, 3.2, 0.1, 0x3a2a1a, false);
  solid(-28, -8, RZ - 24, RZ - 12);
  for (const z of [RZ - 4, RZ - 10]) { box(scene, -22, 1.2, z, 0.9, 2.4, 0.9, 0xe2c27e); box(scene, -22, 2.5, z, 1.2, 0.3, 1.2, 0xd9b26a); circ(-22, z, 0.6); }
  // sun temple (NE, in the Valley of Kings)
  const tp = grp(21, 0, RZ - 13); occl.push(tp);
  box(tp, 0, 0.5, 0, 14, 1, 12, 0xd9b26a); for (const x of [-5.5, -2.75, 0, 2.75, 5.5]) for (const z of [-4.5, 4.5]) box(tp, x, 3.5, z, 0.9, 5, 0.9, 0xe9d3a0);
  box(tp, 0, 6.4, 0, 14, 0.8, 11, 0xd9b26a); box(tp, 0, 7.2, 0, 10, 0.8, 8, 0xe2c27e); box(tp, 0, 7.9, 0, 5, 0.6, 4, 0xffc850, false, { emissive: 0xffb020, emissiveIntensity: 0.35 }, true); box(tp, 0, 3, 0, 8, 5, 6, 0x8a6a44);
  solid(14, 28, RZ - 19, RZ - 7);
  plat(26, RZ - 2, 3, 3, 3, 0xe2c27e, 0xb08a50); plat(23.2, RZ + 0.2, 1.6, 1.6, 1, 0xe9d3a0, 0xb08a50); plat(23.2, RZ - 2.2, 1.6, 1.6, 2, 0xe9d3a0, 0xb08a50);
  // hidden tomb behind the north door
  areas.push(RU.room = { x0: -6, x1: 6, z0: RZ - 34, z1: RZ - 23.6, tag: 'tomb', on: false });
  box(scene, 0, -0.25, RZ - 29, 12, 0.5, 11, 0xc49a5e); for (const [x, z, w, d] of [[0, RZ - 34.3, 12.6, 0.6], [-6.3, RZ - 29, 0.6, 11], [6.3, RZ - 29, 0.6, 11]]) box(scene, x, 1.4, z, w, 2.8, d, 0xb08a50);
  for (let i = 0; i < 5; i++) box(scene, -4 + i * 2, 1.6, RZ - 33.95, 0.9, 0.9, 0.04, 0x3f6fd8, false, { emissive: 0x3f6fd8, emissiveIntensity: 0.4 }, true);
  RU.door = box(scene, 0, 1.5, RZ - 23.7, 3, 3, 0.4, 0x8a6a44, true, { emissive: 0xffb020, emissiveIntensity: 0.15 }, true); for (const x of [-2, 2]) box(scene, x, 1.8, RZ - 23.7, 0.8, 3.6, 0.8, 0xe2c27e);
  box(scene, 0, 3.75, RZ - 23.7, 5, 0.5, 1, 0xd9b26a);
  for (let i = 0; i < 6; i++) gem(scene, -4 + rnd() * 8, 0.6, RZ - 32 + rnd() * 6, 0.45, 0xffc850);
  // village & bazaar
  mudHouse(-16, RZ + 17, 0xc0563a); mudHouse(-24, RZ + 8, 0x3f8fd8); mudHouse(-2, RZ + 22.5, 0x5aa070);
  const st = grp(-14, 0, RZ + 13.4); box(st, 0, 0.5, 0, 3.4, 1, 1.4, 0xb9844c); for (const x of [-1.6, 1.6]) box(st, x, 1.5, 0.6, 0.14, 3, 0.14, 0x7a5338); box(st, 0, 3, 0.4, 3.8, 0.2, 2, 0xd96b6b); box(st, 0, 3.12, 0.4, 3.8, 0.06, 0.4, 0xffe08a); for (const [x, c] of [[-1, 0xe8584a], [0, 0xf2994a], [1, 0xffc850]]) box(st, x, 1.15, 0, 0.6, 0.3, 0.6, c); solid(-15.8, -12.2, RZ + 12.6, RZ + 14.2);
  const dig = grp(-21, 0, RZ + 1); occl.push(dig); box(dig, 0, 1.2, 0, 3, 2.4, 3, 0xf1e6c8); box(dig, 0, 2.6, 0, 3.4, 0.4, 3.4, 0xd9b26a); box(dig, 0, 0.6, -1.55, 1.2, 1.2, 0.1, 0x6b4a2a, false); solid(-22.5, -19.5, RZ - 0.5, RZ + 2.5);
  const scribe = grp(-6, 0, RZ + 5); occl.push(scribe); box(scribe, 0, 0.4, 0, 6, 0.8, 4, 0xd9b27a); for (const [x, z] of [[-2.8, -1.8], [2.8, -1.8], [-2.8, 1.8], [2.8, 1.8]]) box(scribe, x, 1.8, z, 0.3, 2.8, 0.3, 0xe9d3a0); box(scribe, 0, 3.3, 0, 6.4, 0.25, 4.4, 0x3f6fd8); box(scribe, 0, 1.1, 0, 2, 0.6, 1, 0xe9d3a0); solid(-9, -3, RZ + 3, RZ + 7);
  [[-26, RZ + 22, 1], [-20, RZ + 23, 0.9], [-27, RZ - 2, 0.9], [-26, RZ + 14, 0.85], [4, RZ + 14, 0.8], [-12, RZ - 8, 0.9], [2, RZ - 6, 0.85], [-14, RZ + 6.5, 0.8], [-2, RZ + 6.5, 0.75]].forEach((q) => palmTree(...q));
  obelisk(-4, RZ - 18); obelisk(3, RZ - 20); obelisk(17, RZ + 10, 4); obelisk(25, RZ + 22, 4);
  for (let i = 0; i < 8; i++) { const x = -26 + rnd() * 30, z = RZ - 10 + rnd() * 32; box(scene, x, 0.2, z, 0.9, 0.4, 0.7, 0xe2c27e); }
  // NPCs
  const npc = (id, x, z, spec, kind, rot = 0) => { const g = character(spec, kind); g.position.set(x, 0, z); g.rotation.y = rot; scene.add(g); circ(x, z, 0.6); NPC[id] = g; return g; };
  npc('nefa', -4, RZ + 18.5, { skin: 0xb5794f, hair: 0x14141c, shirt: 0xffffff, pants: 0x3f6fd8, acc: 0, hat: '' }, 'king', 0);
  npc('kiko', -9, RZ + 21, { skin: 0xc98d64, hair: 0x2b2429, shirt: 0xf2994a, pants: 0x6a8ad8, acc: 0, hat: '' }, '', -0.3); NPC.kiko.scale.setScalar(0.8);
  npc('zara', -14, RZ + 11.6, { skin: 0xa86b4c, hair: 0x2b2429, shirt: 0xd66ba0, pants: 0x6a5a8a, acc: 0, hat: '' }, 'apron', 0);
  npc('arka', -21, RZ - 1.2, { skin: 0xf1c9a5, hair: 0x8a5a34, shirt: 0xd9b46a, pants: 0x6b4f36, acc: 0, hat: '' }, 'hatnpc', 0.2);
  npc('sena', -22, RZ - 6.5, { skin: 0xc98d64, hair: 0x2b2429, shirt: 0x3f8fd8, pants: 0x3d4f6b, acc: 0, hat: '' }, 'hatnpc', 0.3);
  npc('amon', -6, RZ + 8, { skin: 0xb5794f, hair: 0x14141c, shirt: 0xffffff, pants: 0xd9b46a, acc: 0, hat: '' }, '', 0);
  npc('laila', 3, RZ + 10, { skin: 0xd9a07a, hair: 0xeeeeee, shirt: 0x7b62d8, pants: 0x5a4a3a, acc: 0, hat: '' }, 'elder', -0.3);
  npc('nuri', -14, RZ - 3, { skin: 0xe6b287, hair: 0x5a3a28, shirt: 0x5aa070, pants: 0x6b4f36, acc: 0, hat: '' }, 'hatnpc', 0.2);
  npc('rafi', 4, RZ + 2.5, { skin: 0xa86b4c, hair: 0x2b2429, shirt: 0xc0563a, pants: 0x3a3038, acc: 0, hat: '' }, 'hatnpc', -0.5);
  npc('omar', -20, RZ + 20, { skin: 0xc98d64, hair: 0x2b2429, shirt: 0x4f86e8, pants: 0x3d4f6b, acc: 0, hat: '' }, 'apron', 0.2);
  const mon = (id, kind, x, z, rot = 0, sc = 1) => { const g = monsterModel(kind); g.position.set(x, 0, z); g.rotation.y = rot; g.scale.setScalar(sc); scene.add(g); NPC[id] = g; circ(x, z, kind === 'sphinx' ? 2.6 : 1.2); return g; };
  mon('r_m1', 'scorpion', -1, RZ - 1, 0.4); mon('r_m2', 'mummy', -17, RZ - 9, 0.2); mon('r_m3', 'statue', 19, RZ + 4, -0.3); mon('r_boss', 'sphinx', 0, RZ - 16, 0);
  const chest = (x, z, y = 0, secret = false) => { const g = grp(x, y, z); if (!secret) box(g, 0, 0.1, 0, 2.4, 0.2, 2.0, 0xe4b75b); box(g, 0, 0.62, 0, 1.6, 0.8, 1.05, secret ? 0x5a4a8a : 0x8d5639); const lid = grp(0, 1.02, -0.52, g); box(lid, 0, 0.12, 0.52, 1.66, 0.28, 1.1, secret ? 0x7a68b8 : 0xbc7947); for (const xx of [-0.6, 0.6]) box(g, xx, 0.64, 0.54, 0.16, 0.86, 0.08, 0xf4c355); box(g, 0, 0.8, 0.56, 0.26, 0.3, 0.1, 0xffda72); g.userData.lid = lid; if (!y) circ(x, z, 0.9); return g; };
  NPC.r_c1 = chest(-26, RZ + 4); NPC.r_c2 = chest(23, RZ + 15); NPC.r_x1 = chest(26, RZ - 2, 3, true); NPC.r_x2 = chest(3.5, RZ - 31, 0, true);
  RU.tabs = [[-26, RZ + 23.5], [-26.5, RZ - 6], [4.5, RZ - 22], [-12, RZ + 23.5], [-1, RZ + 7.5]].map(([x, z], k) => { const g = tablet(); g.position.set(x, 0, z); g.rotation.y = rnd() * 6; scene.add(g); return { k, g, x, z }; });
  // drifting sand near the player
  RU.dust = []; for (let i = 0; i < 40; i++) { const b = box(scene, 0, -50, 0, 0.1, 0.1, 0.1, 0xf3d9a0, false, {}, true); RU.dust.push({ b, ox: (rnd() - 0.5) * 34, oz: (rnd() - 0.5) * 30, y: rnd() * 6, sp: 1.5 + rnd() * 2 }); }
}
function defineTargets5() {
  const st = (id) => !W5().stars[id];
  const T5 = (o) => { o.w = 5; return T(o); };
  T5({ id: 'r_nefa', x: -4, z: RZ + 18.5, mark: () => !F5().intro, label: () => X('Ratu Nefa · bicara', 'Queen Nefa · talk'), act: talkNefa });
  T5({ id: 'r_kiko', x: -9, z: RZ + 21, mark: () => F5().intro && (F5().tabQ === 0 || (F5().tabQ === 1 && F5().tabs.length === 5)), label: () => X('Kiko · bicara', 'Kiko · talk'), act: talkKiko });
  T5({ id: 'r_shop', x: -20, z: RZ + 20, label: () => X('Trader Omar · Toko', 'Trader Omar · Shop'), act: openShop });
  T5({ id: 'r_ship', x: 0, z: RZ + 28.5, r: 3.4, label: () => X('Kapal · berlayar', 'Ship · sail'), act: () => shipMenu(5) });
  T5({ id: 'r_c1', x: -26, z: RZ + 4, num: 1, mark: () => st('r_c1'), label: () => X('Peti Harta · 5 soal', 'Treasure Chest · 5 questions'), act: () => chestStage('r_c1') });
  T5({ id: 'r_market', x: -14, z: RZ + 11.6, num: 2, mark: () => st('r_market'), label: () => X('Pedagang Zara · Pasar Rempah', 'Merchant Zara · Spice Bazaar'), act: talkZara });
  T5({ id: 'r_roman', x: -6, z: RZ + 8, num: 3, mark: () => st('r_roman'), label: () => X('Juru Tulis Amon · Angka Romawi', 'Scribe Amon · Roman Numerals'), act: talkAmon });
  T5({ id: 'r_read', x: 3, z: RZ + 10, num: 4, mark: () => st('r_read'), label: () => X('Nenek Laila · Gulungan Kuno', 'Grandma Laila · Ancient Scroll'), act: talkLaila });
  T5({ id: 'r_trivia', x: -21, z: RZ - 1.2, num: 5, mark: () => st('r_trivia'), label: () => X('Profesor Arka · Prasasti Pengetahuan', 'Professor Arka · Knowledge Tablets'), act: talkArka });
  T5({ id: 'r_m1', x: -1, z: RZ - 1, num: 6, r: 3, mark: () => !F5().monsters.r_m1, avail: () => !F5().monsters.r_m1, label: () => X('Kalajengking Pasir · duel', 'Sand Scorpion · duel'), act: () => startDuel('r_m1') });
  T5({ id: 'r_who', x: -14, z: RZ - 3, num: 7, mark: () => st('r_who'), label: () => X('Pemandu Nuri · Siapakah Aku?', 'Guide Nuri · Who Am I?'), act: talkNuri });
  T5({ id: 'r_geo', x: -22, z: RZ - 6.5, num: 8, mark: () => st('r_geo'), label: () => X('Arsitek Sena · Bangun Kuil', 'Architect Sena · Build the Temple'), act: talkSena });
  T5({ id: 'r_m2', x: -17, z: RZ - 9, num: 9, r: 3, mark: () => !F5().monsters.r_m2, avail: () => !F5().monsters.r_m2, label: () => X('Mumi Kabut · duel', 'Fog Mummy · duel'), act: () => startDuel('r_m2') });
  T5({ id: 'r_path', x: 4, z: RZ + 2.5, num: 10, mark: () => !F5().path, label: () => X('Penjaga Pasir Rafi · Batu Pasir', 'Sand Keeper Rafi · Sand Stones'), act: talkRafi });
  T5({ id: 'r_m3', x: 19, z: RZ + 4, num: 11, r: 3.2, mark: () => !F5().monsters.r_m3, avail: () => !F5().monsters.r_m3, label: () => X('Patung Penjaga · duel', 'Guardian Statue · duel'), act: () => startDuel('r_m3') });
  T5({ id: 'r_c2', x: 23, z: RZ + 15, num: 12, mark: () => st('r_c2'), label: () => X('Peti Harta · 5 soal', 'Treasure Chest · 5 questions'), act: () => chestStage('r_c2') });
  T5({ id: 'r_code', x: 0, z: RZ - 22, num: 13, r: 3, mark: () => !F5().door, label: () => X('Pintu Makam · kode', 'Tomb Door · code'), act: talkTombDoor });
  T5({ id: 'r_x1', x: 26, z: RZ - 2, y: 3, mark: () => !F5().secrets.includes('r_x1'), avail: () => !F5().secrets.includes('r_x1'), label: () => X('Peti Rahasia', 'Secret Chest'), act: () => secretChest('r_x1') });
  T5({ id: 'r_x2', x: 3.5, z: RZ - 31, mark: () => !F5().secrets.includes('r_x2'), avail: () => !F5().secrets.includes('r_x2'), label: () => X('Peti Rahasia', 'Secret Chest'), act: () => secretChest('r_x2') });
  T5({ id: 'r_boss', x: 0, z: RZ - 16, r: 4.6, mark: () => !F5().boss && stars5Total() >= BOSS_STARS, avail: () => !F5().boss, label: () => X('Sphinx Bayangan · bos', 'Shadow Sphinx · boss'), act: talkSphinx });
  targets.filter((t) => t.w === 5 && t.mark).forEach(addMarker);
}
function objective5() {
  const f = F5();
  if (!f.intro) return [X('Temui Ratu Nefa', 'Meet Queen Nefa'), X('Ia menunggu di pasar oasis dekat dermaga.', 'She waits at the oasis bazaar by the dock.')];
  if (f.boss) return [X('Kristal Sejarah kembali!', 'History Crystal restored!'), (S.hat === 'sun' ? X('Mahkota Matahari sudah kamu pakai. Kapal ke Future City menunggu di dermaga.', 'You are wearing the Sun Crown. The ship to Future City waits at the dock.') : X('Pakai Mahkota Matahari dari Tas. Kapal ke Future City menunggu di dermaga.', 'Wear the Sun Crown from your Bag. The ship to Future City waits at the dock.'))];
  if (stars5Total() >= BOSS_STARS) return [X('Tantang Sphinx Bayangan', 'Challenge the Shadow Sphinx'), X('Ia berjaga di depan makam, di utara.', 'It guards the tomb up north.')];
  if (!f.path) return [X(`Kumpulkan ${BOSS_STARS}★`, `Collect ${BOSS_STARS}★`), X('Penjaga Pasir Rafi (10) membuka jalan ke Lembah Raja.', 'Sand Keeper Rafi (10) opens the way to the Valley of Kings.')];
  return [X(`Kumpulkan ${BOSS_STARS}★ untuk menantang Sphinx Bayangan`, `Collect ${BOSS_STARS}★ to face the Shadow Sphinx`), X('Ikuti penanda emas bernomor.', 'Follow the numbered golden markers.')];
}
function refreshWorld5() {
  const f = F5();
  ['r_c1', 'r_c2', 'r_x1', 'r_x2'].forEach((k) => { const done = k.includes('x') ? f.secrets.includes(k) : !!W5().stars[k]; NPC[k].userData.lid.rotation.x = done ? -1.1 : 0; });
  RU.room.on = f.door; RU.door.visible = !f.door;
  ['r_m1', 'r_m2', 'r_m3', 'r_boss'].forEach((k) => { const gone = k === 'r_boss' ? f.boss : !!f.monsters[k]; if (!(duel && duel.id === k)) NPC[k].visible = !gone; colliders.forEach((c) => { if (!c.rect && Math.abs(c.x - NPC[k].position.x) < 0.01 && Math.abs(c.z - NPC[k].position.z) < 0.01) c.off = gone; }); });
  RU.tabs.forEach((tb) => { const got = f.tabs.includes(tb.k); tb.g.visible = !got || f.tabQ === 2; if (got && f.tabQ === 2) { tb.g.position.set(-11 + tb.k * 0.8, 0.9, RZ + 22.6); tb.g.rotation.y = 0; } });
  stones5.forEach((st) => { if (f.path && !path5Run) { st.on = true; st.sunk = false; st.bad = false; st.mesh.position.y = 0; if (st.label) { st.mesh.remove(st.label); st.label = null; } } else if (!path5Run) { st.on = false; st.mesh.position.y = -0.45; } });
}
const NEFA = () => ['Ratu Nefa', X('Penjaga oasis', 'Keeper of the oasis'), '#3f6fd8'];
function intro5() {
  F5().intro = true; save(); refreshWorld();
  talk([
    P_(...NEFA(), X(`Selamat datang di Ancient Ruins, ${S.name}! Sphinx Bayangan menyimpan Kristal Sejarah di depan makam raja. Sejak itu tulisan di prasasti kami memudar, dan warga lupa sejarah, angka Romawi, bahkan cara membangun kuil.`, `Welcome to Ancient Ruins, ${S.name}! The Shadow Sphinx guards the History Crystal by the royal tomb. Since then the writing on our tablets has faded, and we forgot history, Roman numerals, even how to build temples.`)),
    P_('Lord Nebula', X('Si Kabut Lupa', 'The Fog of Forgetting'), '#5a3f8a', X('Hahaha! Semua sejarah akan terkubur pasir. Tak ada yang akan ingat lagi!', 'Hahaha! All of history will be buried in sand. No one will remember!')),
    P_(...NEFA(), X(`Bantu warga, kumpulkan ${BOSS_STARS} bintang. Penjaga Pasir Rafi bisa membuka jalan melewati pasir hisap ke Lembah Raja. Kalahkan Sphinx dan ada hadiah istimewa untukmu!`, `Help the villagers and collect ${BOSS_STARS} stars. Sand Keeper Rafi can open the way across the quicksand to the Valley of Kings. Beat the Sphinx and a special reward is yours!`))
  ]);
}
function talkNefa() { if (!F5().intro) return intro5(); talk([P_(...NEFA(), F5().boss ? X('Prasasti kami bersinar lagi berkat kamu. Mahkota Matahari itu cocok sekali untukmu!', 'Our tablets shine again thanks to you. The Sun Crown suits you!') : X(`Bintang Ancient Ruins ${stars5Total()}/39. Butuh ${BOSS_STARS} untuk melawan Sphinx Bayangan.`, `Ancient Ruins stars ${stars5Total()}/39. You need ${BOSS_STARS} to face the Shadow Sphinx.`))]); }
function talkKiko() {
  const f = F5(), Kk = ['Kiko', X('Anak pasar oasis', 'Oasis bazaar kid'), '#f2994a'];
  if (f.tabQ === 0) { f.tabQ = 1; save(); refreshWorld(); return talk([P_(...Kk, X('Prasasti kakekku pecah jadi lima keping dan tertiup badai pasir! Ada yang sampai ke dekat piramida dan makam. Tolong kumpulkan, ya!', "My grandpa's tablet broke into five pieces and the sandstorm blew them away! Some landed near the pyramid and the tomb. Please collect them!"))]); }
  if (f.tabQ === 1 && f.tabs.length === 5) { f.tabQ = 2; sfx('pickup'); gain(80, 50); S.inv.shield++; S.inv.f50++; save(); refreshWorld(); return talk([P_(...Kk, X('Prasastinya utuh lagi! Ini 80 koin, sebuah Perisai, dan satu 50 : 50 untukmu.', 'The tablet is whole again! Here are 80 coins, a Shield and a 50 : 50.'))]); }
  if (f.tabQ === 1) return talk([P_(...Kk, X(`Sudah ketemu ${f.tabs.length}/5 keping. Lihat di peta, ya.`, `Found ${f.tabs.length}/5 pieces. Check the map.`))]);
  talk([P_(...Kk, X('Kakek senang sekali prasastinya kembali!', 'Grandpa is so happy to have the tablet back!'))]);
}
function talkZara() { talk([P_('Pedagang Zara', X('Penjual rempah', 'Spice seller'), '#d66ba0', X('Kafilah datang dan pasar ramai sekali! Bantu aku menghitung harga dan kembalian.', 'A caravan arrived and the bazaar is so busy! Help me count prices and change.'))], [{ label: X('Ayo bantu', "Let's help"), fn: () => runMarket(who('Pedagang Zara', X('Penjual rempah', 'Spice seller'), '#d66ba0'), 'r_market', [['Kurma', 'Dates'], ['Rempah', 'Spices'], ['Kain Tenun', 'Woven Cloth'], ['Teh Mint', 'Mint Tea'], ['Lampu Minyak', 'Oil Lamp'], ['Kendi', 'Clay Jug'], ['Madu', 'Honey'], ['Roti Pipih', 'Flatbread']]) }, { label: X('Nanti dulu', 'Later') }]); }
// Roman numerals
const ROMAN = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
const roman = (n) => { let s = ''; for (const [v, r] of ROMAN) while (n >= v) { s += r; n -= v; } return s; };
const tabletVis = (t) => `<div class="display" style="background:#e9d3a0;color:#5a3a1a;font-size:30px;letter-spacing:4px;font-family:Georgia,serif;border:3px solid #b08a50">${esc(t)}</div>`;
function romanRound(i) {
  const L = S.level, max = L === 0 ? 10 : L === 1 ? 39 : L === 2 ? 399 : 3999;
  const hint = X('I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000. Huruf kecil di depan huruf besar berarti dikurangi (IV = 4).', 'I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000. A smaller letter before a bigger one is subtracted (IV = 4).');
  if (i === 0) { const n = R(L === 0 ? 1 : L === 1 ? 4 : 14, max); return { q: X(`Prasasti ini bertuliskan angka Romawi. Berapa nilainya?`, `This tablet shows a Roman numeral. What number is it?`), a: n, hint, exp: `${roman(n)} = ${n}`, visual: tabletVis(roman(n)) }; }
  if (i === 1) {
    const n = R(L === 0 ? 2 : L === 1 ? 4 : 19, max); const cand = (L === 0 ? [n, n + 1, n - 1, n + 2, n - 2] : [n, n + 1, n - 1, n + 10, n - 10, n + 5]).filter((v) => v > 0 && v <= 3999);
    const opts = [...new Set(cand.map(roman))].slice(0, 4); const sh = shuffle(opts);
    return { q: X(`Tulisan angka Romawi untuk ${n} adalah …`, `The Roman numeral for ${n} is …`), opts: sh, a: sh.indexOf(roman(n)), hint, exp: `${n} = ${roman(n)}` };
  }
  if (L === 3) { const y = R(1500, 2026); return { q: X('Tahun pembangunan candi ini ditulis dengan angka Romawi. Tahun berapa?', 'The year this temple was built is written in Roman numerals. Which year?'), a: y, hint, exp: `${roman(y)} = ${y}`, visual: tabletVis(roman(y)) }; }
  const a = L === 0 ? R(1, 5) : R(2, L === 1 ? 15 : 60), b = L === 0 ? R(1, 5) : R(2, L === 1 ? 15 : 60);
  return { q: X(`Juru tulis menjumlahkan ${roman(a)} + ${roman(b)}. Berapa hasilnya? (tulis dengan angka biasa)`, `The scribe adds ${roman(a)} + ${roman(b)}. What is the answer? (use normal digits)`), a: a + b, hint: X('Ubah dulu kedua angka Romawi ke angka biasa, lalu jumlahkan.', 'Turn both Roman numerals into normal numbers first, then add.'), exp: `${roman(a)} + ${roman(b)} = ${a} + ${b} = ${a + b}`, visual: tabletVis(`${roman(a)} + ${roman(b)}`) };
}
function talkAmon() { talk([P_('Juru Tulis Amon', X('Penulis prasasti', 'Tablet writer'), '#d9b46a', X('Angka Romawi di prasastiku pudar dan aku lupa cara membacanya! Bantu aku 3 kali, ya.', 'The Roman numerals on my tablets faded and I forgot how to read them! Help me 3 times.'))], [{ label: X('Baca prasasti', 'Read the tablets'), fn: () => keypadPuzzle({ title: X('Angka Romawi', 'Roman Numerals'), rounds: [romanRound(0), romanRound(1), romanRound(2)], whoHtml: who('Juru Tulis Amon', X('Penulis prasasti', 'Tablet writer'), '#d9b46a'), winTitle: X('Prasasti terbaca!', 'Tablets decoded!'), winText: X('Amon bisa menulis sejarah lagi.', 'Amon can write history again.'), onWin: (sv) => setStars('r_roman', sv) }) }, { label: X('Nanti dulu', 'Later') }]); }
function talkLaila() { const mk = () => { const set = readingSet(); return set ? { title: X('Gulungan Kuno', 'Ancient Scroll'), qs: set.qs, reading: set, whoHtml: who('Nenek Laila', X('Penjaga gulungan', 'Scroll keeper'), '#7b62d8'), onWin: (sv) => setStars('r_read', sv), regen: mk } : { title: X('Gulungan Kuno', 'Ancient Scroll'), kind: 'kata', onWin: (sv) => setStars('r_read', sv) }; }; runQuiz(mk()); }
function talkArka() { talk([P_('Profesor Arka', X('Ahli purbakala', 'Archaeologist'), '#d9b46a', X('Prasasti di situs galian ini berisi pengetahuan tentang Indonesia dan dunia. Bantu aku membacanya!', 'The tablets at this dig hold knowledge about Indonesia and the world. Help me read them!'))], [{ label: X('Baca prasasti', 'Read the tablets'), fn: () => runQuiz({ title: X('Prasasti Pengetahuan', 'Knowledge Tablets'), kind: 'sejarah', whoHtml: who('Profesor Arka', X('Ahli purbakala', 'Archaeologist'), '#d9b46a'), onWin: (sv) => setStars('r_trivia', sv) }) }, { label: X('Nanti dulu', 'Later') }]); }
function talkNuri() { talk([P_('Pemandu Nuri', X('Pemandu wisata reruntuhan', 'Ruins tour guide'), '#5aa070', X('Para wisatawan suka main tebak-tebakan "Siapakah aku?". Baca petunjuknya dan tebak jawabannya!', 'Visitors love the "Who am I?" game. Read the clues and guess the answer!'))], [{ label: X('Main tebakan', 'Play the riddles'), fn: () => runQuiz({ title: X('Siapakah Aku?', 'Who Am I?'), kind: 'siapa', whoHtml: who('Pemandu Nuri', X('Pemandu wisata reruntuhan', 'Ruins tour guide'), '#5aa070'), onWin: (sv) => setStars('r_who', sv) }) }, { label: X('Nanti dulu', 'Later') }]); }
// temple geometry
const blockSVG = (w, h, lw, lh) => `<svg viewBox="0 0 220 140" style="width:200px;display:block;margin:4px auto" role="img" aria-label="${esc(X('Denah', 'Plan'))}"><rect x="30" y="20" width="${w}" height="${h}" fill="#e9d3a0" stroke="#5a3a1a" stroke-width="3"/><text x="${30 + w / 2}" y="14" text-anchor="middle" font-size="14" font-weight="800" fill="#5a3a1a">${esc(lw)}</text><text x="${36 + w}" y="${24 + h / 2}" font-size="14" font-weight="800" fill="#5a3a1a">${esc(lh)}</text></svg>`;
const triSVG = (lb, lt) => `<svg viewBox="0 0 220 150" style="width:200px;display:block;margin:4px auto" role="img" aria-label="${esc(X('Segitiga', 'Triangle'))}"><path d="M30 130L110 20L190 130Z" fill="#e2c27e" stroke="#5a3a1a" stroke-width="3"/><path d="M110 20V130" stroke="#5a3a1a" stroke-width="2" stroke-dasharray="5 4"/><text x="110" y="146" text-anchor="middle" font-size="14" font-weight="800" fill="#5a3a1a">${esc(lb)}</text><text x="116" y="86" font-size="14" font-weight="800" fill="#5a3a1a">${esc(lt)}</text></svg>`;
function geoRound(i) {
  const L = S.level;
  if (L === 0) {
    if (i === 0) { const p = R(3, 9), l = R(2, 6); return { q: X(`Halaman kuil berbentuk persegi panjang, panjang ${p} m dan lebar ${l} m. Berapa m jumlah panjang keempat sisinya?`, `The temple yard is a rectangle ${p} m long and ${l} m wide. What is the total length of its four sides?`), a: 2 * (p + l), hint: X('Jumlahkan keempat sisinya: panjang + lebar + panjang + lebar.', 'Add all four sides: length + width + length + width.'), exp: `${p} + ${l} + ${p} + ${l} = ${2 * (p + l)} m`, visual: blockSVG(150, 80, `${p} m`, `${l} m`) }; }
    if (i === 1) { const s = R(2, 6); return { q: X(`Ubin kuil berbentuk persegi dengan sisi ${s} m. Berapa m jumlah panjang keempat sisinya?`, `A temple tile is a square with ${s} m sides. What is the total length of its four sides?`), a: 4 * s, hint: X('Keempat sisi persegi sama panjang. Jumlahkan.', 'All four sides of a square are equal. Add them.'), exp: `${s} + ${s} + ${s} + ${s} = ${4 * s} m`, visual: blockSVG(100, 100, `${s} m`, `${s} m`) }; }
    const a = R(4, 9), b = R(2, a), c = R(1, b); return { q: X(`Tumpukan batu kuil: lapis bawah ${a} balok, lapis tengah ${b} balok, dan lapis atas ${c} balok. Berapa balok seluruhnya?`, `A stack of temple stones: ${a} blocks at the bottom, ${b} in the middle and ${c} on top. How many blocks in all?`), a: a + b + c, hint: X('Jumlahkan ketiga lapis.', 'Add the three layers.'), exp: `${a} + ${b} + ${c} = ${a + b + c}` };
  }
  if (i === 0) {
    if (L === 1) { const p = R(3, 9), l = R(2, 8); return { q: X(`Lantai kuil berbentuk persegi panjang, panjang ${p} m dan lebar ${l} m. Berapa m² luasnya?`, `The temple floor is a rectangle ${p} m long and ${l} m wide. What is its area in m²?`), a: p * l, hint: X('Luas = panjang × lebar.', 'Area = length × width.'), exp: `${p} × ${l} = ${p * l} m²`, visual: blockSVG(150, 90, `${p} m`, `${l} m`) }; }
    const b = R(L === 2 ? 3 : 6, L === 2 ? 12 : 20) * 2, t = R(L === 2 ? 3 : 8, L === 2 ? 12 : 25);
    return { q: X(`Satu sisi piramida berbentuk segitiga dengan alas ${b} m dan tinggi ${t} m. Berapa m² luasnya?`, `One face of the pyramid is a triangle with base ${b} m and height ${t} m. What is its area in m²?`), a: b * t / 2, hint: X('Luas segitiga = alas × tinggi : 2.', 'Triangle area = base × height ÷ 2.'), exp: `${b} × ${t} : 2 = ${b * t / 2} m²`, visual: triSVG(`${b} m`, `${t} m`) };
  }
  if (i === 1) {
    if (L === 1) { const s = R(3, 12); return { q: X(`Halaman kuil berbentuk persegi dengan sisi ${s} m. Berapa m keliling pagarnya?`, `The temple yard is a square with ${s} m sides. How long is the fence around it?`), a: 4 * s, hint: X('Keliling persegi = 4 × sisi.', 'Square perimeter = 4 × side.'), exp: `4 × ${s} = ${4 * s} m`, visual: blockSVG(100, 100, `${s} m`, `${s} m`) }; }
    if (L === 2) { const p = R(8, 30), l = R(4, 20); return { q: X(`Halaman kuil berbentuk persegi panjang ${p} m × ${l} m. Berapa m keliling pagarnya?`, `The temple yard is a ${p} m × ${l} m rectangle. How long is the fence around it?`), a: 2 * (p + l), hint: X('Keliling = 2 × (panjang + lebar).', 'Perimeter = 2 × (length + width).'), exp: `2 × (${p} + ${l}) = ${2 * (p + l)} m`, visual: blockSVG(150, 80, `${p} m`, `${l} m`) }; }
    const p = R(12, 40), l = R(5, 25); return { q: X(`Keliling halaman kuil ${2 * (p + l)} m dan panjangnya ${p} m. Berapa m lebarnya?`, `The temple yard has a perimeter of ${2 * (p + l)} m and is ${p} m long. How wide is it?`), a: l, hint: X('Bagi keliling dengan 2, lalu kurangi panjangnya.', 'Halve the perimeter, then subtract the length.'), exp: `${2 * (p + l)} : 2 − ${p} = ${l} m`, visual: blockSVG(150, 80, `${p} m`, '? m') };
  }
  if (L === 1) { const p = R(2, 5), l = R(2, 4), t = R(2, 3); return { q: X(`Tumpukan batu kuil: satu lapis berisi ${p} × ${l} balok, dan ada ${t} lapis sama besar. Berapa balok seluruhnya?`, `A stack of temple stones: one layer is ${p} × ${l} blocks and there are ${t} equal layers. How many blocks in all?`), a: p * l * t, hint: X('Hitung balok satu lapis, lalu kalikan dengan banyak lapis.', 'Count one layer, then multiply by the number of layers.'), exp: `${p} × ${l} × ${t} = ${p * l * t}` }; }
  if (L === 2) { const p = R(3, 12), l = R(2, 10), t = R(2, 8); return { q: X(`Sebuah batu kuil berbentuk balok ${p} dm × ${l} dm × ${t} dm. Berapa dm³ volumenya?`, `A temple stone is a ${p} dm × ${l} dm × ${t} dm cuboid. What is its volume in dm³?`), a: p * l * t, hint: X('Volume balok = panjang × lebar × tinggi.', 'Cuboid volume = length × width × height.'), exp: `${p} × ${l} × ${t} = ${p * l * t} dm³` }; }
  const n = R(3, 6); const tot = n * (n + 1) * (2 * n + 1) / 6;
  return { q: X(`Piramida bertingkat: lapis paling atas 1 balok, di bawahnya 2 × 2 balok, lalu 3 × 3, terus sampai lapis bawah ${n} × ${n}. Berapa balok seluruhnya?`, `A step pyramid: the top layer is 1 block, then 2 × 2, then 3 × 3, down to a bottom layer of ${n} × ${n}. How many blocks in all?`), a: tot, hint: X('Jumlahkan bilangan kuadrat: 1 + 4 + 9 + …', 'Add the square numbers: 1 + 4 + 9 + …'), exp: `${Array.from({ length: n }, (_, k) => (k + 1) ** 2).join(' + ')} = ${tot}` };
}
function talkSena() { talk([P_('Arsitek Sena', X('Pembangun kuil', 'Temple builder'), '#3f8fd8', X('Kuil ini harus diperbaiki, tapi aku lupa cara menghitung luas, keliling, dan isi batu! Bantu aku, ya.', 'This temple needs repairs, but I forgot how to work out area, perimeter and stone counts! Please help.'))], [{ label: X('Bangun kuil', 'Build the temple'), fn: () => keypadPuzzle({ title: X('Bangun Kuil', 'Build the Temple'), rounds: [geoRound(0), geoRound(1), geoRound(2)], whoHtml: who('Arsitek Sena', X('Pembangun kuil', 'Temple builder'), '#3f8fd8'), winTitle: X('Kuil berdiri kokoh!', 'The temple stands strong!'), winText: X('Sena bisa memperbaiki kuil lagi.', 'Sena can repair the temple again.'), onWin: (sv) => setStars('r_geo', sv) }) }, { label: X('Nanti dulu', 'Later') }]); }
function talkTombDoor() {
  const D = [X('Pintu Makam', 'Tomb Door'), X('Makam raja kuno', 'Ancient royal tomb'), '#d9b46a'];
  if (F5().door) return talk([P_(...D, X(`Makam sudah terbuka. ${starStr(W5().stars.r_code || 0)}`, `The tomb is open. ${starStr(W5().stars.r_code || 0)}`))], (W5().stars.r_code || 0) < 3 ? [{ label: X('Pecahkan kode lagi', 'Crack codes again'), fn: runTombDoor }, { label: X('Tidak', 'No') }] : null);
  talk([P_(...D, X('Pintu batu ini dikunci tiga kode pola angka. Pecahkan untuk membuka makam raja!', 'This stone door is locked by three number-pattern codes. Crack them to open the royal tomb!'))], [{ label: X('Pecahkan kode', 'Crack the code'), fn: runTombDoor }, { label: X('Nanti dulu', 'Later') }]);
}
function runTombDoor() { keypadPuzzle({ title: X('Pintu Makam', 'Tomb Door'), rounds: [seqRound(), seqRound(), seqRound()], whoHtml: who(X('Pintu Makam', 'Tomb Door'), X('Makam raja kuno', 'Ancient royal tomb'), '#d9b46a'), winTitle: X('Pintu batu bergeser!', 'The stone door slides open!'), winText: X('Masuklah ke makam di utara.', 'Enter the tomb to the north.'), onWin: (sv) => { F5().door = true; setStars('r_code', sv); }, after: () => { flash(); toast(X('Makam terbuka!', 'Tomb opened!')); } }); }
function talkSphinx() {
  const Sx = ['Sphinx Bayangan', X('Penjaga teka-teki', 'Keeper of riddles'), '#d9b46a'];
  if (stars5Total() < BOSS_STARS) return talk([P_(...Sx, X(`Hanya yang berilmu boleh lewat. Kembali dengan ${BOSS_STARS} bintang (sekarang ${stars5Total()}).`, `Only the wise may pass. Return with ${BOSS_STARS} stars (now ${stars5Total()}).`))]);
  talk([P_(...Sx, X('Jawab teka-tekiku, petualang. Jika kau menang, Kristal Sejarah dan hadiahku menjadi milikmu!', 'Answer my riddles, hero. Win, and the History Crystal and my treasure are yours!'))], [{ label: X('Mulai duel', 'Start duel'), fn: () => startDuel('r_boss') }, { label: X('Nanti dulu', 'Later') }]);
}
function rewardHTML5() { return `<div class="fb good"><b>${esc(X('Hadiah akhir pulau', 'Island reward'))}</b>${esc(X('Kristal Sejarah · +200 koin · Lencana Penjaga Sejarah · Mahkota Matahari (topi khusus, tidak dijual di toko)', 'History Crystal · +200 coins · History Keeper badge · Sun Crown (special hat, not sold in the shop)'))}</div>`; }
function bossWin5() {
  sfx('crystal');
  refreshWorld(); updateHUD(); flash();
  talk([
    P_('Sphinx Bayangan', X('Penjaga teka-teki', 'Keeper of riddles'), '#d9b46a', X('Semua teka-tekiku terjawab… Kabut di kepalaku hilang. Ambillah Kristal Sejarah, dan Mahkota Matahari ini sebagai hadiah.', 'Every riddle answered… The fog in my head is gone. Take the History Crystal, and this Sun Crown as your reward.')),
    P_('Lord Nebula', X('Si Kabut Lupa', 'The Fog of Forgetting'), '#5a3f8a', X('Grr… Di Future City, mesin-mesinku akan membuat semua orang lupa!', 'Grr… In Future City my machines will make everyone forget!')),
    P_(...NEFA(), X('Prasasti kami bersinar lagi! Lima kristal sudah pulang. Ini hadiahmu:', 'Our tablets shine again! Five crystals are home. Here is your reward:'), sumHTML5() + rewardHTML5())
  ], [{ label: X('Pakai Mahkota Matahari', 'Wear the Sun Crown'), fn: () => { S.hat = 'sun'; save(); makePlayer(); toast(X('Mahkota Matahari terpasang!', 'Sun Crown on!')); } }, { label: X('Nanti saja', 'Maybe later') }]);
}
function sumHTML5() { return `<div class="sumgrid"><div><b>${stars5Total()}/39</b>${esc(X('bintang', 'stars'))}</div><div><b>${S.coins}</b>${esc(X('koin', 'coins'))}</div><div><b>${S.crystals}/7</b>${esc(X('kristal', 'crystals'))}</div></div>`; }
function talkRafi() {
  const A = ['Penjaga Pasir Rafi', X('Penjaga pasir hisap', 'Quicksand keeper'), '#c0563a'];
  if (F5().path) return talk([P_(...A, X('Batu pasir sudah aman. Main lagi untuk bintang?', 'The sand stones are safe now. Play again for stars?'))], [{ label: X('Main lagi', 'Play again'), fn: startPath5 }, { label: X('Tidak', 'No') }]);
  startPath5();
}
function startPath5() {
  const L = S.level; let rule;
  if (L === 0) { const good = [], bad = []; for (let i = 10; i <= 100; i++) (i % 10 === 0 ? good : bad).push(i); rule = { name: X('kelipatan 10', 'multiples of 10'), gen: () => pick(good), bad: () => pick(bad) }; }
  else if (L === 1) { const good = [], bad = []; for (let i = 5; i <= 60; i++) (i % 5 === 0 ? good : bad).push(i); rule = { name: X('kelipatan 5', 'multiples of 5'), gen: () => pick(good), bad: () => pick(bad) }; }
  else if (L === 2) { const isP = (n) => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; }; const good = [], bad = []; for (let i = 2; i <= 50; i++) (isP(i) ? good : bad).push(i); rule = { name: X('bilangan prima', 'prime numbers'), gen: () => pick(good), bad: () => pick(bad) }; }
  else { const good = [], bad = []; for (let i = 1; i <= 150; i++) (Number.isInteger(Math.sqrt(i)) ? good : bad).push(i); rule = { name: X('bilangan kuadrat', 'square numbers'), gen: () => pick(good), bad: () => pick(bad) }; }
  let r = R(0, 2); const good = new Set();
  for (let c = 0; c < 6; c++) { good.add(c * 3 + r); r = Math.max(0, Math.min(2, r + pick([-1, 0, 1]))); }
  path5Run = { rule, mistakes: 0 };
  stones5.forEach((st, i) => { st.bad = !good.has(i); st.on = true; st.sunk = false; st.mesh.position.y = 0; st.val = st.bad ? rule.bad() : rule.gen(); if (st.label) st.mesh.remove(st.label); st.label = sprite(String(st.val), '#ffffff', '#14324a', 0.9); st.label.position.set(0, 1.1, 0); st.mesh.add(st.label); });
  Object.assign(P, { x: 5, z: RZ, y: 0, vy: 0, rot: Math.PI / 2 }); P.safe = { x: 5, z: RZ };
  talk([P_('Penjaga Pasir Rafi', X('Penjaga pasir hisap', 'Quicksand keeper'), '#c0563a', X(`Pasir hisap ini hanya bisa diseberangi lewat batu bertuliskan ${rule.name}. Batu yang salah tenggelam dan kamu kembali ke tepi. Sampai ke sisi timur untuk menang!`, `Cross the quicksand only on stones showing ${rule.name}. Wrong stones sink and you return to the edge. Reach the east side to win!`))]);
}
function checkPath5() {
  if (!path5Run) return;
  if (P.ground && P.plat && P.plat.stone && stones5.includes(P.plat) && P.plat.bad && !P.plat.sunk) {
    const st = P.plat; st.sunk = true; st.on = false; anims.push({ t: 0, d: 0.5, f: (q) => { st.mesh.position.y = -0.6 * q; } });
    sfx('wrong'); path5Run.mistakes++; S.mastery.hitung[1]++; combo = shieldOn ? combo : 0; P.safe = { x: 5, z: RZ }; quietSplash = true;
    toast(X(`${st.val} bukan ${path5Run.rule.name}. Kembali ke tepi!`, `${st.val} is not one of the ${path5Run.rule.name}. Back to the edge!`));
  }
  if (P.x > 14.4 && Math.abs(P.z - RZ) < 3 && P.ground) {
    const sv = path5Run.mistakes === 0 ? 3 : path5Run.mistakes <= 2 ? 2 : 1; const nm2 = path5Run.rule.name; path5Run = null;
    F5().path = true; setStars('r_path', sv); gain(25, 30); S.mastery.hitung[0]++; S.mastery.hitung[1]++; dailyHit('puzzle'); refreshWorld(); updateHUD(); flash();
    talk([P_('Penjaga Pasir Rafi', X('Penjaga pasir hisap', 'Quicksand keeper'), '#c0563a', X(`Hebat! Kamu menyeberang lewat ${nm2}. ${starStr(sv)}\nSelamat datang di Lembah Raja!`, `Great! You crossed on ${nm2}. ${starStr(sv)}\nWelcome to the Valley of Kings!`))]);
  }
}


/* ================= World 6: Future City (v0.8.0) ================= */
const NZ = -600; const FC = {}; const stones6 = []; let path6Run = null;
function glassTower(x, z, w, d, h, c, glow) {
  const g = grp(x, 0, z); occl.push(g);
  box(g, 0, h / 2, 0, w, h, d, c); box(g, 0, h + 0.2, 0, w + 0.3, 0.4, d + 0.3, 0xf2f5fa);
  for (let y = 1.2; y < h - 0.4; y += 1.3) { box(g, 0, y, d / 2 + 0.02, w * 0.8, 0.35, 0.04, glow, false, { emissive: glow, emissiveIntensity: 0.6 }, true); box(g, w / 2 + 0.02, y, 0, 0.04, 0.35, d * 0.8, glow, false, { emissive: glow, emissiveIntensity: 0.6 }, true); }
  solid(x - w / 2, x + w / 2, z - d / 2, z + d / 2); return g;
}
function cityHouse(x, z, c) { const g = grp(x, 0, z); occl.push(g); box(g, 0, 1.5, 0, 5, 3, 4, 0xf2f5fa); box(g, 0, 3.15, 0, 5.3, 0.3, 4.3, c); box(g, 1.2, 3.6, 0.4, 2, 0.6, 2, 0xdfe6f0); box(g, 0, 1.05, -2.02, 1.2, 2.1, 0.06, 0x3a4a6a, false); for (const xx of [-1.6, 1.6]) box(g, xx, 1.9, -2.02, 0.9, 0.7, 0.05, 0x7fd8f0, false, { emissive: 0x4fc3f7, emissiveIntensity: 0.5 }, true); box(g, -1.6, 3.6, 1, 1.4, 0.08, 1, 0x2c3e66, false); solid(x - 2.5, x + 2.5, z - 2, z + 2); }
function holoTree(x, z, s = 1) { const g = grp(x, 0, z); occl.push(g); g.scale.setScalar(s); box(g, 0, 1.4, 0, 0.4, 2.8, 0.4, 0xc9d3e2); box(g, 0, 3.3, 0, 2.2, 1.6, 2.2, 0x7de0b0, false, { emissive: 0x3fbf86, emissiveIntensity: 0.35, transparent: true, opacity: 0.85 }, true); box(g, 0, 4.4, 0, 1.3, 0.8, 1.3, 0x9ff0c8, false, { emissive: 0x3fbf86, emissiveIntensity: 0.4, transparent: true, opacity: 0.85 }, true); circ(x, z, 0.5 * s); }
function lightPylon(x, z, h = 4.5) { const g = grp(x, 0, z); occl.push(g); box(g, 0, 0.25, 0, 1.2, 0.5, 1.2, 0xc9d3e2); box(g, 0, 0.5 + h / 2, 0, 0.5, h, 0.5, 0xf2f5fa); box(g, 0, h + 0.8, 0, 0.7, 0.7, 0.7, 0x7fd8f0, false, { emissive: 0x4fc3f7, emissiveIntensity: 0.8 }, true); for (let i = 0; i < 4; i++) box(g, 0, 1.2 + i * 0.9, 0.26, 0.3, 0.1, 0.02, 0x7b4fd6, false, { emissive: 0x7b4fd6, emissiveIntensity: 0.6 }, true); circ(x, z, 0.65); }
function roboBit() { const g = new THREE.Group(); box(g, 0, 0.3, 0, 0.5, 0.5, 0.5, 0xc9d3e2); box(g, 0, 0.32, 0.26, 0.34, 0.2, 0.02, 0x7fd8f0, false, { emissive: 0x4fc3f7, emissiveIntensity: 0.8 }, true); box(g, 0, 0.7, 0, 0.06, 0.3, 0.06, 0x7b4fd6); box(g, 0, 0.88, 0, 0.14, 0.14, 0.14, 0xff6a9a, false, { emissive: 0xff4a7a, emissiveIntensity: 0.6 }, true); return g; }
function exprSprite(text) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 128; const g = c.getContext('2d');
  g.fillStyle = '#14324a'; g.beginPath(); if (g.roundRect) g.roundRect(4, 8, 248, 112, 34); else g.rect(4, 8, 248, 112); g.fill();
  g.fillStyle = '#ffffff'; g.beginPath(); if (g.roundRect) g.roundRect(12, 16, 232, 96, 28); else g.rect(12, 16, 232, 96); g.fill();
  let fs = 64; g.font = `900 ${fs}px system-ui, -apple-system, sans-serif`; while (g.measureText(text).width > 216 && fs > 30) { fs -= 4; g.font = `900 ${fs}px system-ui, -apple-system, sans-serif`; }
  g.fillStyle = '#14324a'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 128, 68);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthTest: false })); sp.scale.set(1.75, 0.88, 1); sp.renderOrder = 5; return sp;
}
function buildCity() {
  area(-28, 28, NZ - 24, NZ + 24, 'city'); area(-3, 3, NZ + 24, NZ + 31, 'dock6');
  box(scene, 0, -1.4, NZ, 56, 2.6, 48, 0x7a8aa8); box(scene, 0, -0.15, NZ, 56, 0.3, 48, 0xdfe6f0);
  box(scene, 21, 0.0, NZ, 14, 0.06, 48, 0xc9d6ec, false); for (let i = 0; i < 10; i++) box(scene, 15 + rnd() * 12, 0.05, NZ - 22 + rnd() * 44, 0.6, 0.05, 0.6, 0x7fd8f0, false, { emissive: 0x4fc3f7, emissiveIntensity: 0.6 }, true);
  // holo plaza
  FC.plaza = box(scene, -8, 0.02, NZ + 2, 10, 0.05, 8, 0x9fd8f5, false, { roughness: 0.15, metalness: 0.2, emissive: 0x4fc3f7, emissiveIntensity: 0.25 }, true); box(scene, -8, 0.01, NZ + 2, 11, 0.04, 9, 0xf2f5fa, false);
  FC.holo = grp(-8, 0, NZ + 2); box(FC.holo, 0, 0.3, 0, 1.6, 0.6, 1.6, 0xc9d3e2); gem(FC.holo, 0, 2.2, 0, 0.6, 0x7fd8f0); FC.holoGem = FC.holo.children[FC.holo.children.length - 1]; circ(-8, NZ + 2, 1);
  for (let i = 0; i < 12; i++) box(scene, 0, 0.05, NZ + 24.5 + i * 0.55, 6, 0.18, 0.5, i % 2 ? 0xc9d3e2 : 0xb3c0d4);
  FC.ship = shipModel(0, NZ + 35, 0);
  path(-4, NZ + 18, 3.2, 12, 0xbfe0f5); path(-10, NZ + 10, 24, 3.2, 0xbfe0f5); path(-10, NZ - 2, 3.2, 22, 0xbfe0f5); path(-2, NZ - 12, 18, 3.2, 0xbfe0f5);
  // energy canal with maglev panels
  waters.push({ x0: 6, x1: 14, z0: NZ - 24, z1: NZ + 24, energy: true }); FC.canal = box(scene, 10, 0.02, NZ, 8, 0.1, 48, 0x4fc3f7, false, { roughness: 0.2, emissive: 0x2a9fd8, emissiveIntensity: 0.45 }, true);
  FC.pulses = []; for (let i = 0; i < 8; i++) FC.pulses.push(box(scene, 7 + (i % 4) * 2, 0.1, NZ - 22 + i * 6, 0.25, 0.04, 1.4, 0xffffff, false, { emissive: 0xbfe9ff, emissiveIntensity: 1 }, true));
  const cols = [7.0, 9.0, 11.0, 13.0], rowsZ = [NZ - 2, NZ, NZ + 2];
  cols.forEach((x, c) => rowsZ.forEach((z, r) => { const pl = plat(x, z, 1.8, 1.8, 0.35, 0xf2f5fa, 0x7a8aa8, { stone: true, r, c, bad: false, sunk: false }); pl.on = false; pl.mesh.position.y = -0.45; stones6.push(pl); }));
  // observatory (NW)
  const ob = grp(-18, 0, NZ - 18); occl.push(ob);
  box(ob, 0, 1.5, 0, 18, 3, 11, 0xdfe6f0); box(ob, 0, 3.2, 0, 14, 0.4, 9, 0x7b4fd6); box(ob, 0, 5.2, 0, 8, 3.6, 7, 0xf2f5fa); box(ob, 0, 7.4, 0, 6, 0.9, 5, 0xe8eef6); box(ob, 0, 8.2, 0, 4, 0.8, 3.4, 0xdfe6f0);
  const scope = box(ob, 1.5, 8.6, 1, 0.8, 0.8, 3.2, 0x3a4a6a); scope.rotation.x = -0.5;
  for (let i = 0; i < 5; i++) box(ob, -6 + i * 3, 1.8, 5.52, 1.8, 1, 0.05, 0x7fd8f0, false, { emissive: 0x4fc3f7, emissiveIntensity: 0.5 }, true);
  box(ob, 0, 1.2, 5.52, 2.2, 2.4, 0.08, 0x3a4a6a, false);
  solid(-28, -8, NZ - 24, NZ - 12);
  for (const z of [NZ - 4, NZ - 10]) { box(scene, -22, 1.6, z, 0.5, 3.2, 0.5, 0xc9d3e2); box(scene, -22, 3.4, z, 1.6, 0.12, 1.6, 0x7b4fd6); box(scene, -22, 3.7, z, 0.3, 0.3, 0.3, 0xff6a9a, false, { emissive: 0xff4a7a, emissiveIntensity: 0.8 }, true); circ(-22, z, 0.5); }
  // science district towers (NE)
  glassTower(18, NZ - 13, 6, 6, 12, 0x9fb6d8, 0x7fd8f0); glassTower(24.5, NZ - 15, 5, 7, 16, 0x7a93bd, 0xffd36b); glassTower(21, NZ - 8.5, 13, 2.2, 4, 0xc9d6ec, 0x7b4fd6);
  plat(26, NZ - 2, 3, 3, 3, 0xf2f5fa, 0x7a93bd); plat(23.2, NZ + 0.2, 1.6, 1.6, 1, 0xdfe6f0, 0x9fb6d8); plat(23.2, NZ - 2.2, 1.6, 1.6, 2, 0xdfe6f0, 0x9fb6d8);
  box(scene, 26, 3.05, NZ - 2, 2.6, 0.04, 2.6, 0x7fd8f0, false, { emissive: 0x4fc3f7, emissiveIntensity: 0.5 }, true);
  // secret lab behind the north door
  areas.push(FC.room = { x0: -6, x1: 6, z0: NZ - 34, z1: NZ - 23.6, tag: 'lab', on: false });
  box(scene, 0, -0.25, NZ - 29, 12, 0.5, 11, 0xc9d3e2); for (const [x, z, w, d] of [[0, NZ - 34.3, 12.6, 0.6], [-6.3, NZ - 29, 0.6, 11], [6.3, NZ - 29, 0.6, 11]]) box(scene, x, 1.4, z, w, 2.8, d, 0x9fb6d8);
  for (let i = 0; i < 5; i++) box(scene, -4 + i * 2, 1.6, NZ - 33.95, 1.2, 0.8, 0.04, 0x7fd8f0, false, { emissive: 0x4fc3f7, emissiveIntensity: 0.6 }, true);
  for (const x of [-4, 4]) { box(scene, x, 0.5, NZ - 27, 2, 1, 1, 0xf2f5fa); box(scene, x, 1.2, NZ - 27, 0.4, 0.4, 0.4, 0x7de0b0, false, { emissive: 0x3fbf86, emissiveIntensity: 0.8 }, true); }
  FC.door = box(scene, 0, 1.5, NZ - 23.7, 3, 3, 0.4, 0x3a4a6a, true, { emissive: 0x4fc3f7, emissiveIntensity: 0.3 }, true); for (const x of [-2, 2]) box(scene, x, 1.8, NZ - 23.7, 0.8, 3.6, 0.8, 0xdfe6f0);
  box(scene, 0, 3.75, NZ - 23.7, 5, 0.5, 1, 0x7b4fd6);
  FC.lamps = []; for (let i = 0; i < 3; i++) FC.lamps.push(box(scene, -1 + i, 3.2, NZ - 23.45, 0.5, 0.3, 0.1, 0xff6a6a, false, { emissive: 0xff4a4a, emissiveIntensity: 0.8 }, true));
  for (let i = 0; i < 6; i++) gem(scene, -4 + rnd() * 8, 0.6, NZ - 32 + rnd() * 6, 0.45, 0x7fd8f0);
  // homes, charging kiosk, drone hub, robot pavilion
  cityHouse(-16, NZ + 17, 0x7b4fd6); cityHouse(-24, NZ + 8, 0x4f86e8); cityHouse(-2, NZ + 22.5, 0x3fbf86);
  const st = grp(-14, 0, NZ + 13.4); box(st, 0, 0.5, 0, 3.4, 1, 1.4, 0xc9d3e2); for (const x of [-1.6, 1.6]) box(st, x, 1.5, 0.6, 0.14, 3, 0.14, 0x9fb6d8); box(st, 0, 3, 0.4, 3.8, 0.2, 2, 0x7b4fd6); for (const [x, c] of [[-1, 0xffd36b], [0, 0x7de0b0], [1, 0xff6a9a]]) { box(st, x, 1.25, 0, 0.4, 0.5, 0.3, 0x3a4a6a); box(st, x, 1.55, 0, 0.25, 0.1, 0.2, c, false, { emissive: c, emissiveIntensity: 0.7 }, true); } solid(-15.8, -12.2, NZ + 12.6, NZ + 14.2);
  const hub = grp(-21, 0, NZ + 1); occl.push(hub); box(hub, 0, 1.2, 0, 3, 2.4, 3, 0xf2f5fa); box(hub, 0, 2.5, 0, 3.4, 0.2, 3.4, 0x4f86e8); box(hub, 0, 2.62, 0, 2, 0.06, 2, 0xffd36b, false, { emissive: 0xffb020, emissiveIntensity: 0.5 }, true); box(hub, 0, 0.6, -1.55, 1.2, 1.2, 0.1, 0x3a4a6a, false); solid(-22.5, -19.5, NZ - 0.5, NZ + 2.5);
  const pav = grp(-6, 0, NZ + 5); occl.push(pav); box(pav, 0, 0.4, 0, 6, 0.8, 4, 0xdfe6f0); for (const [x, z] of [[-2.8, -1.8], [2.8, -1.8], [-2.8, 1.8], [2.8, 1.8]]) box(pav, x, 1.8, z, 0.3, 2.8, 0.3, 0xf2f5fa); box(pav, 0, 3.3, 0, 6.4, 0.25, 4.4, 0x7b4fd6); box(pav, 0, 1.1, 0, 2, 0.6, 1, 0x3a4a6a); box(pav, 0, 1.45, 0, 1.6, 0.06, 0.7, 0x7fd8f0, false, { emissive: 0x4fc3f7, emissiveIntensity: 0.6 }, true); solid(-9, -3, NZ + 3, NZ + 7);
  [[-26, NZ + 22, 1], [-20, NZ + 23, 0.9], [-27, NZ - 2, 0.9], [-26, NZ + 14, 0.85], [4, NZ + 14, 0.8], [-12, NZ - 8, 0.9], [2, NZ - 6, 0.85], [-14, NZ + 6.5, 0.8], [-2, NZ + 6.5, 0.75]].forEach((q) => holoTree(...q));
  lightPylon(-4, NZ - 18); lightPylon(3, NZ - 20); lightPylon(17, NZ + 10, 4); lightPylon(25, NZ + 22, 4);
  // flying cars circling high above
  FC.cars = []; for (let i = 0; i < 4; i++) { const c = grp(0, 9 + i * 1.5, NZ); box(c, 0, 0, 0, 1.6, 0.5, 0.8, [0xff6a9a, 0xffd36b, 0x7de0b0, 0x4f86e8][i], false); box(c, 0, 0.35, 0, 0.8, 0.3, 0.7, 0xbfe9ff, false, { emissive: 0x4fc3f7, emissiveIntensity: 0.4 }, true); FC.cars.push({ c, r: 14 + i * 4, sp: 0.25 + i * 0.07, o: i * 1.7 }); }
  // NPCs
  const npc = (id, x, z, spec, kind, rot = 0) => { const g = character(spec, kind); g.position.set(x, 0, z); g.rotation.y = rot; scene.add(g); circ(x, z, 0.6); NPC[id] = g; return g; };
  npc('nova', -4, NZ + 18.5, { skin: 0xe6b287, hair: 0x2b2429, shirt: 0x7b4fd6, pants: 0x30364a, acc: 0, hat: '' }, '', 0);
  npc('pixel', -9, NZ + 21, { skin: 0xf1c9a5, hair: 0x5a3a28, shirt: 0x3fbf86, pants: 0x4f86e8, acc: 0, hat: '' }, '', -0.3); NPC.pixel.scale.setScalar(0.8);
  npc('volta', -14, NZ + 11.6, { skin: 0xc98d64, hair: 0xeeeeee, shirt: 0xffd36b, pants: 0x3d4f6b, acc: 0, hat: '' }, 'elder', 0);
  npc('dara', -21, NZ - 1.2, { skin: 0xa86b4c, hair: 0x2b2429, shirt: 0x4f86e8, pants: 0x30364a, acc: 0, hat: '' }, '', 0.2);
  npc('mira', -22, NZ - 6.5, { skin: 0xf1c9a5, hair: 0x8a5a34, shirt: 0xff6a9a, pants: 0x6a5a8a, acc: 0, hat: '' }, '', 0.3);
  npc('kai', -6, NZ + 8, { skin: 0xe9b991, hair: 0x14141c, shirt: 0x30364a, pants: 0x4f86e8, acc: 0, hat: '' }, '', 0);
  npc('ion', 3, NZ + 10, { skin: 0xd9a07a, hair: 0x5a3a28, shirt: 0xffffff, pants: 0x5a4a3a, acc: 0, hat: '' }, 'apron', -0.3);
  npc('orion', -14, NZ - 3, { skin: 0xb5794f, hair: 0xeeeeee, shirt: 0x2c3e66, pants: 0x30364a, acc: 0, hat: '' }, 'elder', 0.2);
  npc('jago', 4, NZ + 2.5, { skin: 0xc98d64, hair: 0x2b2429, shirt: 0x3fbf86, pants: 0x3a3038, acc: 0, hat: '' }, '', -0.5);
  const bolt = new THREE.Group(); box(bolt, 0, 0.9, 0, 1.1, 1.2, 0.9, 0xc9d3e2); box(bolt, 0, 1.9, 0, 0.9, 0.7, 0.8, 0xdfe6f0); box(bolt, 0, 1.95, 0.41, 0.7, 0.3, 0.02, 0x7fd8f0, false, { emissive: 0x4fc3f7, emissiveIntensity: 0.8 }, true); box(bolt, 0, 2.5, 0, 0.08, 0.4, 0.08, 0x7b4fd6); box(bolt, 0, 2.75, 0, 0.18, 0.18, 0.18, 0xffd36b, false, { emissive: 0xffb020, emissiveIntensity: 0.8 }, true); box(bolt, 0, 0.2, 0, 0.9, 0.4, 0.7, 0x3a4a6a); bolt.position.set(-20, 0, NZ + 20); bolt.rotation.y = 0.2; scene.add(bolt); circ(-20, NZ + 20, 0.6); NPC.bolt = bolt;
  const mon = (id, kind, x, z, rot = 0, sc = 1) => { const g = monsterModel(kind); g.position.set(x, 0, z); g.rotation.y = rot; g.scale.setScalar(sc); scene.add(g); NPC[id] = g; circ(x, z, kind === 'omega' ? 2.4 : 1.2); return g; };
  mon('n_m1', 'drone', -1, NZ - 1, 0.4); mon('n_m2', 'sweeper', -17, NZ - 9, 0.2); mon('n_m3', 'mecha', 19, NZ + 4, -0.3); mon('n_boss', 'omega', 0, NZ - 16, 0);
  const chest = (x, z, y = 0, secret = false) => { const g = grp(x, y, z); if (!secret) box(g, 0, 0.1, 0, 2.4, 0.2, 2.0, 0xc9d3e2); box(g, 0, 0.62, 0, 1.6, 0.8, 1.05, secret ? 0x5a4a8a : 0x4f86e8); const lid = grp(0, 1.02, -0.52, g); box(lid, 0, 0.12, 0.52, 1.66, 0.28, 1.1, secret ? 0x7a68b8 : 0x7fb0ff); for (const xx of [-0.6, 0.6]) box(g, xx, 0.64, 0.54, 0.16, 0.86, 0.08, 0xdfe6f0); box(g, 0, 0.8, 0.56, 0.26, 0.3, 0.1, 0x7fd8f0, false, { emissive: 0x4fc3f7, emissiveIntensity: 0.6 }, true); g.userData.lid = lid; if (!y) circ(x, z, 0.9); return g; };
  NPC.n_c1 = chest(-26, NZ + 4); NPC.n_c2 = chest(23, NZ + 15); NPC.n_x1 = chest(26, NZ - 2, 3, true); NPC.n_x2 = chest(3.5, NZ - 31, 0, true);
  FC.bits = [[-26, NZ + 23.5], [-26.5, NZ - 6], [4.5, NZ - 22], [-12, NZ + 23.5], [-1, NZ + 7.5]].map(([x, z], k) => { const g = roboBit(); g.position.set(x, 0, z); g.rotation.y = rnd() * 6; scene.add(g); return { k, g, x, z }; });
}
function defineTargets6() {
  const st = (id) => !W6().stars[id];
  const T6 = (o) => { o.w = 6; return T(o); };
  T6({ id: 'n_nova', x: -4, z: NZ + 18.5, mark: () => !F6().intro, label: () => X('Wali Kota Nova · bicara', 'Mayor Nova · talk'), act: talkNova });
  T6({ id: 'n_pixel', x: -9, z: NZ + 21, mark: () => F6().intro && (F6().bitQ === 0 || (F6().bitQ === 1 && F6().bits.length === 5)), label: () => X('Pixel · bicara', 'Pixel · talk'), act: talkPixel });
  T6({ id: 'n_shop', x: -20, z: NZ + 20, label: () => X('Robot Bolt · Toko', 'Bolt the Robot · Shop'), act: openShop });
  T6({ id: 'n_ship', x: 0, z: NZ + 28.5, r: 3.4, label: () => X('Kapal · berlayar', 'Ship · sail'), act: () => shipMenu(6) });
  T6({ id: 'n_c1', x: -26, z: NZ + 4, num: 1, mark: () => st('n_c1'), label: () => X('Peti Harta · 5 soal', 'Treasure Chest · 5 questions'), act: () => chestStage('n_c1') });
  T6({ id: 'n_volt', x: -14, z: NZ + 11.6, num: 2, mark: () => st('n_volt'), label: () => X('Profesor Volta · Rangkai Listrik', 'Professor Volta · Power Circuit'), act: talkVolta });
  T6({ id: 'n_code', x: -6, z: NZ + 8, num: 3, mark: () => st('n_code'), label: () => X('Insinyur Kai · Kode Robot', 'Engineer Kai · Robot Code'), act: talkKai });
  T6({ id: 'n_lab', x: 3, z: NZ + 10, num: 4, mark: () => st('n_lab'), label: () => X('Dr. Ion · Lab Sains', 'Dr. Ion · Science Lab'), act: talkIon });
  T6({ id: 'n_m1', x: -1, z: NZ - 1, num: 5, r: 3, mark: () => !F6().monsters.n_m1, avail: () => !F6().monsters.n_m1, label: () => X('Drone Kabut · duel', 'Fog Drone · duel'), act: () => startDuel('n_m1') });
  T6({ id: 'n_drone', x: -21, z: NZ - 1.2, num: 6, mark: () => st('n_drone'), label: () => X('Pilot Dara · Antar Drone', 'Pilot Dara · Drone Delivery'), act: talkDara });
  T6({ id: 'n_orion', x: -14, z: NZ - 3, num: 7, mark: () => st('n_orion'), label: () => X('Profesor Orion · Observatorium', 'Professor Orion · Observatory'), act: talkOrion });
  T6({ id: 'n_graph', x: -22, z: NZ - 6.5, num: 8, mark: () => st('n_graph'), label: () => X('Analis Mira · Grafik Kota', 'Analyst Mira · City Charts'), act: talkMira });
  T6({ id: 'n_m2', x: -17, z: NZ - 9, num: 9, r: 3, mark: () => !F6().monsters.n_m2, avail: () => !F6().monsters.n_m2, label: () => X('Robot Penyapu Kabut · duel', 'Fog Sweeper Bot · duel'), act: () => startDuel('n_m2') });
  T6({ id: 'n_path', x: 4, z: NZ + 2.5, num: 10, mark: () => !F6().path, label: () => X('Masinis Jago · Jalur Maglev', 'Driver Jago · Maglev Track'), act: talkJago });
  T6({ id: 'n_m3', x: 19, z: NZ + 4, num: 11, r: 3.2, mark: () => !F6().monsters.n_m3, avail: () => !F6().monsters.n_m3, label: () => X('Mecha Kabut · duel', 'Fog Mecha · duel'), act: () => startDuel('n_m3') });
  T6({ id: 'n_c2', x: 23, z: NZ + 15, num: 12, mark: () => st('n_c2'), label: () => X('Peti Harta · 5 soal', 'Treasure Chest · 5 questions'), act: () => chestStage('n_c2') });
  T6({ id: 'n_door', x: 0, z: NZ - 22, num: 13, r: 3, mark: () => !F6().door, label: () => X('Pintu Lab · Sandi Lampu', 'Lab Door · Light Code'), act: talkLabDoor });
  T6({ id: 'n_x1', x: 26, z: NZ - 2, y: 3, mark: () => !F6().secrets.includes('n_x1'), avail: () => !F6().secrets.includes('n_x1'), label: () => X('Peti Rahasia', 'Secret Chest'), act: () => secretChest('n_x1') });
  T6({ id: 'n_x2', x: 3.5, z: NZ - 31, mark: () => !F6().secrets.includes('n_x2'), avail: () => !F6().secrets.includes('n_x2'), label: () => X('Peti Rahasia', 'Secret Chest'), act: () => secretChest('n_x2') });
  T6({ id: 'n_boss', x: 0, z: NZ - 16, r: 4.6, mark: () => !F6().boss && stars6Total() >= BOSS_STARS, avail: () => !F6().boss, label: () => X('Robo Omega · bos', 'Robo Omega · boss'), act: talkOmega });
  targets.filter((t) => t.w === 6 && t.mark).forEach(addMarker);
}
function objective6() {
  const f = F6();
  if (!f.intro) return [X('Temui Wali Kota Nova', 'Meet Mayor Nova'), X('Ia menunggu di alun-alun dekat dermaga.', 'She waits at the square by the dock.')];
  if (f.boss) return [X('Kristal Sains kembali!', 'Science Crystal restored!'), (S.hat === 'holo' ? X('Kacamata Hologram sudah kamu pakai. Kapal ke Royal Kingdom menunggu.', 'You are wearing the Hologram Visor. The ship to Royal Kingdom is waiting.') : X('Pakai Kacamata Hologram dari Tas, lalu berlayar ke Royal Kingdom.', 'Wear the Hologram Visor from your Bag, then sail to Royal Kingdom.'))];
  if (stars6Total() >= BOSS_STARS) return [X('Tantang Robo Omega', 'Challenge Robo Omega'), X('Ia berjaga di depan Lab Rahasia, di utara.', 'It guards the Secret Lab up north.')];
  if (!f.path) return [X(`Kumpulkan ${BOSS_STARS}★`, `Collect ${BOSS_STARS}★`), X('Masinis Jago (10) membuka jalur maglev ke Distrik Sains.', 'Driver Jago (10) opens the maglev track to the Science District.')];
  return [X(`Kumpulkan ${BOSS_STARS}★ untuk menantang Robo Omega`, `Collect ${BOSS_STARS}★ to face Robo Omega`), X('Ikuti penanda emas bernomor.', 'Follow the numbered golden markers.')];
}
function refreshWorld6() {
  const f = F6();
  ['n_c1', 'n_c2', 'n_x1', 'n_x2'].forEach((k) => { const done = k.includes('x') ? f.secrets.includes(k) : !!W6().stars[k]; NPC[k].userData.lid.rotation.x = done ? -1.1 : 0; });
  FC.room.on = f.door; FC.door.visible = !f.door; FC.lamps.forEach((l) => { l.visible = !f.door; });
  ['n_m1', 'n_m2', 'n_m3', 'n_boss'].forEach((k) => { const gone = k === 'n_boss' ? f.boss : !!f.monsters[k]; if (!(duel && duel.id === k)) NPC[k].visible = !gone; colliders.forEach((c) => { if (!c.rect && Math.abs(c.x - NPC[k].position.x) < 0.01 && Math.abs(c.z - NPC[k].position.z) < 0.01) c.off = gone; }); });
  FC.bits.forEach((b) => { const got = f.bits.includes(b.k); b.g.visible = !got || f.bitQ === 2; if (got && f.bitQ === 2) { b.g.position.set(-11 + b.k * 0.8, 0, NZ + 22.6); b.g.rotation.y = 0; } });
  stones6.forEach((s) => { if (f.path && !path6Run) { s.on = true; s.sunk = false; s.bad = false; s.mesh.position.y = 0; if (s.label) { s.mesh.remove(s.label); s.label = null; } } else if (!path6Run) { s.on = false; s.mesh.position.y = -0.45; } });
}
const NOVA = () => ['Wali Kota Nova', X('Pemimpin Future City', 'Leader of Future City'), '#7b4fd6'];
const NEB = () => ['Lord Nebula', X('Si Kabut Lupa', 'The Fog of Forgetting'), '#5a3f8a'];
function intro6() {
  F6().intro = true; save(); refreshWorld();
  talk([
    P_(...NOVA(), X(`Selamat datang di Future City, ${S.name}! Robo Omega, robot penjaga kota kami, dikuasai kabut dan menyimpan Kristal Sains. Sejak itu lampu kota padam, robot-robot bingung, dan warga lupa cara menghitung energi.`, `Welcome to Future City, ${S.name}! Robo Omega, our city guardian, was taken over by the fog and now holds the Science Crystal. Since then the city lights went out, the robots got confused, and people forgot how to work out energy.`)),
    P_(...NEB(), X('Hahaha! Mesin-mesin di sini sekarang menuruti kabutku. Kota masa depan ini akan lupa masa depannya!', 'Hahaha! The machines here obey my fog now. This city of the future will forget its future!')),
    P_(...NOVA(), X(`Bantu warga dan kumpulkan ${BOSS_STARS} bintang. Masinis Jago bisa menyalakan jalur maglev ke Distrik Sains. Kalahkan Robo Omega dan ada hadiah istimewa untukmu!`, `Help the citizens and collect ${BOSS_STARS} stars. Driver Jago can switch on the maglev track to the Science District. Beat Robo Omega and a special reward is yours!`))
  ]);
}
function talkNova() { if (!F6().intro) return intro6(); talk([P_(...NOVA(), F6().boss ? X('Lampu kota menyala lagi berkat kamu. Kacamata Hologram itu keren sekali!', 'The city lights are back on thanks to you. That Hologram Visor looks great!') : X(`Bintang Future City ${stars6Total()}/39. Butuh ${BOSS_STARS} untuk melawan Robo Omega.`, `Future City stars ${stars6Total()}/39. You need ${BOSS_STARS} to face Robo Omega.`))]); }
function talkPixel() {
  const f = F6(), Pk = ['Pixel', X('Anak penemu', 'Young inventor'), '#3fbf86'];
  if (f.bitQ === 0) { f.bitQ = 1; save(); refreshWorld(); return talk([P_(...Pk, X('Robot mainanku meledak jadi lima Robo-Bit dan semuanya terbang ke mana-mana! Ada yang dekat observatorium dan Lab Rahasia. Tolong kumpulkan, ya!', 'My toy robot burst into five Robo-Bits that flew everywhere! Some landed near the observatory and the Secret Lab. Please collect them!'))]); }
  if (f.bitQ === 1 && f.bits.length === 5) { f.bitQ = 2; sfx('pickup'); gain(80, 50); S.inv.shield++; S.inv.f50++; save(); refreshWorld(); return talk([P_(...Pk, X('Robotku utuh lagi! Ini 80 koin, sebuah Perisai, dan satu 50 : 50 untukmu.', 'My robot is whole again! Here are 80 coins, a Shield and a 50 : 50.'))]); }
  if (f.bitQ === 1) return talk([P_(...Pk, X(`Sudah ketemu ${f.bits.length}/5 Robo-Bit. Lihat di peta, ya.`, `Found ${f.bits.length}/5 Robo-Bits. Check the map.`))]);
  talk([P_(...Pk, X('Robotku bisa menari lagi! Terima kasih!', 'My robot can dance again! Thank you!'))]);
}
// Rangkai Listrik
const CONDUCT = [['Paku besi', 'Iron nail'], ['Sendok logam', 'Metal spoon'], ['Kunci besi', 'Iron key'], ['Kawat tembaga', 'Copper wire'], ['Uang logam', 'Coin']];
const INSUL = [['Penggaris plastik', 'Plastic ruler'], ['Karet gelang', 'Rubber band'], ['Sumpit kayu', 'Wooden chopsticks'], ['Kertas', 'Paper'], ['Kain', 'Cloth'], ['Gelas kaca', 'Glass cup']];
function conductRound() { const good = pick(CONDUCT); const opts = shuffle([good, ...shuffle(INSUL).slice(0, 3)]); return { q: X('Benda mana yang bisa mengalirkan listrik supaya lampu menyala?', 'Which object lets electricity flow so the lamp lights up?'), opts: opts.map(nm), a: opts.indexOf(good), hint: X('Benda dari logam (besi, tembaga) menghantarkan listrik.', 'Metal objects (iron, copper) conduct electricity.'), exp: X(`${good[0]} terbuat dari logam, jadi listrik bisa mengalir.`, `The ${good[1].toLowerCase()} is metal, so electricity can flow.`) }; }
const batVis = (n, have) => `<div class="planks">${Array.from({ length: n }, (_, i) => `<i class="${i < have ? '' : 'miss'}" style="background:${i < have ? '#ffd36b' : ''}"></i>`).join('')}</div>`;
function voltRound(i) {
  const L = S.level;
  if (L === 0) {
    if (i === 0) { const need = pick([5, 10]), have = R(1, need - 1); return { q: X(`Lampu kota butuh ${need} baterai. Sudah ada ${have}. Berapa baterai lagi?`, `The street lamp needs ${need} batteries. ${have} are in. How many more?`), a: need - have, hint: X('Hitung kotak baterai yang masih kosong.', 'Count the empty battery slots.'), exp: `${have} + ${need - have} = ${need}`, visual: batVis(need, have) }; }
    if (i === 1) { const a = R(2, 9), b = R(1, 9); return { q: X(`Kotak merah berisi ${a} baterai, kotak biru ${b} baterai. Berapa baterai semuanya?`, `The red box has ${a} batteries and the blue box ${b}. How many in all?`), a: a + b, hint: X('Jumlahkan isi kedua kotak.', 'Add both boxes.'), exp: `${a} + ${b} = ${a + b}` }; }
    return conductRound();
  }
  if (L === 1) {
    if (i === 0) { const v = pick([2, 3, 4, 6]), k = R(3, 9); return { q: X(`Robot butuh ${v * k} volt. Satu baterai ${v} volt. Berapa baterai yang dipasang?`, `The robot needs ${v * k} volts. One battery gives ${v} volts. How many batteries?`), a: k, hint: X('Bagi volt yang dibutuhkan dengan volt satu baterai.', 'Divide the volts needed by the volts per battery.'), exp: `${v * k} : ${v} = ${k}` }; }
    if (i === 1) { const h = R(3, 9), k = R(3, 8); return { q: X(`Satu baterai menyalakan lampu taman ${h} jam. Berapa jam untuk ${k} baterai?`, `One battery lights a garden lamp for ${h} hours. How many hours for ${k} batteries?`), a: h * k, hint: X('Kalikan jam per baterai dengan banyak baterai.', 'Multiply hours per battery by the batteries.'), exp: `${h} × ${k} = ${h * k}` }; }
    return conductRound();
  }
  if (L === 2) {
    if (i === 0) { const w = pick([5, 10, 15, 20, 25, 40, 60]), h = R(2, 8); return { q: X(`Lampu ${w} watt menyala ${h} jam. Berapa watt-jam (Wh) energinya?`, `A ${w} W lamp is on for ${h} hours. How many watt-hours (Wh)?`), a: w * h, hint: X('Energi = daya × waktu.', 'Energy = power × time.'), exp: `${w} W × ${h} jam = ${w * h} Wh` }; }
    if (i === 1) { const vs = [R(2, 9), R(2, 9), R(2, 9)]; return { q: X(`Tiga baterai dipasang berderet (seri): ${vs.join(' V, ')} V. Berapa volt totalnya?`, `Three batteries in a row (series): ${vs.join(' V, ')} V. Total volts?`), a: vs[0] + vs[1] + vs[2], hint: X('Pada rangkaian seri, volt dijumlahkan.', 'In series, volts add up.'), exp: `${vs.join(' + ')} = ${vs[0] + vs[1] + vs[2]} V` }; }
    const e = pick([200, 250, 300, 400, 500]), d = R(3, 9); return { q: X(`Panel surya menghasilkan ${e} Wh setiap hari. Berapa hari untuk mengisi ${e * d} Wh?`, `A solar panel makes ${e} Wh each day. How many days to store ${e * d} Wh?`), a: d, hint: X('Bagi energi yang dibutuhkan dengan energi per hari.', 'Divide the energy needed by the energy per day.'), exp: `${e * d} : ${e} = ${d} ${X('hari', 'days')}` };
  }
  if (i === 0) { const w = pick([5, 10, 15, 20, 25]), h = R(2, 8), d = pick([5, 10, 20, 30]); return { q: X(`Lampu ${w} watt menyala ${h} jam sehari selama ${d} hari. Berapa Wh energinya?`, `A ${w} W lamp runs ${h} hours a day for ${d} days. How many Wh?`), a: w * h * d, hint: X('Energi = daya × jam × hari.', 'Energy = power × hours × days.'), exp: `${w} × ${h} × ${d} = ${w * h * d} Wh` }; }
  if (i === 1) { const k = R(2, 12), t = pick([1200, 1500, 1800]); return { q: X(`Tarif listrik ${rp(t)} per kWh. Rumah memakai ${k} kWh. Berapa rupiah yang dibayar? (angkanya saja)`, `Electricity costs ${rp(t)} per kWh. A home uses ${k} kWh. How many rupiah? (numbers only)`), a: t * k, hint: X('Kalikan pemakaian kWh dengan tarifnya.', 'Multiply the kWh by the price.'), exp: `${k} × ${rp(t)} = ${rp(t * k)}` }; }
  const a = pick([8, 10, 12, 15]), n = R(3, 8), b = pick([35, 45, 60, 75]); return { q: X(`Kamar memakai ${n} lampu ${a} watt dan sebuah kipas ${b} watt. Berapa watt daya totalnya?`, `A room uses ${n} lamps of ${a} W and a ${b} W fan. Total power in watts?`), a: a * n + b, hint: X('Kalikan dulu daya lampu, lalu tambah kipas.', 'Multiply the lamps first, then add the fan.'), exp: `${n} × ${a} + ${b} = ${a * n + b} W` };
}
function talkVolta() { const W_ = who('Profesor Volta', X('Ahli listrik', 'Electricity expert'), '#ffb020'); talk([P_('Profesor Volta', X('Ahli listrik', 'Electricity expert'), '#ffb020', X('Kabut membuat lampu kota padam! Bantu aku merangkai baterai dan menghitung energinya.', 'The fog switched off the city lights! Help me wire the batteries and work out the energy.'))], [{ label: X('Nyalakan lampu', 'Light it up'), fn: () => keypadPuzzle({ title: X('Rangkai Listrik', 'Power Circuit'), rounds: [voltRound(0), voltRound(1), voltRound(2)], whoHtml: W_, winTitle: X('Lampu kota menyala!', 'The city lights are on!'), winText: X('Volta bisa menyalakan kota lagi.', 'Volta can power the city again.'), onWin: (sv) => setStars('n_volt', sv) }) }, { label: X('Nanti dulu', 'Later') }]); }
// Kode Robot
const ARW = { r: '→', l: '←', u: '↑', d: '↓' }, MV = { r: [1, 0], l: [-1, 0], u: [0, -1], d: [0, 1] };
function robotVis(rows, hi) { const n = rows[0].length; return `<div style="display:grid;grid-template-columns:repeat(${n},1fr);gap:3px;max-width:${n * 44}px;margin:6px auto;background:#26224a;padding:5px;border-radius:12px">${rows.join('').split('').map((ch) => `<div style="aspect-ratio:1;border-radius:7px;display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:900;color:#26224a;background:${ch === '#' ? '#5a5590' : '#e9f4ff'}">${ch === 'R' ? '🤖' : ch === 'B' ? '🔋' : ch === '#' || ch === '.' ? '' : esc(ch)}</div>`).join('')}</div>`; }
function simRobot(rows, sx, sy, moves) { const n = rows[0].length, m = rows.length; let x = sx, y = sy; for (const k of moves) { x += MV[k][0]; y += MV[k][1]; if (x < 0 || y < 0 || x >= n || y >= m || rows[y][x] === '#') return null; } return [x, y]; }
function bfsLen(rows, sx, sy, tx2, ty2) { const n = rows[0].length, m = rows.length; const dist = new Map([[sx + ',' + sy, 0]]); const q = [[sx, sy]]; while (q.length) { const [x, y] = q.shift(); const d = dist.get(x + ',' + y); if (x === tx2 && y === ty2) return d; for (const k of 'rlud') { const nx = x + MV[k][0], ny = y + MV[k][1]; if (nx < 0 || ny < 0 || nx >= n || ny >= m || rows[ny][nx] === '#' || dist.has(nx + ',' + ny)) continue; dist.set(nx + ',' + ny, d + 1); q.push([nx, ny]); } } return -1; }
const setCh = (rows, x, y, ch) => { rows[y] = rows[y].slice(0, x) + ch + rows[y].slice(x + 1); };
function robotRound(kind) {
  const hintArrow = X('→ kanan, ← kiri, ↑ atas, ↓ bawah. Robot tidak bisa lewat dinding ungu.', '→ right, ← left, ↑ up, ↓ down. The robot cannot pass the purple walls.');
  if (kind === 'count') { const n = R(4, 7); const row = 'R' + '.'.repeat(n - 2) + 'B'; return { q: X('Berapa langkah robot sampai ke baterai?', 'How many steps until the robot reaches the battery?'), a: n - 1, hint: X('Hitung kotak yang dilewati robot, tidak termasuk kotak awalnya.', 'Count the squares the robot moves into, not its starting square.'), exp: X(`Robot melangkah ${n - 1} kali.`, `The robot moves ${n - 1} times.`), visual: robotVis([row]) }; }
  if (kind === 'lshape') { const n = 4, rows = Array.from({ length: n }, () => '.'.repeat(n)); const a = R(1, 3), b = R(1, 3); setCh(rows, 0, n - 1, 'R'); setCh(rows, a, n - 1 - b, 'B'); return { q: X('Robot hanya boleh melangkah ke kanan atau ke atas. Paling sedikit berapa langkah sampai ke baterai?', 'The robot may only move right or up. What is the fewest steps to the battery?'), a: a + b, hint: X('Hitung langkah ke kanan, lalu langkah ke atas, kemudian jumlahkan.', 'Count the steps right, then up, and add them.'), exp: `${a} + ${b} = ${a + b}`, visual: robotVis(rows) }; }
  if (kind === 'seq') {
    for (let t = 0; t < 300; t++) {
      const n = S.level === 0 ? 3 : 4, rows = Array.from({ length: n }, () => '.'.repeat(n)); const sx = 0, sy = n - 1; const moves = shuffle([...'r'.repeat(R(1, n - 1)), ...'u'.repeat(R(1, n - 1))]);
      let x = sx, y = sy; const cells = new Set([x + ',' + y]); for (const k of moves) { x += MV[k][0]; y += MV[k][1]; cells.add(x + ',' + y); }
      if (S.level > 0) { let w = 0; for (let k2 = 0; k2 < 40 && w < 3; k2++) { const wx = R(0, n - 1), wy = R(0, n - 1); if (!cells.has(wx + ',' + wy) && rows[wy][wx] === '.') { setCh(rows, wx, wy, '#'); w++; } } }
      setCh(rows, sx, sy, 'R'); setCh(rows, x, y, 'B');
      const good = moves.join(''); const wrong = new Set(); for (let k2 = 0; k2 < 60 && wrong.size < 3; k2++) { const m2 = shuffle(moves).join(''); if (m2 === good) continue; const end = simRobot(rows, sx, sy, m2); if (S.level > 0 ? !end || end[0] !== x || end[1] !== y : true) wrong.add(m2); }
      if (S.level === 0) for (const m2 of [good.replace(/u/g, 'd'), good.replace(/r/g, 'l'), good + 'r', good.slice(1)]) { if (wrong.size >= 3) break; if (m2 && m2 !== good) wrong.add(m2); }
      if (wrong.size < 3) continue;
      const opts = shuffle([good, ...[...wrong].slice(0, 3)]).map((s2) => s2.split('').map((k) => ARW[k]).join(' '));
      return { q: X('Perintah mana yang membawa robot ke baterai tanpa menabrak?', 'Which commands take the robot to the battery without crashing?'), opts, a: opts.indexOf(good.split('').map((k) => ARW[k]).join(' ')), hint: hintArrow, exp: X(`Urutan yang benar: ${good.split('').map((k) => ARW[k]).join(' ')}`, `The right order: ${good.split('').map((k) => ARW[k]).join(' ')}`), visual: robotVis(rows) };
    }
  }
  if (kind === 'loop') {
    const n = 5, rows = Array.from({ length: n }, () => '.'.repeat(n)); const a = R(1, 4), b = R(1, 4); const sx = 0, sy = 4; const tx2 = sx + a, ty2 = sy - b;
    const cand = shuffle([[tx2, ty2], [sx + b, sy - a], [tx2, ty2 + 1], [tx2 - 1, ty2], [tx2 + 1, ty2], [tx2, ty2 - 1]].filter(([x, y], k, arr) => x >= 0 && y >= 0 && x < n && y < n && !(x === sx && y === sy) && arr.findIndex(([x2, y2]) => x2 === x && y2 === y) === k).slice(1)).slice(0, 3);
    const spots = shuffle([[tx2, ty2], ...cand]); const letters = 'ABCD'; let ans = 0;
    spots.forEach(([x, y], k) => { setCh(rows, x, y, letters[k]); if (x === tx2 && y === ty2) ans = k; }); setCh(rows, sx, sy, 'R');
    return { q: X(`Program robot: ULANGI ${a}× [→], lalu ULANGI ${b}× [↑]. Robot berhenti di huruf apa?`, `Robot program: REPEAT ${a}× [→], then REPEAT ${b}× [↑]. Which letter does it stop on?`), opts: letters.slice(0, spots.length).split(''), a: ans, hint: X(`ULANGI ${a}× [→] artinya ${a} langkah ke kanan.`, `REPEAT ${a}× [→] means ${a} steps right.`), exp: X(`${a} ke kanan dan ${b} ke atas: huruf ${letters[ans]}.`, `${a} right and ${b} up: letter ${letters[ans]}.`), visual: robotVis(rows) };
  }
  for (let t = 0; t < 300; t++) {
    const n = S.level >= 3 ? 6 : 5, m = S.level >= 3 ? 5 : 4; const rows = Array.from({ length: m }, () => '.'.repeat(n));
    for (let k = 0; k < Math.round(n * m * 0.28); k++) setCh(rows, R(0, n - 1), R(0, m - 1), '#');
    const sx = 0, sy = m - 1, tx2 = n - 1, ty2 = 0; setCh(rows, sx, sy, 'R'); setCh(rows, tx2, ty2, 'B');
    const d = bfsLen(rows, sx, sy, tx2, ty2); if (d < 0 || d <= n + m - 2) continue;
    return { q: X('Robot berjalan ke kotak sebelah (atas, bawah, kiri, kanan) dan tidak bisa lewat dinding. Paling sedikit berapa langkah sampai ke baterai?', 'The robot moves to a neighbouring square (up, down, left, right) and cannot pass walls. What is the fewest steps to the battery?'), a: d, hint: X('Cari jalan memutari dinding, lalu hitung langkahnya satu per satu.', 'Find the way around the walls, then count each step.'), exp: X(`Jalan terpendek ${d} langkah.`, `The shortest route is ${d} steps.`), visual: robotVis(rows) };
  }
  return robotRound('count');
}
function talkKai() { const L = S.level, ks = L === 0 ? ['count', 'lshape', 'seq'] : L === 1 ? ['seq', 'loop', 'seq'] : L === 2 ? ['loop', 'seq', 'bfs'] : ['loop', 'bfs', 'bfs']; const W_ = who('Insinyur Kai', X('Pembuat robot', 'Robot builder'), '#30364a'); talk([P_('Insinyur Kai', X('Pembuat robot', 'Robot builder'), '#30364a', X('Robot pengisi daya lupa jalan ke baterai! Bantu aku menulis kode yang benar.', 'My charging robot forgot the way to its battery! Help me write the right code.'))], [{ label: X('Tulis kode', 'Write code'), fn: () => keypadPuzzle({ title: X('Kode Robot', 'Robot Code'), rounds: ks.map(robotRound), whoHtml: W_, winTitle: X('Robot sampai di baterai!', 'The robot reached its battery!'), winText: X('Kai bisa memprogram robotnya lagi.', 'Kai can program the robot again.'), onWin: (sv) => setStars('n_code', sv) }) }, { label: X('Nanti dulu', 'Later') }]); }
function talkIon() { talk([P_('Dr. Ion', X('Ilmuwan lab', 'Lab scientist'), '#3fbf86', X('Catatan percobaanku tertutup kabut. Bantu aku menjawab soal sains: hewan, tubuh manusia, dan alam!', 'My lab notes are fogged up. Help me answer science questions: animals, the human body and nature!'))], [{ label: X('Mulai percobaan', 'Start the experiment'), fn: () => runQuiz({ title: X('Lab Sains', 'Science Lab'), kind: 'sains', whoHtml: who('Dr. Ion', X('Ilmuwan lab', 'Lab scientist'), '#3fbf86'), onWin: (sv) => setStars('n_lab', sv) }) }, { label: X('Nanti dulu', 'Later') }]); }
function talkOrion() { talk([P_('Profesor Orion', X('Ahli bintang', 'Astronomer'), '#2c3e66', X('Teleskopku menunjuk ke langit, tapi aku lupa nama planet dan bintang! Bantu aku, ya.', 'My telescope points at the sky, but I forgot the names of the planets and stars! Please help.'))], [{ label: X('Lihat langit', 'Look at the sky'), fn: () => runQuiz({ title: X('Observatorium', 'Observatory'), kind: 'angkasa', whoHtml: who('Profesor Orion', X('Ahli bintang', 'Astronomer'), '#2c3e66'), onWin: (sv) => setStars('n_orion', sv) }) }, { label: X('Nanti dulu', 'Later') }]); }
// Antar Drone
function droneRound(i) {
  const L = S.level;
  if (L === 0) {
    if (i === 0) { const a = R(5, 12), b = R(1, a - 1); return { q: X(`Drone membawa ${a} paket. ${b} paket sudah diantar. Berapa paket yang tersisa?`, `The drone carries ${a} parcels. ${b} are delivered. How many are left?`), a: a - b, hint: X('Kurangi paket yang sudah diantar.', 'Subtract the delivered parcels.'), exp: `${a} − ${b} = ${a - b}` }; }
    if (i === 1) { const a = R(2, 9), b = R(2, 9); return { q: X(`Drone terbang ${a} menit ke taman, lalu ${b} menit ke sekolah. Berapa menit semuanya?`, `The drone flies ${a} minutes to the park, then ${b} minutes to school. How many minutes in all?`), a: a + b, hint: X('Jumlahkan kedua waktunya.', 'Add both times.'), exp: `${a} + ${b} = ${a + b}` }; }
    const h = R(2, 5), p = 2; return { q: X(`Ada ${h} rumah. Setiap rumah dapat ${p} paket. Berapa paket semuanya?`, `There are ${h} houses. Each gets ${p} parcels. How many parcels?`), a: h * p, hint: X(`Tambahkan ${p} sebanyak ${h} kali.`, `Add ${p} ${h} times.`), exp: `${Array(h).fill(p).join(' + ')} = ${h * p}` };
  }
  if (L === 1) {
    if (i !== 1) { const st = R(7, 15) * 60 + pick([0, 15, 30, 45]), d = pick([15, 20, 25, 35, 40, 45, 50]); const end = st + d; const o = shuffle([end, end + 10, end - 10, end + 5]); const sh = o.map(hhmm); return { q: X(`Drone berangkat pukul ${hhmm(st)} dan terbang ${d} menit. Pukul berapa drone tiba?`, `The drone leaves at ${hhmm(st)} and flies ${d} minutes. What time does it arrive?`), opts: sh, a: o.indexOf(end), hint: X('Tambahkan menitnya. 60 menit = 1 jam.', 'Add the minutes. 60 minutes = 1 hour.'), exp: `${hhmm(st)} + ${d} ${X('menit', 'min')} = ${hhmm(end)}` }; }
    const km = R(2, 9), m = pick([2, 3, 4, 5]); return { q: X(`Drone terbang 1 km setiap ${m} menit. Berapa menit untuk ${km} km?`, `The drone flies 1 km every ${m} minutes. How many minutes for ${km} km?`), a: km * m, hint: X('Kalikan jarak dengan menit per km.', 'Multiply the distance by minutes per km.'), exp: `${km} × ${m} = ${km * m}` };
  }
  if (L === 2) {
    const t = pick([10, 12, 15, 20, 30]), v = pick([24, 30, 36, 42, 48, 60, 72]); const d = v * t / 60;
    if (!Number.isInteger(d)) return droneRound(i);
    if (i === 0) return { q: X(`Drone menempuh ${d} km dalam ${t} menit. Berapa km per jam kecepatannya?`, `The drone flies ${d} km in ${t} minutes. What is its speed in km per hour?`), a: v, hint: X(`1 jam = 60 menit. Ada berapa kali ${t} menit dalam 1 jam?`, `1 hour = 60 minutes. How many lots of ${t} minutes in an hour?`), exp: `${d} × (60 : ${t}) = ${v} km/${X('jam', 'h')}` };
    if (i === 1) return { q: X(`Kecepatan drone ${v} km/jam. Berapa km yang ditempuh dalam ${t} menit?`, `The drone flies at ${v} km/h. How far does it go in ${t} minutes?`), a: d, hint: X('Ubah menit ke bagian dari 1 jam.', 'Turn the minutes into part of an hour.'), exp: `${v} × ${t}/60 = ${d} km` };
    return { q: X(`Jarak ke rumah sakit ${d} km. Kecepatan drone ${v} km/jam. Berapa menit perjalanannya?`, `The hospital is ${d} km away. The drone flies at ${v} km/h. How many minutes?`), a: t, hint: X('Waktu = jarak : kecepatan, lalu ubah ke menit.', 'Time = distance ÷ speed, then into minutes.'), exp: `${d} : ${v} × 60 = ${t} ${X('menit', 'min')}` };
  }
  if (i === 0) { const mb = R(10, 20) * 50, vb = mb * 60 / 1000, d = R(1, 6), va = vb + pick([-d, d]); return { q: X(`Drone A terbang ${va} km/jam. Drone B terbang ${mb} meter per menit. Berapa km/jam selisih kecepatannya?`, `Drone A flies ${va} km/h. Drone B flies ${mb} m per minute. How many km/h apart are they?`), a: Math.abs(va - vb), hint: X('Ubah m/menit ke km/jam: kali 60, lalu bagi 1.000.', 'Turn m/min into km/h: × 60, then ÷ 1,000.'), exp: `${mb} × 60 : 1000 = ${vb} km/${X('jam', 'h')}; |${va} − ${vb}| = ${Math.abs(va - vb)}` }; }
  if (i === 1) { const v = R(4, 20) * 3; return { q: X(`Kecepatan drone ${v} km/jam. Berapa meter per menit?`, `The drone flies at ${v} km/h. How many metres per minute?`), a: v * 1000 / 60, hint: X('Kali 1.000 (meter), lalu bagi 60 (menit).', '× 1,000 (metres), then ÷ 60 (minutes).'), exp: `${v} × 1000 : 60 = ${v * 1000 / 60} m/${X('menit', 'min')}` }; }
  const v = pick([40, 48, 60, 72]), h = R(1, 3), mm = pick([15, 30, 45]); const d = v * (h + mm / 60); if (!Number.isInteger(d)) return droneRound(i); return { q: X(`Drone terbang ${v} km/jam selama ${h} jam ${mm} menit. Berapa km jaraknya?`, `The drone flies at ${v} km/h for ${h} h ${mm} min. How many km?`), a: d, hint: X(`${mm} menit = ${mm}/60 jam.`, `${mm} minutes = ${mm}/60 hour.`), exp: `${v} × ${h} ${mm}/60 = ${d} km` };
}
function talkDara() { const W_ = who('Pilot Dara', X('Pengantar drone', 'Drone courier'), '#4f86e8'); talk([P_('Pilot Dara', X('Pengantar drone', 'Drone courier'), '#4f86e8', X('Drone-drone pengantar paket tersesat di kabut! Bantu aku menghitung waktu dan kecepatannya.', 'The delivery drones are lost in the fog! Help me work out their times and speeds.'))], [{ label: X('Antar paket', 'Deliver parcels'), fn: () => keypadPuzzle({ title: X('Antar Drone', 'Drone Delivery'), rounds: [droneRound(0), droneRound(1), droneRound(2)], whoHtml: W_, winTitle: X('Semua paket sampai!', 'Every parcel arrived!'), winText: X('Drone Dara terbang lancar lagi.', "Dara's drones fly smoothly again."), onWin: (sv) => setStars('n_drone', sv) }) }, { label: X('Nanti dulu', 'Later') }]); }
// Grafik Kota
function barSVG(items, unit) { const mx = Math.max(...items.map((x) => x[1])); const w = 230 / items.length; return `<svg viewBox="0 0 260 170" style="width:240px;display:block;margin:4px auto" role="img" aria-label="${esc(X('Diagram batang', 'Bar chart'))}"><line x1="20" y1="140" x2="252" y2="140" stroke="#26224a" stroke-width="2"/>${items.map(([n, v], k) => { const h = v / mx * 110, x = 26 + k * w; return `<rect x="${x}" y="${140 - h}" width="${w - 12}" height="${h}" rx="5" fill="${['#7b4fd6', '#4f86e8', '#3fbf86', '#ffb020', '#ff6a9a'][k % 5]}"/><text x="${x + (w - 12) / 2}" y="${134 - h}" text-anchor="middle" font-size="13" font-weight="800" fill="#26224a">${v}</text><text x="${x + (w - 12) / 2}" y="158" text-anchor="middle" font-size="11" font-weight="700" fill="#26224a">${esc(n)}</text>`; }).join('')}${unit ? `<text x="20" y="14" font-size="11" font-weight="700" fill="#5d7385">${esc(unit)}</text>` : ''}</svg>`; }
function graphRound(i) {
  const L = S.level;
  if (L === 0) {
    const fl = shuffle([X('Mawar', 'Rose'), X('Melati', 'Jasmine'), X('Anggrek', 'Orchid'), X('Tulip', 'Tulip')]).slice(0, 3); const vals = shuffle([R(2, 4), R(5, 6), R(7, 9)]); const items = fl.map((n, k) => [n, vals[k]]);
    if (i === 0) { const mx = Math.max(...vals); return { q: X('Bunga mana yang paling banyak ditanam di taman kota?', 'Which flower was planted the most in the city park?'), opts: fl, a: vals.indexOf(mx), hint: X('Cari batang yang paling tinggi.', 'Find the tallest bar.'), exp: X(`${fl[vals.indexOf(mx)]} paling banyak: ${mx}.`, `${fl[vals.indexOf(mx)]} is the most: ${mx}.`), visual: barSVG(items) }; }
    if (i === 1) { const s = [...vals].sort((a, b) => b - a); return { q: X('Berapa selisih bunga yang paling banyak dan paling sedikit?', 'What is the difference between the most and the fewest flowers?'), a: s[0] - s[2], hint: X('Kurangi angka terbesar dengan angka terkecil.', 'Subtract the smallest from the biggest.'), exp: `${s[0]} − ${s[2]} = ${s[0] - s[2]}`, visual: barSVG(items) }; }
    return { q: X('Berapa jumlah semua bunga?', 'How many flowers in total?'), a: vals[0] + vals[1] + vals[2], hint: X('Jumlahkan ketiga batang.', 'Add all three bars.'), exp: `${vals.join(' + ')} = ${vals[0] + vals[1] + vals[2]}`, visual: barSVG(items) };
  }
  const mon = [X('Jan', 'Jan'), X('Feb', 'Feb'), X('Mar', 'Mar'), X('Apr', 'Apr'), X('Mei', 'May')];
  if (L === 1) {
    const vals = shuffle([20, 25, 30, 35, 40, 45, 50]).slice(0, 4); const items = vals.map((v, k) => [mon[k], v]); const unit = X('kWh listrik taman', 'Park electricity (kWh)');
    if (i === 0) { const mx = Math.max(...vals), mn = Math.min(...vals); return { q: X('Berapa selisih pemakaian listrik tertinggi dan terendah?', 'What is the difference between the highest and lowest electricity use?'), a: mx - mn, hint: X('Tertinggi dikurangi terendah.', 'Highest minus lowest.'), exp: `${mx} − ${mn} = ${mx - mn} kWh`, visual: barSVG(items, unit) }; }
    if (i === 1) { const tot = vals.reduce((a, b) => a + b, 0); return { q: X('Berapa kWh total selama 4 bulan?', 'How many kWh in total over 4 months?'), a: tot, hint: X('Jumlahkan keempat batang.', 'Add all four bars.'), exp: `${vals.join(' + ')} = ${tot}`, visual: barSVG(items, unit) }; }
    const k = R(0, 3), k2 = (k + R(1, 3)) % 4; return { q: X(`Berapa kWh lebih banyak bulan ${mon[Math.max(vals[k], vals[k2]) === vals[k] ? k : k2]} dibanding bulan ${mon[Math.max(vals[k], vals[k2]) === vals[k] ? k2 : k]}?`, `How many more kWh in ${mon[Math.max(vals[k], vals[k2]) === vals[k] ? k : k2]} than in ${mon[Math.max(vals[k], vals[k2]) === vals[k] ? k2 : k]}?`), a: Math.abs(vals[k] - vals[k2]), hint: X('Cari kedua batang itu, lalu kurangi.', 'Find both bars, then subtract.'), exp: `${Math.max(vals[k], vals[k2])} − ${Math.min(vals[k], vals[k2])} = ${Math.abs(vals[k] - vals[k2])}`, visual: barSVG(items, unit) };
  }
  if (L === 2) {
    if (i === 0) { const v = [R(20, 50), R(20, 50), R(20, 50)]; let last = R(20, 50); while ((v[0] + v[1] + v[2] + last) % 4) last++; v.push(last); const items = v.map((x, k) => [mon[k], x]); const mean = (v[0] + v[1] + v[2] + v[3]) / 4; return { q: X('Berapa rata-rata penumpang monorel (ribu orang) per bulan?', 'What is the mean number of monorail riders (thousands) per month?'), a: mean, hint: X('Rata-rata = jumlah semua : banyak data.', 'Mean = total ÷ how many values.'), exp: `(${v.join(' + ')}) : 4 = ${mean}`, visual: barSVG(items, X('ribu penumpang', 'thousand riders')) }; }
    const v = shuffle([15, 20, 25, 30, 35, 40, 45]).slice(0, 5); const items = v.map((x, k) => [mon[k], x]);
    if (i === 1) { const tot = v.reduce((a, b) => a + b, 0); return { q: X('Berapa total sampah daur ulang (kg) selama 5 bulan?', 'How many kg of recycling in total over 5 months?'), a: tot, hint: X('Jumlahkan kelima batang.', 'Add all five bars.'), exp: `${v.join(' + ')} = ${tot}`, visual: barSVG(items, X('kg sampah daur ulang', 'kg recycled')) }; }
    const mx = Math.max(...v), mn = Math.min(...v); return { q: X('Berapa selisih bulan tertinggi dan terendah?', 'What is the gap between the highest and lowest month?'), a: mx - mn, hint: X('Tertinggi dikurangi terendah.', 'Highest minus lowest.'), exp: `${mx} − ${mn} = ${mx - mn}`, visual: barSVG(items, X('kg sampah daur ulang', 'kg recycled')) };
  }
  if (i === 0) { const tot = pick([200, 300, 400, 500, 800]), p = pick([15, 20, 25, 35, 40, 45, 60]); const items = [[X('Monorel', 'Monorail'), p], [X('Sepeda', 'Bike'), Math.round((100 - p) / 2)], [X('Jalan', 'Walk'), 100 - p - Math.round((100 - p) / 2)]]; return { q: X(`Dari ${tot} warga, ${p}% naik monorel. Berapa orang yang naik monorel?`, `Of ${tot} citizens, ${p}% ride the monorail. How many people is that?`), a: tot * p / 100, hint: X(`${p}% artinya ${p} dari setiap 100.`, `${p}% means ${p} out of every 100.`), exp: `${p}/100 × ${tot} = ${tot * p / 100}`, visual: barSVG(items, X('persen warga (%)', 'percent of citizens (%)')) }; }
  if (i === 1) { const v = []; for (let k = 0; k < 4; k++) v.push(R(10, 60)); let last = R(10, 60); while ((v.reduce((a, b) => a + b, 0) + last) % 5) last++; v.push(last); const items = v.map((x, k) => [mon[k], x]); const mean = v.reduce((a, b) => a + b, 0) / 5; return { q: X('Berapa rata-rata panel surya yang dipasang per bulan?', 'What is the mean number of solar panels fitted per month?'), a: mean, hint: X('Jumlahkan semua, lalu bagi 5.', 'Add them all, then divide by 5.'), exp: `(${v.join(' + ')}) : 5 = ${mean}`, visual: barSVG(items, X('panel surya', 'solar panels')) }; }
  const a = pick([20, 40, 50, 80, 100, 200]), p = pick([10, 20, 25, 50, 75]); const b = a + a * p / 100; return { q: X(`Pengunjung museum naik dari ${a} menjadi ${b} orang. Berapa persen kenaikannya?`, `Museum visitors rose from ${a} to ${b}. By what percent?`), a: p, hint: X('Kenaikan : jumlah awal × 100.', 'Increase ÷ starting amount × 100.'), exp: `(${b} − ${a}) : ${a} × 100 = ${p}%`, visual: barSVG([[X('Dulu', 'Before'), a], [X('Kini', 'Now'), b]], X('pengunjung', 'visitors')) };
}
function talkMira() { const W_ = who('Analis Mira', X('Pembaca data kota', 'City data analyst'), '#ff6a9a'); talk([P_('Analis Mira', X('Pembaca data kota', 'City data analyst'), '#ff6a9a', X('Layar data kota penuh grafik, tapi kabut membuatku lupa cara membacanya. Bantu aku, ya!', 'The city screens are full of charts, but the fog made me forget how to read them. Please help!'))], [{ label: X('Baca grafik', 'Read the charts'), fn: () => keypadPuzzle({ title: X('Grafik Kota', 'City Charts'), rounds: [graphRound(0), graphRound(1), graphRound(2)], whoHtml: W_, winTitle: X('Data kota terbaca!', 'City data decoded!'), winText: X('Mira bisa merencanakan kota lagi.', 'Mira can plan the city again.'), onWin: (sv) => setStars('n_graph', sv) }) }, { label: X('Nanti dulu', 'Later') }]); }
// Sandi Lampu (lab door)
const SYM = ['🟣', '🔺', '🟦'];
const symVis = (lines) => `<div class="display" style="background:#26224a;color:#e9e4ff;font-size:22px;line-height:1.6;white-space:pre-line">${lines.map(esc).join('\n')}</div>`;
function lampRound() {
  const L = S.level, [o, t, s] = SYM;
  if (L === 0) { const kind = pick([0, 1, 2]); const a = R(1, 6), b = R(1, 6);
    if (kind === 0) return { q: X(`Kalau ${o} = ${a}, berapa ${o} + ${o}?`, `If ${o} = ${a}, what is ${o} + ${o}?`), a: 2 * a, hint: X(`Tambahkan ${a} dengan ${a}.`, `Add ${a} and ${a}.`), exp: `${a} + ${a} = ${2 * a}`, visual: symVis([`${o} = ${a}`, `${o} + ${o} = ?`]) };
    if (kind === 1) return { q: X(`${o} + ${o} = ${2 * a}. Berapa nilai ${o}?`, `${o} + ${o} = ${2 * a}. What is ${o}?`), a, hint: X('Dua angka yang sama, jumlahnya segitu. Bagi dua.', 'Two equal numbers make that total. Halve it.'), exp: `${a} + ${a} = ${2 * a}, ${X('jadi', 'so')} ${o} = ${a}`, visual: symVis([`${o} + ${o} = ${2 * a}`, `${o} = ?`]) };
    return { q: X(`${o} = ${a} dan ${t} = ${b}. Berapa ${o} + ${t}?`, `${o} = ${a} and ${t} = ${b}. What is ${o} + ${t}?`), a: a + b, hint: X('Ganti setiap lambang dengan angkanya.', 'Swap each symbol for its number.'), exp: `${a} + ${b} = ${a + b}`, visual: symVis([`${o} = ${a}`, `${t} = ${b}`, `${o} + ${t} = ?`]) };
  }
  if (L === 1) { const a = R(2, 9), b = R(2, 9); return { q: X(`Pecahkan sandi lampu. Berapa nilai ${t}?`, `Crack the light code. What is ${t}?`), a: b, hint: X(`Cari ${o} dulu dari baris pertama.`, `Find ${o} first from the top line.`), exp: `${o} = ${a}, ${t} = ${a + b} − ${a} = ${b}`, visual: symVis([`${o} + ${o} = ${2 * a}`, `${o} + ${t} = ${a + b}`, `${t} = ?`]) }; }
  if (L === 2) { const a = R(2, 9), b = R(1, 9), c = R(1, 9); return { q: X(`Pecahkan sandi lampu. Berapa nilai ${s}?`, `Crack the light code. What is ${s}?`), a: c, hint: X(`${o} dulu, lalu ${t}, lalu ${s}.`, `${o} first, then ${t}, then ${s}.`), exp: `${o} = ${a}, ${t} = ${b}, ${s} = ${b + c} − ${b} = ${c}`, visual: symVis([`${o} + ${o} + ${o} = ${3 * a}`, `${o} + ${t} = ${a + b}`, `${t} + ${s} = ${b + c}`, `${s} = ?`]) }; }
  const a = R(3, 9), b = R(4, 9), c = R(1, b - 1); return { q: X(`Pecahkan sandi lampu. Berapa nilai ${s}?`, `Crack the light code. What is ${s}?`), a: c, hint: X(`Bilangan apa dikali dirinya sendiri jadi ${a * a}?`, `Which number times itself makes ${a * a}?`), exp: `${o} = ${a}, ${t} = ${a * b} : ${a} = ${b}, ${s} = ${b} − ${b - c} = ${c}`, visual: symVis([`${o} × ${o} = ${a * a}`, `${o} × ${t} = ${a * b}`, `${t} − ${s} = ${b - c}`, `${s} = ?`]) };
}
function talkLabDoor() {
  const D = [X('Pintu Lab Rahasia', 'Secret Lab Door'), X('Dikunci sandi lampu', 'Locked by a light code'), '#7b4fd6'];
  if (F6().door) return talk([P_(...D, X(`Lab sudah terbuka. ${starStr(W6().stars.n_door || 0)}`, `The lab is open. ${starStr(W6().stars.n_door || 0)}`))], (W6().stars.n_door || 0) < 3 ? [{ label: X('Pecahkan sandi lagi', 'Crack codes again'), fn: runLabDoor }, { label: X('Tidak', 'No') }] : null);
  talk([P_(...D, X('Tiga lampu merah mengunci pintu ini. Setiap lambang menyimpan angka. Pecahkan sandinya untuk membuka Lab Rahasia!', 'Three red lights lock this door. Each symbol hides a number. Crack the code to open the Secret Lab!'))], [{ label: X('Pecahkan sandi', 'Crack the code'), fn: runLabDoor }, { label: X('Nanti dulu', 'Later') }]);
}
function runLabDoor() { keypadPuzzle({ title: X('Sandi Lampu', 'Light Code'), rounds: [lampRound(), lampRound(), lampRound()], whoHtml: who(X('Pintu Lab Rahasia', 'Secret Lab Door'), X('Dikunci sandi lampu', 'Locked by a light code'), '#7b4fd6'), winTitle: X('Lampu berubah hijau!', 'The lights turn green!'), winText: X('Masuklah ke Lab Rahasia di utara.', 'Enter the Secret Lab to the north.'), onWin: (sv) => { F6().door = true; setStars('n_door', sv); }, after: () => { flash(); toast(X('Lab terbuka!', 'Lab opened!')); } }); }
function talkOmega() {
  const Om = ['Robo Omega', X('Robot penjaga kota', 'City guardian robot'), '#4f86e8'];
  if (stars6Total() < BOSS_STARS) return talk([P_(...Om, X(`BIP. Akses ditolak. Kembali dengan ${BOSS_STARS} bintang (sekarang ${stars6Total()}).`, `BEEP. Access denied. Return with ${BOSS_STARS} stars (now ${stars6Total()}).`))]);
  talk([P_(...Om, X('BIP… SISTEM… KABUT… Kalahkan programku, dan Kristal Sains kembali ke kota.', 'BEEP… SYSTEM… FOG… Beat my program and the Science Crystal goes back to the city.'))], [{ label: X('Mulai duel', 'Start duel'), fn: () => startDuel('n_boss') }, { label: X('Nanti dulu', 'Later') }]);
}
function rewardHTML6() { return `<div class="fb good"><b>${esc(X('Hadiah akhir pulau', 'Island reward'))}</b>${esc(X('Kristal Sains · +250 koin · Lencana Ilmuwan Cilik · Kacamata Hologram (topi khusus, tidak dijual di toko)', 'Science Crystal · +250 coins · Young Scientist badge · Hologram Visor (special hat, not sold in the shop)'))}</div>`; }
function sumHTML6() { return `<div class="sumgrid"><div><b>${stars6Total()}/39</b>${esc(X('bintang', 'stars'))}</div><div><b>${S.coins}</b>${esc(X('koin', 'coins'))}</div><div><b>${S.crystals}/7</b>${esc(X('kristal', 'crystals'))}</div></div>`; }
function bossWin6() {
  sfx('crystal');
  refreshWorld(); updateHUD(); flash();
  talk([
    P_('Robo Omega', X('Robot penjaga kota', 'City guardian robot'), '#4f86e8', X('Sistem… pulih… Terima kasih, petualang. Ambillah Kristal Sains, dan Kacamata Hologram ini sebagai hadiah.', 'System… restored… Thank you, hero. Take the Science Crystal, and this Hologram Visor as your reward.')),
    P_(...NEB(), X('Tidak mungkin! Tinggal satu kristal… Kalian tak akan bisa masuk ke istanaku di Royal Kingdom!', 'Impossible! Only one crystal left… You will never get into my palace in Royal Kingdom!')),
    P_(...NOVA(), X('Enam kristal sudah pulang. Tinggal satu, di Istana Raja. Kapal di dermaga selatan siap membawamu ke sana. Ini hadiahmu:', 'Six crystals are home. One is left, in the Royal Palace. The ship at the south dock can take you there. Here is your reward:'), sumHTML6() + rewardHTML6())
  ], [{ label: X('Pakai Kacamata Hologram', 'Wear the Hologram Visor'), fn: () => { S.hat = 'holo'; save(); makePlayer(); toast(X('Kacamata Hologram terpasang!', 'Hologram Visor on!')); } }, { label: X('Nanti saja', 'Maybe later') }]);
}
// Jalur Maglev
const MAGLEV = {
  3: [[8, ['2³', '√64', '16 : 2', '−2 × −4', '2 × 2²', '24 : 3'], ['4²', '3²', '√49', '10 − 3', '2 × 3', '−2 × 4', '√36']], [9, ['3²', '√81', '18 : 2', '−3 × −3', '27 : 3', '3 × 3'], ['2³', '√49', '4²', '3 × 4', '−3 × 3', '10 − 2', '√64']], [16, ['4²', '2⁴', '√256', '32 : 2', '−4 × −4', '2 × 8'], ['3²', '2³', '√144', '4 × 3', '5²', '−4 × 4', '√100']]],
  2: [['½', ['2/4', '3/6', '4/8', '5/10', '0,5', '50%'], ['1/3', '3/4', '0,25', '60%', '2/5', '0,6', '5/8']], ['¼', ['2/8', '3/12', '0,25', '25%', '4/16', '5/20'], ['1/3', '2/4', '0,4', '40%', '1/5', '2/6', '0,2']], ['¾', ['6/8', '9/12', '0,75', '75%', '3/4', '15/20'], ['2/3', '7/8', '0,7', '70%', '4/5', '3/8', '0,34']]]
};
function maglevRule() {
  const L = S.level;
  if (L >= 2) { const [tg, good, bad] = pick(MAGLEV[L]); return { name: X(`bernilai ${tg}`, `equal to ${tg}`), tg, gen: () => pick(good), bad: () => pick(bad) }; }
  const tg = L === 0 ? pick([10, 12, 15]) : pick([12, 18, 24, 36]);
  const expr = (v) => { const f = L === 0 ? pick(['+', '+', '−']) : pick(['×', '×', '+', '−', ':']); if (f === '+') { const a = R(1, v - 1); return `${a} + ${v - a}`; } if (f === '−') { const b = R(1, 9); return `${v + b} − ${b}`; } if (f === ':') { const b = pick([2, 3, 4]); return `${v * b} : ${b}`; } const ds = []; for (let d = 2; d < v; d++) if (v % d === 0) ds.push(d); if (!ds.length) return `${v} × 1`; const d = pick(ds); return `${d} × ${v / d}`; };
  return { name: X(`bernilai ${tg}`, `equal to ${tg}`), tg, gen: () => expr(tg), bad: () => expr(tg + pick([-2, -1, 1, 2])) };
}
function talkJago() {
  const A = ['Masinis Jago', X('Penjaga jalur maglev', 'Maglev track keeper'), '#3fbf86'];
  if (F6().path) return talk([P_(...A, X('Jalur maglev sudah menyala. Main lagi untuk bintang?', 'The maglev track is on. Play again for stars?'))], [{ label: X('Main lagi', 'Play again'), fn: startPath6 }, { label: X('Tidak', 'No') }]);
  startPath6();
}
function startPath6() {
  const rule = maglevRule();
  let r = R(0, 2); const good = new Set();
  for (let c = 0; c < 4; c++) { good.add(c * 3 + r); const nr = c < 3 ? Math.max(0, Math.min(2, r + pick([-1, 0, 1]))) : r; if (nr !== r) good.add(c * 3 + nr); else if (Math.random() < 0.3) good.add(c * 3 + Math.max(0, Math.min(2, r + pick([-1, 1])))); r = nr; } // a turn always has a panel in the same column, so no diagonal steps are needed
  path6Run = { rule, mistakes: 0 };
  stones6.forEach((s, i) => { s.bad = !good.has(i); s.on = true; s.sunk = false; s.mesh.position.y = 0; s.val = s.bad ? rule.bad() : rule.gen(); if (s.label) s.mesh.remove(s.label); s.label = exprSprite(String(s.val)); s.label.position.set(0, 1.2, 0); s.mesh.add(s.label); });
  Object.assign(P, { x: 5, z: NZ, y: 0, vy: 0, rot: Math.PI / 2 }); P.safe = { x: 5, z: NZ };
  talk([P_('Masinis Jago', X('Penjaga jalur maglev', 'Maglev track keeper'), '#3fbf86', X(`Kanal energi ini hanya bisa diseberangi lewat panel yang ${rule.name}. Panel yang salah tenggelam dan kamu kembali ke tepi. Sampai ke sisi timur untuk menang! Panelnya rapat, jadi cukup berjalan.`, `Cross the energy canal only on panels ${rule.name}. Wrong panels sink and you return to the edge. Reach the east side to win! The panels are close together, so just walk.`))]);
}
function checkPath6() {
  if (!path6Run) return;
  if (P.ground && P.plat && P.plat.stone && stones6.includes(P.plat) && P.plat.bad && !P.plat.sunk) {
    const s = P.plat; s.sunk = true; s.on = false; anims.push({ t: 0, d: 0.5, f: (q) => { s.mesh.position.y = -0.6 * q; } });
    sfx('wrong'); path6Run.mistakes++; S.mastery.hitung[1]++; combo = shieldOn ? combo : 0; P.safe = { x: 5, z: NZ }; quietSplash = true;
    toast(X(`${s.val} tidak ${path6Run.rule.name}. Kembali ke tepi!`, `${s.val} is not ${path6Run.rule.name}. Back to the edge!`));
  }
  if (P.x > 14.4 && Math.abs(P.z - NZ) < 3.5 && P.ground) {
    const sv = path6Run.mistakes === 0 ? 3 : path6Run.mistakes <= 2 ? 2 : 1; const nm2 = path6Run.rule.name; path6Run = null;
    F6().path = true; setStars('n_path', sv); gain(25, 30); S.mastery.hitung[0]++; S.mastery.hitung[1]++; dailyHit('puzzle'); refreshWorld(); updateHUD(); flash();
    talk([P_('Masinis Jago', X('Penjaga jalur maglev', 'Maglev track keeper'), '#3fbf86', X(`Hebat! Kamu menyeberang lewat panel yang ${nm2}. ${starStr(sv)}\nSelamat datang di Distrik Sains!`, `Great! You crossed on panels ${nm2}. ${starStr(sv)}\nWelcome to the Science District!`))]);
  }
}


/* ================= World 7: Royal Kingdom (v0.8.0) ================= */
const KZ = 600; const FK = {};
function cottage(x, z, roof) { const g = grp(x, 0, z); occl.push(g); box(g, 0, 1.4, 0, 5, 2.8, 4, 0xf6ead2); box(g, 0, 2.95, 0, 5.4, 0.3, 4.4, roof); box(g, 0, 3.35, 0, 4.4, 0.5, 3.4, roof); box(g, 0, 3.8, 0, 3, 0.4, 2.2, roof); box(g, 0, 1.0, -2.02, 1.1, 2, 0.06, 0x8a5a34, false); for (const xx of [-1.6, 1.6]) box(g, xx, 1.8, -2.02, 0.8, 0.8, 0.05, 0xbfe6ff, false); box(g, 1.6, 4.1, 0.8, 0.5, 1, 0.5, 0xd9c8b0); solid(x - 2.5, x + 2.5, z - 2, z + 2); }
function lampPost(x, z) { const g = grp(x, 0, z); occl.push(g); box(g, 0, 0.2, 0, 0.8, 0.4, 0.8, 0xd9c8b0); box(g, 0, 1.8, 0, 0.25, 3.2, 0.25, 0x46547b); box(g, 0, 3.6, 0, 0.6, 0.6, 0.6, 0xffe9a0, false, { emissive: 0xffd36b, emissiveIntensity: 0.7 }, true); box(g, 0, 4.0, 0, 0.8, 0.2, 0.8, 0x46547b); circ(x, z, 0.4); }
function crownStar() { const g = new THREE.Group(); box(g, 0, 0.12, 0, 0.6, 0.12, 0.6, 0xffc850); for (const [x, z] of [[-0.22, -0.22], [0.22, -0.22], [-0.22, 0.22], [0.22, 0.22]]) box(g, x, 0.32, z, 0.12, 0.3, 0.12, 0xffc850); gem(g, 0, 0.62, 0, 0.18, 0xff6a9a); return g; }
function banner(par, x, y, z, c) { box(par, x, y, z, 1, 2.2, 0.08, c, false); box(par, x, y - 0.6, z + 0.05, 0.4, 0.4, 0.04, 0xffc850, false); }
function buildKingdom() {
  area(-28, 28, KZ - 24, KZ + 24, 'kingdom'); area(-3, 3, KZ + 24, KZ + 31, 'dock7');
  box(scene, 0, -1.4, KZ, 56, 2.6, 48, 0x8a9a6a); box(scene, 0, -0.15, KZ, 56, 0.3, 48, 0xa8dca0);
  box(scene, 21, 0.0, KZ, 14, 0.06, 48, 0xf2e6cf, false); for (let i = 0; i < 14; i++) box(scene, 15 + rnd() * 12, 0.05, KZ - 22 + rnd() * 44, 0.9, 0.04, 0.9, 0xe2d4b8, false);
  // rose garden with fountain
  FK.pool = box(scene, -8, 0.02, KZ + 2, 10, 0.05, 8, 0x7fcff0, false, { roughness: 0.15, metalness: 0.1 }); box(scene, -8, 0.01, KZ + 2, 11, 0.04, 9, 0xf2e6cf, false);
  const fn = grp(-8, 0, KZ + 2); box(fn, 0, 0.4, 0, 2, 0.8, 2, 0xf6ead2); box(fn, 0, 1.2, 0, 0.6, 1, 0.6, 0xf6ead2); box(fn, 0, 1.8, 0, 1.2, 0.2, 1.2, 0xf6ead2); FK.splash = box(fn, 0, 2.2, 0, 0.3, 0.6, 0.3, 0xbfe9ff, false, { transparent: true, opacity: 0.8 }, true); circ(-8, KZ + 2, 1.1);
  for (let i = 0; i < 12; i++) box(scene, 0, 0.05, KZ + 24.5 + i * 0.55, 6, 0.18, 0.5, i % 2 ? 0xd9a76c : 0xc89660);
  FK.ship = shipModel(0, KZ + 35, 0);
  path(-4, KZ + 18, 3.2, 12, 0xf2e6cf); path(-10, KZ + 10, 24, 3.2, 0xf2e6cf); path(-10, KZ - 2, 3.2, 22, 0xf2e6cf); path(-2, KZ - 12, 18, 3.2, 0xf2e6cf);
  // castle moat and drawbridge
  waters.push({ x0: 6, x1: 14, z0: KZ - 24, z1: KZ + 24 }); FK.moat = box(scene, 10, 0.02, KZ, 8, 0.1, 48, 0x5fb8e6, false, { roughness: 0.2 }, true);
  for (const x of [5.6, 14.4]) box(scene, x, 0.3, KZ, 0.8, 0.6, 48, 0xd9c8b0);
  FK.bridgeP = plat(10, KZ, 9, 3, 0.25, 0xc89660, 0x8a5a34); FK.bridgeP.mesh.visible = false; FK.bridgeP.on = false;
  FK.bridge = grp(14.5, 0.2, KZ); for (let i = 0; i < 9; i++) box(FK.bridge, -0.5 - i, 0, 0, 0.95, 0.25, 3, i % 2 ? 0xd9a76c : 0xc89660); for (const z of [-1.4, 1.4]) box(FK.bridge, -4.5, 0.2, z, 9, 0.12, 0.12, 0x6b4a2a);
  FK.bridge.rotation.z = -1.35;
  for (const z of [KZ - 2.2, KZ + 2.2]) { box(scene, 15.2, 2.5, z, 1, 5, 1, 0xe9dfcc); box(scene, 15.2, 5.2, z, 1.3, 0.4, 1.3, 0xbb527a); circ(15.2, z, 0.7); }
  // royal library (NW)
  const lib = grp(-18, 0, KZ - 18); occl.push(lib);
  box(lib, 0, 2, 0, 18, 4, 11, 0xf6ead2); box(lib, 0, 4.3, 0, 18.6, 0.6, 11.6, 0x46547b); box(lib, 0, 5.4, 0, 12, 1.6, 7, 0xe9dfcc); box(lib, 0, 6.6, 0, 8, 0.8, 5, 0x46547b);
  for (let i = 0; i < 6; i++) box(lib, -7.5 + i * 3, 2, 5.52, 0.7, 3.6, 0.2, 0xe9dfcc);
  box(lib, 0, 1.3, 5.53, 2.4, 2.6, 0.08, 0x6b4a2a, false); for (const x of [-4, 4]) box(lib, x, 2.4, 5.54, 1.4, 1.4, 0.05, 0xbfe6ff, false);
  banner(lib, -2, 3.2, 5.6, 0x7b4fd6); banner(lib, 2, 3.2, 5.6, 0x7b4fd6);
  solid(-28, -8, KZ - 24, KZ - 12);
  lampPost(-22, KZ - 4); lampPost(-22, KZ - 10); lampPost(-2, KZ + 14); lampPost(-14, KZ - 14);
  // inner courtyard palace (NE) with the throne room
  const pal = grp(21, 0, KZ - 30); occl.push(pal);
  box(pal, 0, -0.2, 0, 13, 0.4, 13, 0xf2e6cf); for (let i = 0; i < 4; i++) box(pal, 0, 0.02, -4 + i * 2.6, 3, 0.04, 2, 0xbb527a, false);
  box(pal, 0, 3, -6.3, 14, 6, 0.6, 0xe9dfcc); for (const x of [-6.6, 6.6]) box(pal, x, 3, 0, 0.6, 6, 13, 0xe9dfcc);
  for (const [x, z] of [[-7, -6.6], [7, -6.6]]) { box(pal, x, 4.5, z, 2.4, 9, 2.4, 0xf6ead2); box(pal, x, 9.4, z, 2.8, 0.8, 2.8, 0x46547b); box(pal, x, 10.6, z, 1.6, 1.6, 1.6, 0x46547b); }
  box(pal, 0, 0.6, -5, 3, 1.2, 2, 0xffc850, true, { emissive: 0xffb020, emissiveIntensity: 0.2 }, true); box(pal, 0, 2.2, -5.9, 2.2, 2.2, 0.4, 0xbb527a);
  for (let i = 0; i < 4; i++) box(pal, -4.5 + i * 3, 3.2, -5.95, 1, 1.6, 0.05, 0xbfe6ff, false, { emissive: 0xbfe6ff, emissiveIntensity: 0.25 }, true);
  areas.push(FK.room = { x0: 15, x1: 27, z0: KZ - 36, z1: KZ - 23.6, tag: 'throne', on: false });
  const fac = grp(21, 0, KZ - 22); occl.push(fac);
  for (const x of [-4.25, 4.25]) { box(fac, x, 3.5, 0, 5.5, 7, 4, 0xf6ead2); for (let k = -2; k <= 2; k++) box(fac, x + k * 1.1, 7.3, 1.6, 0.6, 0.6, 0.6, 0xf6ead2); box(fac, x, 4.2, 2.02, 1.2, 1.6, 0.05, 0xbfe6ff, false); banner(fac, x - 1.8, 4.6, 2.05, 0x7b4fd6); }
  box(fac, 0, 6, 0, 3, 2, 4, 0xf6ead2); box(fac, 0, 7.4, 0, 4, 0.8, 4.4, 0xbb527a); gem(fac, 0, 8.6, 0, 0.5, 0xffc850);
  for (const x of [-7.2, 7.2]) { box(fac, x, 5, 0, 2.6, 10, 2.6, 0xe9dfcc); box(fac, x, 10.6, 0, 3, 1.2, 3, 0x46547b); }
  FK.door = box(fac, 0, 2.5, 0, 3, 5, 0.8, 0x8a5a34, true, { emissive: 0xffc850, emissiveIntensity: 0.12 }, true);
  FK.locks = []; for (let i = 0; i < 7; i++) FK.locks.push(gem(fac, -1.2 + i * 0.4, 3.8, 0.45, 0.14, [0x7de0b0, 0xff7a6a, 0xb6a0ff, 0x8fd0f0, 0xffc850, 0x4fc3f7, 0xff6a9a][i]));
  solid(14, 19.5, KZ - 24, KZ - 20); solid(22.5, 28, KZ - 24, KZ - 20);
  colliders.push(FK.doorCol = { rect: true, x0: 19.5, x1: 22.5, z0: KZ - 22.4, z1: KZ - 21.6, h: 99 });
  // spiral watchtower with walkable steps
  plat(24, KZ - 6, 3, 3, 4.2, 0xf2e6cf, 0xe9dfcc);
  [[-2.3, 2.5, 0.6], [-0.9, 2.5, 1.2], [0.5, 2.5, 1.8], [1.9, 2.5, 2.4], [2.5, 0.9, 3.0], [2.5, -0.6, 3.6]].forEach(([dx, dz, h]) => plat(24 + dx, KZ - 6 + dz, 1.4, 1.4, h, 0xf2e6cf, 0xd9c8b0));
  box(scene, 24, 4.6, KZ - 6, 0.2, 0.8, 0.2, 0x46547b); box(scene, 24.5, 4.9, KZ - 6, 0.8, 0.5, 0.05, 0x7b4fd6, false);
  // royal garden, cottages, stalls
  cottage(-16, KZ + 17, 0xbb527a); cottage(-24, KZ + 8, 0x7b4fd6); cottage(-2, KZ + 22.5, 0x4f86e8);
  const st = grp(-14, 0, KZ + 13.4); box(st, 0, 0.5, 0, 3.4, 1, 1.4, 0xd9a76c); for (const x of [-1.6, 1.6]) box(st, x, 1.5, 0.6, 0.14, 3, 0.14, 0x8a5a34); box(st, 0, 3, 0.4, 3.8, 0.2, 2, 0x7b4fd6); for (const [x, c] of [[-1, 0xff7a6a], [-0.4, 0x4f86e8], [0.2, 0x3fbf86], [0.8, 0xffc850]]) box(st, x, 1.3, 0, 0.45, 0.6, 0.35, c); solid(-15.8, -12.2, KZ + 12.6, KZ + 14.2);
  const tr = grp(-21, 0, KZ + 1); occl.push(tr); box(tr, 0, 1.2, 0, 3, 2.4, 3, 0xf6ead2); box(tr, 0, 2.6, 0, 3.4, 0.4, 3.4, 0xbb527a); box(tr, 0, 0.6, -1.55, 1.2, 1.2, 0.1, 0x6b4a2a, false); for (let i = 0; i < 3; i++) box(tr, -0.6 + i * 0.6, 0.2, -2.2, 0.4, 0.15, 0.4, 0xffc850, false); solid(-22.5, -19.5, KZ - 0.5, KZ + 2.5);
  const kit = grp(-6, 0, KZ + 5); occl.push(kit); box(kit, 0, 0.4, 0, 6, 0.8, 4, 0xe9dfcc); for (const [x, z] of [[-2.8, -1.8], [2.8, -1.8], [-2.8, 1.8], [2.8, 1.8]]) box(kit, x, 1.8, z, 0.3, 2.8, 0.3, 0xf6ead2); box(kit, 0, 3.3, 0, 6.4, 0.25, 4.4, 0xbb527a); box(kit, 0, 1.1, 0, 2, 0.6, 1, 0xd9a76c); box(kit, -0.4, 1.55, 0, 0.6, 0.3, 0.6, 0xff9fc0); box(kit, 0.5, 1.55, 0, 0.5, 0.5, 0.5, 0xffe9a0); solid(-9, -3, KZ + 3, KZ + 7);
  const flower = (x, z, c) => { box(scene, x, 0.25, z, 0.5, 0.5, 0.5, 0x3fbf86); box(scene, x, 0.6, z, 0.4, 0.3, 0.4, c); };
  for (let i = 0; i < 10; i++) flower(-12 + rnd() * 8, KZ - 2 + rnd() * 8 + (i % 2 ? 6 : 0), [0xff6a9a, 0xffc850, 0xb6a0ff][i % 3]);
  [[-26, KZ + 22, 1], [-20, KZ + 23, 0.9], [-27, KZ - 2, 0.9], [-26, KZ + 14, 0.85], [4, KZ + 14, 0.8], [-12, KZ - 8, 0.9], [2, KZ - 6, 0.85], [24, KZ + 22, 0.9], [18, KZ + 20, 0.8]].forEach((q) => tree(...q));
  // fireworks for the ending
  FK.fire = []; for (let i = 0; i < 6; i++) { const g = gem(scene, -10 + i * 6, 14, KZ - 10 + (i % 2) * 8, 0.5, [0xff6a9a, 0xffc850, 0x7de0b0, 0xb6a0ff, 0x4fc3f7, 0xff7a6a][i]); g.visible = false; FK.fire.push(g); }
  // NPCs
  const npc = (id, x, z, spec, kind, rot = 0) => { const g = character(spec, kind); g.position.set(x, 0, z); g.rotation.y = rot; scene.add(g); circ(x, z, 0.6); NPC[id] = g; return g; };
  npc('kking', -4, KZ + 18.5, { skin: 0xe6b287, hair: 0x8a5a34, shirt: 0xbb527a, pants: 0x46547b, acc: 0, hat: '' }, 'king', 0);
  npc('ayu', -9, KZ + 21, { skin: 0xf1c9a5, hair: 0x2b2429, shirt: 0xff9fc0, pants: 0xb6a0ff, acc: 0, hat: '' }, '', -0.3); NPC.ayu.scale.setScalar(0.85);
  npc('sari', -14, KZ + 11.6, { skin: 0xd9a07a, hair: 0x5a3a28, shirt: 0x4f86e8, pants: 0x46547b, acc: 0, hat: '' }, '', 0);
  npc('rasa', -6, KZ + 8, { skin: 0xc98d64, hair: 0x2b2429, shirt: 0xffffff, pants: 0x6b4a2a, acc: 0, hat: '' }, 'apron', 0);
  npc('arya', 3, KZ + 10, { skin: 0xb5794f, hair: 0xeeeeee, shirt: 0x3fbf86, pants: 0x46547b, acc: 0, hat: '' }, 'elder', -0.3);
  npc('untung', -21, KZ - 1.2, { skin: 0xe9b991, hair: 0x5a3a28, shirt: 0xffc850, pants: 0x6b4a2a, acc: 0, hat: '' }, '', 0.2);
  npc('nusa', -14, KZ - 3, { skin: 0xa86b4c, hair: 0x2b2429, shirt: 0x7b4fd6, pants: 0x30364a, acc: 0, hat: '' }, '', 0.2);
  npc('lila', -22, KZ - 6.5, { skin: 0xf1c9a5, hair: 0x8a5a34, shirt: 0xff6a9a, pants: 0x46547b, acc: 0, hat: '' }, '', 0.3);
  npc('nada', 4, KZ + 2.5, { skin: 0xc98d64, hair: 0x14141c, shirt: 0x46547b, pants: 0x30364a, acc: 0, hat: '' }, '', -0.5);
  npc('mutiara', -20, KZ + 20, { skin: 0xd9a07a, hair: 0x2b2429, shirt: 0x7fcff0, pants: 0x46547b, acc: 0, hat: '' }, 'apron', 0.2);
  const mon = (id, kind, x, z, rot = 0, sc = 1) => { const g = monsterModel(kind); g.position.set(x, 0, z); g.rotation.y = rot; g.scale.setScalar(sc); scene.add(g); NPC[id] = g; circ(x, z, kind === 'nebula' ? 2.4 : 1.2); return g; };
  mon('k_m1', 'knight', -1, KZ - 1, 0.4); mon('k_m2', 'dragonling', -17, KZ - 9, 0.3, 0.8); mon('k_m3', 'shadowknight', 19, KZ + 4, -0.3); mon('k_boss', 'nebula', 21, KZ - 29, 0);
  const chest = (x, z, y = 0, secret = false) => { const g = grp(x, y, z); if (!secret) box(g, 0, 0.1, 0, 2.4, 0.2, 2.0, 0xe2d4b8); box(g, 0, 0.62, 0, 1.6, 0.8, 1.05, secret ? 0x5a4a8a : 0xbb527a); const lid = grp(0, 1.02, -0.52, g); box(lid, 0, 0.12, 0.52, 1.66, 0.28, 1.1, secret ? 0x7a68b8 : 0xd9739c); for (const xx of [-0.6, 0.6]) box(g, xx, 0.64, 0.54, 0.16, 0.86, 0.08, 0xffc850); box(g, 0, 0.8, 0.56, 0.26, 0.3, 0.1, 0xffc850); g.userData.lid = lid; if (!y) circ(x, z, 0.9); return g; };
  NPC.k_c1 = chest(-26, KZ + 4); NPC.k_c2 = chest(23, KZ + 15); NPC.k_x1 = chest(24, KZ - 6, 4.2, true); NPC.k_x2 = chest(25, KZ - 33, 0, true);
  FK.crowns = [[-26, KZ + 23.5], [-26.5, KZ - 6], [-4, KZ - 22], [-12, KZ + 23.5], [-1, KZ + 7.5]].map(([x, z], k) => { const g = crownStar(); g.position.set(x, 0, z); scene.add(g); return { k, g, x, z }; });
}
function defineTargets7() {
  const st = (id) => !W7().stars[id];
  const T7 = (o) => { o.w = 7; return T(o); };
  T7({ id: 'k_king', x: -4, z: KZ + 18.5, mark: () => !F7().intro, label: () => X('Raja Kensei · bicara', 'King Kensei · talk'), act: talkKingK });
  T7({ id: 'k_ayu', x: -9, z: KZ + 21, mark: () => F7().intro && (F7().starQ === 0 || (F7().starQ === 1 && F7().crowns.length === 5)), label: () => X('Putri Ayu · bicara', 'Princess Ayu · talk'), act: talkAyu });
  T7({ id: 'k_shop', x: -20, z: KZ + 20, label: () => X('Pedagang Mutiara · Toko', 'Pearl Merchant · Shop'), act: openShop });
  T7({ id: 'k_ship', x: 0, z: KZ + 28.5, r: 3.4, label: () => X('Kapal · berlayar', 'Ship · sail'), act: () => shipMenu(7) });
  T7({ id: 'k_c1', x: -26, z: KZ + 4, num: 1, mark: () => st('k_c1'), label: () => X('Peti Harta · 5 soal', 'Treasure Chest · 5 questions'), act: () => chestStage('k_c1') });
  T7({ id: 'k_word', x: -14, z: KZ + 11.6, num: 2, mark: () => st('k_word'), label: () => X('Penulis Sari · Susun Kalimat', 'Writer Sari · Build a Sentence'), act: talkSari7 });
  T7({ id: 'k_frac', x: -6, z: KZ + 8, num: 3, mark: () => st('k_frac'), label: () => X('Juru Masak Rasa · Resep Pecahan', 'Chef Rasa · Fraction Recipe'), act: talkRasa });
  T7({ id: 'k_pepatah', x: 3, z: KZ + 10, num: 4, mark: () => st('k_pepatah'), label: () => X('Pujangga Arya · Peribahasa', 'Poet Arya · Proverbs'), act: talkArya });
  T7({ id: 'k_m1', x: -1, z: KZ - 1, num: 5, r: 3, mark: () => !F7().monsters.k_m1, avail: () => !F7().monsters.k_m1, label: () => X('Ksatria Kabut · duel', 'Fog Knight · duel'), act: () => startDuel('k_m1') });
  T7({ id: 'k_money', x: -21, z: KZ - 1.2, num: 6, mark: () => st('k_money'), label: () => X('Bendahara Untung · Hitung Harta', 'Treasurer Untung · Count the Treasure'), act: talkUntung });
  T7({ id: 'k_map', x: -14, z: KZ - 3, num: 7, mark: () => st('k_map'), label: () => X('Kartografer Nusa · Peta Nusantara', 'Mapmaker Nusa · Map of the Archipelago'), act: talkNusa });
  T7({ id: 'k_mirror', x: -22, z: KZ - 6.5, num: 8, mark: () => st('k_mirror'), label: () => X('Pelukis Lila · Cermin Simetri', 'Painter Lila · Mirror Symmetry'), act: talkLila });
  T7({ id: 'k_m2', x: -17, z: KZ - 9, num: 9, r: 3, mark: () => !F7().monsters.k_m2, avail: () => !F7().monsters.k_m2, label: () => X('Naga Kecil Kabut · duel', 'Fog Dragonling · duel'), act: () => startDuel('k_m2') });
  T7({ id: 'k_path', x: 4, z: KZ + 2.5, num: 10, mark: () => !F7().path, label: () => X('Pemusik Nada · Jembatan Angkat', 'Musician Nada · Drawbridge'), act: talkNada });
  T7({ id: 'k_m3', x: 19, z: KZ + 4, num: 11, r: 3.2, mark: () => !F7().monsters.k_m3, avail: () => !F7().monsters.k_m3, label: () => X('Ksatria Bayangan · duel', 'Shadow Knight · duel'), act: () => startDuel('k_m3') });
  T7({ id: 'k_c2', x: 23, z: KZ + 15, num: 12, mark: () => st('k_c2'), label: () => X('Peti Harta · 5 soal', 'Treasure Chest · 5 questions'), act: () => chestStage('k_c2') });
  T7({ id: 'k_door', x: 21, z: KZ - 19.2, num: 13, r: 3, mark: () => !F7().door, label: () => X('Gerbang Istana · Kunci Tujuh Kristal', 'Palace Gate · Seven Crystal Lock'), act: talkPalaceDoor });
  T7({ id: 'k_x1', x: 24, z: KZ - 6, y: 4.2, mark: () => !F7().secrets.includes('k_x1'), avail: () => !F7().secrets.includes('k_x1'), label: () => X('Peti Rahasia', 'Secret Chest'), act: () => secretChest('k_x1') });
  T7({ id: 'k_x2', x: 25, z: KZ - 33, mark: () => !F7().secrets.includes('k_x2'), avail: () => !F7().secrets.includes('k_x2'), label: () => X('Peti Rahasia', 'Secret Chest'), act: () => secretChest('k_x2') });
  T7({ id: 'k_boss', x: 21, z: KZ - 29, r: 4.6, mark: () => !F7().boss && stars7Total() >= BOSS_STARS, avail: () => !F7().boss, label: () => X('Lord Nebula · bos terakhir', 'Lord Nebula · final boss'), act: talkNebula });
  T7({ id: 'k_nebi', x: 21, z: KZ - 29, r: 3, avail: () => F7().boss, label: () => X('Nebi · bicara', 'Nebi · talk'), act: talkNebi });
  targets.filter((t) => t.w === 7 && t.mark).forEach(addMarker);
}
function objective7() {
  const f = F7();
  if (!f.intro) return [X('Temui Raja Kensei', 'Meet King Kensei'), X('Ia menunggu di alun-alun dekat dermaga.', 'He waits at the square by the dock.')];
  if (f.boss) return [X('Tujuh kristal sudah pulang!', 'All seven crystals are home!'), X('Kamu Pahlawan Kerajaan. Semua pulau tetap bisa dimainkan lagi.', 'You are the Kingdom Hero. Every island can still be played again.')];
  if (stars7Total() >= BOSS_STARS && !f.door) return [X('Buka Gerbang Istana', 'Open the Palace Gate'), X('Pecahkan Kunci Tujuh Kristal (13) di Halaman Dalam.', 'Crack the Seven Crystal Lock (13) in the inner courtyard.')];
  if (stars7Total() >= BOSS_STARS) return [X('Hadapi Lord Nebula', 'Face Lord Nebula'), X('Ia menunggu di ruang singgasana.', 'He waits in the throne room.')];
  if (!f.path) return [X(`Kumpulkan ${BOSS_STARS}★`, `Collect ${BOSS_STARS}★`), X('Pemusik Nada (10) bisa menurunkan jembatan ke Halaman Dalam.', 'Musician Nada (10) can lower the drawbridge to the inner courtyard.')];
  return [X(`Kumpulkan ${BOSS_STARS}★ untuk menantang Lord Nebula`, `Collect ${BOSS_STARS}★ to face Lord Nebula`), X('Ikuti penanda emas bernomor.', 'Follow the numbered golden markers.')];
}
function refreshWorld7() {
  const f = F7();
  ['k_c1', 'k_c2', 'k_x1', 'k_x2'].forEach((k) => { const done = k.includes('x') ? f.secrets.includes(k) : !!W7().stars[k]; NPC[k].userData.lid.rotation.x = done ? -1.1 : 0; });
  FK.room.on = f.door; FK.door.visible = !f.door; FK.doorCol.off = f.door;
  FK.locks.forEach((g) => { g.visible = !f.door; });
  FK.bridgeP.on = f.path; if (!FK.bridgeAnim) FK.bridge.rotation.z = f.path ? 0 : -1.35;
  ['k_m1', 'k_m2', 'k_m3', 'k_boss'].forEach((k) => { const gone = k === 'k_boss' ? f.boss : !!f.monsters[k]; if (!(duel && duel.id === k)) NPC[k].visible = !gone; colliders.forEach((c) => { if (!c.rect && Math.abs(c.x - NPC[k].position.x) < 0.01 && Math.abs(c.z - NPC[k].position.z) < 0.01) c.off = k === 'k_boss' ? false : gone; }); });
  if (f.boss && !NPC.nebi) { const g = character({ skin: 0xd9c8f0, hair: 0x7b4fd6, shirt: 0xb6a0ff, pants: 0x46547b, acc: 0, hat: '' }); g.position.set(21, 0, KZ - 29); scene.add(g); NPC.nebi = g; }
  if (NPC.nebi) NPC.nebi.visible = f.boss;
  FK.crowns.forEach((b) => { const got = f.crowns.includes(b.k); b.g.visible = !got || f.starQ === 2; if (got && f.starQ === 2) { b.g.position.set(-11 + b.k * 0.8, 0, KZ + 22.6); } });
}
function lowerBridge() { FK.bridgeAnim = true; anims.push({ t: 0, d: 1.6, f: (q) => { FK.bridge.rotation.z = -1.35 * (1 - q); if (q >= 1) FK.bridgeAnim = false; } }); }
const KING = () => ['Raja Kensei', X('Penguasa Kerajaan Pengetahuan', 'Ruler of the Kingdom of Knowledge'), '#bb527a'];
function intro7() {
  F7().intro = true; save(); refreshWorld();
  talk([
    P_(...KING(), X(`Selamat datang di Royal Kingdom, ${S.name}! Kamu sudah membawa pulang enam kristal. Kristal terakhir, Kristal Pengetahuan, dikurung Lord Nebula di ruang singgasanaku sendiri.`, `Welcome to Royal Kingdom, ${S.name}! You have brought six crystals home. The last one, the Crystal of Knowledge, is locked away by Lord Nebula in my own throne room.`)),
    P_(...NEB(), X('Akhirnya kau datang! Istana ini milikku sekarang. Jembatan sudah kunaikkan dan gerbang kukunci dengan tujuh sandi!', 'At last you came! This palace is mine now. I raised the drawbridge and locked the gate with seven codes!')),
    P_(...KING(), X(`Bantu rakyatku dan kumpulkan ${BOSS_STARS} bintang. Pemusik Nada bisa menurunkan jembatan angkat. Lalu pecahkan Kunci Tujuh Kristal di gerbang istana!`, `Help my people and collect ${BOSS_STARS} stars. Musician Nada can lower the drawbridge. Then crack the Seven Crystal Lock on the palace gate!`))
  ]);
}
function talkKingK() { if (!F7().intro) return intro7(); talk([P_(...KING(), F7().boss ? X('Tujuh kristal sudah pulang! Kerajaan Pengetahuan bersinar lagi. Terima kasih, Pahlawan!', 'All seven crystals are home! The Kingdom of Knowledge shines again. Thank you, Hero!') : X(`Bintang Royal Kingdom ${stars7Total()}/39. Butuh ${BOSS_STARS} untuk menantang Lord Nebula.`, `Royal Kingdom stars ${stars7Total()}/39. You need ${BOSS_STARS} to face Lord Nebula.`))]); }
function talkAyu() {
  const f = F7(), Ay = ['Putri Ayu', X('Putri raja', "The king's daughter"), '#ff6a9a'];
  if (f.starQ === 0) { f.starQ = 1; save(); refreshWorld(); return talk([P_(...Ay, X('Lima Bintang Mahkotaku jatuh dan berguling ke seluruh kota! Ada yang dekat perpustakaan dan dapur istana. Tolong kumpulkan, ya!', 'My five Crown Stars fell and rolled all over town! Some are near the library and the royal kitchen. Please collect them!'))]); }
  if (f.starQ === 1 && f.crowns.length === 5) { f.starQ = 2; sfx('pickup'); gain(100, 60); S.inv.shield++; S.inv.f50++; save(); refreshWorld(); return talk([P_(...Ay, X('Mahkotaku lengkap lagi! Ini 100 koin, sebuah Perisai, dan satu 50 : 50 untukmu.', 'My crown is complete again! Here are 100 coins, a Shield and a 50 : 50.'))]); }
  if (f.starQ === 1) return talk([P_(...Ay, X(`Sudah ketemu ${f.crowns.length}/5 Bintang Mahkota. Lihat di peta, ya.`, `Found ${f.crowns.length}/5 Crown Stars. Check the map.`))]);
  talk([P_(...Ay, X('Mahkotaku berkilau lagi. Terima kasih, Pahlawan!', 'My crown sparkles again. Thank you, Hero!'))]);
}
// Susun Kalimat
const SENT = [
  [['Raja makan nasi', 'The king eats rice'], ['Putri suka membaca', 'The princess likes reading'], ['Kuda berlari cepat', 'The horse runs fast'], ['Adik minum susu', 'My brother drinks milk'], ['Kucing tidur di kursi', 'The cat sleeps on a chair'], ['Aku pergi ke istana', 'I go to the palace']],
  [['Ksatria menjaga gerbang istana besar', 'The knight guards the big gate'], ['Putri Ayu membaca buku cerita', 'Princess Ayu reads a story book'], ['Kami makan roti di taman', 'We eat bread in the park'], ['Raja memberi hadiah kepada rakyat', 'The king gives gifts to people'], ['Burung merak menari di halaman', 'The peacock dances in the yard']],
  [['Juru masak istana membuat kue lezat', 'The palace chef bakes a tasty cake'], ['Rakyat datang ke istana hari Minggu', 'People come to the palace on Sunday'], ['Perpustakaan raja menyimpan banyak buku tua', 'The royal library keeps many old books'], ['Setiap pagi ksatria berlatih di lapangan', 'Every morning the knights train outside'], ['Pelukis istana melukis taman bunga mawar', 'The palace painter paints the rose garden']],
  [['Ketika matahari terbit, para ksatria berlatih di halaman.', 'When the sun rises, the knights train in the yard.'], ['Putri Ayu menulis surat untuk sahabatnya di desa.', 'Princess Ayu writes a letter to her friend in the village.'], ['Karena hujan deras, pasar kerajaan ditutup lebih awal.', 'Because of heavy rain, the royal market closed early.'], ['Raja Kensei selalu mendengarkan pendapat rakyatnya dengan sabar.', 'King Kensei always listens to his people with patience.']]
];
function wordRound(i) {
  const L = S.level; const G = window.PK_GAMES;
  if (L >= 2 && i === 2 && DB.lang !== 'en' && G && G.URUT && G.URUT.length) { const r = pick(G.URUT.filter((u) => u[2].length <= (L === 2 ? 4 : 5))); if (r) return { q: `${r[1]} Urutkan langkah "${r[0]}" dari yang pertama.`, words: shuffle(r[2].map((t, k) => ({ t, k }))), order: r[2], sep: '→', hint: 'Pikirkan apa yang terjadi paling awal.', exp: r[3] }; }
  const s = nm(pick(SENT[Math.min(3, L)])); const toks = s.split(' ');
  let sh; do sh = shuffle(toks.map((t, k) => ({ t, k }))); while (toks.length > 1 && sh.every((x, k) => x.k === k));
  return { q: X('Ketuk kata-kata ini sampai menjadi kalimat yang benar.', 'Tap the words to make a correct sentence.'), words: sh, order: toks, hint: X('Kalimat dimulai dengan huruf besar. Cari dulu siapa yang melakukan.', 'A sentence starts with a capital letter. Find who does the action first.'), exp: s };
}
function talkSari7() { const W_ = who('Penulis Sari', X('Penulis istana', 'Royal writer'), '#4f86e8'); talk([P_('Penulis Sari', X('Penulis istana', 'Royal writer'), '#4f86e8', X('Kabut mengacak kata-kata di buku cerita kerajaan! Bantu aku menyusunnya lagi menjadi kalimat.', 'The fog scrambled the words in the royal story book! Help me put the sentences back together.'))], [{ label: X('Susun kalimat', 'Build sentences'), fn: () => keypadPuzzle({ title: X('Susun Kalimat', 'Build a Sentence'), rounds: [wordRound(0), wordRound(1), wordRound(2)], whoHtml: W_, winTitle: X('Ceritanya bisa dibaca lagi!', 'The story can be read again!'), winText: X('Buku cerita kerajaan rapi kembali.', 'The royal story book is tidy again.'), onWin: (sv) => setStars('k_word', sv) }) }, { label: X('Nanti dulu', 'Later') }]); }
// Resep Pecahan
const pieVis = (n, eat) => `<svg viewBox="0 0 120 120" style="width:110px;display:block;margin:4px auto" role="img" aria-label="${esc(X('Kue', 'Cake'))}">${Array.from({ length: n }, (_, k) => { const a0 = (k / n) * Math.PI * 2 - Math.PI / 2, a1 = ((k + 1) / n) * Math.PI * 2 - Math.PI / 2; return `<path d="M60 60L${60 + 50 * Math.cos(a0)} ${60 + 50 * Math.sin(a0)}A50 50 0 0 1 ${60 + 50 * Math.cos(a1)} ${60 + 50 * Math.sin(a1)}Z" fill="${k < eat ? '#f2e6cf' : '#ff9fc0'}" stroke="#8a5a34" stroke-width="2"/>`; }).join('')}</svg>`;
function fracRound(i) {
  const L = S.level;
  if (L === 0) {
    if (i === 0) { const n = pick([4, 6, 8]), e = R(1, n - 1); return { q: X(`Kue dipotong ${n} sama besar. Raja makan ${e} potong. Berapa potong yang tersisa?`, `A cake is cut into ${n} equal slices. The king eats ${e}. How many slices are left?`), a: n - e, hint: X('Hitung potongan yang masih merah muda.', 'Count the slices that are still pink.'), exp: `${n} − ${e} = ${n - e}`, visual: pieVis(n, e) }; }
    if (i === 1) { const k = R(2, 6) * 2; return { q: X(`Setengah dari ${k} telur dipakai membuat kue. Berapa telur yang dipakai?`, `Half of ${k} eggs go into the cake. How many eggs is that?`), a: k / 2, hint: X('Setengah artinya dibagi dua sama banyak.', 'Half means split into two equal parts.'), exp: `${k} : 2 = ${k / 2}` }; }
    const g = R(2, 4), k = R(2, 4); return { q: X(`Satu kue butuh ${g} gelas tepung. Berapa gelas untuk ${k} kue?`, `One cake needs ${g} cups of flour. How many cups for ${k} cakes?`), a: g * k, hint: X(`Tambahkan ${g} sebanyak ${k} kali.`, `Add ${g} ${k} times.`), exp: `${Array(k).fill(g).join(' + ')} = ${g * k}` };
  }
  if (L === 1) {
    if (i === 0) { const d = pick([2, 3, 4, 5]), k = R(2, 6) * d; return { q: X(`1/${d} dari ${k} stroberi dipakai menghias kue. Berapa stroberi?`, `1/${d} of ${k} strawberries decorate the cake. How many?`), a: k / d, hint: X(`Bagi ${k} menjadi ${d} bagian sama besar.`, `Split ${k} into ${d} equal parts.`), exp: `${k} : ${d} = ${k / d}` }; }
    if (i === 1) { const ds = shuffle([2, 3, 4, 5, 6, 8]).slice(0, 4); const big = Math.min(...ds); const opts = ds.map((d) => `1/${d}`); return { q: X('Potongan kue mana yang paling besar?', 'Which slice of cake is the biggest?'), opts, a: ds.indexOf(big), hint: X('Makin sedikit potongannya, makin besar setiap potong.', 'The fewer the slices, the bigger each slice.'), exp: X(`1/${big} paling besar karena kuenya dibagi paling sedikit.`, `1/${big} is biggest because the cake is cut into the fewest pieces.`) }; }
    const k = R(2, 6) * 2; return { q: X(`Satu adonan butuh ½ kg gula. Berapa kg gula untuk ${k} adonan?`, `One batch needs ½ kg of sugar. How many kg for ${k} batches?`), a: k / 2, hint: X('Dua kali ½ sama dengan 1.', 'Two halves make 1.'), exp: `${k} × ½ = ${k / 2} kg` };
  }
  if (L === 2) {
    if (i === 0) { const b = pick([4, 6, 8]), m = pick([2, 3]), s = R(2, 5) * b / 2; const p = pick([2, 3, 5]) * b / 2; if (!Number.isInteger(s * p / b)) return fracRound(i); return { q: X(`Resep untuk ${b} orang butuh ${s} sendok gula. Berapa sendok untuk ${p} orang?`, `A recipe for ${b} people needs ${s} spoons of sugar. How many spoons for ${p} people?`), a: s * p / b, hint: X('Cari dulu gula untuk 1 orang, atau lihat berapa kali lipatnya.', 'Find the sugar for 1 person first, or see how many times bigger it is.'), exp: `${s} : ${b} × ${p} = ${s * p / b}` }; }
    if (i === 1) { const [a, b] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5]]), m = pick([2, 3, 4]); return { q: X(`Pecahan senilai: ${a}/${b} = ?/${b * m}`, `Equivalent fraction: ${a}/${b} = ?/${b * m}`), a: a * m, hint: X(`Penyebutnya dikali ${m}, jadi pembilangnya juga dikali ${m}.`, `The bottom was multiplied by ${m}, so multiply the top by ${m} too.`), exp: `${a} × ${m} = ${a * m}` }; }
    const d = pick([4, 6, 8]), a = R(1, d - 2), b = R(1, d - 1 - a); const ans = `${a + b}/${d}`; const o = shuffle([ans, `${a + b}/${d * 2}`, `${a * b}/${d}`, `${Math.abs(a - b) || a + b + 1}/${d}`].filter((x, k, arr) => arr.indexOf(x) === k)); while (o.length < 4) { const w = `${a + b + o.length}/${d}`; if (!o.includes(w)) o.push(w); } return { q: X(`Susu ${a}/${d} gelas ditambah air ${b}/${d} gelas. Berapa gelas semuanya?`, `${a}/${d} cup of milk plus ${b}/${d} cup of water. How much in all?`), opts: o, a: o.indexOf(ans), hint: X('Penyebutnya sama, jadi jumlahkan pembilangnya saja.', 'The bottoms match, so add only the tops.'), exp: `${a}/${d} + ${b}/${d} = ${ans}` };
  }
  if (i === 0) { const [a, b] = pick([[2, 3], [3, 4], [2, 5], [3, 5], [5, 6]]), k = R(3, 9) * b; return { q: X(`${a}/${b} dari ${k} kg tepung dipakai untuk roti istana. Berapa kg tepung itu?`, `${a}/${b} of ${k} kg of flour is used for palace bread. How many kg?`), a: k / b * a, hint: X(`Bagi ${k} dengan ${b}, lalu kali ${a}.`, `Divide ${k} by ${b}, then multiply by ${a}.`), exp: `${k} : ${b} × ${a} = ${k / b * a}` }; }
  if (i === 1) { const [a, b] = pick([[3, 4], [2, 3], [3, 8], [5, 4]]), k = R(2, 6) * b; return { q: X(`Satu adonan butuh ${a}/${b} cangkir susu. Berapa cangkir untuk ${k} adonan?`, `One batch needs ${a}/${b} cup of milk. How many cups for ${k} batches?`), a: k * a / b, hint: X('Kalikan banyak adonan dengan pecahannya.', 'Multiply the batches by the fraction.'), exp: `${k} × ${a}/${b} = ${k * a / b}` }; }
  const pairs = [[[1, 2], [1, 3], '5/6'], [[1, 2], [1, 4], '3/4'], [[2, 3], [1, 6], '5/6'], [[1, 3], [1, 4], '7/12'], [[3, 4], [1, 8], '7/8'], [[2, 5], [1, 2], '9/10']]; const [p, q2, ans] = pick(pairs); const wr = [`${p[0] + q2[0]}/${p[1] + q2[1]}`, `${p[0] * q2[0]}/${p[1] * q2[1]}`, ...['2/3', '4/5', '5/8', '11/12', '1/2'].filter((x) => x !== ans)]; const o = shuffle([ans, ...shuffle([...new Set(wr)].filter((x) => x !== ans)).slice(0, 3)]); return { q: X(`Juru masak mencampur ${p[0]}/${p[1]} liter santan dan ${q2[0]}/${q2[1]} liter air. Berapa liter semuanya?`, `The chef mixes ${p[0]}/${p[1]} litre of coconut milk and ${q2[0]}/${q2[1]} litre of water. How many litres?`), opts: o, a: o.indexOf(ans), hint: X('Samakan penyebutnya dulu, lalu jumlahkan.', 'Make the bottoms the same first, then add.'), exp: `${p[0]}/${p[1]} + ${q2[0]}/${q2[1]} = ${ans}` };
}
function talkRasa() { const W_ = who('Juru Masak Rasa', X('Dapur istana', 'Royal kitchen'), '#d9a76c'); talk([P_('Juru Masak Rasa', X('Dapur istana', 'Royal kitchen'), '#d9a76c', X('Pesta kemenangan sebentar lagi, tapi resepku penuh pecahan dan aku lupa cara menghitungnya! Bantu aku, ya.', 'The victory feast is coming, but my recipes are full of fractions and I forgot how to work them out! Please help.'))], [{ label: X('Masak bersama', 'Cook together'), fn: () => keypadPuzzle({ title: X('Resep Pecahan', 'Fraction Recipe'), rounds: [fracRound(0), fracRound(1), fracRound(2)], whoHtml: W_, winTitle: X('Hidangannya lezat!', 'The dishes taste great!'), winText: X('Dapur istana siap untuk pesta.', 'The royal kitchen is ready for the feast.'), onWin: (sv) => setStars('k_frac', sv) }) }, { label: X('Nanti dulu', 'Later') }]); }
// Peribahasa
function pepatahRound(i) {
  const L = S.level, G = window.PK_GAMES || {}; const id = DB.lang !== 'en';
  const anto = () => { const arr = (G.ANTONYM && G.ANTONYM[id ? 'id' : 'en']) || [['besar', 'kecil'], ['panas', 'dingin'], ['tinggi', 'rendah'], ['senang', 'sedih']]; const r = pick(arr); const o = shuffle([r[1], ...shuffle(arr.filter((x) => x !== r && x[1] !== r[1])).slice(0, 3).map((x) => x[1])]); return { q: X(`Lawan kata "${r[0]}" adalah …`, `The opposite of "${r[0]}" is …`), opts: o, a: o.indexOf(r[1]), hint: X('Lawan kata artinya berkebalikan.', 'An opposite means the reverse.'), exp: X(`${r[0]} lawan katanya ${r[1]}.`, `The opposite of ${r[0]} is ${r[1]}.`) }; };
  if (L === 0 || !id || !G.PERIBAHASA) return anto();
  if (L === 3 && i === 2) { const r = pick(G.PERIBAHASA); const full = r[0].replace('...', r[1]); const others = shuffle(G.PERIBAHASA.filter((x) => x !== r && x[3] !== r[3])).slice(0, 3).map((x) => x[3]); const o = shuffle([r[3], ...others]); return { q: `Apa arti peribahasa "${full}"?`, opts: o, a: o.indexOf(r[3]), hint: 'Bayangkan gambarannya, lalu cari makna yang paling cocok.', exp: `"${full}" artinya: ${r[3]}` }; }
  if (L === 1 && i === 0) return anto();
  const r = pick(G.PERIBAHASA); const o = shuffle([r[1], ...r[2].slice(0, 3)]); return { q: `Lengkapi peribahasa ini: "${r[0]}"`, opts: o, a: o.indexOf(r[1]), hint: 'Ingat peribahasa yang sering diucapkan orang tua dan guru.', exp: `${r[0].replace('...', r[1])}. Artinya: ${r[3]}` };
}
function talkArya() { const W_ = who('Pujangga Arya', X('Penyair istana', 'Royal poet'), '#3fbf86'); talk([P_('Pujangga Arya', X('Penyair istana', 'Royal poet'), '#3fbf86', X('Kabut menghapus kata-kata dari syair dan peribahasaku. Bantu aku mengingatnya lagi!', 'The fog erased the words from my poems and proverbs. Help me remember them!'))], [{ label: X('Mulai', 'Start'), fn: () => keypadPuzzle({ title: X('Peribahasa', 'Proverbs'), rounds: [pepatahRound(0), pepatahRound(1), pepatahRound(2)], whoHtml: W_, winTitle: X('Syairnya utuh lagi!', 'The poems are whole again!'), winText: X('Arya bisa bersyair di pesta nanti.', 'Arya can recite at the feast.'), onWin: (sv) => setStars('k_pepatah', sv) }) }, { label: X('Nanti dulu', 'Later') }]); }
// Hitung Harta
const coinVis = (n5, n1) => `<div class="planks">${Array.from({ length: n5 }, () => '<i style="width:30px;height:30px;border-radius:50%;background:#ffc850;border-color:#b07a20"></i>').join('')}${Array.from({ length: n1 }, () => '<i style="width:22px;height:22px;border-radius:50%;background:#e2d4b8;border-color:#8a7a5a"></i>').join('')}</div>`;
function moneyRound(i) {
  const L = S.level;
  if (L === 0) {
    if (i === 0) { const a = R(1, 3), b = R(1, 4); return { q: X(`Koin emas besar bernilai 5, koin perak kecil bernilai 1. Berapa nilai semua koin ini?`, 'A big gold coin is worth 5 and a small silver coin is worth 1. What are all these coins worth?'), a: 5 * a + b, hint: X('Hitung koin emas dulu (5, 10, 15), lalu tambah koin perak.', 'Count the gold coins first (5, 10, 15), then add the silver ones.'), exp: `${Array(a).fill(5).join(' + ')} + ${b} = ${5 * a + b}`, visual: coinVis(a, b) }; }
    if (i === 1) { const a = R(5, 15), b = R(1, a - 2); return { q: X(`Bendahara punya ${a} koin. ${b} koin dipakai membeli roti. Berapa koin tersisa?`, `The treasurer has ${a} coins. ${b} coins buy bread. How many are left?`), a: a - b, hint: X('Kurangi koin yang dipakai.', 'Subtract the coins spent.'), exp: `${a} − ${b} = ${a - b}` }; }
    const p = R(2, 5), k = R(2, 4); return { q: X(`Satu apel harganya ${p} koin. Berapa koin untuk ${k} apel?`, `One apple costs ${p} coins. How many coins for ${k} apples?`), a: p * k, hint: X(`Tambahkan ${p} sebanyak ${k} kali.`, `Add ${p} ${k} times.`), exp: `${Array(k).fill(p).join(' + ')} = ${p * k}` };
  }
  if (L === 1) {
    if (i === 0) { const pr = R(3, 18) * 500, pay = pr < 5000 ? 5000 : pr < 10000 ? 10000 : 20000; return { q: X(`Harga roti istana ${rp(pr)}. Dibayar ${rp(pay)}. Berapa kembaliannya? (angkanya saja)`, `Palace bread costs ${rp(pr)}. You pay ${rp(pay)}. How much change? (numbers only)`), a: pay - pr, hint: X('Uang yang dibayar dikurangi harga.', 'Money paid minus the price.'), exp: `${rp(pay)} − ${rp(pr)} = ${rp(pay - pr)}` }; }
    if (i === 1) { const a = R(2, 9) * 1000, b = R(1, 9) * 500; return { q: X(`Ayu membeli pita ${rp(a)} dan bunga ${rp(b)}. Berapa rupiah semuanya? (angkanya saja)`, `Ayu buys a ribbon for ${rp(a)} and a flower for ${rp(b)}. How many rupiah in all? (numbers only)`), a: a + b, hint: X('Jumlahkan kedua harga.', 'Add both prices.'), exp: `${rp(a)} + ${rp(b)} = ${rp(a + b)}` }; }
    const p = R(2, 9) * 1000, k = R(2, 5); return { q: X(`Satu buku harganya ${rp(p)}. Berapa rupiah untuk ${k} buku? (angkanya saja)`, `One book costs ${rp(p)}. How many rupiah for ${k} books? (numbers only)`), a: p * k, hint: X('Kalikan harga dengan banyak buku.', 'Multiply the price by the books.'), exp: `${k} × ${rp(p)} = ${rp(p * k)}` };
  }
  if (L === 2) {
    if (i === 0) { const pr = pick([40000, 60000, 80000, 100000, 120000]), d = pick([10, 20, 25, 50]); return { q: X(`Harga mahkota mainan ${rp(pr)}, diskon ${d}%. Berapa harganya setelah diskon? (angkanya saja)`, `A toy crown costs ${rp(pr)} with ${d}% off. What is the price after the discount? (numbers only)`), a: pr * (100 - d) / 100, hint: X(`Hitung ${d}% dari harga, lalu kurangi.`, `Work out ${d}% of the price, then subtract.`), exp: `${rp(pr)} − ${d}% = ${rp(pr * (100 - d) / 100)}` }; }
    if (i === 1) { const w = pick([2000, 5000, 10000]), t = R(4, 12); return { q: X(`Ayu menabung ${rp(w)} setiap minggu. Berapa minggu sampai tabungannya ${rp(w * t)}?`, `Ayu saves ${rp(w)} every week. How many weeks until she has ${rp(w * t)}?`), a: t, hint: X('Bagi target tabungan dengan tabungan per minggu.', 'Divide the goal by the weekly saving.'), exp: `${rp(w * t)} : ${rp(w)} = ${t}` }; }
    const a = R(3, 8), pa = R(2, 6) * 1000, b = R(2, 5), pb = R(3, 9) * 500; return { q: X(`Membeli ${a} roti seharga ${rp(pa)} dan ${b} susu seharga ${rp(pb)}. Berapa rupiah totalnya? (angkanya saja)`, `Buy ${a} loaves at ${rp(pa)} and ${b} milks at ${rp(pb)}. Total in rupiah? (numbers only)`), a: a * pa + b * pb, hint: X('Hitung tiap barang, lalu jumlahkan.', 'Work out each item, then add.'), exp: `${a} × ${rp(pa)} + ${b} × ${rp(pb)} = ${rp(a * pa + b * pb)}` };
  }
  if (i === 0) { const m = pick([100000, 200000, 500000, 1000000]), r = pick([5, 6, 8, 10]); return { q: X(`Kas kerajaan menyimpan ${rp(m)} di bank dengan bunga ${r}% per tahun. Berapa bunga setelah 1 tahun? (angkanya saja)`, `The royal treasury keeps ${rp(m)} in a bank at ${r}% interest a year. How much interest after 1 year? (numbers only)`), a: m * r / 100, hint: X(`Bunga = ${r}/100 × tabungan.`, `Interest = ${r}/100 × savings.`), exp: `${r}% × ${rp(m)} = ${rp(m * r / 100)}` }; }
  if (i === 1) { const pr = pick([50000, 80000, 120000, 200000]), d = pick([10, 20, 25]), d2 = pick([10, 20]); const p1 = pr * (100 - d) / 100, p2 = p1 * (100 - d2) / 100; if (!Number.isInteger(p2)) return moneyRound(i); return { q: X(`Jubah kerajaan ${rp(pr)} didiskon ${d}%, lalu didiskon lagi ${d2}%. Berapa harga akhirnya? (angkanya saja)`, `A royal cloak costs ${rp(pr)}, ${d}% off, then another ${d2}% off. Final price? (numbers only)`), a: p2, hint: X('Diskon kedua dihitung dari harga setelah diskon pertama.', 'The second discount comes off the already reduced price.'), exp: `${rp(pr)} → ${rp(p1)} → ${rp(p2)}` }; }
  const k = R(3, 9), p = R(2, 9) * 5000, pay = Math.ceil((k * p + 1) / 50000) * 50000; return { q: X(`Bendahara membeli ${k} lentera seharga ${rp(p)} dan membayar ${rp(pay)}. Berapa kembaliannya? (angkanya saja)`, `The treasurer buys ${k} lanterns at ${rp(p)} and pays ${rp(pay)}. How much change? (numbers only)`), a: pay - k * p, hint: X('Hitung total belanja, lalu kurangkan dari uang yang dibayar.', 'Work out the total, then take it from the money paid.'), exp: `${rp(pay)} − ${k} × ${rp(p)} = ${rp(pay - k * p)}` };
}
function talkUntung() { const W_ = who('Bendahara Untung', X('Penjaga kas kerajaan', 'Keeper of the royal treasury'), '#ffb020'); talk([P_('Bendahara Untung', X('Penjaga kas kerajaan', 'Keeper of the royal treasury'), '#ffb020', X('Buku kas kerajaan berantakan karena kabut! Bantu aku menghitung harta, belanja, dan tabungan.', 'The royal ledger is a mess because of the fog! Help me count treasure, shopping and savings.'))], [{ label: X('Hitung harta', 'Count the treasure'), fn: () => keypadPuzzle({ title: X('Hitung Harta', 'Count the Treasure'), rounds: [moneyRound(0), moneyRound(1), moneyRound(2)], whoHtml: W_, winTitle: X('Kas kerajaan rapi!', 'The treasury is in order!'), winText: X('Untung bisa membayar semua kebutuhan pesta.', 'Untung can pay for everything the feast needs.'), onWin: (sv) => setStars('k_money', sv) }) }, { label: X('Nanti dulu', 'Later') }]); }
function talkNusa() { talk([P_('Kartografer Nusa', X('Pembuat peta', 'Mapmaker'), '#7b4fd6', X('Peta Nusantara di perpustakaan raja memudar. Bantu aku mengingat pulau, provinsi, dan negara-negara!', 'The archipelago map in the royal library is fading. Help me remember the islands, provinces and countries!'))], [{ label: X('Buka peta', 'Open the map'), fn: () => runQuiz({ title: X('Peta Nusantara', 'Map of the Archipelago'), kind: 'nusantara', whoHtml: who('Kartografer Nusa', X('Pembuat peta', 'Mapmaker'), '#7b4fd6'), onWin: (sv) => setStars('k_map', sv) }) }, { label: X('Nanti dulu', 'Later') }]); }
// Cermin Simetri
function symmetryRound(i) {
  const L = S.level;
  if (L === 3 && i === 2) { const opts = [X('Persegi', 'Square'), X('Persegi panjang', 'Rectangle'), X('Segitiga sama kaki', 'Isosceles triangle'), X('Jajar genjang', 'Parallelogram')]; const o = shuffle(opts.map((t, k) => ({ t, k }))); return { q: X('Bangun datar mana yang punya 4 sumbu simetri?', 'Which flat shape has 4 lines of symmetry?'), opts: o.map((x) => x.t), a: o.findIndex((x) => x.k === 0), hint: X('Lipat bangunnya di kepala: tegak, mendatar, dan dua diagonal.', 'Fold the shape in your head: up, across and both diagonals.'), exp: X('Persegi punya 4 sumbu simetri: tegak, mendatar, dan dua diagonal.', 'A square has 4 lines of symmetry: vertical, horizontal and both diagonals.') }; }
  const n = L === 0 ? 4 : L === 1 ? 6 : 8, m = L === 0 ? 3 : L === 1 ? 4 : 5, h = n / 2, dens = L === 0 ? 0.4 : 0.45;
  let rows; do { rows = Array.from({ length: m }, () => { const left = Array.from({ length: h }, () => (Math.random() < dens ? '#' : '.')).join(''); return left + left.split('').reverse().join(''); }); } while (rows.join('').split('#').length - 1 < (L === 0 ? 4 : 8));
  return { q: X('Warnai kotak di sisi kanan supaya gambarnya simetris seperti bayangan cermin.', 'Colour the squares on the right so the picture mirrors the left side.'), mirror: { n, rows }, hint: X('Kotak di sebelah garis cermin berpasangan dengan kotak tepat di seberangnya.', 'Each square pairs with the one straight across the mirror line.'), exp: X('Sisi kanan sama persis dengan sisi kiri, hanya terbalik.', 'The right side matches the left, just flipped.') };
}
function talkLila() { const W_ = who('Pelukis Lila', X('Pelukis istana', 'Royal painter'), '#ff6a9a'); talk([P_('Pelukis Lila', X('Pelukis istana', 'Royal painter'), '#ff6a9a', X('Kabut menghapus separuh lukisan jendela istana! Bantu aku melukis sisi yang hilang supaya simetris.', 'The fog erased half of the palace window paintings! Help me paint the missing side so it is symmetric.'))], [{ label: X('Mulai melukis', 'Start painting'), fn: () => keypadPuzzle({ title: X('Cermin Simetri', 'Mirror Symmetry'), rounds: [symmetryRound(0), symmetryRound(1), symmetryRound(2)], whoHtml: W_, winTitle: X('Lukisannya indah!', 'The paintings are beautiful!'), winText: X('Jendela istana berkilau lagi.', 'The palace windows sparkle again.'), onWin: (sv) => setStars('k_mirror', sv) }) }, { label: X('Nanti dulu', 'Later') }]); }
// Irama Angka (drawbridge)
const gcd = (a, b) => (b ? gcd(b, a % b) : a), lcm = (a, b) => a / gcd(a, b) * b;
function ritmeRound(i) {
  const L = S.level;
  const middle = (maxStep) => { const d = R(1, maxStep), s = R(1, 20); const seq = [s, s + d, s + 2 * d, s + 3 * d, s + 4 * d]; const k = R(1, 3); return { q: X('Lonceng istana berbunyi berirama. Angka berapa yang hilang?', 'The palace bells ring in a pattern. Which number is missing?'), a: seq[k], hint: X('Cari selisih dua angka yang berdekatan.', 'Find the gap between neighbouring numbers.'), exp: X(`Setiap langkah bertambah ${d}.`, `Each step adds ${d}.`), visual: `<div class="display" style="background:#46547b;color:#ffe9a0;font-size:24px">${seq.map((x, j) => (j === k ? '?' : x)).join('  ·  ')}</div>` }; };
  if (L === 0) return middle(i === 2 ? 5 : i === 1 ? 3 : 2);
  if (L === 1) return i === 0 ? middle(9) : seqRound();
  if (i === 2) return seqRound();
  if (i === 0) { const [a, b] = pick(L === 2 ? [[2, 3], [3, 4], [4, 6], [6, 8], [3, 5], [4, 10]] : [[6, 9], [8, 12], [9, 12], [10, 15], [12, 18], [6, 10]]); return { q: X(`Lonceng A berbunyi setiap ${a} menit, lonceng B setiap ${b} menit. Keduanya baru berbunyi bersama. Setelah berapa menit mereka berbunyi bersama lagi?`, `Bell A rings every ${a} minutes, bell B every ${b}. They just rang together. After how many minutes do they ring together again?`), a: lcm(a, b), hint: X('Cari KPK kedua bilangan.', 'Find the lowest common multiple.'), exp: X(`KPK ${a} dan ${b} = ${lcm(a, b)}`, `LCM of ${a} and ${b} = ${lcm(a, b)}`) }; }
  const [a, b] = pick(L === 2 ? [[12, 18], [16, 24], [20, 30], [18, 24], [15, 25]] : [[24, 36], [36, 48], [30, 45], [42, 56], [48, 72]]); return { q: X(`Ada ${a} mawar dan ${b} melati. Semua dibagi ke keranjang dengan isi sama banyak. Paling banyak berapa keranjang?`, `There are ${a} roses and ${b} jasmines, split into baskets that are all the same. What is the most baskets possible?`), a: gcd(a, b), hint: X('Cari FPB kedua bilangan.', 'Find the greatest common factor.'), exp: X(`FPB ${a} dan ${b} = ${gcd(a, b)}`, `GCF of ${a} and ${b} = ${gcd(a, b)}`) };
}
function talkNada() {
  const A = ['Pemusik Nada', X('Penjaga jembatan angkat', 'Drawbridge keeper'), '#46547b'];
  const run = () => keypadPuzzle({ title: X('Irama Angka', 'Number Rhythm'), rounds: [ritmeRound(0), ritmeRound(1), ritmeRound(2)], whoHtml: who(...A), winTitle: X('Jembatan turun!', 'The drawbridge is down!'), winText: X('Sekarang kamu bisa menyeberang ke Halaman Dalam.', 'You can now cross to the inner courtyard.'), onWin: (sv) => { const first = !F7().path; F7().path = true; setStars('k_path', sv); if (first) FK.lowerNow = true; }, after: () => { if (FK.lowerNow) { FK.lowerNow = false; lowerBridge(); flash(); toast(X('Jembatan angkat turun!', 'The drawbridge is lowered!')); } } });
  if (F7().path) return talk([P_(...A, X('Jembatan sudah turun. Main lagi untuk bintang?', 'The bridge is down. Play again for stars?'))], [{ label: X('Main lagi', 'Play again'), fn: run }, { label: X('Tidak', 'No') }]);
  talk([P_(...A, X('Lord Nebula menaikkan jembatan dan mengunci rodanya dengan irama angka. Tebak iramanya, dan jembatan akan turun!', 'Lord Nebula raised the bridge and locked its wheel with a number rhythm. Guess the rhythm and the bridge comes down!'))], [{ label: X('Mainkan iramanya', 'Play the rhythm'), fn: run }, { label: X('Nanti dulu', 'Later') }]);
}
function talkPalaceDoor() {
  const D = [X('Gerbang Istana', 'Palace Gate'), X('Kunci Tujuh Kristal', 'Seven Crystal Lock'), '#bb527a'];
  if (F7().door) return talk([P_(...D, X(`Gerbang sudah terbuka. ${starStr(W7().stars.k_door || 0)}`, `The gate is open. ${starStr(W7().stars.k_door || 0)}`))], (W7().stars.k_door || 0) < 3 ? [{ label: X('Pecahkan lagi', 'Crack it again'), fn: runPalaceDoor }, { label: X('Tidak', 'No') }] : null);
  if (stars7Total() < BOSS_STARS) return talk([P_(...D, X(`Tujuh permata di gerbang masih redup. Kumpulkan ${BOSS_STARS} bintang dulu (sekarang ${stars7Total()}).`, `The seven gems on the gate are still dim. Collect ${BOSS_STARS} stars first (now ${stars7Total()}).`))]);
  talk([P_(...D, X('Tujuh permata menyala. Pecahkan tiga sandi terakhir: irama, angka Romawi, dan koordinat peta!', 'The seven gems glow. Crack the last three codes: a rhythm, Roman numerals and map coordinates!'))], [{ label: X('Pecahkan', 'Crack it'), fn: runPalaceDoor }, { label: X('Nanti dulu', 'Later') }]);
}
function runPalaceDoor() { keypadPuzzle({ title: X('Kunci Tujuh Kristal', 'Seven Crystal Lock'), rounds: [seqRound(), romanRound(0), coordRound()], whoHtml: who(X('Gerbang Istana', 'Palace Gate'), X('Kunci Tujuh Kristal', 'Seven Crystal Lock'), '#bb527a'), winTitle: X('Gerbang istana terbuka!', 'The palace gate opens!'), winText: X('Lord Nebula menunggu di ruang singgasana.', 'Lord Nebula waits in the throne room.'), onWin: (sv) => { F7().door = true; setStars('k_door', sv); }, after: () => { flash(); toast(X('Gerbang terbuka!', 'Gate opened!')); } }); }
function talkNebula() {
  if (stars7Total() < BOSS_STARS) return talk([P_(...NEB(), X(`Hahaha! Kamu baru punya ${stars7Total()} bintang. Kembali dengan ${BOSS_STARS}!`, `Hahaha! You only have ${stars7Total()} stars. Come back with ${BOSS_STARS}!`))]);
  talk([P_(...NEB(), X('Jadi kau sampai juga di singgasanaku. Kabutku sudah menelan enam pulau, dan sekarang aku akan menelan ingatanmu!', 'So you made it to my throne. My fog swallowed six islands, and now I will swallow your memory!')), P_(...KING(), X('Kamu sudah belajar begitu banyak di setiap pulau. Gunakan semuanya sekarang. Kami percaya padamu!', 'You learned so much on every island. Use it all now. We believe in you!'))], [{ label: X('Mulai duel terakhir', 'Start the final duel'), fn: () => startDuel('k_boss') }, { label: X('Nanti dulu', 'Later') }]);
}
function rewardHTML7() { return `<div class="fb good"><b>${esc(X('Hadiah akhir petualangan', 'Final reward'))}</b>${esc(X('Kristal Pengetahuan · +300 koin · Lencana Pahlawan Kerajaan · Mahkota Pahlawan (topi khusus, tidak dijual di toko)', 'Crystal of Knowledge · +300 coins · Kingdom Hero badge · Hero Crown (special hat, not sold in the shop)'))}</div>`; }
function sumHTML7() { return `<div class="sumgrid"><div><b>${stars7Total()}/39</b>${esc(X('bintang', 'stars'))}</div><div><b>${S.coins}</b>${esc(X('koin', 'coins'))}</div><div><b>${S.crystals}/7</b>${esc(X('kristal', 'crystals'))}</div></div>`; }
function bossWin7() {
  sfx('crystal');
  refreshWorld(); updateHUD(); flash();
  talk([
    P_(...NEB(), X('Tidak… cahaya kristalnya terlalu terang…', 'No… the crystal light is too bright…')),
    P_(...KING(), X('Ini saatnya! Nyalakan Cahaya Tujuh Kristal dengan semua yang sudah kamu pelajari.', 'Now is the time! Light up the Seven Crystal Glow with everything you have learned.'))
  ], [{ label: X('Nyalakan cahaya', 'Light it up'), fn: () => runQuiz({ title: X('Cahaya Tujuh Kristal', 'Seven Crystal Glow'), kind: 'any', n: 5, pass: 0, whoHtml: who(...KING()), onWin: () => {}, after: ending7 }) }, { label: X('Nanti saja', 'Maybe later'), fn: ending7 }]);
}
function ending7() {
  FK.fire.forEach((g, i) => { g.visible = true; setTimeout(() => { g.visible = false; }, 9000 + i * 300); }); flash();
  talk([
    P_(...NEB(), X('Aku… aku cuma ingin semua orang memperhatikanku. Karena tak ada yang mengajakku bermain, aku membuat semua orang lupa.', 'I… I only wanted everyone to notice me. No one ever asked me to play, so I made everyone forget.')),
    P_('Nebi', X('Kabut yang sudah baik', 'The fog, now kind'), '#b6a0ff', X('Kabutku hilang. Bolehkah aku belajar bersama kalian? Panggil aku Nebi.', 'My fog is gone. May I learn with you all? Call me Nebi.')),
    P_(...KING(), X(`Tujuh kristal sudah pulang! Kerajaan Pengetahuan bersinar lagi. Terima kasih, Pahlawan ${S.name}! Semua pulau tetap terbuka untuk dimainkan lagi.`, `All seven crystals are home! The Kingdom of Knowledge shines again. Thank you, Hero ${S.name}! Every island stays open to play again.`), sumHTML7() + rewardHTML7())
  ], [{ label: X('Pakai Mahkota Pahlawan', 'Wear the Hero Crown'), fn: () => { S.hat = 'hero'; save(); makePlayer(); toast(X('Mahkota Pahlawan terpasang!', 'Hero Crown on!')); setTimeout(unlockScene8, 2600); } }, { label: X('Nanti saja', 'Maybe later'), fn: () => setTimeout(unlockScene8, 900) }]);
}
function talkNebi() { talk([P_('Nebi', X('Kabut yang sudah baik', 'The fog, now kind'), '#b6a0ff', pick([X('Hari ini aku belajar perkalian 7. Seru sekali!', 'Today I learned the 7 times table. So much fun!'), X('Terima kasih sudah mau berteman denganku.', 'Thank you for being my friend.'), X('Aku sekarang membantu Raja menjaga perpustakaan.', 'I help the King look after the library now.')]))]); }

/* ================= World 8: Rainbow Sky (secret island, v0.9.0) ================= */
const SZ = 900; const FS = {};
const RB = [0xff9aa2, 0xffc48c, 0xffe58f, 0xa8e6b0, 0x9fd3ff, 0xa7b4f5, 0xc9a7f5];
const RBH = ['#ff9aa2', '#ffc48c', '#ffe58f', '#a8e6b0', '#9fd3ff', '#a7b4f5', '#c9a7f5'];
function puff(par, x, y, z, s, c = 0xffffff, o, keep) { box(par, x, y, z, 2.2 * s, 1.0 * s, 1.8 * s, c, false, o, keep); box(par, x - 0.75 * s, y + 0.3 * s, z, 1.2 * s, 1.0 * s, 1.3 * s, c, false, o, keep); box(par, x + 0.6 * s, y + 0.4 * s, z + 0.1 * s, 1.3 * s, 1.1 * s, 1.4 * s, c, false, o, keep); }
function rainbowArch(par, x, y, z, r, rot = 0, sz = 0.5) {
  const g = grp(x, y, z, par); g.rotation.y = rot;
  RB.forEach((c, i) => { const rr = r - i * sz * 0.72; for (let k = 0; k <= 14; k++) { const a = Math.PI * k / 14; box(g, Math.cos(a) * rr, Math.sin(a) * rr, 0, sz, sz, sz * 0.7, c, false); } });
  return g;
}
function skyTree(x, z, s = 1) { const g = grp(x, 0, z); occl.push(g); g.scale.setScalar(s); box(g, 0, 1.4, 0, 0.6, 2.8, 0.6, 0xd9c8f0); puff(g, 0, 3.2, 0, 1.2, 0xffffff); box(g, 0, 3.9, 0, 1.2, 0.6, 1.2, 0xffd6e6); circ(x, z, 0.7 * s, 3); }
function skyBook(c) { const g = new THREE.Group(); box(g, 0, 0.35, 0, 0.7, 0.18, 0.95, c); box(g, 0.04, 0.35, 0, 0.62, 0.12, 0.88, 0xfff8ec, false); box(g, -0.33, 0.35, 0, 0.06, 0.2, 0.95, c); gem(g, 0, 0.75, 0, 0.12, c); return g; }
function buildSky() {
  area(-28, 28, SZ - 24, SZ + 24, 'sky'); area(-3, 3, SZ + 24, SZ + 31, 'dock8');
  // two floating clouds with a sky gap between them
  box(scene, -11, -1.6, SZ, 34, 3, 48, 0xe4ddff); box(scene, -11, -0.15, SZ, 34, 0.3, 48, 0xfbf8ff);
  box(scene, 21, -1.6, SZ, 14, 3, 48, 0xe4ddff); box(scene, 21, -0.15, SZ, 14, 0.3, 48, 0xfbf8ff);
  for (let i = 0; i < 26; i++) { const e = i % 4; const x = e === 0 ? -29 : e === 1 ? 29 : -26 + rnd() * 52, z = e === 2 ? SZ - 25 : e === 3 ? SZ + 25 : SZ - 22 + rnd() * 44; if (x > 5 && x < 15) continue; puff(scene, x, -1.4 - rnd() * 1.2, z, 1.2 + rnd() * 0.8, 0xf6f3ff); }
  waters.push({ x0: 6, x1: 14, z0: SZ - 24, z1: SZ + 24, sky: true });
  FS.gap = box(scene, 10, -3, SZ, 8, 0.1, 48, 0xbfe4ff, false, { transparent: true, opacity: 0.55 }, true);
  for (const x of [5.6, 14.4]) box(scene, x, 0.25, SZ, 0.8, 0.5, 48, 0xffffff);
  for (let i = 0; i < 12; i++) box(scene, 0, 0.05, SZ + 24.5 + i * 0.55, 6, 0.18, 0.5, i % 2 ? 0xffe3ef : 0xf6e9ff);
  FS.ship = shipModel(0, SZ + 35, 0); for (const z of [SZ + 31, SZ + 35, SZ + 39]) puff(scene, 0, -1.2, z, 1.6, 0xffffff);
  path(-4, SZ + 18, 3.2, 12, 0xf2e9ff); path(-10, SZ + 10, 24, 3.2, 0xf2e9ff); path(-10, SZ - 2, 3.2, 22, 0xf2e9ff); path(-2, SZ - 12, 18, 3.2, 0xf2e9ff);
  for (let i = 0; i < 7; i++) path(-10, SZ + 9.4 + i * 0.2, 24, 0.2, RB[i]);
  // the big rainbow over the island (fades with the fog, shines again when stages are done)
  FS.bigRain = rainbowArch(scene, -6, 0, SZ - 14, 15, 0, 0.9);
  // balloon bridge across the sky gap (appears after Captain Kapas's stage)
  FS.bridgeP = plat(10, SZ, 9, 3, 0.25, 0xffffff, 0xf1eaff); FS.bridgeP.mesh.visible = false; FS.bridgeP.on = false;
  FS.bbr = grp(10, 0, SZ); for (let i = 0; i < 9; i++) box(FS.bbr, -4 + i, 0.15, 0, 0.95, 0.3, 3, i % 2 ? 0xfff2f7 : 0xffffff);
  [[-4, -1.4], [4, -1.4], [-4, 1.4], [4, 1.4], [0, -1.4], [0, 1.4]].forEach(([x, z], k) => { box(FS.bbr, x, 2.2, z, 0.06, 4, 0.06, 0xb6a0ff, false); box(FS.bbr, x, 4.6, z, 1.0, 1.2, 1.0, RB[k], false, { roughness: 0.4 }); });
  FS.bbr.position.y = 9;
  // north-west: Menara Bintang (star tower)
  const ob = grp(-18, 0, SZ - 18); occl.push(ob);
  box(ob, 0, 2, 0, 18, 4, 11, 0xf4efff); box(ob, 0, 4.3, 0, 18.6, 0.6, 11.6, 0xa7b4f5); box(ob, 0, 5.4, 0, 12, 1.6, 7, 0xf4efff); box(ob, 0, 6.6, 0, 8, 0.8, 5, 0xa7b4f5); box(ob, 0, 7.6, 0, 4, 1.2, 3, 0xffffff);
  box(ob, 1.5, 8.6, 0, 3.2, 0.6, 0.6, 0x7b62d8); for (let i = 0; i < 6; i++) box(ob, -7.5 + i * 3, 2, 5.52, 0.7, 3.6, 0.2, 0xe9e2ff);
  box(ob, 0, 1.3, 5.53, 2.4, 2.6, 0.08, 0x7b62d8, false); for (const x of [-4, 4]) box(ob, x, 2.4, 5.54, 1.4, 1.4, 0.05, 0xbfe6ff, false);
  for (let i = 0; i < 5; i++) gem(ob, -6 + i * 3, 10 + (i % 2) * 0.8, 0, 0.3, 0xffe58f);
  solid(-28, -8, SZ - 24, SZ - 12);
  lampPost(-22, SZ - 4); lampPost(2, SZ + 14); lampPost(2, SZ - 8);
  // cottages and stalls of the sky town
  cottage(-16, SZ + 17, 0xff9aa2); cottage(-24, SZ + 8, 0xa7b4f5); cottage(-9, SZ + 21.5, 0x9fd3ff);
  // Iris's rainbow fountain
  const fo = grp(-6, 0, SZ + 5); occl.push(fo); box(fo, 0, 0.4, 0, 6, 0.8, 4, 0xffffff); FS.pool = box(fo, 0, 0.85, 0, 5, 0.1, 3, 0xbfe4ff, false, { roughness: 0.15 }); FS.fRain = rainbowArch(fo, 0, 0.9, 0, 2.2, 0, 0.32); solid(-9, -3, SZ + 3, SZ + 7);
  // Wren's bird post
  const po = grp(-14, 0, SZ + 13.4); box(po, 0, 0.5, 0, 3.4, 1, 1.4, 0xffd6e6); for (const x of [-1.6, 1.6]) box(po, x, 1.5, 0.6, 0.14, 3, 0.14, 0xb6a0ff); box(po, 0, 3, 0.4, 3.8, 0.2, 2, 0x9fd3ff);
  for (let i = 0; i < 4; i++) { box(po, -1.2 + i * 0.8, 1.3, 0, 0.6, 0.5, 0.5, RB[i * 2]); box(po, -1.2 + i * 0.8, 1.3, 0.26, 0.16, 0.16, 0.02, 0x46547b, false); } solid(-15.8, -12.2, SZ + 12.6, SZ + 14.2);
  // Professor Cumulus's weather station
  const ws = grp(-21, 0, SZ + 1); occl.push(ws); box(ws, 0, 1.2, 0, 3, 2.4, 3, 0xffffff); box(ws, 0, 2.6, 0, 3.4, 0.4, 3.4, 0x9fd3ff); box(ws, 0, 3.6, 0, 0.12, 1.6, 0.12, 0x7b62d8); FS.vane = grp(0, 4.3, 0, ws); box(FS.vane, 0, 0, 0, 1.6, 0.12, 0.12, 0xffc48c); box(FS.vane, 0.8, 0, 0, 0.3, 0.3, 0.06, 0xff9aa2); box(ws, 0, 0.6, -1.55, 1.2, 1.2, 0.1, 0x7b62d8, false); solid(-22.5, -19.5, SZ - 0.5, SZ + 2.5);
  // star board (Orin), floating shelves (Lyra), telescope (Stella), balloon basket (Kapas)
  const sb = grp(-14, 0, SZ - 5); box(sb, 0, 1, 0, 0.2, 2, 0.2, 0x7b62d8); box(sb, 0, 2.3, 0, 2.4, 1.4, 0.12, 0x2b2d5a); for (const [x, y] of [[-0.8, 2.6], [-0.3, 2.1], [0.2, 2.5], [0.7, 2.0], [0.9, 2.7]]) box(sb, x, y, 0.08, 0.14, 0.14, 0.04, 0xffe58f, false, { emissive: 0xffd060, emissiveIntensity: 0.8 }, true); circ(-14, SZ - 5, 0.5);
  FS.shelf = grp(-26, 0, SZ - 9); box(FS.shelf, 0, 0.3, 0, 1.4, 0.6, 1.4, 0xffffff); for (let k = 0; k < 3; k++) { const sh = grp(0, 1.4 + k * 0.9, 0, FS.shelf); box(sh, 0, 0, 0, 2.2, 0.12, 0.8, 0xd9c8f0); for (let j = 0; j < 4; j++) box(sh, -0.8 + j * 0.5, 0.3, 0, 0.3, 0.5, 0.6, RB[(j + k * 2) % 7]); } circ(-26, SZ - 9, 0.8);
  const tl = grp(4.6, 0, SZ + 11.6); box(tl, 0, 0.6, 0, 0.6, 1.2, 0.6, 0xd9c8f0); const tb = box(tl, 0, 1.6, 0.3, 0.4, 0.4, 1.6, 0x7b62d8); tb.rotation.x = -0.6; circ(4.6, SZ + 11.6, 0.5);
  const bk = grp(2.5, 0, SZ + 4.5); box(bk, 0, 0.5, 0, 1.4, 1, 1.4, 0xc89660); for (const [x, z] of [[-0.6, -0.6], [0.6, -0.6], [-0.6, 0.6], [0.6, 0.6]]) box(bk, x, 1.6, z, 0.06, 1.2, 0.06, 0x8a5a34, false); box(bk, 0, 3.2, 0, 2.2, 2, 2.2, 0xff9aa2); box(bk, 0, 4.4, 0, 1.6, 0.6, 1.6, 0xffc48c); circ(2.5, SZ + 4.5, 0.8);
  [[-26, SZ + 22, 1], [-27, SZ - 2, 0.9], [-12, SZ - 8, 0.9], [2, SZ - 5, 0.85], [24, SZ + 22, 0.9], [18, SZ + 20, 0.8]].forEach((q) => skyTree(...q));
  // east cloud: the Cloud Library with the Four-Knowledge Gate
  const hall = grp(21, 0, SZ - 30); occl.push(hall);
  box(hall, 0, -0.2, 0, 13, 0.4, 13, 0xfbf8ff); for (let i = 0; i < 4; i++) box(hall, 0, 0.02, -4 + i * 2.6, 3, 0.04, 2, RB[i + 2], false);
  box(hall, 0, 3, -6.3, 14, 6, 0.6, 0xf4efff); for (const x of [-6.6, 6.6]) box(hall, x, 3, 0, 0.6, 6, 13, 0xf4efff);
  for (const x of [-5.8, 5.8]) for (let k = 0; k < 3; k++) { box(hall, x, 1 + k * 1.6, -2, 0.9, 0.12, 6, 0xd9c8f0); for (let j = 0; j < 6; j++) box(hall, x, 1.35 + k * 1.6, -4.4 + j * 0.9, 0.6, 0.55, 0.3, RB[(j + k) % 7]); }
  for (let i = 0; i < 6; i++) box(hall, -3 + i * 1.2, 3.8 + (i % 2) * 0.5, -5.6, 0.6, 0.8, 0.12, RB[i], false);
  FS.fall = []; for (let i = 0; i < 4; i++) FS.fall.push(box(hall, 2.6 + i * 0.6, 2.6, -1.5, 0.5, 5.2, 0.3, 0xffffff, false, { transparent: true, opacity: 0.55 }, true));
  areas.push(FS.room = { x0: 15, x1: 27, z0: SZ - 36, z1: SZ - 23.6, tag: 'skyhall', on: false });
  const fac = grp(21, 0, SZ - 22); occl.push(fac);
  for (const x of [-4.25, 4.25]) { box(fac, x, 3.5, 0, 5.5, 7, 4, 0xf4efff); for (let k = -2; k <= 2; k++) box(fac, x + k * 1.1, 7.3, 1.6, 0.6, 0.6, 0.6, 0xffffff); box(fac, x, 4.2, 2.02, 1.2, 1.6, 0.05, 0xbfe6ff, false); }
  box(fac, 0, 6, 0, 3, 2, 4, 0xf4efff); box(fac, 0, 7.4, 0, 4, 0.8, 4.4, 0xa7b4f5); skyBookIcon(fac);
  for (const x of [-7.2, 7.2]) { box(fac, x, 5, 0, 2.6, 10, 2.6, 0xe9e2ff); puff(fac, x, 10.6, 0, 1.4, 0xffffff); }
  FS.door = box(fac, 0, 2.5, 0, 3, 5, 0.8, 0x9fd3ff, true, { emissive: 0xc9a7f5, emissiveIntensity: 0.15 }, true);
  FS.locks = []; for (let i = 0; i < 4; i++) FS.locks.push(gem(fac, -0.9 + i * 0.6, 3.8, 0.45, 0.18, [0xff9aa2, 0xffe58f, 0xa8e6b0, 0x9fd3ff][i]));
  solid(14, 19.5, SZ - 24, SZ - 20); solid(22.5, 28, SZ - 24, SZ - 20);
  colliders.push(FS.doorCol = { rect: true, x0: 19.5, x1: 22.5, z0: SZ - 22.4, z1: SZ - 21.6, h: 99 });
  // cloud tower with low steps (secret chest on top)
  plat(24, SZ - 6, 3, 3, 4.2, 0xffffff, 0xf1eaff);
  [[8.1, 0.6], [6.9, 1.2], [5.7, 1.8], [4.5, 2.4], [3.3, 3.0], [2.1, 3.6]].forEach(([dz, h], k) => plat(24, SZ - 6 + dz, 1.8, 1.2, h, RB[k], 0xf1eaff)); // one straight staircase facing the town
  // fireworks for the ending
  FS.fire = []; for (let i = 0; i < 7; i++) { const g = gem(scene, -12 + i * 4, 14, SZ - 10 + (i % 2) * 8, 0.5, RB[i]); g.visible = false; FS.fire.push(g); }
  // rainbow bridge at the Royal Kingdom dock, shown once Lord Nebula is beaten
  FS.kRain = rainbowArch(scene, 0, 0, KZ + 31, 4.2, 0, 0.4); FS.kRain.visible = false;
  // NPCs
  const npc = (id, x, z, spec, kind, rot = 0) => { const g = character(spec, kind); g.position.set(x, 0, z); g.rotation.y = rot; scene.add(g); circ(x, z, 0.6); NPC[id] = g; return g; };
  npc('snebi', -4, SZ + 18.5, { skin: 0xd9c8f0, hair: 0x7b4fd6, shirt: 0xb6a0ff, pants: 0x46547b, acc: 0, hat: '' }, '', 0);
  npc('sking', 4, SZ + 19, { skin: 0xe6b287, hair: 0x8a5a34, shirt: 0xbb527a, pants: 0x46547b, acc: 0, hat: '' }, 'king', -0.3);
  npc('iris', -6, SZ + 8.2, { skin: 0xf1c9a5, hair: 0xff9aa2, shirt: 0xffe58f, pants: 0xa7b4f5, acc: 0, hat: '' }, '', 0);
  npc('wren', -14, SZ + 11.6, { skin: 0xd9a07a, hair: 0x5a3a28, shirt: 0x9fd3ff, pants: 0x46547b, acc: 0, hat: '' }, 'hatnpc', 0);
  npc('stella', 3, SZ + 10, { skin: 0xc98d64, hair: 0x2b2429, shirt: 0x7b62d8, pants: 0x30364a, acc: 0, hat: '' }, '', -0.3);
  npc('cumulus', -21, SZ - 1.2, { skin: 0xe9b991, hair: 0xeeeeee, shirt: 0xffffff, pants: 0x9fd3ff, acc: 0, hat: '' }, 'elder', 0.2);
  npc('orin', -14, SZ - 3, { skin: 0xa86b4c, hair: 0x14141c, shirt: 0x2b2d5a, pants: 0x30364a, acc: 0, hat: '' }, '', 0.2);
  npc('lyra', -22, SZ - 6.5, { skin: 0xf1c9a5, hair: 0x8a5a34, shirt: 0xa8e6b0, pants: 0x46547b, acc: 0, hat: '' }, '', 0.3);
  npc('kapas', 4, SZ + 2.5, { skin: 0xd9a07a, hair: 0xffffff, shirt: 0xff9aa2, pants: 0x46547b, acc: 0, hat: '' }, 'hatnpc', -0.5);
  npc('bulu', -20, SZ + 20, { skin: 0xf1c9a5, hair: 0xc9a7f5, shirt: 0xffc48c, pants: 0x46547b, acc: 0, hat: '' }, 'apron', 0.2);
  const mon = (id, kind, x, z, rot = 0, sc = 1) => { const g = monsterModel(kind); g.position.set(x, 0, z); g.rotation.y = rot; g.scale.setScalar(sc); scene.add(g); NPC[id] = g; circ(x, z, kind === 'mendung' ? 2.4 : 1.2); return g; };
  mon('s_m1', 'crow', -1, SZ - 1, 0.4); mon('s_m2', 'fairy', -17, SZ - 9, 0.3); mon('s_m3', 'cloudgolem', 19, SZ + 4, -0.3); mon('s_boss', 'mendung', 21, SZ - 29, 0);
  const chest = (x, z, y = 0, secret = false) => { const g = grp(x, y, z); if (!secret) box(g, 0, 0.1, 0, 2.4, 0.2, 2.0, 0xf2e9ff); box(g, 0, 0.62, 0, 1.6, 0.8, 1.05, secret ? 0x5a4a8a : 0x9fd3ff); const lid = grp(0, 1.02, -0.52, g); box(lid, 0, 0.12, 0.52, 1.66, 0.28, 1.1, secret ? 0x7a68b8 : 0xc9a7f5); for (const xx of [-0.6, 0.6]) box(g, xx, 0.64, 0.54, 0.16, 0.86, 0.08, 0xffe58f); box(g, 0, 0.8, 0.56, 0.26, 0.3, 0.1, 0xffe58f); g.userData.lid = lid; if (!y) circ(x, z, 0.9); return g; };
  NPC.s_c1 = chest(-26, SZ + 4); NPC.s_c2 = chest(23, SZ + 15); NPC.s_x1 = chest(24, SZ - 6, 4.2, true); NPC.s_x2 = chest(25, SZ - 33, 0, true);
  FS.books = [[-26, SZ + 23.5], [-26.5, SZ - 6], [-4, SZ - 22], [-13, SZ + 23.5], [-1, SZ + 7.5], [3, SZ - 16], [-27.3, SZ + 12]].map(([x, z], k) => { const g = skyBook(RB[k]); g.position.set(x, 0, z); scene.add(g); return { k, g, x, z }; });
}
function megaModel() {
  const g = new THREE.Group();
  box(g, 0, 2.6, 0, 5, 3, 4, 0xf4f7ff); box(g, -2.2, 3.4, 0.2, 2.6, 2.4, 3.2, 0xe8f1ff); box(g, 2.2, 3.6, -0.2, 2.8, 2.6, 3.2, 0xdfeaff); box(g, 0, 4.4, 0, 3, 1.6, 3, 0xffffff); box(g, 0, 1.0, 0, 4, 0.6, 3, 0xe8f1ff);
  for (const [x, y] of [[-1.7, 3.7], [1.7, 3.5], [-1.9, 1.8], [1.9, 1.9], [0, 4.05]]) { box(g, x, y, 2.02, 0.5, 0.5, 0.04, 0x9fd3ff, false); box(g, x, y, 2.04, 0.22, 0.22, 0.04, 0x7b62d8, false); }
  for (const x of [-0.7, 0.7]) { box(g, x, 3.0, 2.03, 0.34, 0.44, 0.04, 0x29394a, false); box(g, x + 0.08, 3.1, 2.05, 0.1, 0.12, 0.02, 0xffffff, false); box(g, x * 1.6, 2.55, 2.03, 0.4, 0.18, 0.04, 0xffb3c7, false); }
  box(g, 0, 2.3, 2.03, 0.8, 0.12, 0.04, 0x29394a, false); for (const x of [-0.46, 0.46]) box(g, x, 2.4, 2.03, 0.14, 0.14, 0.04, 0x29394a, false);
  rainbowArch(g, 0, 5.1, 0, 2.6, 0, 0.3);
  return g;
}
function skyBookIcon(par) { const g = grp(0, 8.4, 0.6, par); box(g, -0.45, 0, 0, 0.9, 0.12, 1.1, 0xffffff); box(g, 0.45, 0, 0, 0.9, 0.12, 1.1, 0xffffff); g.rotation.x = -0.9; gem(par, 0, 9.4, 0, 0.45, 0xc9a7f5); }

function defineTargets8() {
  const st = (id) => !W8().stars[id];
  const T8 = (o) => { o.w = 8; return T(o); };
  T8({ id: 's_nebi', x: -4, z: SZ + 18.5, mark: () => !F8().intro || (F8().intro && (F8().bookQ === 0 || (F8().bookQ === 1 && F8().books.length === 7))), label: () => X('Nebi · bicara', 'Nebi · talk'), act: talkNebi8 });
  T8({ id: 's_king', x: 4, z: SZ + 19, label: () => X('Raja Kensei · bicara', 'King Kensei · talk'), act: talkKing8 });
  T8({ id: 's_shop', x: -20, z: SZ + 20, label: () => X('Nona Bulu · Toko Kapas', 'Miss Bulu · Cotton Shop'), act: openShop });
  T8({ id: 's_ship', x: 0, z: SZ + 28.5, r: 3.4, label: () => X('Kapal · berlayar', 'Ship · sail'), act: () => shipMenu(8) });
  T8({ id: 's_c1', x: -26, z: SZ + 4, num: 1, mark: () => st('s_c1'), label: () => X('Peti Harta · 5 soal', 'Treasure Chest · 5 questions'), act: () => chestStage('s_c1') });
  T8({ id: 's_rain', x: -6, z: SZ + 8.2, num: 2, mark: () => st('s_rain'), label: () => X('Penjaga Iris · Pelangi Angka', 'Keeper Iris · Number Rainbow'), act: talkIrisSky });
  T8({ id: 's_post', x: -14, z: SZ + 11.6, num: 3, mark: () => st('s_post'), label: () => X('Tukang Pos Wren · Pos Burung Surat', 'Postman Wren · Bird Post'), act: talkWren });
  T8({ id: 's_spell', x: 3, z: SZ + 10, num: 4, mark: () => st('s_spell'), label: () => X('Astronom Stella · Eja Bintang', 'Astronomer Stella · Star Spelling'), act: talkStella });
  T8({ id: 's_m1', x: -1, z: SZ - 1, num: 5, r: 3, mark: () => !F8().monsters.s_m1, avail: () => !F8().monsters.s_m1, label: () => X('Gagak Badai · duel', 'Storm Crow · duel'), act: () => startDuel('s_m1') });
  T8({ id: 's_weather', x: -21, z: SZ - 1.2, num: 6, mark: () => st('s_weather'), label: () => X('Profesor Cumulus · Stasiun Cuaca', 'Professor Cumulus · Weather Station'), act: talkCumulus });
  T8({ id: 's_star', x: -14, z: SZ - 3, num: 7, mark: () => st('s_star'), label: () => X('Penjaga Malam Orin · Rasi Bintang', 'Night Keeper Orin · Star Patterns'), act: talkOrin });
  T8({ id: 's_shelf', x: -22, z: SZ - 6.5, num: 8, mark: () => st('s_shelf'), label: () => X('Pustakawan Lyra · Rak Buku Melayang', 'Librarian Lyra · Floating Shelves'), act: talkLyra });
  T8({ id: 's_m2', x: -17, z: SZ - 9, num: 9, r: 3, mark: () => !F8().monsters.s_m2, avail: () => !F8().monsters.s_m2, label: () => X('Peri Petir · duel', 'Thunder Fairy · duel'), act: () => startDuel('s_m2') });
  T8({ id: 's_path', x: 4, z: SZ + 2.5, num: 10, mark: () => !F8().path, label: () => X('Kapten Kapas · Jembatan Balon', 'Captain Kapas · Balloon Bridge'), act: talkKapas });
  T8({ id: 's_m3', x: 19, z: SZ + 4, num: 11, r: 3.2, mark: () => !F8().monsters.s_m3, avail: () => !F8().monsters.s_m3, label: () => X('Golem Awan · duel', 'Cloud Golem · duel'), act: () => startDuel('s_m3') });
  T8({ id: 's_c2', x: 23, z: SZ + 15, num: 12, mark: () => st('s_c2'), label: () => X('Peti Harta · 5 soal', 'Treasure Chest · 5 questions'), act: () => chestStage('s_c2') });
  T8({ id: 's_door', x: 21, z: SZ - 19.2, num: 13, r: 3, mark: () => !F8().door, label: () => X('Gerbang Empat Ilmu · 4 kunci', 'Four-Knowledge Gate · 4 locks'), act: talkSkyDoor });
  T8({ id: 's_x1', x: 24, z: SZ - 6, y: 4.2, mark: () => !F8().secrets.includes('s_x1'), avail: () => !F8().secrets.includes('s_x1'), label: () => X('Peti Rahasia', 'Secret Chest'), act: () => secretChest('s_x1') });
  T8({ id: 's_x2', x: 25, z: SZ - 33, mark: () => !F8().secrets.includes('s_x2'), avail: () => !F8().secrets.includes('s_x2'), label: () => X('Peti Rahasia', 'Secret Chest'), act: () => secretChest('s_x2') });
  T8({ id: 's_boss', x: 21, z: SZ - 29, r: 4.6, mark: () => !F8().boss && stars8Total() >= BOSS_STARS, avail: () => !F8().boss, label: () => X('Mega Mendung · bos rahasia', 'Mega Mendung · secret boss'), act: talkMendung });
  T8({ id: 's_mega', x: 21, z: SZ - 29, r: 3.4, avail: () => F8().boss, label: () => X('Mega · bicara', 'Mega · talk'), act: talkMega });
  targets.filter((t) => t.w === 8 && t.mark).forEach(addMarker);
}
function objective8() {
  const f = F8();
  if (!f.intro) return [X('Temui Nebi', 'Meet Nebi'), X('Ia menunggu di dekat dermaga.', 'Nebi waits by the dock.')];
  if (f.boss) return [X('Rainbow Sky bersinar!', 'Rainbow Sky shines!'), X('Kamu Pahlawan Legenda Kensei. Sertifikatmu ada di Nebi.', 'You are a Kensei Legend. Nebi keeps your certificate.')];
  if (stars8Total() >= BOSS_STARS && !f.door) return [X('Buka Gerbang Empat Ilmu', 'Open the Four-Knowledge Gate'), X('Pecahkan 4 kunci (13) di Perpustakaan Awan.', 'Crack the 4 locks (13) at the Cloud Library.')];
  if (stars8Total() >= BOSS_STARS) return [X('Hadapi Mega Mendung', 'Face Mega Mendung'), X('Ia menunggu di aula Perpustakaan Awan.', 'It waits in the Cloud Library hall.')];
  if (!f.path) return [X(`Kumpulkan ${BOSS_STARS}★`, `Collect ${BOSS_STARS}★`), X('Kapten Kapas (10) bisa memasang Jembatan Balon ke Perpustakaan Awan.', 'Captain Kapas (10) can set up the Balloon Bridge to the Cloud Library.')];
  return [X(`Kumpulkan ${BOSS_STARS}★ untuk menantang Mega Mendung`, `Collect ${BOSS_STARS}★ to face Mega Mendung`), X('Ikuti penanda emas bernomor.', 'Follow the numbered golden markers.')];
}
function refreshWorld8() {
  const f = F8();
  ['s_c1', 's_c2', 's_x1', 's_x2'].forEach((k) => { const done = k.includes('x') ? f.secrets.includes(k) : !!W8().stars[k]; NPC[k].userData.lid.rotation.x = done ? -1.1 : 0; });
  FS.room.on = f.door; FS.door.visible = !f.door; FS.doorCol.off = f.door; FS.locks.forEach((g) => { g.visible = !f.door; });
  FS.bridgeP.on = f.path; if (!FS.bridgeAnim) FS.bbr.position.y = f.path ? 0 : 9;
  ['s_m1', 's_m2', 's_m3', 's_boss'].forEach((k) => { const gone = k === 's_boss' ? f.boss : !!f.monsters[k]; if (!(duel && duel.id === k)) NPC[k].visible = !gone; colliders.forEach((c) => { if (!c.rect && Math.abs(c.x - NPC[k].position.x) < 0.01 && Math.abs(c.z - NPC[k].position.z) < 0.01) c.off = k === 's_boss' ? false : gone; }); });
  if (f.boss && !NPC.mega) { const g = megaModel(); g.position.set(21, 0, SZ - 29); scene.add(g); NPC.mega = g; }
  if (NPC.mega) NPC.mega.visible = f.boss;
  FS.books.forEach((b) => { const got = f.books.includes(b.k); b.g.visible = !got || f.bookQ === 2; if (got && f.bookQ === 2) b.g.position.set(-6.4 + b.k * 0.9, 0, SZ + 16.6); });
  FS.kRain.visible = !!F7().boss;
}
function raiseBalloonBridge() { FS.bridgeAnim = true; anims.push({ t: 0, d: 1.8, f: (q) => { FS.bbr.position.y = 9 * (1 - q) * (1 - q); if (q >= 1) FS.bridgeAnim = false; } }); }
const NEBI = () => ['Nebi', X('Sahabat dari kabut', 'Friend from the fog'), '#b6a0ff'];
const IRIS = () => ['Penjaga Iris', X('Penjaga pelangi', 'Rainbow keeper'), '#ff9aa2'];
const MEGA = () => ['Mega Mendung', X('Raksasa awan lupa', 'Giant cloud of forgetting'), '#6f7fa6'];
// one-time scene for heroes who already brought all seven crystals home
function unlockScene8() {
  if (!F7().boss || F8().seen) return;
  F8().seen = true; save(); flash(); sfx('crystal');
  talk([
    P_(...NEBI(), X(`${S.name}! Ketujuh kristal berdengung bersama. Dengar? Mereka menunjuk ke atas awan.`, `${S.name}! All seven crystals are humming together. Hear that? They point above the clouds.`)),
    P_(...NEBI(), X('Di sana ada pulau rahasia, Rainbow Sky. Sisa kabutku dulu terbang ke sana dan menjadi Mega Mendung. Pelangi di sana jadi pudar. Maukah kamu menolongku?', 'Up there is a secret island, Rainbow Sky. My leftover fog flew there and became Mega Mendung. Its rainbow has faded. Will you help me?'))
  ], [{ label: X('Ayo, Nebi!', "Let's go, Nebi!"), fn: () => travel(8) }, { label: X('Nanti saja', 'Maybe later'), fn: () => toast(X('Rainbow Sky ada di menu Kapal Kensei.', 'Rainbow Sky is in the Kensei ship menu.')) }]);
}
function intro8() {
  F8().intro = true; F8().seen = true; save(); refreshWorld();
  talk([
    P_(...NEBI(), X(`Selamat datang di Rainbow Sky, ${S.name}! Di pulau awan ini ada Perpustakaan Awan, tempat semua buku di dunia disimpan.`, `Welcome to Rainbow Sky, ${S.name}! This cloud island holds the Cloud Library, where every book in the world is kept.`)),
    P_(...NEBI(), X('Sisa kabutku dulu berkumpul menjadi Mega Mendung. Ia menutup Perpustakaan Awan dengan Gerbang Empat Ilmu, dan buku-buku jadi beterbangan.', 'My leftover fog gathered into Mega Mendung. It shut the Cloud Library with the Four-Knowledge Gate, and the books flew away.')),
    P_(...KING(), X(`Aku ikut naik kapal! Bantu warga langit dan kumpulkan ${BOSS_STARS} bintang. Kapten Kapas bisa memasang jembatan balon ke Perpustakaan Awan.`, `I came along on the ship! Help the sky folk and collect ${BOSS_STARS} stars. Captain Kapas can set up a balloon bridge to the Cloud Library.`)),
    P_(...IRIS(), X('Pelangi kami pudar karena lupa. Setiap tahap yang kamu selesaikan membuat warnanya kembali sedikit demi sedikit.', 'Our rainbow faded because of forgetting. Every stage you finish brings its colours back bit by bit.'))
  ]);
}
function talkKing8() { if (!F8().intro) return intro8(); talk([P_(...KING(), F8().boss ? X(`Pahlawan Legenda ${S.name}! Festival Pelangi tidak akan pernah kami lupakan.`, `Legendary Hero ${S.name}! We will never forget the Rainbow Festival.`) : X(`Bintang Rainbow Sky ${stars8Total()}/39. Butuh ${BOSS_STARS} untuk menantang Mega Mendung.`, `Rainbow Sky stars ${stars8Total()}/39. You need ${BOSS_STARS} to face Mega Mendung.`))]); }
function talkNebi8() {
  const f = F8();
  if (!f.intro) return intro8();
  if (f.boss) return talk([P_(...NEBI(), pick([X('Buku-buku sudah pulang ke rak. Aku dan Mega sekarang membaca bersama setiap sore.', 'The books are back on the shelves. Mega and I read together every afternoon now.'), X('Terima kasih sudah jadi sahabatku sampai ke atas awan.', 'Thank you for being my friend all the way above the clouds.'), X('Sertifikatmu sudah siap. Mau lihat lagi?', 'Your certificate is ready. Want to see it again?')]))], [{ label: X('Lihat sertifikat', 'See certificate'), fn: openCert }, { label: X('Tutup', 'Close') }]);
  if (f.bookQ === 0) { f.bookQ = 1; save(); refreshWorld(); return talk([P_(...NEBI(), X('Tujuh Buku Pelangi terbang keluar dari Perpustakaan Awan dan mendarat di seluruh kota awan. Tolong kumpulkan, ya! Lihat di peta.', 'Seven Rainbow Books flew out of the Cloud Library and landed all over the cloud town. Please collect them! Check the map.'))]); }
  if (f.bookQ === 1 && f.books.length === 7) { f.bookQ = 2; sfx('pickup'); gain(120, 80); S.inv.shield++; S.inv.f50++; S.inv.hint++; save(); refreshWorld(); return talk([P_(...NEBI(), X('Ketujuh Buku Pelangi lengkap! Ini 120 koin, sebuah Perisai, satu 50 : 50, dan satu Petunjuk untukmu.', 'All seven Rainbow Books are back! Here are 120 coins, a Shield, a 50 : 50 and a Hint.'))]); }
  if (f.bookQ === 1) return talk([P_(...NEBI(), X(`Sudah ketemu ${f.books.length}/7 Buku Pelangi. Lihat di peta, ya.`, `Found ${f.books.length}/7 Rainbow Books. Check the map.`))]);
  talk([P_(...NEBI(), X(`Buku-buku bersinar lagi. Bintang Rainbow Sky ${stars8Total()}/39.`, `The books shine again. Rainbow Sky stars ${stars8Total()}/39.`))]);
}
// Pelangi Angka: order numbers from smallest
const fmtDec = (v) => (DB.lang === 'en' ? String(v) : String(v).replace('.', ','));
function rainRound(i) {
  const L = S.level; let vals, show = (v) => String(v);
  const uniq = (n, f) => { const s = new Set(); let guard = 0; while (s.size < n && guard++ < 200) s.add(f()); return [...s]; };
  if (L === 0) vals = uniq(4, () => R(1, [20, 50, 100][i]));
  else if (L === 1) vals = uniq(i === 2 ? 5 : 4, () => (i === 0 ? R(10, 99) : R(100, 999)));
  else if (L === 2) {
    if (i === 0) vals = uniq(4, () => R(1000, 9999));
    else { vals = uniq(4, () => R(1, 99) / 10); show = fmtDec; }
    if (i === 2) { vals = uniq(4, () => R(1, 999) / 100); show = fmtDec; }
  } else {
    if (i === 0) vals = uniq(5, () => R(-20, 20));
    else if (i === 1) { const F_ = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [1, 6], [5, 6], [1, 8], [3, 8]]; const s = new Map(); shuffle(F_).forEach(([a, b]) => { const v = a / b; if (s.size < 4 && ![...s.keys()].some((x) => Math.abs(x - v) < 1e-9)) s.set(v, `${a}/${b}`); }); vals = [...s.keys()]; show = (v) => s.get(v); }
    else { vals = uniq(4, () => pick([R(1, 9) / 10, R(1, 99) / 100, R(1, 999) / 1000])); show = fmtDec; }
  }
  const order = vals.slice().sort((a, b) => a - b).map(show);
  let words; do words = shuffle(vals.map((v, k) => ({ t: show(v), k }))); while (words.map((w) => w.t).join(' ') === order.join(' '));
  return { q: X('Ketuk angka-angka ini dari yang paling kecil sampai paling besar supaya pita pelangi tersusun lagi.', 'Tap these numbers from the smallest to the biggest to line up the rainbow ribbons again.'), words, order, sep: '<', hint: L >= 3 && i === 0 ? X('Bilangan negatif lebih kecil dari nol. Makin jauh dari nol, makin kecil.', 'Negative numbers are smaller than zero. The further from zero, the smaller.') : L >= 2 && i > 0 ? X('Bandingkan angka di depan koma dulu, lalu angka di belakang koma satu per satu.', 'Compare the whole part first, then each digit after the point.') : X('Cari angka yang paling kecil dulu.', 'Find the smallest number first.'), exp: order.join(' < ') };
}
function talkIrisSky() { const W_ = who(...IRIS()); talk([P_(...IRIS(), X('Pita-pita pelangiku diberi angka, tapi kabut mengacak urutannya! Bantu aku menyusunnya dari yang terkecil.', 'My rainbow ribbons carry numbers, but the fog mixed up their order! Help me line them up from the smallest.'))], [{ label: X('Susun pelangi', 'Line up the rainbow'), fn: () => keypadPuzzle({ title: X('Pelangi Angka', 'Number Rainbow'), rounds: [rainRound(0), rainRound(1), rainRound(2)], whoHtml: W_, winTitle: X('Pelanginya tersusun!', 'The rainbow is in order!'), winText: X('Satu warna pelangi kembali bersinar.', 'One rainbow colour shines again.'), onWin: (sv) => setStars('s_rain', sv) }) }, { label: X('Nanti dulu', 'Later') }]); }
// Pos Burung Surat: reading comprehension
function talkWren() {
  const mk = () => { const set = readingSet(); return set ? { title: X('Pos Burung Surat', 'Bird Post'), qs: set.qs, reading: set, whoHtml: who('Tukang Pos Wren', X('Pengantar surat langit', 'Sky postman'), '#4fa3ff'), onWin: (s) => setStars('s_post', s), regen: mk } : { title: X('Pos Burung Surat', 'Bird Post'), kind: 'kata', whoHtml: who('Tukang Pos Wren', X('Pengantar surat langit', 'Sky postman'), '#4fa3ff'), onWin: (s) => setStars('s_post', s) }; };
  talk([P_('Tukang Pos Wren', X('Pengantar surat langit', 'Sky postman'), '#4fa3ff', X('Burung-burung pos membawa surat dari seluruh pulau. Baca suratnya dengan teliti, lalu jawab pertanyaannya supaya surat sampai ke alamat yang benar!', 'The post birds bring letters from every island. Read each letter carefully, then answer the questions so it reaches the right home!'))], [{ label: X('Baca surat', 'Read the letters'), fn: () => runQuiz(mk()) }, { label: X('Nanti dulu', 'Later') }]);
}
// Eja Bintang: English spelling with letter tiles
const SPELL8 = [
  [['cat', '🐱', 'kucing', 'a pet that says meow'], ['dog', '🐶', 'anjing', 'a pet that barks'], ['sun', '☀️', 'matahari', 'it shines in the day'], ['sky', '🌤️', 'langit', 'it is above us, blue'], ['bee', '🐝', 'lebah', 'it makes honey'], ['cup', '🥤', 'gelas', 'you drink from it'], ['hat', '🎩', 'topi', 'you wear it on your head'], ['egg', '🥚', 'telur', 'a hen lays it'], ['fox', '🦊', 'rubah', 'an orange animal with a bushy tail'], ['owl', '🦉', 'burung hantu', 'a bird awake at night'], ['bus', '🚌', 'bus', 'a big car for many people'], ['red', '🔴', 'merah', 'the colour of a strawberry']],
  [['star', '⭐', 'bintang', 'it twinkles at night'], ['moon', '🌙', 'bulan', 'it glows in the night sky'], ['bird', '🐦', 'burung', 'it has wings and feathers'], ['book', '📘', 'buku', 'you read it'], ['rain', '🌧️', 'hujan', 'water falling from clouds'], ['fish', '🐟', 'ikan', 'it swims in water'], ['frog', '🐸', 'katak', 'a green animal that hops'], ['cake', '🎂', 'kue', 'a sweet treat for birthdays'], ['blue', '🔵', 'biru', 'the colour of the sky'], ['kite', '🪁', 'layang-layang', 'it flies on a string'], ['tree', '🌳', 'pohon', 'it has a trunk and leaves'], ['milk', '🥛', 'susu', 'a white drink from cows']],
  [['cloud', '☁️', 'awan', 'it floats in the sky'], ['light', '💡', 'cahaya', 'it helps you see'], ['water', '💧', 'air', 'you drink it every day'], ['apple', '🍎', 'apel', 'a red or green fruit'], ['house', '🏠', 'rumah', 'a family lives in it'], ['smile', '😊', 'senyum', 'a happy face does it'], ['green', '🟢', 'hijau', 'the colour of leaves'], ['happy', '😄', 'senang', 'feeling glad'], ['plant', '🌱', 'tanaman', 'it grows from a seed'], ['brave', '🦁', 'berani', 'not afraid'], ['river', '🏞️', 'sungai', 'water flowing to the sea'], ['night', '🌃', 'malam', 'when it is dark outside']],
  [['rainbow', '🌈', 'pelangi', 'colours in the sky after rain'], ['thunder', '⛈️', 'guntur', 'the loud sound in a storm'], ['library', '📚', 'perpustakaan', 'a place full of books'], ['weather', '🌦️', 'cuaca', 'sunny, rainy or windy'], ['planet', '🪐', 'planet', 'Earth is one of them'], ['rocket', '🚀', 'roket', 'it flies to space'], ['garden', '🌷', 'kebun', 'flowers grow there'], ['teacher', '🧑‍🏫', 'guru', 'a person who teaches'], ['sunshine', '🌞', 'sinar matahari', 'the light of the sun'], ['balloon', '🎈', 'balon', 'it floats when filled with air'], ['kingdom', '🏰', 'kerajaan', 'a land ruled by a king'], ['umbrella', '☂️', 'payung', 'it keeps you dry in the rain']]
];
function spellRound(i) {
  const L = S.level, pool = SPELL8[L === 3 && i === 0 ? 2 : Math.min(3, L)];
  const [w, em, idm, enc] = pick(pool); const letters = w.toUpperCase().split('');
  let words, guard = 0; do words = shuffle(letters.map((t, k) => ({ t, k }))); while (guard++ < 30 && words.map((x) => x.t).join('') === letters.join(''));
  return { q: X(`Susun huruf menjadi kata bahasa Inggris untuk ${em} "${idm}".`, `Spell the English word for ${em}: ${enc}.`), words, order: letters, hint: X(`Kata ini punya ${letters.length} huruf dan dimulai dengan huruf ${letters[0]}.`, `It has ${letters.length} letters and starts with ${letters[0]}.`), exp: X(`${w.toUpperCase()} artinya ${idm}.`, `${w.toUpperCase()}: ${enc}.`) };
}
function talkStella() { const A = ['Astronom Stella', X('Pengamat bintang', 'Star watcher'), '#7b62d8']; talk([P_(...A, X('Setiap rasi bintang punya nama dalam bahasa Inggris, tapi kabut mengacak hurufnya! Bantu aku mengejanya lagi.', 'Every star picture has an English name, but the fog scrambled the letters! Help me spell them again.'))], [{ label: X('Eja bintang', 'Spell the stars'), fn: () => keypadPuzzle({ title: X('Eja Bintang', 'Star Spelling'), rounds: [spellRound(0), spellRound(1), spellRound(2)], whoHtml: who(...A), winTitle: X('Bintang-bintang bersinar!', 'The stars shine!'), winText: X('Teleskop Stella bisa melihat jelas lagi.', "Stella's telescope sees clearly again."), onWin: (sv) => setStars('s_spell', sv) }) }, { label: X('Nanti dulu', 'Later') }]); }
// Stasiun Cuaca: water cycle steps and weather science
const CYCLE = [
  [['Matahari menyinari laut', 'The sun warms the sea'], ['Uap air naik', 'Water vapour rises'], ['Uap menjadi awan', 'The vapour becomes clouds'], ['Hujan turun', 'Rain falls'], ['Air mengalir ke laut', 'Water flows back to the sea']]
];
const WX = [
  [[['Benda yang kita pakai supaya tidak basah saat hujan adalah …', 'What do we use to stay dry in the rain?'], [['payung', 'umbrella'], ['kacamata', 'glasses'], ['sendok', 'spoon'], ['bantal', 'pillow']]], [['Pelangi biasanya muncul saat …', 'A rainbow usually appears when …'], [['hujan dan matahari bersinar', 'it rains while the sun shines'], ['tengah malam', 'it is midnight'], ['salju tebal turun', 'heavy snow falls'], ['ada gempa', 'there is an earthquake']]], [['Langit yang penuh awan gelap tandanya akan …', 'A sky full of dark clouds means it will soon …'], [['hujan', 'rain'], ['panas terik', 'be very hot'], ['bersalju', 'snow on a beach'], ['pelangi saja', 'only show a rainbow']]], [['Saat cuaca panas, sebaiknya kita …', 'On a hot day we should …'], [['banyak minum air', 'drink plenty of water'], ['memakai jaket tebal', 'wear a thick jacket'], ['tidak minum', 'not drink at all'], ['bermain di bawah terik lama-lama', 'play in the hot sun for hours']]]],
  [[['Awan terbentuk dari …', 'Clouds are made of …'], [['uap air', 'water vapour'], ['asap kayu', 'wood smoke'], ['kapas', 'cotton'], ['pasir', 'sand']]], [['Alat untuk mengukur suhu udara adalah …', 'A tool to measure air temperature is a …'], [['termometer', 'thermometer'], ['penggaris', 'ruler'], ['timbangan', 'scale'], ['kompas', 'compass']]], [['Alat yang menunjukkan arah angin adalah …', 'A tool that shows the wind direction is a …'], [['baling-baling cuaca', 'weather vane'], ['jam dinding', 'wall clock'], ['termometer', 'thermometer'], ['teleskop', 'telescope']]], [['Air yang dipanaskan matahari akan …', 'Water warmed by the sun will …'], [['menguap', 'evaporate'], ['membeku', 'freeze'], ['menjadi batu', 'turn to stone'], ['hilang selamanya', 'vanish forever']]]],
  [[['Perubahan air menjadi uap disebut …', 'Water changing into vapour is called …'], [['penguapan', 'evaporation'], ['pembekuan', 'freezing'], ['pencairan', 'melting'], ['pengendapan', 'settling']]], [['Uap air yang berubah menjadi titik air disebut …', 'Vapour turning into droplets is called …'], [['pengembunan', 'condensation'], ['penguapan', 'evaporation'], ['penyubliman', 'sublimation'], ['pembakaran', 'burning']]], [['Alat untuk mengukur banyaknya air hujan adalah …', 'A tool to measure how much rain falls is a …'], [['penakar hujan', 'rain gauge'], ['barometer', 'barometer'], ['termometer', 'thermometer'], ['higrometer', 'hygrometer']]], [['Angin bertiup dari daerah bertekanan …', 'Wind blows from an area of …'], [['tinggi ke rendah', 'high to low pressure'], ['rendah ke tinggi', 'low to high pressure'], ['sama ke sama', 'equal to equal pressure'], ['dingin ke beku', 'cold to frozen air']]]],
  [[['Pelangi terjadi karena cahaya matahari dibiaskan oleh …', 'A rainbow forms when sunlight is bent by …'], [['titik-titik air hujan', 'raindrops'], ['debu jalan', 'road dust'], ['daun pohon', 'tree leaves'], ['batu karang', 'coral rocks']]], [['Lapisan udara tempat cuaca terjadi disebut …', 'The layer of air where weather happens is the …'], [['troposfer', 'troposphere'], ['stratosfer', 'stratosphere'], ['termosfer', 'thermosphere'], ['eksosfer', 'exosphere']]], [['Alat untuk mengukur tekanan udara adalah …', 'A tool to measure air pressure is a …'], [['barometer', 'barometer'], ['anemometer', 'anemometer'], ['seismograf', 'seismograph'], ['termometer', 'thermometer']]], [['Warna paling luar pada pelangi adalah …', 'The outermost colour of a rainbow is …'], [['merah', 'red'], ['ungu', 'violet'], ['hijau', 'green'], ['biru', 'blue']]]]
];
function weatherRound(i) {
  const L = S.level;
  if (i === 0) { const n = L === 0 ? 3 : L === 1 ? 4 : 5; const steps = (n === 3 ? [CYCLE[0][0], CYCLE[0][2], CYCLE[0][3]] : CYCLE[0].slice(0, n)).map(nm); let words; do words = shuffle(steps.map((t, k) => ({ t, k }))); while (words.map((w) => w.t).join(' ') === steps.join(' ')); return { q: X('Susun urutan perjalanan air di alam, dari yang pertama.', 'Put the journey of water in nature in order, starting from the first step.'), words, order: steps, sep: '→', hint: X('Semua berawal dari panas matahari.', 'It all starts with the warmth of the sun.'), exp: steps.join(' → ') }; }
  const [q, opts] = pick(WX[Math.min(3, L)]); const right = nm(opts[0]); const o = shuffle(opts.map(nm));
  return { q: nm(q), opts: o, a: o.indexOf(right), hint: X('Ingat pelajaran IPAS tentang cuaca.', 'Remember your science lessons about weather.'), exp: X(`Jawabannya: ${right}.`, `Answer: ${right}.`) };
}
function talkCumulus() { const A = ['Profesor Cumulus', X('Ahli cuaca', 'Weather expert'), '#4fa3ff']; talk([P_(...A, X('Mesin cuacaku lupa cara membuat hujan dan pelangi! Bantu aku menyusun perjalanan air dan menjawab soal cuaca.', 'My weather machine forgot how to make rain and rainbows! Help me order the journey of water and answer some weather questions.'))], [{ label: X('Nyalakan stasiun', 'Start the station'), fn: () => keypadPuzzle({ title: X('Stasiun Cuaca', 'Weather Station'), rounds: [weatherRound(0), weatherRound(1), weatherRound(2)], whoHtml: who(...A), winTitle: X('Cuaca kembali normal!', 'The weather is back to normal!'), winText: X('Hujan lembut turun, lalu pelangi muncul.', 'A gentle rain falls, then a rainbow appears.'), onWin: (sv) => setStars('s_weather', sv) }) }, { label: X('Nanti dulu', 'Later') }]); }
// Rasi Bintang: skip counting, multiples, LCM and GCF
const starVis = (seq, k) => `<div class="display" style="background:#2b2d5a;color:#ffe58f;font-size:22px;white-space:normal">${seq.map((x, j) => (j === k ? '✦ ?' : `★ ${x}`)).join('   ')}</div>`;
function starRound(i) {
  const L = S.level;
  const chain = (step, start) => { const seq = Array.from({ length: 5 }, (_, j) => start + j * step); const k = R(1, 4); return { q: X(`Bintang menyala melompat ${step}-${step}. Angka berapa di bintang yang hilang?`, `The stars light up counting by ${step}s. Which number is on the missing star?`), a: seq[k], hint: X(`Tambahkan ${step} setiap langkah.`, `Add ${step} each step.`), exp: seq.join(', '), visual: starVis(seq, k) }; };
  if (L === 0) return chain([2, 5, 10][i], [2, 5, 10][i] * R(0, 3));
  if (L === 1) {
    if (i === 0) { const k = R(3, 9), n = R(3, 8); return { q: X(`Bintang menyala di setiap kelipatan ${k}. Berapa angka bintang menyala yang ke-${n}?`, `A star lights up at every multiple of ${k}. What is the number of the ${n}th lit star?`), a: k * n, hint: X(`Kelipatan ke-${n} dari ${k} sama dengan ${n} × ${k}.`, `The ${n}th multiple of ${k} is ${n} × ${k}.`), exp: `${n} × ${k} = ${k * n}` }; }
    if (i === 1) { const a = R(3, 9), b = R(3, 9); return { q: X(`Ada ${a} rasi bintang. Setiap rasi punya ${b} bintang. Berapa bintang semuanya?`, `There are ${a} star pictures with ${b} stars each. How many stars in all?`), a: a * b, hint: X('Kalikan banyak rasi dengan bintang di setiap rasi.', 'Multiply the pictures by the stars in each.'), exp: `${a} × ${b} = ${a * b}` }; }
    return chain(pick([25, 50, 100]), 0);
  }
  if (L === 2) {
    if (i === 0) { const [a, b] = pick([[2, 3], [3, 4], [4, 6], [2, 5], [6, 8], [3, 5], [4, 5]]); return { q: X(`Bintang A berkedip setiap ${a} detik, bintang B setiap ${b} detik. Keduanya baru berkedip bersama. Setelah berapa detik mereka berkedip bersama lagi?`, `Star A twinkles every ${a} seconds, star B every ${b}. They just twinkled together. After how many seconds do they twinkle together again?`), a: lcm(a, b), hint: X('Cari KPK kedua bilangan.', 'Find the lowest common multiple.'), exp: X(`KPK ${a} dan ${b} = ${lcm(a, b)}`, `LCM of ${a} and ${b} = ${lcm(a, b)}`) }; }
    if (i === 1) { const [a, b] = pick([[12, 18], [16, 24], [20, 30], [15, 25], [18, 27], [14, 21]]); return { q: X(`Ada ${a} bintang emas dan ${b} bintang perak. Semua dibagi ke kantong yang isinya sama. Paling banyak berapa kantong?`, `There are ${a} gold stars and ${b} silver stars, shared into bags that are all the same. What is the most bags possible?`), a: gcd(a, b), hint: X('Cari FPB kedua bilangan.', 'Find the greatest common factor.'), exp: X(`FPB ${a} dan ${b} = ${gcd(a, b)}`, `GCF of ${a} and ${b} = ${gcd(a, b)}`) }; }
    return chain(R(6, 12), R(1, 9));
  }
  if (i === 0) { const [a, b, c] = pick([[2, 3, 4], [2, 3, 5], [3, 4, 6], [2, 5, 6], [4, 5, 10], [3, 5, 6]]); const l = lcm(lcm(a, b), c); return { q: X(`Tiga mercusuar bintang berkedip setiap ${a}, ${b}, dan ${c} menit. Setelah berapa menit ketiganya berkedip bersama lagi?`, `Three star beacons blink every ${a}, ${b} and ${c} minutes. After how many minutes do all three blink together again?`), a: l, hint: X('Cari KPK ketiga bilangan.', 'Find the LCM of all three numbers.'), exp: X(`KPK = ${l}`, `LCM = ${l}`) }; }
  if (i === 1) { const [a, b] = pick([[36, 48], [42, 56], [48, 72], [45, 60], [54, 72], [60, 84]]); return { q: X(`${a} bintang biru dan ${b} bintang kuning disusun dalam barisan yang sama banyak tanpa sisa. Paling banyak berapa bintang di setiap barisan?`, `${a} blue stars and ${b} yellow stars are set in equal rows with none left over. What is the most stars per row?`), a: gcd(a, b), hint: X('Cari FPB kedua bilangan.', 'Find the GCF of both numbers.'), exp: X(`FPB ${a} dan ${b} = ${gcd(a, b)}`, `GCF of ${a} and ${b} = ${gcd(a, b)}`) }; }
  const n = R(2, 5), seq = Array.from({ length: 5 }, (_, j) => (n + j) * (n + j)); const k = R(1, 4);
  return { q: X('Bintang-bintang ini mengikuti pola bilangan kuadrat. Angka berapa yang hilang?', 'These stars follow a pattern of square numbers. Which number is missing?'), a: seq[k], hint: X('Bilangan kuadrat: 1×1, 2×2, 3×3, …', 'Square numbers: 1×1, 2×2, 3×3, …'), exp: seq.join(', '), visual: starVis(seq, k) };
}
function talkOrin() { const A = ['Penjaga Malam Orin', X('Penjaga rasi bintang', 'Keeper of the star pictures'), '#2b2d5a']; talk([P_(...A, X('Bintang-bintang di papan rasiku menyala mengikuti pola angka. Kabut membuat beberapa bintang padam. Bantu aku menemukan angkanya!', 'The stars on my board light up in number patterns. The fog put some of them out. Help me find the numbers!'))], [{ label: X('Nyalakan bintang', 'Light the stars'), fn: () => keypadPuzzle({ title: X('Rasi Bintang', 'Star Patterns'), rounds: [starRound(0), starRound(1), starRound(2)], whoHtml: who(...A), winTitle: X('Rasi bintang menyala!', 'The star pictures glow!'), winText: X('Langit malam Rainbow Sky indah lagi.', 'The night sky of Rainbow Sky is beautiful again.'), onWin: (sv) => setStars('s_star', sv) }) }, { label: X('Nanti dulu', 'Later') }]); }
// Rak Buku Melayang: sort into the right shelf
const SHELF = [
  [[['Hewan', 'Animals'], ['Buah', 'Fruit'], ['Kendaraan', 'Vehicles'], ['Warna', 'Colours']], [[['kucing', 'cat'], 0], [['gajah', 'elephant'], 0], [['ikan', 'fish'], 0], [['pisang', 'banana'], 1], [['mangga', 'mango'], 1], [['jeruk', 'orange'], 1], [['sepeda', 'bicycle'], 2], [['kereta', 'train'], 2], [['perahu', 'boat'], 2], [['merah', 'red'], 3], [['kuning', 'yellow'], 3], [['ungu', 'purple'], 3]]],
  [[['Herbivora (pemakan tumbuhan)', 'Herbivore (eats plants)'], ['Karnivora (pemakan daging)', 'Carnivore (eats meat)'], ['Omnivora (pemakan segala)', 'Omnivore (eats both)']], [[['sapi', 'cow'], 0], [['kambing', 'goat'], 0], [['kelinci', 'rabbit'], 0], [['harimau', 'tiger'], 1], [['singa', 'lion'], 1], [['elang', 'eagle'], 1], [['ayam', 'chicken'], 2], [['beruang', 'bear'], 2], [['tikus', 'mouse'], 2]]],
  [[['Kata benda', 'Noun'], ['Kata kerja', 'Verb'], ['Kata sifat', 'Adjective']], [[['buku', 'book'], 0], [['awan', 'cloud'], 0], [['jendela', 'window'], 0], [['membaca', 'read'], 1], [['berlari', 'run'], 1], [['menulis', 'write'], 1], [['indah', 'beautiful'], 2], [['tinggi', 'tall'], 2], [['lembut', 'soft'], 2]]],
  [[['Padat', 'Solid'], ['Cair', 'Liquid'], ['Gas', 'Gas']], [[['batu', 'stone'], 0], [['es batu', 'ice cube'], 0], [['kayu', 'wood'], 0], [['air', 'water'], 1], [['susu', 'milk'], 1], [['minyak', 'oil'], 1], [['uap air', 'water vapour'], 2], [['oksigen', 'oxygen'], 2], [['asap', 'smoke'], 2]]]
];
function shelfRound(i) {
  const L = S.level; const set = SHELF[L === 3 ? [2, 1, 3][i] : L === 2 ? [2, 1, 2][i] : L === 1 ? [0, 1, 1][i] : 0];
  const [cats, items] = set; const [word, k] = pick(items); const opts = cats.map(nm);
  return { q: X(`Buku "${nm(word)}" terbang ke rak mana?`, `Which shelf does the book "${nm(word)}" fly to?`), opts, a: k, hint: X('Pikirkan kelompok yang paling cocok.', 'Think about which group fits best.'), exp: X(`${nm(word)} masuk rak ${opts[k]}.`, `${nm(word)} goes on the ${opts[k]} shelf.`) };
}
function talkLyra() { const A = ['Pustakawan Lyra', X('Penjaga rak buku', 'Keeper of the shelves'), '#3fbf86']; talk([P_(...A, X('Rak-rak bukuku melayang ke sana kemari dan buku-bukunya tertukar! Bantu aku menaruh setiap buku di rak yang benar.', 'My bookshelves are floating around and the books got mixed up! Help me put each book on the right shelf.'))], [{ label: X('Rapikan rak', 'Tidy the shelves'), fn: () => keypadPuzzle({ title: X('Rak Buku Melayang', 'Floating Shelves'), rounds: [shelfRound(0), shelfRound(1), shelfRound(2)], whoHtml: who(...A), winTitle: X('Rak bukunya rapi!', 'The shelves are tidy!'), winText: X('Buku-buku duduk manis di raknya.', 'The books sit neatly on their shelves.'), onWin: (sv) => setStars('s_shelf', sv) }) }, { label: X('Nanti dulu', 'Later') }]); }
// Jembatan Balon: balloon maths
function balloonRound(i) {
  const L = S.level;
  if (L === 0) {
    if (i === 0) { const a = R(2, 9), b = R(1, 9); return { q: X(`Ada ${a} balon merah dan ${b} balon biru. Berapa balon semuanya?`, `There are ${a} red balloons and ${b} blue balloons. How many balloons in all?`), a: a + b, hint: X('Jumlahkan kedua warna.', 'Add both colours.'), exp: `${a} + ${b} = ${a + b}` }; }
    if (i === 1) { const a = R(8, 18), b = R(1, a - 2); return { q: X(`Kapten punya ${a} balon. ${b} balon terbang lepas. Berapa balon tersisa?`, `The captain has ${a} balloons. ${b} float away. How many are left?`), a: a - b, hint: X('Kurangi balon yang terbang.', 'Take away the ones that flew off.'), exp: `${a} − ${b} = ${a - b}` }; }
    const n = R(2, 4), k = R(2, 5); return { q: X(`Setiap tali jembatan butuh ${k} balon. Ada ${n} tali. Berapa balon yang dibutuhkan?`, `Each bridge rope needs ${k} balloons. There are ${n} ropes. How many balloons are needed?`), a: n * k, hint: X(`Tambahkan ${k} sebanyak ${n} kali.`, `Add ${k} ${n} times.`), exp: `${Array(n).fill(k).join(' + ')} = ${n * k}` };
  }
  if (L === 1) {
    if (i === 0) { const k = R(3, 9), n = R(3, 9); return { q: X(`Ada ${n} keranjang, masing-masing diangkat ${k} balon. Berapa balon semuanya?`, `There are ${n} baskets, each lifted by ${k} balloons. How many balloons in all?`), a: n * k, hint: X('Kalikan.', 'Multiply.'), exp: `${n} × ${k} = ${n * k}` }; }
    if (i === 1) { const k = R(3, 9), n = R(3, 9); return { q: X(`${n * k} balon dibagi rata ke ${n} tiang jembatan. Berapa balon di setiap tiang?`, `${n * k} balloons are shared equally across ${n} bridge posts. How many on each post?`), a: k, hint: X('Bagi sama banyak.', 'Share equally.'), exp: `${n * k} : ${n} = ${k}` }; }
    const a = R(220, 480), b = R(50, 199); return { q: X(`Jembatan butuh ${a} balon. Sudah ada ${b}. Berapa balon lagi yang diperlukan?`, `The bridge needs ${a} balloons. There are ${b} already. How many more are needed?`), a: a - b, hint: X('Kurangi yang sudah ada dari yang dibutuhkan.', 'Subtract what you have from what you need.'), exp: `${a} − ${b} = ${a - b}` };
  }
  if (L === 2) {
    if (i === 0) { const a = R(3, 9), b = R(2, 6), c = R(2, 9); return { q: X(`Kapten membeli ${a} bungkus balon isi ${b}, lalu menemukan ${c} balon lagi. Berapa balon semuanya?`, `The captain buys ${a} packs of ${b} balloons, then finds ${c} more. How many balloons in all?`), a: a * b + c, hint: X('Kalikan dulu, lalu tambahkan.', 'Multiply first, then add.'), exp: `${a} × ${b} + ${c} = ${a * b + c}` }; }
    if (i === 1) { const sp = R(2, 6), t = R(3, 9); return { q: X(`Balon naik ${sp} meter setiap menit. Berapa meter tingginya setelah ${t} menit?`, `A balloon rises ${sp} metres every minute. How high is it after ${t} minutes?`), a: sp * t, hint: X('Kalikan kecepatan dengan waktu.', 'Multiply speed by time.'), exp: `${sp} × ${t} = ${sp * t}` }; }
    const p = R(2, 9) * 500, n = R(3, 8); return { q: X(`Satu balon harganya ${rp(p)}. Berapa rupiah untuk ${n} balon? (angkanya saja)`, `One balloon costs ${rp(p)}. How many rupiah for ${n} balloons? (numbers only)`), a: p * n, hint: X('Kalikan harga dengan banyak balon.', 'Multiply the price by the balloons.'), exp: `${n} × ${rp(p)} = ${rp(p * n)}` };
  }
  if (i === 0) { const a = R(2, 9), b = R(2, 9), c = R(2, 9); return { q: X(`Hitung tinggi jembatan: ${a} + ${b} × ${c} = ?`, `Work out the bridge height: ${a} + ${b} × ${c} = ?`), a: a + b * c, hint: X('Kerjakan perkalian dulu, baru penjumlahan.', 'Do the multiplication first, then the addition.'), exp: `${b} × ${c} = ${b * c}, ${a} + ${b * c} = ${a + b * c}` }; }
  if (i === 1) { const tot = pick([40, 60, 80, 120, 200]), pc = pick([10, 20, 25, 50]); return { q: X(`${pc}% dari ${tot} balon berwarna ungu. Berapa balon ungu?`, `${pc}% of ${tot} balloons are purple. How many purple balloons?`), a: tot * pc / 100, hint: X(`${pc}% artinya ${pc} dari setiap 100.`, `${pc}% means ${pc} out of every 100.`), exp: `${pc}% × ${tot} = ${tot * pc / 100}` }; }
  const a = R(3, 9), b = R(2, 5); return { q: X(`Jembatan punya ${a} bagian. Setiap bagian butuh ${b} × ${b} balon. Berapa balon semuanya?`, `The bridge has ${a} sections. Each needs ${b} × ${b} balloons. How many balloons in all?`), a: a * b * b, hint: X('Hitung balon setiap bagian, lalu kalikan banyak bagian.', 'Work out one section, then multiply by the sections.'), exp: `${a} × ${b * b} = ${a * b * b}` };
}
function talkKapas() {
  const A = ['Kapten Kapas', X('Pilot balon udara', 'Balloon pilot'), '#ff9aa2'];
  const run = () => keypadPuzzle({ title: X('Jembatan Balon', 'Balloon Bridge'), rounds: [balloonRound(0), balloonRound(1), balloonRound(2)], whoHtml: who(...A), winTitle: X('Jembatan balon terpasang!', 'The balloon bridge is up!'), winText: X('Sekarang kamu bisa menyeberang ke Perpustakaan Awan tanpa melompat.', 'You can now walk across to the Cloud Library without jumping.'), onWin: (sv) => { const first = !F8().path; F8().path = true; setStars('s_path', sv); if (first) FS.raiseNow = true; }, after: () => { if (FS.raiseNow) { FS.raiseNow = false; raiseBalloonBridge(); flash(); toast(X('Jembatan balon turun di atas celah langit!', 'The balloon bridge settles over the sky gap!')); } } });
  if (F8().path) return talk([P_(...A, X('Jembatan balon sudah terpasang. Main lagi untuk bintang?', 'The balloon bridge is up. Play again for stars?'))], [{ label: X('Main lagi', 'Play again'), fn: run }, { label: X('Tidak', 'No') }]);
  talk([P_(...A, X('Celah langit ini terlalu lebar untuk dilompati. Bantu aku menghitung balon, dan aku pasang jembatan balon ke Perpustakaan Awan!', 'This sky gap is too wide to jump. Help me count the balloons, and I will set up a balloon bridge to the Cloud Library!'))], [{ label: X('Hitung balon', 'Count balloons'), fn: run }, { label: X('Nanti dulu', 'Later') }]);
}
// Gerbang Empat Ilmu: one lock each for maths, Indonesian, science and English
function talkSkyDoor() {
  const D = [X('Gerbang Empat Ilmu', 'Four-Knowledge Gate'), X('Pintu Perpustakaan Awan', 'Door of the Cloud Library'), '#a7b4f5'];
  if (F8().door) return talk([P_(...D, X(`Gerbang sudah terbuka. ${starStr(W8().stars.s_door || 0)}`, `The gate is open. ${starStr(W8().stars.s_door || 0)}`))], (W8().stars.s_door || 0) < 3 ? [{ label: X('Pecahkan lagi', 'Crack it again'), fn: runSkyDoor }, { label: X('Tidak', 'No') }] : null);
  if (stars8Total() < BOSS_STARS) return talk([P_(...D, X(`Empat kunci di gerbang masih redup. Kumpulkan ${BOSS_STARS} bintang dulu (sekarang ${stars8Total()}).`, `The four locks are still dim. Collect ${BOSS_STARS} stars first (now ${stars8Total()}).`))]);
  talk([P_(...D, X('Empat kunci menyala: Matematika, Bahasa Indonesia, IPAS, dan Bahasa Inggris. Buka semuanya!', 'The four locks glow: Maths, Indonesian, Science and English. Open them all!'))], [{ label: X('Buka kunci', 'Open the locks'), fn: runSkyDoor }, { label: X('Nanti dulu', 'Later') }]);
}
function runSkyDoor() { keypadPuzzle({ title: X('Gerbang Empat Ilmu', 'Four-Knowledge Gate'), rounds: [balloonRound(2), pepatahRound(0), weatherRound(2), spellRound(2)], whoHtml: who(X('Gerbang Empat Ilmu', 'Four-Knowledge Gate'), X('Pintu Perpustakaan Awan', 'Door of the Cloud Library'), '#a7b4f5'), winTitle: X('Gerbang terbuka!', 'The gate opens!'), winText: X('Mega Mendung menunggu di aula Perpustakaan Awan.', 'Mega Mendung waits in the Cloud Library hall.'), onWin: (sv) => { F8().door = true; setStars('s_door', sv); }, after: () => { flash(); toast(X('Gerbang terbuka!', 'Gate opened!')); } }); }
function talkMendung() {
  if (stars8Total() < BOSS_STARS) return talk([P_(...MEGA(), X(`Hmmm… kamu baru punya ${stars8Total()} bintang. Aku lupa kenapa aku di sini… Kembali dengan ${BOSS_STARS} bintang.`, `Hmmm… you only have ${stars8Total()} stars. I forgot why I am here… Come back with ${BOSS_STARS} stars.`))]);
  talk([P_(...MEGA(), X('Siapa kamu? Aku lupa… Semua yang terlupa berkumpul di sini, dan aku makin besar dan makin kelabu!', 'Who are you? I forgot… Everything forgotten gathers here, and I keep getting bigger and greyer!')), P_(...NEBI(), X('Itu sisa kabutku. Ia bukan jahat, hanya penuh hal yang terlupa. Ingatkan dia dengan semua yang sudah kamu pelajari!', 'That is my leftover fog. It is not evil, just full of forgotten things. Remind it with everything you have learned!'))], [{ label: X('Mulai duel', 'Start the duel'), fn: () => startDuel('s_boss') }, { label: X('Nanti dulu', 'Later') }]);
}
function rewardHTML8() { return `<div class="fb good"><b>${esc(X('Hadiah pulau rahasia', 'Secret island reward'))}</b>${esc(X('+300 koin · Lencana Legenda Kensei · Lingkaran Pelangi (topi khusus) · Awan Kecil (peliharaan khusus) · Sertifikat Pahlawan Legenda', '+300 coins · Kensei Legend badge · Rainbow Halo (special hat) · Little Cloud (special pet) · Legendary Hero Certificate'))}</div>`; }
function sumHTML8() { return `<div class="sumgrid"><div><b>${stars8Total()}/39</b>${esc(X('bintang', 'stars'))}</div><div><b>${S.coins}</b>${esc(X('koin', 'coins'))}</div><div><b>${S.crystals}/7</b>${esc(X('kristal', 'crystals'))}</div></div>`; }
function bossWin8() {
  sfx('crystal'); refreshWorld(); updateHUD(); flash();
  talk([
    P_(...MEGA(), X('Awanku… terasa ringan… Aku mulai ingat warna-warna…', 'My cloud… feels light… I am starting to remember colours…')),
    P_(...NEBI(), X('Sekarang! Nyalakan Cahaya Pelangi dengan semua yang sudah kamu pelajari.', 'Now! Light the Rainbow Glow with everything you have learned.'))
  ], [{ label: X('Nyalakan pelangi', 'Light the rainbow'), fn: () => runQuiz({ title: X('Cahaya Pelangi', 'Rainbow Glow'), kind: 'any', n: 5, pass: 0, whoHtml: who(...NEBI()), onWin: () => {}, after: ending8 }) }, { label: X('Nanti saja', 'Maybe later'), fn: ending8 }]);
}
function ending8() {
  FS.fire.forEach((g, i) => { g.visible = true; setTimeout(() => { g.visible = false; }, 9000 + i * 300); }); flash();
  talk([
    P_('Mega', X('Awan yang sudah ingat', 'The cloud that remembers'), '#4fa3ff', X('Aku cuma kumpulan hal-hal yang terlupa… Kalau kalian belajar lagi, aku tidak perlu jadi kelabu. Sekarang aku bisa menurunkan hujan pelangi!', 'I was only a heap of forgotten things… If you all keep learning, I never need to turn grey. Now I can make rainbow rain!')),
    P_(...NEBI(), X('Lihat! Buku-buku terbang pulang ke Perpustakaan Awan. Terima kasih, sahabatku.', 'Look! The books are flying home to the Cloud Library. Thank you, my friend.')),
    P_(...KING(), X(`Hari ini kita rayakan Festival Pelangi! ${S.name}, kamu resmi menjadi Pahlawan Legenda Kensei.`, `Today we celebrate the Rainbow Festival! ${S.name}, you are now officially a Kensei Legend Hero.`), sumHTML8() + rewardHTML8())
  ], [{ label: X('Lihat sertifikat', 'See certificate'), fn: openCert }, { label: X('Pakai Lingkaran Pelangi', 'Wear the Rainbow Halo'), fn: () => { S.hat = 'rainbow'; save(); makePlayer(); toast(X('Lingkaran Pelangi terpasang!', 'Rainbow Halo on!')); setTimeout(unlockScene9, 2600); } }, { label: X('Nanti saja', 'Maybe later'), fn: () => setTimeout(unlockScene9, 900) }]);
}
function talkMega() { talk([P_('Mega', X('Awan yang sudah ingat', 'The cloud that remembers'), '#4fa3ff', pick([X('Hari ini aku belajar membaca peta awan. Seru!', 'Today I learned to read cloud maps. Fun!'), X('Kalau kamu lupa sesuatu, belajar lagi saja. Aku juga begitu.', 'If you forget something, just learn it again. I do too.'), X('Mau lihat hujan pelangi? Lihat ke atas!', 'Want to see rainbow rain? Look up!')]))], [{ label: X('Lihat sertifikat', 'See certificate'), fn: openCert }, { label: X('Tutup', 'Close') }]); }
// Legendary Hero certificate, drawn on a canvas so it can be saved as a picture
function certCanvas() {
  const c = document.createElement('canvas'); c.width = 1200; c.height = 850; const g = c.getContext && c.getContext('2d'); if (!g) return null;
  const gr = g.createLinearGradient(0, 0, 0, 850); gr.addColorStop(0, '#f3eeff'); gr.addColorStop(1, '#ffeef4'); g.fillStyle = gr; g.fillRect(0, 0, 1200, 850);
  g.lineWidth = 18; g.strokeStyle = '#7b4fd6'; g.strokeRect(24, 24, 1152, 802); g.lineWidth = 4; g.strokeStyle = '#c9a7f5'; g.strokeRect(50, 50, 1100, 750);
  RBH.forEach((col, i) => { g.beginPath(); g.lineWidth = 16; g.strokeStyle = col; g.arc(600, 330, 250 - i * 16, Math.PI, 0); g.stroke(); });
  g.textAlign = 'center'; g.fillStyle = '#46307a'; g.font = '900 30px system-ui, sans-serif'; g.fillText('KENSEI ADVENTURE', 600, 120);
  g.font = '900 58px system-ui, sans-serif'; g.fillText(X('Sertifikat Pahlawan Legenda', 'Legendary Hero Certificate'), 600, 400);
  g.font = '500 28px system-ui, sans-serif'; g.fillStyle = '#5d5a7a'; g.fillText(X('Diberikan kepada', 'Presented to'), 600, 460);
  g.font = '900 72px system-ui, sans-serif'; g.fillStyle = '#7b4fd6'; g.fillText(S.name || X('Petualang', 'Adventurer'), 600, 545);
  g.font = '500 28px system-ui, sans-serif'; g.fillStyle = '#46307a';
  g.fillText(X('karena memulihkan 7 kristal dan menyelamatkan Rainbow Sky', 'for restoring all 7 crystals and saving Rainbow Sky'), 600, 600);
  if (F9().boss) { g.font = '500 24px system-ui, sans-serif'; g.fillText(X('dan menyalakan Lampu Laut di Ocean Deep', 'and lighting the Sea Lamps of Ocean Deep'), 600, 634); }
  const tot = starsTotal() + stars2Total() + stars3Total() + stars4Total() + stars5Total() + stars6Total() + stars7Total() + stars8Total() + stars9Total();
  g.font = '700 30px system-ui, sans-serif'; g.fillText(`★ ${tot}   ·   ${X('Kristal', 'Crystals')} ${S.crystals}/7   ·   Level ${levelOf(S.xp)}`, 600, 670);
  const d = new Date(); g.font = '500 24px system-ui, sans-serif'; g.fillStyle = '#5d5a7a'; g.fillText(d.toLocaleDateString(DB.lang === 'en' ? 'en-GB' : 'id-ID', { day: 'numeric', month: 'long', year: 'numeric' }), 600, 740);
  g.font = '700 22px system-ui, sans-serif'; g.fillStyle = '#7b4fd6'; g.fillText(F9().boss ? 'Raja Kensei  ·  Nebi  ·  Mega  ·  Lumi  ·  Okto' : 'Raja Kensei  ·  Nebi  ·  Mega', 600, 780);
  return c;
}
function openCert() {
  let url = ''; try { const c = certCanvas(); if (c) url = c.toDataURL('image/png'); } catch (e) { url = ''; }
  openSheet({
    x: 'close',
    render() {
      const img = url ? `<img src="${url}" alt="${esc(X('Sertifikat Pahlawan Legenda', 'Legendary Hero Certificate'))}" style="width:100%;border-radius:14px;display:block;margin:8px 0">` : `<div class="fb good"><b>${esc(X('Sertifikat Pahlawan Legenda', 'Legendary Hero Certificate'))}</b>${esc(S.name)} · ${esc(X('7 kristal · Rainbow Sky diselamatkan', '7 crystals · Rainbow Sky saved'))}</div>`;
      return `${who('Nebi', X('Sahabat dari kabut', 'Friend from the fog'), '#b6a0ff')}${img}${url ? `<button class="primary" data-a="save">${esc(X('Simpan gambar', 'Save picture'))}</button><p class="note">${esc(X('Kalau tombol tidak menyimpan, tekan lama gambarnya lalu pilih Simpan.', 'If the button does not save, press and hold the picture, then choose Save.'))}</p>` : ''}<button class="secondary" data-a="close">${esc(X('Tutup', 'Close'))}</button>`;
    },
    on(a) {
      if (a === 'close') { closeSheet(); if (F8().boss && !F9().seen) setTimeout(unlockScene9, 900); return; }
      if (a === 'save' && url) { const l = document.createElement('a'); l.href = url; l.download = `Sertifikat-Kensei-${String(S.name || 'Pahlawan').replace(/[^\w-]+/g, '')}.png`; document.body.appendChild(l); l.click(); l.remove(); toast(X('Sertifikat disimpan!', 'Certificate saved!')); }
    }
  });
}

/* ================= World 9: Ocean Deep (bonus island, v0.10.0) ================= */
const OZ = 1200; const FO = {};
const SEAC = { sand: 0xffe9c2, sandSide: 0xe8cf9e, coral1: 0xff9aa2, coral2: 0xffc48c, purple: 0xc9a7f5, lamp: 0xfff6b0, teal: 0x7fd0e0, deep: 0x2a6f99, okto: 0x6d55b0, pink: 0xffb3c7 };
function coralClump(x, z, s = 1, c = SEAC.coral1) { const g = grp(x, 0, z); g.scale.setScalar(s); box(g, 0, 0.5, 0, 0.5, 1.0, 0.5, c); box(g, -0.4, 1.0, 0.1, 0.35, 0.9, 0.35, c); box(g, 0.45, 0.9, -0.1, 0.35, 0.7, 0.35, c); for (const [xx, y] of [[0, 1.1], [-0.4, 1.55], [0.45, 1.35]]) box(g, xx, y, 0, 0.5, 0.2, 0.5, 0xffffff, false); circ(x, z, 0.6 * s, 1.6 * s); return g; }
function fanCoral(x, z, s = 1, c = SEAC.purple) { const g = grp(x, 0, z); g.scale.setScalar(s); box(g, 0, 0.5, 0, 0.18, 1.0, 0.18, 0xb08ae0); box(g, 0, 1.5, 0, 1.6, 1.2, 0.12, c); box(g, 0, 2.2, 0, 1.0, 0.4, 0.12, c); return g; }
function kelp(x, z, h = 4) { const g = grp(x, 0, z); const segs = []; for (let i = 0; i < h; i++) { const s = grp(0, 0.5 + i, 0, g); box(s, 0, 0, 0, 0.3, 1.02, 0.18, i % 2 ? 0x5fb98a : 0x4fae7a, false); box(s, (i % 2 ? -1 : 1) * 0.32, 0.15, 0, 0.45, 0.2, 0.3, 0x7dcd98, false); segs.push(s); } g.userData.segs = segs; FO.kelp.push(g); return g; }
function seaRock(x, z, s = 1) { const g = grp(x, 0, z); box(g, 0, s * 0.4, 0, s * 1.4, s * 0.8, s * 1.1, 0x8a9fb8); box(g, -s * 0.3, s * 0.8, 0, s * 0.7, s * 0.5, s * 0.7, 0x9fb3c8); box(g, s * 0.1, s * 0.86, 0.1, s * 0.5, 0.12, s * 0.5, 0x7fcf98, false); circ(x, z, s * 0.6); return g; }
function starShell(c) { const g = new THREE.Group(); box(g, 0, 0.3, 0, 0.8, 0.14, 0.6, c); for (let i = 0; i < 5; i++) { const r = box(g, -0.32 + i * 0.16, 0.38, -0.05, 0.08, 0.06, 0.5, 0xffffff, false); r.rotation.y = (i - 2) * 0.18; } box(g, 0, 0.3, 0.32, 0.24, 0.14, 0.12, c); gem(g, 0, 0.75, 0, 0.14, 0xffe58f); return g; }
function seaLamp(x, z) {
  const g = grp(x, 0, z); box(g, 0, 0.6, 0, 0.3, 1.2, 0.3, SEAC.coral1); box(g, -0.3, 1.1, 0, 0.5, 0.18, 0.18, SEAC.coral1); box(g, 0.3, 1.3, 0, 0.5, 0.18, 0.18, SEAC.coral1);
  const dim = box(g, 0, 1.6, 0, 0.6, 0.6, 0.6, 0x6f6a90, false, {}, true);
  const lit = box(g, 0, 1.6, 0, 0.66, 0.66, 0.66, SEAC.lamp, false, { emissive: 0xffe066, emissiveIntensity: 1.0 }, true);
  const halo = box(g, 0, 1.6, 0, 1.4, 1.4, 1.4, 0xfff6b0, false, { transparent: true, opacity: 0.18, emissive: 0xffe066, emissiveIntensity: 0.6, depthWrite: false }, true); halo.castShadow = false;
  circ(x, z, 0.4, 2); return { g, dim, lit, halo };
}
/* sea folk (friendly NPC models) */
function seaFolk(kind) {
  const g = new THREE.Group(), eyes = (y, z, ex = 0.22, s = 0.16) => { for (const x of [-ex, ex]) { box(g, x, y, z, s, s * 1.1, 0.04, 0x29394a, false); box(g, x + 0.04, y + 0.04, z + 0.02, s * 0.35, s * 0.35, 0.02, 0xffffff, false); } };
  if (kind === 'lumi') { const b = grp(0, 1.4, 0, g); box(b, 0, 0, 0, 1.0, 0.9, 1.3, 0x3f5fa8); box(b, 0, -0.2, 0.2, 0.9, 0.3, 1.0, 0x6d8fd8); box(b, 0, 0, -0.85, 0.1, 0.7, 0.5, 0x6d8fd8); for (const x of [-0.18, 0.18]) { box(b, x, 0.15, 0.66, 0.24, 0.26, 0.04, 0xffffff, false); box(b, x, 0.13, 0.69, 0.12, 0.14, 0.02, 0x29394a, false); } box(b, 0, -0.18, 0.66, 0.36, 0.06, 0.04, 0xffb3c7, false); const st = box(b, 0, 0.75, 0.3, 0.06, 0.7, 0.06, 0x6d8fd8, false); st.rotation.x = 0.4; box(b, 0, 1.15, 0.55, 0.36, 0.36, 0.36, SEAC.lamp, false, { emissive: 0xffe066, emissiveIntensity: 1 }, true); g.userData.float = b; }
  if (kind === 'turtle') { box(g, 0, 0.7, 0, 1.8, 0.8, 2.0, 0x5aa070); box(g, 0, 1.15, 0, 1.4, 0.4, 1.6, 0x6fbf7f); for (const [x, z] of [[-0.4, -0.4], [0.4, -0.4], [-0.4, 0.4], [0.4, 0.4]]) box(g, x, 1.36, z, 0.5, 0.06, 0.5, 0x4f8f5f, false); box(g, 0, 0.8, 1.25, 0.8, 0.7, 0.7, 0xb9d98a); for (const x of [-0.2, 0.2]) box(g, x, 0.95, 1.61, 0.12, 0.13, 0.03, 0x29394a, false); box(g, 0, 0.55, 1.58, 0.4, 0.3, 0.12, 0xf2f2f2, false); for (const [x, z] of [[-1.05, 0.6], [1.05, 0.6], [-0.9, -0.7], [0.9, -0.7]]) box(g, x, 0.35, z, 0.7, 0.18, 0.5, 0xb9d98a); }
  if (kind === 'crab') { box(g, 0, 0.5, 0, 1.2, 0.5, 0.9, 0xff8a6a); box(g, 0, 0.8, 0, 0.9, 0.2, 0.6, 0xffa080); for (const x of [-0.85, 0.85]) { box(g, x, 0.6, 0.45, 0.4, 0.35, 0.4, 0xff8a6a); box(g, x * 1.1, 0.8, 0.7, 0.28, 0.22, 0.28, 0xff6a5a); } for (const x of [-0.45, -0.15, 0.15, 0.45]) box(g, x, 0.15, -0.3, 0.1, 0.3, 0.1, 0xe0705a); for (const x of [-0.2, 0.2]) { box(g, x, 1.05, 0.3, 0.08, 0.35, 0.08, 0xe0705a); box(g, x, 1.28, 0.3, 0.18, 0.18, 0.18, 0xffffff); box(g, x, 1.28, 0.4, 0.09, 0.1, 0.02, 0x29394a, false); } }
  if (kind === 'clown') { const b = grp(0, 1.3, 0, g); box(b, 0, 0, 0, 0.6, 0.8, 1.2, 0xff9a4a); for (const z of [0.3, -0.2]) box(b, 0, 0, z, 0.62, 0.82, 0.16, 0xffffff, false); box(b, 0, 0, -0.75, 0.1, 0.6, 0.4, 0xff9a4a); box(b, 0, 0.5, 0, 0.1, 0.25, 0.6, 0xff9a4a); for (const x of [-0.31, 0.31]) { box(b, x, 0.12, 0.42, 0.04, 0.18, 0.18, 0x29394a, false); } g.userData.float = b; }
  if (kind === 'ray') { const b = grp(0, 1.4, 0, g); box(b, 0, 0, 0, 2.6, 0.22, 1.6, 0x8aa3d0); box(b, 0, 0.05, 0.3, 1.4, 0.24, 1.2, 0x9fb6e0); box(b, 0, 0, -1.3, 0.12, 0.12, 1.2, 0x7a93bd); for (const x of [-0.3, 0.3]) { box(b, x, 0.22, 0.75, 0.26, 0.2, 0.04, 0xffffff, false); box(b, x, 0.22, 0.78, 0.1, 0.1, 0.02, 0x29394a, false); box(b, x, 0.22, 0.79, 0.3, 0.24, 0.01, 0x46547b, false, { transparent: true, opacity: 0.5 }); } box(b, 0, 0.22, 0.79, 0.16, 0.04, 0.02, 0x46547b, false); g.userData.float = b; g.userData.wings = [b]; }
  if (kind === 'seahorse') { const b = grp(0, 0.4, 0, g); box(b, 0, 1.0, 0, 0.5, 1.0, 0.5, 0xffc48c); box(b, 0, 1.75, 0.15, 0.55, 0.5, 0.6, 0xffc48c); box(b, 0, 1.7, 0.6, 0.2, 0.2, 0.5, 0xffb070); box(b, 0, 2.08, 0, 0.12, 0.25, 0.3, 0xff9a6a); box(b, 0, 0.4, 0, 0.35, 0.4, 0.35, 0xffb070); box(b, 0, 0.15, 0.2, 0.3, 0.2, 0.3, 0xffb070); box(b, 0, 1.0, -0.3, 0.1, 0.6, 0.12, 0xffe58f); for (const x of [-0.24, 0.24]) box(b, x, 1.85, 0.3, 0.04, 0.14, 0.14, 0x29394a, false); g.userData.float = b; }
  return g;
}
function oktoFriendModel() {
  const g = new THREE.Group();
  box(g, 0, 3.2, 0, 3.4, 3.0, 3.2, SEAC.pink); box(g, 0, 4.9, -0.2, 2.6, 0.8, 2.6, 0xffc4d4); box(g, 0, 1.6, 0, 3.0, 0.6, 2.8, 0xffa0b8);
  for (const x of [-0.75, 0.75]) { box(g, x, 3.5, 1.62, 0.6, 0.7, 0.04, 0xffffff, false); box(g, x, 3.45, 1.65, 0.3, 0.38, 0.02, 0x29394a, false); box(g, x * 1.7, 2.9, 1.62, 0.5, 0.2, 0.04, 0xff8aa8, false); }
  box(g, 0, 2.7, 1.63, 0.9, 0.12, 0.04, 0x8a3a5a, false); for (const x of [-0.5, 0.5]) box(g, x, 2.8, 1.63, 0.14, 0.14, 0.04, 0x8a3a5a, false);
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, arm = grp(Math.sin(a) * 1.4, 0.5, Math.cos(a) * 1.4, g); arm.rotation.y = a; for (let k = 0; k < 3; k++) box(arm, 0, 0.1 + (k === 2 ? 0.2 : 0), 0.5 + k * 0.7, 0.5 - k * 0.08, 0.4, 0.8, k % 2 ? 0xffc4d4 : SEAC.pink); }
  const lamp = box(g, 0, 6.0, 0, 0.6, 0.6, 0.6, SEAC.lamp, false, { emissive: 0xffe066, emissiveIntensity: 1 }, true); lamp.castShadow = false;
  return g;
}
function buildOcean() {
  FO.kelp = []; FO.bub = []; FO.fishes = [];
  area(-28, 28, OZ - 24, OZ + 24, 'ocean'); area(-3, 3, OZ + 24, OZ + 31, 'dock9');
  // two sandy reef shelves with the Glowing Trench between them
  box(scene, -11, -1.6, OZ, 34, 3, 48, SEAC.sandSide); box(scene, -11, -0.15, OZ, 34, 0.3, 48, SEAC.sand);
  box(scene, 21, -1.6, OZ, 14, 3, 48, SEAC.sandSide); box(scene, 21, -0.15, OZ, 14, 0.3, 48, SEAC.sand);
  box(scene, 0, -4, OZ, 70, 1, 80, 0x5aa8c4, false);
  waters.push({ x0: 6, x1: 14, z0: OZ - 24, z1: OZ + 24, deep: true });
  FO.trench = box(scene, 10, -3.2, OZ, 8, 0.1, 48, 0x2a6f99, false, { emissive: 0x3fb7d6, emissiveIntensity: 0.35 }, true);
  for (let i = 0; i < 16; i++) gem(scene, 7 + rnd() * 6, -2.9, OZ - 22 + i * 3, 0.16, pick([0x9ff0ff, 0xffe58f, 0xc9a7f5]));
  for (const x of [5.6, 14.4]) box(scene, x, 0.25, OZ, 0.8, 0.5, 48, 0xf2d6a6);
  for (let i = 0; i < 12; i++) box(scene, 0, 0.05, OZ + 24.5 + i * 0.55, 6, 0.18, 0.5, i % 2 ? 0xcfeef5 : 0xffe9c2);
  FO.ship = shipModel(0, OZ + 35, 0);
  FO.dome = box(scene, 0, 4.5, OZ + 35, 9, 10, 14, 0xbff4ff, false, { transparent: true, opacity: 0.16, depthWrite: false }, true); FO.dome.castShadow = false;
  path(-4, OZ + 18, 3.2, 12, 0xf6dcae); path(-10, OZ + 10, 24, 3.2, 0xf6dcae); path(-10, OZ - 2, 3.2, 22, 0xf6dcae); path(-2, OZ - 12, 18, 3.2, 0xf6dcae);
  for (let i = 0; i < 5; i++) path(-21 + i * 5, OZ + 10, 1.2, 1.2, 0xffffff);
  // light beams from the surface
  FO.beams = []; [[-18, OZ + 6], [-4, OZ - 8], [20, OZ + 8], [-12, OZ + 20]].forEach(([x, z], i) => { const b = box(scene, x, 9, z, 2.4, 20, 2.4, 0xeaffff, false, { transparent: true, opacity: 0.1, depthWrite: false, emissive: 0xbff4ff, emissiveIntensity: 0.4 }, true); b.castShadow = false; b.rotation.z = 0.25; FO.beams.push(b); });
  // submarine bridge across the trench (rises after Captain Dodo's stage)
  FO.subP = plat(10, OZ, 9, 3, 0.25, 0xffe58f, 0xf2c35a); FO.subP.mesh.visible = false; FO.subP.on = false;
  FO.sub = grp(10, 0, OZ); box(FO.sub, 0, -0.35, 0, 9.4, 1.2, 3, 0xffd36b); box(FO.sub, 0, 0.12, 0, 9, 0.24, 2.6, 0xffe9a0);
  for (const x of [-3, 0, 3]) { box(FO.sub, x, -0.3, 1.52, 0.9, 0.9, 0.06, 0x9fe0ea, false); box(FO.sub, x, -0.3, -1.52, 0.9, 0.9, 0.06, 0x9fe0ea, false); }
  for (const z of [-1.4, 1.4]) box(FO.sub, 0, 0.55, z, 9, 0.12, 0.12, 0xf2a65a, false);
  box(FO.sub, 4.9, -0.35, 0, 0.4, 1.6, 0.4, 0xf2a65a); FO.sub.position.y = -7;
  // north-west: the old shipwreck (Kapal Karam)
  const wr = grp(-18, 0, OZ - 18); occl.push(wr); wr.rotation.y = 0.12;
  box(wr, 0, 1.6, 0, 16, 3.2, 8, 0x8a6a4a); box(wr, 0, 3.4, 0, 16.4, 0.4, 8.4, 0x6b4a2a); box(wr, 7.6, 2.4, 0, 2, 4.4, 6, 0x9a7a54); box(wr, -6, 4.6, 0, 3.4, 2, 5, 0x9a7a54);
  for (let i = 0; i < 5; i++) box(wr, -5 + i * 2.6, 1.8, 4.02, 0.9, 0.9, 0.06, 0x2a6f99, false);
  const mast = box(wr, 1.5, 6.5, 0, 0.4, 6, 0.4, 0x5a3a28); mast.rotation.z = -0.35; box(wr, 3, 7.4, 0, 3, 2.4, 0.08, 0xe8e0d0).rotation.z = -0.35;
  box(wr, -1, 0.8, 4.1, 2, 1.4, 0.2, 0x3a2a1a, false); for (let i = 0; i < 4; i++) box(wr, -7 + i * 4.4, 3.7, 3.2, 1.2, 0.5, 1.2, 0x7fcf98, false);
  solid(-28, -8, OZ - 24, OZ - 12);
  // Coral Garden lamps (light up as stages are done)
  FO.lamps = [[-24, OZ + 14], [-8, OZ + 16], [-2, OZ + 2], [-10, OZ - 8], [-5, OZ - 14], [17, OZ + 10], [27, OZ + 1], [17, OZ - 16]].map(([x, z]) => seaLamp(x, z));
  // Coral Garden, reef arch (Grandpa Tuta) and homes
  const ar = grp(-6, 0, OZ + 5); occl.push(ar); box(ar, 0, 0.3, 0, 6, 0.6, 4, 0xf2d6a6); for (const x of [-2.4, 2.4]) box(ar, x, 1.6, 0, 1, 3, 1, SEAC.coral1); box(ar, 0, 3.3, 0, 5.8, 0.8, 1.2, SEAC.coral2); for (let i = 0; i < 5; i++) box(ar, -2 + i, 3.9, 0, 0.5, 0.4, 0.5, [0xffffff, 0xffe58f, 0xc9a7f5, 0x9fe0ea, 0xff9aa2][i], false); solid(-9, -3, OZ + 3, OZ + 7);
  [[-16, OZ + 17, 0xffb3c7], [-24, OZ + 8, 0xc9a7f5], [-9, OZ + 21.5, 0x9fe0ea]].forEach(([x, z, c]) => { const h = grp(x, 0, z); occl.push(h); box(h, 0, 1.4, 0, 5, 2.8, 4, 0xfff1dc); box(h, 0, 3.1, 0, 5.6, 0.6, 4.6, c); box(h, 0, 3.7, 0, 4, 0.6, 3.2, c); box(h, 0, 4.2, 0, 2.4, 0.5, 2, 0xffffff); box(h, 0, 1.0, 2.02, 1.1, 2, 0.06, 0x8a6a4a, false); for (const xx of [-1.6, 1.6]) box(h, xx, 1.7, 2.02, 0.9, 0.9, 0.05, 0x9fe0ea, false); solid(x - 2.6, x + 2.6, z - 2.1, z + 2.1); });
  // Kiko's shell stall, Cici's bubble ring, Professor Ray's sign, Koral's garden, Bubu's map table, Dodo's dock
  const ks = grp(-14, 0, OZ + 13.4); box(ks, 0, 0.5, 0, 3.4, 1, 1.4, 0xffc48c); for (let i = 0; i < 4; i++) box(ks, -1.2 + i * 0.8, 1.15, 0, 0.6, 0.3, 0.6, [0xffb3c7, 0xffffff, 0xffe58f, 0xc9a7f5][i]); box(ks, 0, 2.8, 0.2, 3.8, 0.2, 1.8, 0xff9aa2); for (const x of [-1.6, 1.6]) box(ks, x, 1.6, 0.6, 0.14, 2.6, 0.14, 0xffffff); solid(-15.8, -12.2, OZ + 12.6, OZ + 14.2);
  const br = grp(4.6, 0, OZ + 11.6); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; box(br, Math.cos(a) * 0.9, 1.6 + Math.sin(a) * 0.9, 0, 0.4, 0.4, 0.4, 0xdff8ff, false, { transparent: true, opacity: 0.6 }); } box(br, 0, 0.35, 0, 0.5, 0.7, 0.5, 0x9fe0ea); circ(4.6, OZ + 11.6, 0.5);
  const sg = grp(-21, 0, OZ + 1); occl.push(sg); box(sg, 0, 1.2, 0, 3, 2.4, 3, 0xf2f8ff); box(sg, 0, 2.6, 0, 3.4, 0.4, 3.4, 0x8aa3d0); box(sg, 0, 0.6, -1.55, 1.2, 1.2, 0.1, 0x46547b, false); for (let i = 0; i < 4; i++) box(sg, -1 + i * 0.66, 1.6, 1.52, 0.4, 0.4, 0.04, [0x7fcf98, 0x9fe0ea, 0xffe58f, 0xff9aa2][i], false); solid(-22.5, -19.5, OZ - 0.5, OZ + 2.5);
  const cg = grp(-14, 0, OZ - 5); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) box(cg, -0.8 + i * 0.8, 0.12, -0.8 + j * 0.8, 0.7, 0.2, 0.7, (i + j) % 2 ? 0xffc48c : 0xffb3c7, false); circ(-14, OZ - 5, 0.5);
  const mt = grp(-22, 0, OZ - 9); box(mt, 0, 0.6, 0, 2.4, 1.2, 1.6, 0x8a6a4a); box(mt, 0, 1.25, 0, 2.2, 0.06, 1.4, 0xfff1dc, false); for (let i = 0; i < 3; i++) box(mt, -0.6 + i * 0.6, 1.3, 0, 0.06, 0.02, 1.2, 0x8a6a4a, false); circ(-22, OZ - 9, 1);
  const dd = grp(2.5, 0, OZ + 4.5); box(dd, 0, 0.5, 0, 1.4, 1, 1.4, 0xf2c35a); box(dd, 0, 1.3, 0, 1.0, 0.6, 1.0, 0x9fe0ea, false, { transparent: true, opacity: 0.7 }); circ(2.5, OZ + 4.5, 0.8);
  // reef decorations
  [[-26, OZ + 22, 1], [-27, OZ - 2, 0.9], [-12, OZ - 9, 0.9], [2, OZ - 5, 0.85], [24, OZ + 22, 0.9], [18, OZ + 20, 0.8], [-19, OZ + 22.5, 0.8]].forEach(([x, z, s], i) => (i % 2 ? fanCoral(x, z, s) : coralClump(x, z, s, i % 3 ? SEAC.coral2 : SEAC.coral1)));
  [[-27, OZ + 17], [-27.5, OZ + 6], [-1, OZ + 21.5], [-4.5, OZ - 20.5], [0.5, OZ - 20.5], [-2, OZ - 23.3], [26.5, OZ - 12], [16, OZ - 18.5], [16, OZ + 22.5]].forEach(([x, z]) => { kelp(x, z, 3 + Math.floor(rnd() * 3)); circ(x, z, 0.35, 4); });
  [[-26.5, OZ - 10.5, 0.9], [26.5, OZ + 6, 1.2], [5, OZ - 22, 0.8], [18, OZ - 3, 0.9]].forEach((q) => seaRock(...q));
  // east shelf: Okto's cave behind the Giant Clam Door
  const hall = grp(21, 0, OZ - 30); occl.push(hall);
  box(hall, 0, -0.2, 0, 13, 0.4, 13, 0x6d6aa8); for (let i = 0; i < 4; i++) box(hall, 0, 0.02, -4 + i * 2.6, 3, 0.04, 2, [0x9fe0ea, 0xc9a7f5, 0xffb3c7, 0xffe58f][i], false);
  box(hall, 0, 3, -6.3, 14, 6, 0.6, 0x5a5890); for (const x of [-6.6, 6.6]) box(hall, x, 3, 0, 0.6, 6, 13, 0x5a5890);
  for (const x of [-5.4, 5.4]) for (let k = 0; k < 4; k++) gem(hall, x, 1 + k * 1.3, -4 + k * 2.4, 0.3, [0x9ff0ff, 0xc9a7f5, 0xffb3c7, 0xffe58f][k]);
  FO.ink = []; for (let i = 0; i < 6; i++) FO.ink.push(box(hall, -3 + i * 1.2, 4.2 + (i % 2) * 0.6, -5.6, 1, 1, 0.3, 0x3a2e5a, false, { transparent: true, opacity: 0.5 }, true));
  areas.push(FO.room = { x0: 15, x1: 27, z0: OZ - 36, z1: OZ - 23.6, tag: 'oktocave', on: false });
  const fac = grp(21, 0, OZ - 22); occl.push(fac);
  for (const x of [-4.25, 4.25]) { box(fac, x, 3.5, 0, 5.5, 7, 4, 0x8a9fb8); box(fac, x, 7.2, 0, 5.8, 0.6, 4.2, SEAC.coral1); box(fac, x, 4.2, 2.02, 1.2, 1.6, 0.05, 0x2a6f99, false); }
  box(fac, 0, 6.4, 0, 3, 1.2, 4, 0x8a9fb8); for (const x of [-7.2, 7.2]) { box(fac, x, 4, 0, 2.6, 8, 2.6, 0x9fb3c8); box(fac, x, 8.4, 0, 1.6, 1, 1.6, SEAC.coral2); }
  FO.door = grp(0, 0, 0, fac); box(FO.door, 0, 1.4, 0.1, 3, 2.8, 0.8, 0xffd6e6, true, {}, true); box(FO.door, 0, 4.0, 0.1, 3, 2.4, 0.8, 0xffc4d4, true, {}, true); for (let i = 0; i < 5; i++) box(FO.door, -1.2 + i * 0.6, 2.8, 0.55, 0.12, 5, 0.06, 0xffffff, false, {}, true); gem(FO.door, 0, 2.8, 0.6, 0.35, 0xfff6ff);
  FO.locks = []; for (let i = 0; i < 4; i++) FO.locks.push(gem(fac, -0.9 + i * 0.6, 5.6, 0.45, 0.18, [0xffe58f, 0x9ff0ff, 0xffb3c7, 0xc9a7f5][i]));
  solid(14, 19.5, OZ - 24, OZ - 20); solid(22.5, 28, OZ - 24, OZ - 20);
  colliders.push(FO.doorCol = { rect: true, x0: 19.5, x1: 22.5, z0: OZ - 22.4, z1: OZ - 21.6, h: 99 });
  // rock tower with coral steps (secret chest on top)
  plat(24, OZ - 6, 3, 3, 4.2, 0x9fb3c8, 0x8a9fb8);
  [[8.1, 0.6], [6.9, 1.2], [5.7, 1.8], [4.5, 2.4], [3.3, 3.0], [2.1, 3.6]].forEach(([dz, h], k) => plat(24, OZ - 6 + dz, 1.8, 1.2, h, [0xff9aa2, 0xffc48c, 0xffe58f, 0xa8e6b0, 0x9fe0ea, 0xc9a7f5][k], 0xe8cf9e));
  // swimming fish schools and rising bubbles
  for (let i = 0; i < 5; i++) { const g = grp(0, 0, 0); for (let j = 0; j < 4; j++) { const f = grp(j * 0.9 - 1.4, (j % 2) * 0.5, (j % 3) * 0.6, g); box(f, 0, 0, 0, 0.6, 0.35, 0.25, [0xffc48c, 0x9fe0ea, 0xffe58f, 0xffb3c7, 0xc9a7f5][i], false); box(f, -0.4, 0, 0, 0.2, 0.3, 0.06, 0xffffff, false); } FO.fishes.push({ g, cx: [-14, -2, 20, -20, 4][i], cz: OZ + [6, -6, -2, -16, 16][i], r: [6, 5, 4, 3, 5][i], y: 4 + i * 0.7, s: 0.3 + i * 0.05 }); }
  for (let i = 0; i < 26; i++) { const b = box(scene, -26 + rnd() * 52, rnd() * 9, OZ - 22 + rnd() * 44, 0.22, 0.22, 0.22, 0xffffff, false, { transparent: true, opacity: 0.55 }, true); b.castShadow = false; FO.bub.push(b); }
  // fireworks of light for the ending
  FO.fire = []; for (let i = 0; i < 8; i++) { const g = gem(scene, -12 + i * 3.6, 12, OZ - 10 + (i % 2) * 8, 0.5, [0xfff6b0, 0x9ff0ff, 0xffb3c7, 0xc9a7f5][i % 4]); g.visible = false; FO.fire.push(g); }
  // a little lagoon at the Rainbow Sky dock, shown once Mega Mendung is free
  FO.sRing = grp(0, 0, SZ + 31); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; box(FO.sRing, Math.cos(a) * 3.2, -0.6, Math.sin(a) * 3.2, 0.7, 0.3, 0.7, 0x9fe0ea, false, { transparent: true, opacity: 0.7 }); } FO.sRing.visible = false;
  // NPCs
  const folk = (id, kind, x, z, rot = 0) => { const g = seaFolk(kind); g.position.set(x, 0, z); g.rotation.y = rot; scene.add(g); circ(x, z, 0.7); NPC[id] = g; return g; };
  const npc = (id, x, z, spec, kind, rot = 0) => { const g = character(spec, kind); g.position.set(x, 0, z); g.rotation.y = rot; scene.add(g); circ(x, z, 0.6); NPC[id] = g; return g; };
  folk('olumi', 'lumi', -4, OZ + 18.5, 0);
  npc('oking', 4, OZ + 19, { skin: 0xe6b287, hair: 0x8a5a34, shirt: 0xbb527a, pants: 0x46547b, acc: 0, hat: '' }, 'king', -0.3);
  folk('otuta', 'turtle', -6, OZ + 8.4, 0);
  folk('okiko', 'crab', -14, OZ + 11.6, 0);
  folk('ocici', 'clown', 3, OZ + 10, -0.3);
  folk('opari', 'ray', -21, OZ - 1.4, 0.2);
  folk('okoral', 'seahorse', -14, OZ - 3, 0.2);
  npc('obubu', -22, OZ - 6.5, { skin: 0xd9a07a, hair: 0x5a3a28, shirt: 0x3f8fd8, pants: 0x30364a, acc: 0, hat: '' }, 'hatnpc', 0.3);
  npc('ododo', 4, OZ + 2.5, { skin: 0xc98d64, hair: 0x2b2429, shirt: 0xffd36b, pants: 0x46547b, acc: 0, hat: '' }, 'hatnpc', -0.5);
  box(NPC.ododo, 0, 2.05, 0, 1.15, 1.15, 1.15, 0xdff8ff, false, { transparent: true, opacity: 0.35, depthWrite: false });
  npc('omuti', -20, OZ + 20, { skin: 0xf1c9a5, hair: 0x9fe0ea, shirt: 0xffb3c7, pants: 0x46547b, acc: 0, hat: '' }, 'apron', 0.2);
  const mon = (id, kind, x, z, rot = 0, sc = 1) => { const g = monsterModel(kind); g.position.set(x, 0, z); g.rotation.y = rot; g.scale.setScalar(sc); scene.add(g); NPC[id] = g; circ(x, z, kind === 'okto' ? 2.6 : 1.2); return g; };
  mon('o_m1', 'shark', -1, OZ - 1, 0.4); mon('o_m2', 'jelly', -17, OZ - 9, 0.3); mon('o_m3', 'eel', 19, OZ + 4, -0.3); mon('o_boss', 'okto', 21, OZ - 29, 0);
  const chest = (x, z, y = 0, secret = false) => { const g = grp(x, y, z); if (!secret) box(g, 0, 0.1, 0, 2.4, 0.2, 2.0, 0xf2d6a6); box(g, 0, 0.62, 0, 1.6, 0.8, 1.05, secret ? 0x4a5a8a : 0x9fe0ea); const lid = grp(0, 1.02, -0.52, g); box(lid, 0, 0.12, 0.52, 1.66, 0.28, 1.1, secret ? 0x6a7ab8 : 0xffb3c7); for (const xx of [-0.6, 0.6]) box(g, xx, 0.64, 0.54, 0.16, 0.86, 0.08, 0xffe58f); box(g, 0, 0.8, 0.56, 0.26, 0.3, 0.1, 0xffe58f); g.userData.lid = lid; if (!y) circ(x, z, 0.9); return g; };
  NPC.o_c1 = chest(-26, OZ + 4); NPC.o_c2 = chest(23, OZ + 15); NPC.o_x1 = chest(24, OZ - 6, 4.2, true); NPC.o_x2 = chest(-2, OZ - 21.4, 0, true);
  FO.shells = [[-26, OZ + 23.5], [-26.5, OZ - 6], [3, OZ - 19.5], [-13, OZ + 23.5], [-1, OZ + 7.5], [3, OZ - 15.5], [-27.3, OZ + 12], [26, OZ + 19.5], [17, OZ - 8]].map(([x, z], k) => { const g = starShell([0xffb3c7, 0xffc48c, 0xffe58f, 0xa8e6b0, 0x9fe0ea, 0xc9a7f5, 0xffffff, 0xff9aa2, 0x9fd3ff][k]); g.position.set(x, 0, z); scene.add(g); return { k, g, x, z }; });
}
function defineTargets9() {
  const st = (id) => !W9().stars[id];
  const T9 = (o) => { o.w = 9; return T(o); };
  T9({ id: 'o_lumi', x: -4, z: OZ + 18.5, mark: () => !F9().intro || (F9().intro && (F9().shellQ === 0 || (F9().shellQ === 1 && F9().shells.length === 9))), label: () => X('Lumi · bicara', 'Lumi · talk'), act: talkLumi9 });
  T9({ id: 'o_king', x: 4, z: OZ + 19, label: () => X('Raja Kensei · bicara', 'King Kensei · talk'), act: talkKing9 });
  T9({ id: 'o_shop', x: -20, z: OZ + 20, label: () => X('Bibi Mutiara · Toko Kerang', 'Auntie Mutiara · Shell Shop'), act: openShop });
  T9({ id: 'o_ship', x: 0, z: OZ + 28.5, r: 3.4, label: () => X('Kapal · berlayar', 'Ship · sail'), act: () => shipMenu(9) });
  T9({ id: 'o_c1', x: -26, z: OZ + 4, num: 1, mark: () => st('o_c1'), label: () => X('Peti Harta · 5 soal', 'Treasure Chest · 5 questions'), act: () => chestStage('o_c1') });
  T9({ id: 'o_turtle', x: -6, z: OZ + 8.4, num: 2, mark: () => st('o_turtle'), label: () => X('Kakek Penyu Tuta · Arus Penyu', 'Grandpa Turtle Tuta · Turtle Current'), act: talkTuta });
  T9({ id: 'o_shell', x: -14, z: OZ + 11.6, num: 3, mark: () => st('o_shell'), label: () => X('Kiko si Kepiting · Kerang Suku Kata', 'Kiko the Crab · Syllable Shells'), act: talkKiko9 });
  T9({ id: 'o_bubble', x: 3, z: OZ + 10, num: 4, mark: () => st('o_bubble'), label: () => X('Cici si Ikan Badut · Gelembung Kata', 'Cici the Clownfish · Word Bubbles'), act: talkCici });
  T9({ id: 'o_m1', x: -1, z: OZ - 1, num: 5, r: 3, mark: () => !F9().monsters.o_m1, avail: () => !F9().monsters.o_m1, label: () => X('Hiu Kecil Usil · duel', 'Cheeky Little Shark · duel'), act: () => startDuel('o_m1') });
  T9({ id: 'o_chain', x: -21, z: OZ - 1.4, num: 6, mark: () => st('o_chain'), label: () => X('Profesor Pari · Rantai Makanan Laut', 'Professor Ray · Ocean Food Chain'), act: talkPari });
  T9({ id: 'o_coral', x: -14, z: OZ - 3, num: 7, mark: () => st('o_coral'), label: () => X('Koral si Kuda Laut · Kebun Karang', 'Koral the Seahorse · Coral Garden'), act: talkKoral });
  T9({ id: 'o_map', x: -22, z: OZ - 6.5, num: 8, mark: () => st('o_map'), label: () => X('Nakhoda Bubu · Peta Kapal Karam', 'Skipper Bubu · Shipwreck Map'), act: talkBubu });
  T9({ id: 'o_m2', x: -17, z: OZ - 9, num: 9, r: 3, mark: () => !F9().monsters.o_m2, avail: () => !F9().monsters.o_m2, label: () => X('Ubur-ubur Setrum · duel', 'Zappy Jellyfish · duel'), act: () => startDuel('o_m2') });
  T9({ id: 'o_path', x: 4, z: OZ + 2.5, num: 10, mark: () => !F9().path, label: () => X('Kapten Selam Dodo · Kapal Selam Mini', 'Diver Captain Dodo · Mini Submarine'), act: talkDodo });
  T9({ id: 'o_m3', x: 19, z: OZ + 4, num: 11, r: 3.2, mark: () => !F9().monsters.o_m3, avail: () => !F9().monsters.o_m3, label: () => X('Belut Listrik Besar · duel', 'Big Electric Eel · duel'), act: () => startDuel('o_m3') });
  T9({ id: 'o_c2', x: 23, z: OZ + 15, num: 12, mark: () => st('o_c2'), label: () => X('Peti Harta · 5 soal', 'Treasure Chest · 5 questions'), act: () => chestStage('o_c2') });
  T9({ id: 'o_door', x: 21, z: OZ - 19.2, num: 13, r: 3, mark: () => !F9().door, label: () => X('Pintu Kerang Raksasa · 8 mutiara', 'Giant Clam Door · 8 pearls'), act: talkClamDoor });
  T9({ id: 'o_x1', x: 24, z: OZ - 6, y: 4.2, mark: () => !F9().secrets.includes('o_x1'), avail: () => !F9().secrets.includes('o_x1'), label: () => X('Peti Rahasia', 'Secret Chest'), act: () => secretChest('o_x1') });
  T9({ id: 'o_x2', x: -2, z: OZ - 21.4, mark: () => !F9().secrets.includes('o_x2'), avail: () => !F9().secrets.includes('o_x2'), label: () => X('Peti Rahasia', 'Secret Chest'), act: () => secretChest('o_x2') });
  T9({ id: 'o_boss', x: 21, z: OZ - 29, r: 4.8, mark: () => !F9().boss && stars9Total() >= BOSS_STARS, avail: () => !F9().boss, label: () => X('Okto · bos dasar laut', 'Okto · deep-sea boss'), act: talkOkto });
  T9({ id: 'o_okto', x: 21, z: OZ - 29, r: 3.6, avail: () => F9().boss, label: () => X('Okto · bicara', 'Okto · talk'), act: talkOktoFriend });
  targets.filter((t) => t.w === 9 && t.mark).forEach(addMarker);
}
function objective9() {
  const f = F9();
  if (!f.intro) return [X('Temui Lumi', 'Meet Lumi'), X('Ia menunggu di dekat dermaga gelembung.', 'Lumi waits by the bubble dock.')];
  if (f.boss) return [X('Lampu Laut Dalam menyala!', 'The Deep-Sea Lamps shine!'), X('Kamu Penjelajah Samudra Kensei. Buku Makhluk Laut ada di Lumi.', 'You are a Kensei Ocean Explorer. Lumi keeps the Sea Creature Book.')];
  if (stars9Total() >= BOSS_STARS && !f.door) return [X('Buka Pintu Kerang Raksasa', 'Open the Giant Clam Door'), X('Kumpulkan 8 mutiara (13) di depan Gua Okto.', 'Collect 8 pearls (13) at Okto\'s Cave.')];
  if (stars9Total() >= BOSS_STARS) return [X('Temui Okto', 'Meet Okto'), X('Ia bersembunyi di dalam gua yang gelap.', 'It hides inside the dark cave.')];
  if (!f.path) return [X(`Kumpulkan ${BOSS_STARS}★`, `Collect ${BOSS_STARS}★`), X('Kapten Dodo (10) bisa memunculkan jembatan kapal selam di atas Palung Bercahaya.', 'Captain Dodo (10) can raise a submarine bridge over the Glowing Trench.')];
  return [X(`Kumpulkan ${BOSS_STARS}★ untuk menemui Okto`, `Collect ${BOSS_STARS}★ to meet Okto`), X('Ikuti penanda emas bernomor.', 'Follow the numbered golden markers.')];
}
const STAR9_DONE = () => (F9().boss ? 8 : Math.min(8, Math.floor(stages9Done() * 8 / STAR9.length)));
function refreshWorld9() {
  const f = F9();
  ['o_c1', 'o_c2', 'o_x1', 'o_x2'].forEach((k) => { const done = k.includes('x') ? f.secrets.includes(k) : !!W9().stars[k]; NPC[k].userData.lid.rotation.x = done ? -1.1 : 0; });
  FO.room.on = f.door; FO.door.visible = !f.door; FO.doorCol.off = f.door; FO.locks.forEach((g) => { g.visible = !f.door; });
  FO.subP.on = f.path; if (!FO.subAnim) FO.sub.position.y = f.path ? 0 : -7;
  ['o_m1', 'o_m2', 'o_m3', 'o_boss'].forEach((k) => { const gone = k === 'o_boss' ? f.boss : !!f.monsters[k]; if (!(duel && duel.id === k)) NPC[k].visible = !gone; colliders.forEach((c) => { if (!c.rect && Math.abs(c.x - NPC[k].position.x) < 0.01 && Math.abs(c.z - NPC[k].position.z) < 0.01) c.off = k === 'o_boss' ? false : gone; }); });
  if (f.boss && !NPC.oktoF) { const g = oktoFriendModel(); g.position.set(21, 0, OZ - 29); scene.add(g); NPC.oktoF = g; }
  if (NPC.oktoF) NPC.oktoF.visible = f.boss;
  const lit = STAR9_DONE(); FO.lamps.forEach((l, i) => { const on = i < lit; l.lit.visible = on; l.halo.visible = on; l.dim.visible = !on; });
  FO.ink.forEach((m) => { m.visible = !f.boss; });
  FO.shells.forEach((b) => { const got = f.shells.includes(b.k); b.g.visible = !got || f.shellQ === 2; if (got && f.shellQ === 2) b.g.position.set(-8 + b.k * 0.9, 0, OZ + 16.4); });
  FO.sRing.visible = !!F8().boss;
}
function raiseSubBridge() { FO.subAnim = true; anims.push({ t: 0, d: 2.0, f: (q) => { FO.sub.position.y = -7 * (1 - q) * (1 - q); if (q >= 1) FO.subAnim = false; } }); }
const LUMI = () => ['Lumi', X('Ikan lentera penjaga lampu laut', 'Lantern fish, keeper of the sea lamps'), '#4f7fd8'];
const TUTA = () => ['Kakek Penyu Tuta', X('Penyu tertua di laut', 'The oldest turtle in the sea'), '#5aa070'];
const OKTO = () => ['Okto', X('Gurita penghuni gua gelap', 'Octopus of the dark cave'), '#6d55b0'];
// one-time scene for heroes who already set Mega Mendung free
function unlockScene9() {
  if (!F8().boss || F9().seen || modal) return;
  F9().seen = true; save(); flash(); sfx('crystal');
  talk([
    P_(...NEBI(), X(`${S.name}! Mega baru saja menurunkan hujan pelangi ke laut, dan dari dasar laut ada cahaya kecil yang berkedip minta tolong.`, `${S.name}! Mega just made rainbow rain over the sea, and a little light is blinking for help from the sea floor.`)),
    P_(...LUMI(), X('Halo, aku Lumi si ikan lentera. Lampu-lampu laut di Ocean Deep padam satu per satu, dan sebuah bayangan besar bersembunyi di gua. Maukah kamu menyelam ke sana?', 'Hello, I am Lumi the lantern fish. The sea lamps of Ocean Deep are going out one by one, and a big shadow hides in a cave. Will you dive down there?'))
  ], [{ label: X('Ayo menyelam!', "Let's dive!"), fn: () => travel(9) }, { label: X('Nanti saja', 'Maybe later'), fn: () => toast(X('Ocean Deep ada di menu Kapal Kensei.', 'Ocean Deep is in the Kensei ship menu.')) }]);
}
function intro9() {
  F9().intro = true; F9().seen = true; save(); refreshWorld();
  talk([
    P_(...LUMI(), X(`Selamat datang di Ocean Deep, ${S.name}! Kapal Kensei sekarang punya kubah gelembung, jadi kamu bisa bernapas dan berjalan di dasar laut.`, `Welcome to Ocean Deep, ${S.name}! The Kensei ship now has a bubble dome, so you can breathe and walk on the sea floor.`)),
    P_(...LUMI(), X('Delapan lampu karang menerangi taman kami. Sejak bayangan besar datang ke gua, lampu-lampu itu meredup. Setiap tahap yang kamu selesaikan menyalakan lampu lagi.', 'Eight coral lamps light our garden. Since the big shadow came to the cave, they have grown dim. Every stage you finish lights them again.')),
    P_(...KING(), X(`Aku ikut menyelam! Di sini lompatanmu terasa melayang. Bantu warga laut dan kumpulkan ${BOSS_STARS} bintang. Kapten Dodo bisa memunculkan jembatan kapal selam di atas Palung Bercahaya.`, `I dived along! Down here your jumps float. Help the sea folk and collect ${BOSS_STARS} stars. Captain Dodo can raise a submarine bridge over the Glowing Trench.`)),
    P_(...TUTA(), X('Hati-hati di Palung Bercahaya, Nak. Arusnya kuat. Kalau terjatuh, arus akan mengangkatmu kembali ke tepi.', 'Careful at the Glowing Trench, little one. The current is strong. If you fall, it lifts you back to the edge.'))
  ]);
}
function talkKing9() { if (!F9().intro) return intro9(); talk([P_(...KING(), F9().boss ? X(`Penjelajah Samudra ${S.name}! Festival Lampu Laut paling indah yang pernah kulihat.`, `Ocean Explorer ${S.name}! The most beautiful Sea Lamp Festival I have ever seen.`) : X(`Bintang Ocean Deep ${stars9Total()}/39. Butuh ${BOSS_STARS} untuk menemui Okto.`, `Ocean Deep stars ${stars9Total()}/39. You need ${BOSS_STARS} to meet Okto.`))]); }
function talkLumi9() {
  const f = F9();
  if (!f.intro) return intro9();
  const book = { label: X('Buku Makhluk Laut', 'Sea Creature Book'), fn: openSeaBook };
  if (f.boss) return talk([P_(...LUMI(), pick([X('Okto sekarang ikut menjaga lampu laut bersamaku.', 'Okto now looks after the sea lamps with me.'), X('Terima kasih sudah menyelam sampai ke gua paling gelap.', 'Thank you for diving all the way to the darkest cave.'), X('Buku Makhluk Laut-mu makin lengkap. Mau lihat?', 'Your Sea Creature Book keeps growing. Want to look?')]))], [book, { label: X('Lihat sertifikat', 'See certificate'), fn: openCert }, { label: X('Tutup', 'Close') }]);
  if (f.shellQ === 0) { f.shellQ = 1; save(); refreshWorld(); return talk([P_(...LUMI(), X('Sembilan Kerang Bintang tersapu arus dan tersebar di dasar laut. Kerang itu yang membuat lampuku bersinar. Tolong kumpulkan, ya! Lihat di peta.', 'Nine Star Shells were swept away by the current and scattered on the sea floor. They make my lamp glow. Please collect them! Check the map.'))], [book, { label: X('Siap!', 'On it!') }]); }
  if (f.shellQ === 1 && f.shells.length === 9) { f.shellQ = 2; sfx('pickup'); gain(120, 80); S.inv.shield++; S.inv.f50++; S.inv.hint++; addSeaCard('bintang'); save(); refreshWorld(); return talk([P_(...LUMI(), X('Kesembilan Kerang Bintang kembali! Ini 120 koin, sebuah Perisai, satu 50 : 50, dan satu Petunjuk. Kartu Bintang Laut juga masuk ke Buku Makhluk Laut-mu.', 'All nine Star Shells are back! Here are 120 coins, a Shield, a 50 : 50 and a Hint. The Starfish card joins your Sea Creature Book too.'))], [book, { label: X('Tutup', 'Close') }]); }
  if (f.shellQ === 1) return talk([P_(...LUMI(), X(`Sudah ketemu ${f.shells.length}/9 Kerang Bintang. Lihat di peta, ya.`, `Found ${f.shells.length}/9 Star Shells. Check the map.`))], [book, { label: X('Tutup', 'Close') }]);
  talk([P_(...LUMI(), X(`Lampuku terang lagi. Bintang Ocean Deep ${stars9Total()}/39.`, `My lamp is bright again. Ocean Deep stars ${stars9Total()}/39.`))], [book, { label: X('Tutup', 'Close') }]);
}
// Sea Creature Book: cards unlock as you meet the sea folk
const SEA_CARDS = [
  ['lumi', ['Ikan Lentera', 'Lanternfish'], '#4f7fd8', ['Ikan lentera hidup di laut dalam. Tubuhnya punya titik-titik yang bisa bercahaya.', 'Lanternfish live in the deep sea. Their bodies have little spots that can glow.']],
  ['tuta', ['Penyu', 'Sea Turtle'], '#5aa070', ['Penyu bisa hidup sangat lama. Penyu betina kembali ke pantai untuk bertelur di pasir.', 'Sea turtles can live a very long time. Mother turtles come back to the beach to lay eggs in the sand.']],
  ['kiko', ['Kepiting', 'Crab'], '#ff8a6a', ['Kepiting berjalan ke samping dan punya cangkang keras untuk melindungi tubuhnya.', 'Crabs walk sideways and have a hard shell to protect their body.']],
  ['cici', ['Ikan Badut', 'Clownfish'], '#ff9a4a', ['Ikan badut tinggal di antara tentakel anemon laut. Anemon melindunginya dari ikan besar.', 'Clownfish live among sea anemone tentacles. The anemone keeps them safe from big fish.']],
  ['hiu', ['Hiu', 'Shark'], '#7f93a8', ['Hiu sudah ada di laut sejak sebelum dinosaurus. Giginya bisa tumbuh berganti-ganti.', 'Sharks were in the sea before the dinosaurs. Their teeth keep growing back.']],
  ['pari', ['Ikan Pari', 'Stingray'], '#8aa3d0', ['Ikan pari bertubuh pipih dan "terbang" di air dengan mengepakkan siripnya yang lebar.', 'Rays have flat bodies and "fly" through water by flapping their wide fins.']],
  ['koral', ['Kuda Laut', 'Seahorse'], '#ffc48c', ['Pada kuda laut, ayahnya yang membawa telur di kantong perutnya sampai menetas.', 'With seahorses, the father carries the eggs in his belly pouch until they hatch.']],
  ['ubur', ['Ubur-ubur', 'Jellyfish'], '#c9a7f5', ['Ubur-ubur tidak punya otak dan tulang. Tubuhnya sebagian besar terdiri dari air.', 'Jellyfish have no brain and no bones. Their bodies are mostly water.']],
  ['belut', ['Belut Listrik', 'Electric Eel'], '#6fbf7f', ['Belut listrik bisa membuat setrum. Di dunia nyata ia hidup di sungai Amerika Selatan, bukan di laut.', 'Electric eels can make electric shocks. In real life they live in South American rivers, not in the sea.']],
  ['okto', ['Gurita', 'Octopus'], '#ffb3c7', ['Gurita punya 8 lengan dan 3 jantung. Ia bisa menyemprotkan tinta untuk bersembunyi.', 'An octopus has 8 arms and 3 hearts. It can squirt ink to hide.']],
  ['karang', ['Terumbu Karang', 'Coral Reef'], '#ff9aa2', ['Karang adalah hewan kecil bernama polip. Terumbu karang menjadi rumah bagi banyak ikan.', 'Coral is made of tiny animals called polyps. Coral reefs are home to many fish.']],
  ['bintang', ['Bintang Laut', 'Starfish'], '#ffe58f', ['Bintang laut bisa menumbuhkan lagi lengannya yang putus.', 'A starfish can grow back an arm it has lost.']]
];
function addSeaCard(k) { const b = F9().book || (F9().book = []); if (!b.includes(k)) { b.push(k); save(); } }
function openSeaBook() {
  const b = F9().book || [];
  openSheet({
    x: 'close',
    render() {
      const cards = SEA_CARDS.map(([k, n, c, fact]) => { const on = b.includes(k); return `<div style="border-radius:14px;padding:10px 12px;margin:6px 0;background:${on ? '#f2fbff' : '#eef1f5'};border:2px solid ${on ? c : '#d5dbe3'}"><b style="color:${on ? c : '#8a93a8'}">${esc(on ? nm(n) : '???')}</b><div style="font-size:14px;line-height:1.35;color:#3a4a5a">${esc(on ? nm(fact) : X('Temui makhluk ini untuk membuka kartunya.', 'Meet this creature to unlock its card.'))}</div></div>`; }).join('');
      return `${who(...LUMI())}<div class="h2" style="margin:8px 0 2px">${esc(X('Buku Makhluk Laut', 'Sea Creature Book'))} · ${b.length}/${SEA_CARDS.length}</div>${cards}<button class="secondary" data-a="close">${esc(X('Tutup', 'Close'))}</button>`;
    },
    on(a) { if (a === 'close') return closeSheet(); }
  });
}
// Arus Penyu: Grandpa Tuta's current sums
function turtleRound(i) {
  const L = S.level;
  if (L === 0) {
    if (i === 0) { const a = R(3, 12), b = R(2, 20 - a); return { q: X(`Kakek Tuta berenang ${a} meter, lalu ${b} meter lagi. Berapa meter semuanya?`, `Grandpa Tuta swims ${a} metres, then ${b} metres more. How many metres in all?`), a: a + b, hint: X('Jumlahkan kedua jarak.', 'Add both distances.'), exp: `${a} + ${b} = ${a + b}` }; }
    if (i === 1) { const a = R(9, 20), b = R(2, a - 2); return { q: X(`Ada ${a} tukik di pantai. ${b} tukik sudah masuk ke laut. Berapa tukik yang masih di pantai?`, `There are ${a} baby turtles on the beach. ${b} have reached the sea. How many are still on the beach?`), a: a - b, hint: X('Kurangi tukik yang sudah masuk laut.', 'Take away the ones in the sea.'), exp: `${a} − ${b} = ${a - b}` }; }
    const a = R(3, 10), c = R(a + 2, 20); return { q: X(`${a} + ? = ${c}. Berapa angka yang hilang supaya arusnya pas?`, `${a} + ? = ${c}. Which number is missing to make the current fit?`), a: c - a, hint: X(`Hitung dari ${a} sampai ${c}.`, `Count on from ${a} to ${c}.`), exp: `${a} + ${c - a} = ${c}` };
  }
  if (L === 1) {
    if (i === 0) { const a = R(15, 60), b = R(12, 39); return { q: X(`Kakek Tuta berenang ${a} meter pagi ini dan ${b} meter sore ini. Berapa meter semuanya?`, `Grandpa Tuta swam ${a} metres this morning and ${b} metres this afternoon. How many metres in all?`), a: a + b, hint: X('Jumlahkan satuan dulu, lalu puluhan.', 'Add the ones first, then the tens.'), exp: `${a} + ${b} = ${a + b}` }; }
    if (i === 1) { const a = R(50, 99), b = R(12, a - 10); return { q: X(`Arus membawa ${a} ikan kecil. ${b} ikan berbelok ke karang. Berapa ikan yang terus ikut arus?`, `The current carries ${a} small fish. ${b} turn off to the reef. How many keep going with the current?`), a: a - b, hint: X('Kurangi ikan yang berbelok.', 'Subtract the fish that turned off.'), exp: `${a} − ${b} = ${a - b}` }; }
    const a = R(2, 5), b = R(2, 10); return { q: X(`Ada ${a} penyu, setiap penyu membawa ${b} kerang di punggungnya. Berapa kerang semuanya?`, `There are ${a} turtles, each carrying ${b} shells on its back. How many shells in all?`), a: a * b, hint: X(`Tambahkan ${b} sebanyak ${a} kali.`, `Add ${b} ${a} times.`), exp: `${a} × ${b} = ${a * b}` };
  }
  if (L === 2) {
    if (i === 0) { const a = R(6, 12), b = R(3, 9); return { q: X(`Kakek Tuta berenang ${a} meter setiap menit. Berapa meter setelah ${b} menit?`, `Grandpa Tuta swims ${a} metres every minute. How far after ${b} minutes?`), a: a * b, hint: X('Kalikan kecepatan dengan waktu.', 'Multiply speed by time.'), exp: `${a} × ${b} = ${a * b}` }; }
    if (i === 1) { const k = R(4, 9), n = R(3, 9); return { q: X(`${k * n} tukik dibagi rata ke ${n} kelompok renang. Berapa tukik di setiap kelompok?`, `${k * n} baby turtles are shared equally into ${n} swim groups. How many in each group?`), a: k, hint: X('Bagi sama banyak.', 'Share equally.'), exp: `${k * n} : ${n} = ${k}` }; }
    const a = R(3, 9), b = R(3, 9), c = R(2, 20); return { q: X(`Hitung kekuatan arus: ${a} × ${b} + ${c} = ?`, `Work out the current: ${a} × ${b} + ${c} = ?`), a: a * b + c, hint: X('Kalikan dulu, lalu tambahkan.', 'Multiply first, then add.'), exp: `${a} × ${b} = ${a * b}, ${a * b} + ${c} = ${a * b + c}` };
  }
  if (i === 0) { const a = R(5, 30), b = R(3, 9), c = R(3, 9); return { q: X(`Hitung kekuatan arus: ${a} + ${b} × ${c} = ?`, `Work out the current: ${a} + ${b} × ${c} = ?`), a: a + b * c, hint: X('Kerjakan perkalian dulu, baru penjumlahan.', 'Do the multiplication first, then the addition.'), exp: `${b} × ${c} = ${b * c}, ${a} + ${b * c} = ${a + b * c}` }; }
  if (i === 1) { const a = R(2, 9), b = R(2, 9), c = R(3, 8); return { q: X(`Hitung kekuatan arus: (${a} + ${b}) × ${c} = ?`, `Work out the current: (${a} + ${b}) × ${c} = ?`), a: (a + b) * c, hint: X('Kerjakan yang di dalam kurung dulu.', 'Work out the brackets first.'), exp: `${a} + ${b} = ${a + b}, ${a + b} × ${c} = ${(a + b) * c}` }; }
  const d = R(2, 6), e = R(2, 9), a = R(4, 9), b = R(4, 9); const top = a * b; const cc = d * e; if (cc >= top) return turtleRound(0);
  return { q: X(`Hitung kekuatan arus: ${a} × ${b} − ${cc} : ${d} = ?`, `Work out the current: ${a} × ${b} − ${cc} ÷ ${d} = ?`), a: top - e, hint: X('Kerjakan perkalian dan pembagian dulu, baru pengurangan.', 'Do the multiplication and division first, then the subtraction.'), exp: `${a} × ${b} = ${top}, ${cc} : ${d} = ${e}, ${top} − ${e} = ${top - e}` };
}
function talkTuta() { addSeaCard('tuta'); const A = TUTA(); talk([P_(...A, X('Arus laut membawa angka-angka. Kalau angkanya benar, arus akan mengantar tukik-tukikku pulang dengan aman. Bantu aku, ya!', 'The sea current carries numbers. When the numbers are right, the current takes my baby turtles home safely. Please help me!'))], [{ label: X('Atur arus', 'Guide the current'), fn: () => keypadPuzzle({ title: X('Arus Penyu', 'Turtle Current'), rounds: [turtleRound(0), turtleRound(1), turtleRound(2)], whoHtml: who(...A), winTitle: X('Arusnya tenang!', 'The current is calm!'), winText: X('Tukik-tukik berenang pulang dengan aman.', 'The baby turtles swim home safely.'), onWin: (sv) => setStars('o_turtle', sv) }) }, { label: X('Nanti dulu', 'Later') }]); }
// Kerang Suku Kata: syllables (Indonesian or English) and synonyms
const SYL_ID = [
  ['i-kan', 'pa-sir', 'ka-pal', 'la-ut', 'ba-tu', 'ke-rang', 'pe-nyu', 'om-bak', 'ka-rang', 'bin-tang', 'gu-a', 'pe-ti'],
  ['ke-pi-ting', 'gu-ri-ta', 'pe-ra-hu', 'ke-la-pa', 'ne-la-yan', 'sa-mu-dra', 'pe-la-ut', 'ce-ri-ta', 'se-ko-lah', 'ke-ran-jang'],
  ['ka-ca-ma-ta', 'ku-ra-ku-ra', 'ma-ta-ha-ri', 'pe-la-bu-han', 'ba-ra-ku-da', 'te-le-vi-si', 'ma-sya-ra-kat'],
  ['ber-la-yar', 'me-nye-lam', 'pe-nye-lam', 'ber-te-man', 'me-nang-kap', 'ke-la-ut-an', 'ber-sa-ma']
];
const SYL_EN = [
  [['o-cean', 'laut'], ['tur-tle', 'penyu'], ['wa-ter', 'air'], ['an-chor', 'jangkar'], ['sail-or', 'pelaut'], ['is-land', 'pulau'], ['dol-phin', 'lumba-lumba'], ['pi-rate', 'bajak laut'], ['cap-tain', 'kapten'], ['sea-weed', 'rumput laut']],
  [['oc-to-pus', 'gurita'], ['sub-ma-rine', 'kapal selam'], ['ba-na-na', 'pisang'], ['to-ma-to', 'tomat'], ['kan-ga-roo', 'kanguru'], ['jel-ly-fish', 'ubur-ubur'], ['el-e-phant', 'gajah'], ['beau-ti-ful', 'indah']],
  [['wa-ter-mel-on', 'semangka'], ['a-quar-i-um', 'akuarium'], ['cat-er-pil-lar', 'ulat'], ['al-li-ga-tor', 'aligator'], ['cal-cu-la-tor', 'kalkulator'], ['hel-i-cop-ter', 'helikopter'], ['ex-plo-ra-tion', 'penjelajahan'], ['cel-e-bra-tion', 'perayaan'], ['un-der-wa-ter', 'bawah air']]
];
const SYN = [[['bahagia', 'senang'], ['happy', 'glad']], [['pandai', 'pintar'], ['smart', 'clever']], [['cepat', 'lekas'], ['fast', 'quick']], [['sulit', 'sukar'], ['big', 'large']], [['lautan', 'samudra'], ['ocean', 'sea']], [['menolong', 'membantu'], ['begin', 'start']], [['hening', 'sunyi'], ['shut', 'close']], [['kecil', 'mungil'], ['small', 'tiny']]];
function sylRound(word, en, mean) {
  const parts = word.split('-'); let words, g = 0; do words = shuffle(parts.map((t, k) => ({ t, k }))); while (g++ < 40 && words.map((w) => w.t).join(' ') === parts.join(' '));
  const full = parts.join('');
  const q = en ? X(`Susun suku kata menjadi kata bahasa Inggris yang artinya "${mean}".`, `Put the syllables in order to make the English word for "${mean}".`) : X('Susun kerang suku kata menjadi satu kata yang benar.', 'Put the syllable shells in order to make one word.');
  return { q, words, order: parts, sep: '-', hint: X(`Kata ini punya ${parts.length} suku kata dan dimulai dengan "${parts[0]}".`, `The word has ${parts.length} syllables and starts with "${parts[0]}".`), exp: X(`${parts.join('-')} = ${full}`, `${parts.join('-')} = ${full}`) };
}
const enMean = (m) => (DB.lang === 'en' ? ({ laut: 'sea', penyu: 'turtle', air: 'water', jangkar: 'anchor', pelaut: 'sailor', pulau: 'island', 'lumba-lumba': 'dolphin', 'bajak laut': 'pirate', kapten: 'captain', 'rumput laut': 'seaweed', gurita: 'octopus', 'kapal selam': 'submarine', pisang: 'banana', tomat: 'tomato', kanguru: 'kangaroo', 'ubur-ubur': 'jellyfish', gajah: 'elephant', indah: 'beautiful', semangka: 'watermelon', akuarium: 'aquarium', ulat: 'caterpillar', aligator: 'alligator', kalkulator: 'calculator', helikopter: 'helicopter', penjelajahan: 'exploration', perayaan: 'celebration', 'bawah air': 'underwater' }[m] || m) : m);
function shellRound(i) {
  const L = S.level, en = DB.lang === 'en';
  if (i === 1) {
    const set = L === 0 ? SYN.slice(0, 4) : SYN; const k = R(0, set.length - 1), [w, right] = set[k][en ? 1 : 0];
    const others = shuffle(SYN.filter((_, j) => j !== SYN.indexOf(set[k])).map((p) => p[en ? 1 : 0][R(0, 1)])).slice(0, 3);
    const opts = shuffle([right, ...others]);
    return { q: X(`Kerang mana yang artinya sama dengan "${w}"?`, `Which shell means the same as "${w}"?`), opts, a: opts.indexOf(right), hint: X('Cari kata yang maknanya mirip.', 'Find the word with a similar meaning.'), exp: X(`"${w}" sama artinya dengan "${right}".`, `"${w}" means the same as "${right}".`) };
  }
  if (en || i === 2) { const lv = Math.min(2, L === 3 ? 2 : L), [w, m] = pick(SYL_EN[lv]); return sylRound(w, true, enMean(m)); }
  return sylRound(pick(SYL_ID[L]), false);
}
function talkKiko9() { addSeaCard('kiko'); const A = ['Kiko si Kepiting', X('Penjual kerang', 'Shell seller'), '#ff8a6a']; talk([P_(...A, X('Kerang-kerangku punya suku kata di cangkangnya, tapi ombak mengacaknya! Bantu aku menyusunnya jadi kata lagi.', 'My shells have syllables on them, but the waves mixed them up! Help me put them back into words.'))], [{ label: X('Susun kerang', 'Sort the shells'), fn: () => keypadPuzzle({ title: X('Kerang Suku Kata', 'Syllable Shells'), rounds: [shellRound(0), shellRound(1), shellRound(2)], whoHtml: who(...A), winTitle: X('Kerangnya rapi!', 'The shells are sorted!'), winText: X('Kiko menari menyamping karena senang.', 'Kiko dances sideways with joy.'), onWin: (sv) => setStars('o_shell', sv) }) }, { label: X('Nanti dulu', 'Later') }]); }
// Gelembung Kata: English words and sentences
const BUB_V = [
  [['fish', 'ikan', 'it swims and has fins'], ['crab', 'kepiting', 'it walks sideways and has claws'], ['sea', 'laut', 'big salty water'], ['sun', 'matahari', 'it shines in the day'], ['boat', 'perahu', 'it floats and carries people'], ['sand', 'pasir', 'tiny grains on the beach'], ['wave', 'ombak', 'water rolling to the shore'], ['star', 'bintang', 'it twinkles at night'], ['blue', 'biru', 'the colour of the sea'], ['swim', 'berenang', 'move through the water'], ['big', 'besar', 'not small'], ['red', 'merah', 'the colour of a strawberry']],
  [['shark', 'hiu', 'a big fish with sharp teeth'], ['whale', 'paus', 'the biggest animal in the sea'], ['coral', 'karang', 'colourful homes for reef fish'], ['pearl', 'mutiara', 'a shiny ball inside a shell'], ['ocean', 'samudra', 'a very big sea'], ['water', 'air', 'you drink it every day'], ['light', 'cahaya', 'it helps you see'], ['green', 'hijau', 'the colour of seaweed'], ['small', 'kecil', 'not big'], ['happy', 'senang', 'feeling glad'], ['seven', 'tujuh', 'the number 7'], ['eight', 'delapan', 'the number 8']]
];
const BUB_S = [
  [['The turtle ___ slowly every day.', 'swims', ['swim', 'swimming', 'swam']], ['Crabs ___ sideways on the sand.', 'walk', ['walks', 'walking', 'walked']], ['Lumi ___ a lamp on her head.', 'has', ['have', 'having', 'had']], ['We ___ shells on the beach every Sunday.', 'find', ['finds', 'finding', 'found']], ['The sun ___ in the morning.', 'rises', ['rise', 'rising', 'rose']], ['My brother ___ the fish every evening.', 'feeds', ['feed', 'feeding', 'fed']], ['Dolphins ___ very fast.', 'swim', ['swims', 'swimming', 'swam']]],
  [['Yesterday the turtle ___ to the reef.', 'swam', ['swim', 'swims', 'swimming']], ['Last night we ___ a glowing jellyfish.', 'saw', ['see', 'sees', 'seeing']], ['Bubu ___ a big fish yesterday.', 'caught', ['catch', 'catches', 'catching']], ['Okto ___ its way in the dark last week.', 'lost', ['lose', 'loses', 'losing']], ['Cici ___ a sand castle on Monday.', 'made', ['make', 'makes', 'making']], ['Kiko ___ a pearl two days ago.', 'found', ['find', 'finds', 'finding']], ['The divers ___ deep into the sea last year.', 'went', ['go', 'goes', 'going']], ['The whales ___ a song last night.', 'sang', ['sing', 'sings', 'singing']]]
];
function bubbleRound(i) {
  const L = S.level; const kind = [['v0', 'v0', 'v0'], ['v1', 'v1', 'v0'], ['v1', 's0', 's0'], ['s0', 's1', 's1']][L][i];
  if (kind[0] === 'v') {
    const pool = BUB_V[+kind[1]], k = R(0, pool.length - 1), [w, idm, enc] = pool[k];
    const opts = shuffle([w, ...shuffle(pool.filter((_, j) => j !== k).map((p) => p[0])).slice(0, 3)]);
    return { q: X(`Pecahkan gelembung yang berisi kata bahasa Inggris untuk "${idm}".`, `Pop the bubble with the word that means: ${enc}.`), opts, a: opts.indexOf(w), hint: X(`Kata ini dimulai dengan huruf ${w[0].toUpperCase()}.`, `It starts with ${w[0].toUpperCase()}.`), exp: X(`${w} artinya ${idm}.`, `${w}: ${enc}.`) };
  }
  const [s, right, wrong] = pick(BUB_S[+kind[1]]); const opts = shuffle([right, ...wrong]);
  return { q: X(`Lengkapi kalimat bahasa Inggris ini: "${s}"`, `Complete the sentence: "${s}"`), opts, a: opts.indexOf(right), hint: kind[1] === '1' ? X('Kata "yesterday", "last" dan "ago" menunjukkan waktu lampau.', 'Words like yesterday, last and ago show the past.') : X('Kata "every" menunjukkan kebiasaan. Untuk he, she atau it, kata kerjanya mendapat -s.', 'Every shows a habit. With he, she or it, the verb takes -s.'), exp: s.replace('___', right) };
}
function talkCici() { addSeaCard('cici'); const A = ['Cici si Ikan Badut', X('Peniup gelembung', 'Bubble blower'), '#ff9a4a']; talk([P_(...A, X('Aku suka meniup gelembung berisi kata bahasa Inggris. Pecahkan gelembung yang benar, ya!', 'I love blowing bubbles with English words inside. Pop the right bubble!'))], [{ label: X('Pecahkan gelembung', 'Pop the bubbles'), fn: () => keypadPuzzle({ title: X('Gelembung Kata', 'Word Bubbles'), rounds: [bubbleRound(0), bubbleRound(1), bubbleRound(2)], whoHtml: who(...A), winTitle: X('Pop! Pop! Pop!', 'Pop! Pop! Pop!'), winText: X('Cici berputar-putar di antara gelembung.', 'Cici twirls around the bubbles.'), onWin: (sv) => setStars('o_bubble', sv) }) }, { label: X('Nanti dulu', 'Later') }]); }
// Rantai Makanan Laut: order a food chain, then sea science
const CHAINS = [
  [['Plankton', 'Plankton'], ['Ikan kecil', 'Small fish'], ['Ikan besar', 'Big fish'], ['Hiu', 'Shark']],
  [['Alga', 'Algae'], ['Siput laut', 'Sea snail'], ['Kepiting', 'Crab'], ['Gurita', 'Octopus']],
  [['Fitoplankton', 'Phytoplankton'], ['Udang kecil', 'Krill'], ['Ikan teri', 'Anchovy'], ['Cumi-cumi', 'Squid'], ['Lumba-lumba', 'Dolphin']]
];
const SEAQ = [
  [[['Hewan laut yang punya 8 lengan adalah …', 'Which sea animal has 8 arms?'], [['gurita', 'octopus'], ['ikan badut', 'clownfish'], ['kepiting', 'crab'], ['penyu', 'turtle']]], [['Ikan bernapas dengan …', 'Fish breathe with …'], [['insang', 'gills'], ['paru-paru', 'lungs'], ['hidung', 'a nose'], ['sirip', 'fins']]], [['Penyu berkembang biak dengan cara …', 'Sea turtles have babies by …'], [['bertelur', 'laying eggs'], ['beranak', 'giving birth'], ['membelah diri', 'splitting in two'], ['bertunas', 'budding']]], [['Air laut rasanya …', 'Sea water tastes …'], [['asin', 'salty'], ['manis', 'sweet'], ['pahit', 'bitter'], ['pedas', 'spicy']]]],
  [[['Tumbuhan laut yang membuat makanan sendiri dengan bantuan cahaya matahari adalah …', 'Which sea living thing makes its own food using sunlight?'], [['alga', 'algae'], ['hiu', 'shark'], ['kepiting', 'crab'], ['gurita', 'octopus']]], [['Hewan yang memakan hewan lain disebut …', 'An animal that eats other animals is a …'], [['karnivora', 'carnivore'], ['herbivora', 'herbivore'], ['produsen', 'producer'], ['pengurai', 'decomposer']]], [['Karang sebenarnya adalah …', 'Coral is really …'], [['kumpulan hewan kecil bernama polip', 'a group of tiny animals called polyps'], ['batu biasa', 'ordinary rock'], ['tumbuhan berbunga', 'a flowering plant'], ['pasir yang mengeras', 'hardened sand']]], [['Paus bernapas dengan …', 'Whales breathe with …'], [['paru-paru', 'lungs'], ['insang', 'gills'], ['sirip', 'fins'], ['kulit', 'their skin']]]],
  [[['Dalam rantai makanan laut, fitoplankton berperan sebagai …', 'In the ocean food chain, phytoplankton is a …'], [['produsen', 'producer'], ['konsumen puncak', 'top consumer'], ['pengurai', 'decomposer'], ['pemangsa', 'predator']]], [['Lapisan laut paling atas yang masih terkena banyak cahaya matahari disebut zona …', 'The top layer of the sea that still gets plenty of sunlight is the … zone'], [['terang', 'sunlight'], ['gelap', 'midnight'], ['senja', 'twilight'], ['palung', 'trench']]], [['Kemampuan makhluk hidup membuat cahaya sendiri disebut …', 'A living thing making its own light is called …'], [['bioluminesensi', 'bioluminescence'], ['fotosintesis', 'photosynthesis'], ['kamuflase', 'camouflage'], ['migrasi', 'migration']]], [['Pada rantai Plankton → Ikan kecil → Ikan besar → Hiu, jika hiu berkurang, jumlah ikan besar akan …', 'In Plankton → Small fish → Big fish → Shark, if sharks become fewer, the big fish will …'], [['bertambah', 'increase'], ['berkurang', 'decrease'], ['berubah jadi plankton', 'turn into plankton'], ['langsung habis', 'vanish at once']]]],
  [[['Zona senja di laut berada kira-kira pada kedalaman …', 'The twilight zone of the sea is at a depth of about …'], [['200 sampai 1.000 meter', '200 to 1,000 metres'], ['0 sampai 10 meter', '0 to 10 metres'], ['5 sampai 20 kilometer', '5 to 20 kilometres'], ['di atas permukaan air', 'above the water']]], [['Banyak hewan di zona gelap bisa bercahaya karena …', 'Many animals in the midnight zone can glow because …'], [['cahaya matahari tidak sampai ke sana', 'sunlight does not reach there'], ['airnya sangat panas', 'the water is very hot'], ['mereka memakan lampu', 'they eat lamps'], ['ada listrik dari kapal', 'ships send electricity']]], [['Makhluk yang menguraikan hewan dan tumbuhan yang sudah mati disebut …', 'Living things that break down dead plants and animals are …'], [['pengurai', 'decomposers'], ['produsen', 'producers'], ['konsumen tingkat 1', 'first consumers'], ['pemangsa puncak', 'top predators']]], [['Terumbu karang bisa memutih terutama karena …', 'Coral reefs turn white mainly because …'], [['air laut terlalu panas', 'the sea gets too warm'], ['terlalu banyak ikan', 'there are too many fish'], ['bulan purnama', 'of the full moon'], ['ombak terlalu kecil', 'the waves are too small']]]]
];
function chainRound(i) {
  const L = S.level;
  if (i === 0) { let ch = L === 3 ? CHAINS[2] : pick([CHAINS[0], CHAINS[1]]); if (L === 0) ch = [ch[0], ch[1], ch[3]]; const steps = ch.map(nm); let words; do words = shuffle(steps.map((t, k) => ({ t, k }))); while (words.map((w) => w.t).join(' ') === steps.join(' ')); return { q: X('Susun rantai makanan laut ini, mulai dari yang dimakan paling awal.', 'Put this ocean food chain in order, starting with what gets eaten first.'), words, order: steps, sep: '→', hint: X('Rantai makanan selalu dimulai dari produsen, yaitu tumbuhan atau plankton.', 'A food chain always starts with a producer: a plant or plankton.'), exp: steps.join(' → ') }; }
  const [q, opts] = pick(SEAQ[L]); const right = nm(opts[0]); const o = shuffle(opts.map(nm));
  return { q: nm(q), opts: o, a: o.indexOf(right), hint: X('Ingat pelajaran IPAS tentang makhluk hidup di laut.', 'Remember your science lessons about sea life.'), exp: X(`Jawabannya: ${right}.`, `Answer: ${right}.`) };
}
function talkPari() { addSeaCard('pari'); const A = ['Profesor Pari', X('Ilmuwan laut', 'Ocean scientist'), '#6f8fc8']; talk([P_(...A, X('Papan rantai makananku berantakan dihantam arus! Bantu aku menyusun siapa memakan siapa, lalu jawab soal ilmu laut.', 'The current knocked my food chain board over! Help me order who eats whom, then answer some ocean science questions.'))], [{ label: X('Susun rantai', 'Build the chain'), fn: () => keypadPuzzle({ title: X('Rantai Makanan Laut', 'Ocean Food Chain'), rounds: [chainRound(0), chainRound(1), chainRound(2)], whoHtml: who(...A), winTitle: X('Rantainya tersusun!', 'The chain is complete!'), winText: X('Profesor Pari mengepakkan sirip lebarnya.', 'Professor Ray flaps his wide fins.'), onWin: (sv) => setStars('o_chain', sv) }) }, { label: X('Nanti dulu', 'Later') }]); }
// Kebun Karang: counting, multiplying and area with coral squares
const coralVis = (r, c, hole) => `<div style="display:grid;gap:2px;width:max-content;max-width:100%;margin:8px auto;grid-template-columns:repeat(${c},${c > 10 ? 12 : 16}px)">${Array.from({ length: r * c }, (_, k) => { const y = Math.floor(k / c), x = k % c; const h = hole && x >= hole[0] && x < hole[0] + hole[2] && y >= hole[1] && y < hole[1] + hole[3]; return `<i style="display:block;height:${c > 10 ? 12 : 16}px;border-radius:4px;background:${h ? '#9fe0ea' : (x + y) % 2 ? '#ffb3c7' : '#ffc48c'}"></i>`; }).join('')}</div>`;
function coralRound(i) {
  const L = S.level;
  if (L === 0) {
    if (i === 0) { const r = R(2, 4), c = R(2, 5); return { q: X(`Koral menanam karang dalam ${r} baris. Setiap baris ada ${c} karang. Berapa karang semuanya?`, `Koral plants corals in ${r} rows with ${c} in each row. How many corals in all?`), a: r * c, hint: X('Hitung karang di gambar satu per satu atau per baris.', 'Count the corals in the picture, one by one or row by row.'), exp: `${Array(r).fill(c).join(' + ')} = ${r * c}`, visual: coralVis(r, c) }; }
    if (i === 1) { const a = R(3, 10), b = R(2, 20 - a); return { q: X(`Ada ${a} karang merah muda dan ${b} karang oranye. Berapa karang semuanya?`, `There are ${a} pink corals and ${b} orange corals. How many corals in all?`), a: a + b, hint: X('Jumlahkan.', 'Add them.'), exp: `${a} + ${b} = ${a + b}` }; }
    const a = R(10, 20), b = R(2, a - 3); return { q: X(`Koral punya ${a} bibit karang. ${b} bibit sudah ditanam. Berapa bibit lagi yang belum ditanam?`, `Koral has ${a} coral seedlings. ${b} are planted. How many are still to plant?`), a: a - b, hint: X('Kurangi yang sudah ditanam.', 'Take away the planted ones.'), exp: `${a} − ${b} = ${a - b}` };
  }
  if (L === 1) {
    if (i === 0) { const r = R(3, 8), c = R(3, 9); return { q: X(`Kebun karang ini punya ${r} baris dan ${c} kolom. Berapa karang semuanya?`, `This coral garden has ${r} rows and ${c} columns. How many corals in all?`), a: r * c, hint: X('Kalikan baris dengan kolom.', 'Multiply rows by columns.'), exp: `${r} × ${c} = ${r * c}`, visual: coralVis(r, c) }; }
    if (i === 1) { const k = R(3, 9), n = R(3, 9); return { q: X(`${k * n} karang ditanam dalam ${n} baris yang sama panjang. Berapa karang di setiap baris?`, `${k * n} corals are planted in ${n} equal rows. How many in each row?`), a: k, hint: X('Bagi sama banyak.', 'Share equally.'), exp: `${k * n} : ${n} = ${k}` }; }
    const a = R(6, 9), b = R(6, 9); return { q: X(`${a} × ${b} = ? Bantu Koral menghitung karang di kebun besarnya.`, `${a} × ${b} = ? Help Koral count the corals in the big garden.`), a: a * b, hint: X('Ingat tabel perkalian.', 'Remember your times tables.'), exp: `${a} × ${b} = ${a * b}` };
  }
  if (L === 2) {
    if (i === 0) { const p = R(4, 9), l = R(3, 7); return { q: X(`Kebun karang berbentuk persegi panjang, panjang ${p} m dan lebar ${l} m. Setiap kotak 1 m². Berapa m² luasnya?`, `The coral garden is a rectangle ${p} m long and ${l} m wide. Each square is 1 m². What is its area in m²?`), a: p * l, hint: X('Luas = panjang × lebar.', 'Area = length × width.'), exp: `${p} × ${l} = ${p * l} m²`, visual: coralVis(l, p) }; }
    if (i === 1) { const p = R(5, 15), l = R(3, 9); return { q: X(`Koral memasang pagar rumput laut di sekeliling kebun ${p} m × ${l} m. Berapa meter pagarnya?`, `Koral puts a seaweed fence around a ${p} m × ${l} m garden. How many metres of fence?`), a: 2 * (p + l), hint: X('Keliling = 2 × (panjang + lebar).', 'Perimeter = 2 × (length + width).'), exp: `2 × (${p} + ${l}) = ${2 * (p + l)} m` }; }
    const p = R(5, 9), l = R(3, 8); return { q: X(`Luas kebun karang ${p * l} m² dan panjangnya ${p} m. Berapa meter lebarnya?`, `A coral garden has an area of ${p * l} m² and is ${p} m long. How many metres wide is it?`), a: l, hint: X('Lebar = luas : panjang.', 'Width = area ÷ length.'), exp: `${p * l} : ${p} = ${l} m` };
  }
  if (i === 0) { const p = R(7, 11), l = R(5, 8), hp = R(2, 4), hl = R(2, 3); return { q: X(`Kebun karang berbentuk L: persegi panjang ${p} m × ${l} m yang pojoknya ${hp} m × ${hl} m dipakai untuk batu. Berapa m² yang ditanami karang?`, `An L-shaped coral garden: a ${p} m × ${l} m rectangle with a ${hp} m × ${hl} m corner used for rocks. How many m² have corals?`), a: p * l - hp * hl, hint: X('Hitung luas besar, lalu kurangi luas pojoknya.', 'Find the big area, then subtract the corner.'), exp: `${p} × ${l} − ${hp} × ${hl} = ${p * l - hp * hl} m²`, visual: coralVis(l, p, [p - hp, 0, hp, hl]) }; }
  if (i === 1) { const s = R(4, 12); return { q: X(`Kebun karang berbentuk persegi dengan keliling ${4 * s} m. Berapa m² luasnya?`, `A square coral garden has a perimeter of ${4 * s} m. What is its area in m²?`), a: s * s, hint: X('Sisi = keliling : 4, lalu luas = sisi × sisi.', 'Side = perimeter ÷ 4, then area = side × side.'), exp: `${4 * s} : 4 = ${s}, ${s} × ${s} = ${s * s} m²` }; }
  const p = R(8, 12), l = R(6, 9), cp = R(2, 4), cl = R(2, 3); return { q: X(`Kebun ${p} m × ${l} m punya kolam ${cp} m × ${cl} m di tengahnya. Berapa m² kebun yang tersisa untuk karang?`, `A ${p} m × ${l} m garden has a ${cp} m × ${cl} m pond in the middle. How many m² are left for corals?`), a: p * l - cp * cl, hint: X('Luas kebun dikurangi luas kolam.', 'Garden area minus pond area.'), exp: `${p * l} − ${cp * cl} = ${p * l - cp * cl} m²`, visual: coralVis(l, p, [Math.floor((p - cp) / 2), Math.floor((l - cl) / 2), cp, cl]) };
}
function talkKoral() { addSeaCard('koral'); addSeaCard('karang'); const A = ['Koral si Kuda Laut', X('Tukang kebun karang', 'Coral gardener'), '#f2a65a']; talk([P_(...A, X('Aku sedang menata kebun karang baru. Bantu aku menghitung karangnya, ya!', 'I am planting a new coral garden. Help me count the corals!'))], [{ label: X('Tata kebun', 'Plant the garden'), fn: () => keypadPuzzle({ title: X('Kebun Karang', 'Coral Garden'), rounds: [coralRound(0), coralRound(1), coralRound(2)], whoHtml: who(...A), winTitle: X('Kebun karang mekar!', 'The coral garden blooms!'), winText: X('Ikan-ikan kecil datang untuk tinggal di sana.', 'Little fish come to live there.'), onWin: (sv) => setStars('o_coral', sv) }) }, { label: X('Nanti dulu', 'Later') }]); }
// Peta Kapal Karam: grid map reading
const MAPW = { U: ['atas', 'up'], S: ['bawah', 'down'], T: ['kanan', 'right'], B: ['kiri', 'left'] };
function mapRound(i) {
  const L = S.level, cols = 'ABCDEF';
  if (L === 3 && i === 1) { const k = pick([2, 5, 10]), a = R(2, 5), b = R(2, 4); return { q: X(`Di peta Bubu, 1 kotak = ${k} meter. Dari jangkar, kapal karam ada ${a} kotak ke timur lalu ${b} kotak ke utara. Berapa meter jalan yang harus ditempuh penyelam?`, `On Bubu's map, 1 square = ${k} metres. From the anchor, the wreck is ${a} squares east then ${b} squares north. How many metres must the diver travel?`), a: (a + b) * k, hint: X('Jumlahkan kotaknya, lalu kalikan dengan skala.', 'Add the squares, then multiply by the scale.'), exp: `(${a} + ${b}) × ${k} = ${(a + b) * k} m` }; }
  if (L === 2 && i === 1) { const n = 5; let s, t; do { s = [R(0, n - 1), R(0, n - 1)]; t = [R(0, n - 1), R(0, n - 1)]; } while (s[0] === t[0] && s[1] === t[1]); return { q: X(`Ketuk kotak ${cols[t[0]]}${t[1] + 1} tempat peti harta tenggelam.`, `Tap square ${cols[t[0]]}${t[1] + 1} where the treasure chest sank.`), grid: { n, start: s, target: t }, a: 0, hint: X('Huruf menunjukkan kolom (kiri ke kanan), angka menunjukkan baris (atas ke bawah).', 'The letter is the column (left to right), the number is the row (top to bottom).'), exp: X(`Kotak ${cols[t[0]]}${t[1] + 1}.`, `Square ${cols[t[0]]}${t[1] + 1}.`) }; }
  const n = L === 0 ? 4 : L === 1 ? 5 : L === 2 ? 5 : 6, count = L === 0 ? 2 : 3, keys = L === 3 ? ['U', 'S', 'T', 'B', 'TL', 'BL', 'TG', 'BD'] : ['U', 'S', 'T', 'B'], compass = L >= 2;
  for (let tries = 0; tries < 300; tries++) {
    const sx = R(0, n - 1), sy = R(0, n - 1); let x = sx, y = sy; const steps = []; let ok = true;
    for (let k = 0; k < count; k++) { const d = pick(keys), m = R(1, L <= 1 ? 2 : 2); x += DIRS[d][0] * m; y += DIRS[d][1] * m; if (x < 0 || y < 0 || x >= n || y >= n) { ok = false; break; } steps.push([d, m]); }
    if (!ok || (x === sx && y === sy)) continue;
    const txt = steps.map(([d, m]) => compass ? X(`${m} kotak ke ${DIRN[d][0]}`, `${m} square${m > 1 ? 's' : ''} ${DIRN[d][1]}`) : X(`${m} kotak ke ${MAPW[d][0]}`, `${m} square${m > 1 ? 's' : ''} ${MAPW[d][1]}`)).join(', ');
    return { q: X(`Dari jangkar ⚓: ${txt}. Di kotak mana kapal karamnya?`, `From the anchor ⚓: ${txt}. Which square hides the shipwreck?`), grid: { n, start: [sx, sy], target: [x, y] }, a: 0, hint: compass ? X('Utara = atas, selatan = bawah, timur = kanan, barat = kiri.', 'North = up, south = down, east = right, west = left.') : X('Ikuti langkahnya satu per satu dari jangkar.', 'Follow the steps one by one from the anchor.'), exp: X(`Kapal karam ada di ${cols[x]}${y + 1}.`, `The shipwreck is at ${cols[x]}${y + 1}.`) };
  }
  return coordRound();
}
function talkBubu() { const A = ['Nakhoda Bubu', X('Pembaca peta laut', 'Sea map reader'), '#3f8fd8']; talk([P_(...A, X('Peta kapal karamku basah dan tulisannya kabur. Bantu aku menemukan letak kapal karam dan peti hartanya!', 'My shipwreck map got wet and the writing is blurry. Help me find the wreck and its treasure!'))], [{ label: X('Baca peta', 'Read the map'), fn: () => keypadPuzzle({ title: X('Peta Kapal Karam', 'Shipwreck Map'), rounds: [mapRound(0), mapRound(1), mapRound(2)], whoHtml: who(...A), winTitle: X('Kapal karam ditemukan!', 'Shipwreck found!'), winText: X('Bubu menandai petanya dengan bintang emas.', 'Bubu marks the map with a golden star.'), onWin: (sv) => setStars('o_map', sv) }) }, { label: X('Nanti dulu', 'Later') }]); }
// Kapal Selam Mini: float or sink, depth and pressure
const FLOAT = [['bola plastik', 'a plastic ball'], ['daun kering', 'a dry leaf'], ['gabus', 'a cork'], ['bebek karet', 'a rubber duck'], ['botol kosong tertutup', 'an empty closed bottle'], ['ranting kayu', 'a wooden twig']];
const SINK = [['batu', 'a stone'], ['paku besi', 'an iron nail'], ['kelereng kaca', 'a glass marble'], ['koin logam', 'a metal coin'], ['kunci besi', 'an iron key'], ['sendok logam', 'a metal spoon']];
function subRound(i) {
  const L = S.level;
  const fs = (fl) => { const right = nm(pick(fl ? FLOAT : SINK)); const o = shuffle([right, ...shuffle(fl ? SINK : FLOAT).slice(0, 3).map(nm)]); return { q: fl ? X('Benda mana yang mengapung di air?', 'Which thing floats on water?') : X('Benda mana yang tenggelam di air?', 'Which thing sinks in water?'), opts: o, a: o.indexOf(right), hint: X('Benda ringan berisi udara biasanya mengapung, benda logam dan batu biasanya tenggelam.', 'Light things full of air usually float, metal and stones usually sink.'), exp: X(`${right} ${fl ? 'mengapung' : 'tenggelam'}.`, `${right} ${fl ? 'floats' : 'sinks'}.`) }; };
  if (L === 0) {
    if (i === 1) { const a = R(3, 10), b = R(2, 20 - a); return { q: X(`Kapal selam ada di kedalaman ${a} meter, lalu turun ${b} meter lagi. Sekarang di kedalaman berapa meter?`, `The submarine is ${a} metres deep, then goes down ${b} metres more. How deep is it now?`), a: a + b, hint: X('Turun berarti makin dalam, jadi tambahkan.', 'Going down means deeper, so add.'), exp: `${a} + ${b} = ${a + b}` }; }
    return fs(i === 0);
  }
  if (L === 1) {
    if (i === 0) return fs(pick([true, false]));
    if (i === 1) { const a = R(25, 60), b = R(15, 39); return { q: X(`Kapal selam di kedalaman ${a} meter turun ${b} meter lagi. Sekarang di kedalaman berapa meter?`, `The submarine at ${a} metres goes down ${b} metres more. How deep is it now?`), a: a + b, hint: X('Tambahkan.', 'Add.'), exp: `${a} + ${b} = ${a + b}` }; }
    const a = R(50, 99), b = R(12, a - 10); return { q: X(`Kapal selam di kedalaman ${a} meter naik ${b} meter. Sekarang di kedalaman berapa meter?`, `The submarine at ${a} metres rises ${b} metres. How deep is it now?`), a: a - b, hint: X('Naik berarti makin dangkal, jadi kurangi.', 'Rising means shallower, so subtract.'), exp: `${a} − ${b} = ${a - b}` };
  }
  if (L === 2) {
    if (i === 0) { const sp = pick([5, 8, 12, 15, 20]), t = R(3, 9); return { q: X(`Kapal selam turun ${sp} meter setiap menit. Berapa meter kedalamannya setelah ${t} menit?`, `The submarine goes down ${sp} metres every minute. How deep is it after ${t} minutes?`), a: sp * t, hint: X('Kalikan kecepatan dengan waktu.', 'Multiply speed by time.'), exp: `${sp} × ${t} = ${sp * t}` }; }
    if (i === 1) { const o = [nm(['air laut', 'sea water']), nm(['udara saja', 'only air']), nm(['minyak goreng', 'cooking oil']), nm(['balon gas', 'gas balloons'])]; const right = o[0], sh = shuffle(o); return { q: X('Supaya kapal selam bisa menyelam, tangki pemberatnya diisi dengan …', 'To make a submarine dive, its ballast tanks are filled with …'), opts: sh, a: sh.indexOf(right), hint: X('Kapal jadi lebih berat sehingga tenggelam pelan-pelan.', 'The submarine gets heavier so it sinks slowly.'), exp: X('Tangki diisi air laut supaya kapal lebih berat. Untuk naik, airnya didorong keluar dengan udara.', 'The tanks fill with sea water to make it heavier. To rise, air pushes the water out.') }; }
    const d = [R(60, 140), R(150, 260), R(20, 55)]; return { q: X(`Tiga penyelam ada di kedalaman ${d[0]} m, ${d[1]} m, dan ${d[2]} m. Berapa meter selisih yang terdalam dan yang terdangkal?`, `Three divers are at ${d[0]} m, ${d[1]} m and ${d[2]} m. What is the difference between the deepest and the shallowest?`), a: d[1] - d[2], hint: X('Cari yang terbesar dan terkecil, lalu kurangi.', 'Find the biggest and smallest, then subtract.'), exp: `${d[1]} − ${d[2]} = ${d[1] - d[2]}` };
  }
  if (i === 0) { const [km, m] = pick([[2, 2000], [3, 3000], [1.5, 1500], [2.5, 2500], [4, 4000], [6.5, 6500]]); const kms = DB.lang === 'en' ? String(km) : String(km).replace('.', ','); return { q: X(`Palung Bercahaya dalamnya ${kms} km. Berapa meter itu?`, `The Glowing Trench is ${kms} km deep. How many metres is that?`), a: m, hint: X('1 km = 1.000 m.', '1 km = 1,000 m.'), exp: `${kms} × 1000 = ${m} m` }; }
  if (i === 1) { const d = pick([20, 30, 40, 50, 70, 90]); return { q: X(`Di permukaan laut tekanannya 1 atm. Setiap turun 10 meter, tekanan bertambah 1 atm. Berapa atm tekanan di kedalaman ${d} meter?`, `At the surface the pressure is 1 atm. Every 10 metres down adds 1 atm. What is the pressure at ${d} metres?`), a: 1 + d / 10, hint: X(`${d} : 10, lalu tambahkan 1 dari permukaan.`, `${d} ÷ 10, then add the 1 from the surface.`), exp: `1 + ${d} : 10 = ${1 + d / 10} atm` }; }
  const o = [nm(['lebih kecil dari', 'less than']), nm(['lebih besar dari', 'more than']), nm(['tiga kali', 'three times']), nm(['tidak berhubungan dengan', 'not related to'])]; const right = o[0], sh = shuffle(o);
  return { q: X('Sebuah benda mengapung di air jika massa jenisnya … massa jenis air.', 'An object floats if its density is … the density of water.'), opts: sh, a: sh.indexOf(right), hint: X('Gabus mengapung karena lebih ringan untuk ukurannya dibanding air.', 'A cork floats because it is lighter for its size than water.'), exp: X('Massa jenis lebih kecil dari air membuat benda mengapung.', 'A density less than water makes things float.') };
}
function talkDodo() {
  const A = ['Kapten Selam Dodo', X('Pilot kapal selam', 'Submarine pilot'), '#f2a65a'];
  const run = () => keypadPuzzle({ title: X('Kapal Selam Mini', 'Mini Submarine'), rounds: [subRound(0), subRound(1), subRound(2)], whoHtml: who(...A), winTitle: X('Kapal selam siap!', 'The submarine is ready!'), winText: X('Sekarang kamu bisa menyeberangi Palung Bercahaya tanpa melompat.', 'Now you can cross the Glowing Trench without jumping.'), onWin: (sv) => { const first = !F9().path; F9().path = true; setStars('o_path', sv); if (first) FO.raiseNow = true; }, after: () => { if (FO.raiseNow) { FO.raiseNow = false; raiseSubBridge(); flash(); toast(X('Kapal selam kuning naik menjadi jembatan!', 'The yellow submarine rises up as a bridge!')); } } });
  if (F9().path) return talk([P_(...A, X('Jembatan kapal selam sudah siap. Main lagi untuk bintang?', 'The submarine bridge is ready. Play again for stars?'))], [{ label: X('Main lagi', 'Play again'), fn: run }, { label: X('Tidak', 'No') }]);
  talk([P_(...A, X('Palung ini terlalu dalam dan arusnya menarik ke bawah. Bantu aku menyiapkan kapal selam mini, nanti kapalnya jadi jembatan ke Gua Okto!', 'This trench is too deep and its current pulls you down. Help me get my mini submarine ready, and it will become a bridge to Okto\'s Cave!'))], [{ label: X('Siapkan kapal selam', 'Get the submarine ready'), fn: run }, { label: X('Nanti dulu', 'Later') }]);
}
// Pintu Kerang Raksasa: 8 pearls from every game of the island
function talkClamDoor() {
  const D = [X('Pintu Kerang Raksasa', 'Giant Clam Door'), X('Pintu Gua Okto', "Door of Okto's Cave"), '#ff9aa2'];
  if (F9().door) return talk([P_(...D, X(`Pintu kerang sudah terbuka. ${starStr(W9().stars.o_door || 0)}`, `The clam door is open. ${starStr(W9().stars.o_door || 0)}`))], (W9().stars.o_door || 0) < 3 ? [{ label: X('Kumpulkan lagi', 'Collect again'), fn: runClamDoor }, { label: X('Tidak', 'No') }] : null);
  if (stars9Total() < BOSS_STARS) return talk([P_(...D, X(`Kerang raksasa masih tertutup rapat. Kumpulkan ${BOSS_STARS} bintang dulu (sekarang ${stars9Total()}).`, `The giant clam is shut tight. Collect ${BOSS_STARS} stars first (now ${stars9Total()}).`))]);
  talk([P_(...D, X('Kerang raksasa butuh 8 mutiara jawaban: hitungan, karang, suku kata, rantai makanan, kapal selam, dan kata bahasa Inggris. Siap?', 'The giant clam needs 8 answer pearls: sums, corals, syllables, food chains, submarines and English words. Ready?'))], [{ label: X('Kumpulkan mutiara', 'Collect the pearls'), fn: runClamDoor }, { label: X('Nanti dulu', 'Later') }]);
}
function runClamDoor() { keypadPuzzle({ title: X('Pintu Kerang Raksasa', 'Giant Clam Door'), rounds: [turtleRound(2), coralRound(1), shellRound(0), shellRound(2), chainRound(1), subRound(2), bubbleRound(0), bubbleRound(1)], whoHtml: who(X('Pintu Kerang Raksasa', 'Giant Clam Door'), X('Pintu Gua Okto', "Door of Okto's Cave"), '#ff9aa2'), winTitle: X('Kerang raksasa terbuka!', 'The giant clam opens!'), winText: X('Okto menunggu di dalam gua yang gelap.', 'Okto waits inside the dark cave.'), onWin: (sv) => { F9().door = true; setStars('o_door', sv); }, after: () => { flash(); toast(X('Pintu kerang terbuka!', 'The clam door opened!')); } }); }
function talkOkto() {
  if (stars9Total() < BOSS_STARS) return talk([P_(...OKTO(), X(`Jangan dekat-dekat… kamu baru punya ${stars9Total()} bintang. Gelap sekali di sini… Kembali dengan ${BOSS_STARS} bintang.`, `Don't come close… you only have ${stars9Total()} stars. It is so dark here… Come back with ${BOSS_STARS} stars.`))]);
  addSeaCard('okto');
  talk([P_(...OKTO(), X('Siapa itu? Aku tersesat di gua gelap ini, dan kabut membuatku takut. Aku menyemprot tinta ke semua lampu supaya tidak ada yang menemukanku!', 'Who is there? I got lost in this dark cave, and the fog made me scared. I squirted ink on every lamp so nobody could find me!')), P_(...LUMI(), X('Okto tidak jahat, ia hanya takut gelap dan sendirian. Setiap jawaban benar melepaskan satu lengannya dari tinta kabut. Ayo bebaskan kedelapan lengannya!', 'Okto is not bad, just scared of the dark and alone. Every right answer frees one arm from the foggy ink. Let us free all eight arms!'))], [{ label: X('Mulai duel', 'Start the duel'), fn: () => startDuel('o_boss') }, { label: X('Nanti dulu', 'Later') }]);
}
function rewardHTML9() { return `<div class="fb good"><b>${esc(X('Hadiah Ocean Deep', 'Ocean Deep reward'))}</b>${esc(X('+300 koin · Lencana Penjelajah Samudra · Helm Gelembung (topi khusus) · Tukik (peliharaan khusus) · Buku Makhluk Laut lengkap', '+300 coins · Ocean Explorer badge · Bubble Helmet (special hat) · Baby Turtle (special pet) · full Sea Creature Book'))}</div>`; }
function sumHTML9() { return `<div class="sumgrid"><div><b>${stars9Total()}/39</b>${esc(X('bintang', 'stars'))}</div><div><b>${S.coins}</b>${esc(X('koin', 'coins'))}</div><div><b>${(F9().book || []).length}/${SEA_CARDS.length}</b>${esc(X('kartu laut', 'sea cards'))}</div></div>`; }
function bossWin9() {
  sfx('crystal'); refreshWorld(); updateHUD(); flash();
  talk([
    P_(...OKTO(), X('Lenganku… bebas semua… Aku tidak takut lagi…', 'My arms… all free… I am not scared anymore…')),
    P_(...LUMI(), X('Sekarang! Nyalakan Cahaya Lampu Laut dengan semua yang sudah kamu pelajari.', 'Now! Light the Sea Lamp Glow with everything you have learned.'))
  ], [{ label: X('Nyalakan lampu', 'Light the lamps'), fn: () => runQuiz({ title: X('Cahaya Lampu Laut', 'Sea Lamp Glow'), kind: 'any', n: 5, pass: 0, whoHtml: who(...LUMI()), onWin: () => {}, after: ending9 }) }, { label: X('Nanti saja', 'Maybe later'), fn: ending9 }]);
}
function ending9() {
  SEA_CARDS.forEach(([k]) => addSeaCard(k)); refreshWorld();
  FO.fire.forEach((g, i) => { g.visible = true; setTimeout(() => { g.visible = false; }, 9000 + i * 300); }); flash();
  talk([
    P_('Okto', X('Gurita yang sudah berani', 'The octopus who found courage'), '#ff8ab0', X('Maaf ya, semuanya… Aku cuma butuh teman yang menemaniku di tempat gelap. Sekarang tintaku kupakai untuk melukis peta laut!', 'Sorry, everyone… I only needed a friend to stay with me in the dark. Now I will use my ink to paint sea maps!')),
    P_(...LUMI(), X('Lihat! Kedelapan lampu karang menyala lagi. Laut kami terang benderang.', 'Look! All eight coral lamps shine again. Our sea is bright.')),
    P_(...KING(), X(`Malam ini kita rayakan Festival Lampu Laut! ${S.name}, kamu resmi menjadi Penjelajah Samudra Kensei.`, `Tonight we celebrate the Sea Lamp Festival! ${S.name}, you are now officially a Kensei Ocean Explorer.`), sumHTML9() + rewardHTML9())
  ], [{ label: X('Lihat sertifikat', 'See certificate'), fn: openCert }, { label: X('Pakai Helm Gelembung', 'Wear the Bubble Helmet'), fn: () => { S.hat = 'bubble'; save(); makePlayer(); toast(X('Helm Gelembung terpasang!', 'Bubble Helmet on!')); } }, { label: X('Nanti saja', 'Maybe later') }]);
}
function talkOktoFriend() { talk([P_('Okto', X('Gurita yang sudah berani', 'The octopus who found courage'), '#ff8ab0', pick([X('Aku sedang melukis peta laut dengan tintaku. Mau lihat nanti?', 'I am painting a sea map with my ink. Want to see it later?'), X('Gurita punya tiga jantung, dan ketiganya sekarang senang!', 'An octopus has three hearts, and all three are happy now!'), X('Kalau takut gelap, ajak teman. Itu yang kupelajari darimu.', 'If you are scared of the dark, bring a friend. I learned that from you.')]))], [{ label: X('Buku Makhluk Laut', 'Sea Creature Book'), fn: openSeaBook }, { label: X('Tutup', 'Close') }]); }

/* ================= map & guide ================= */
let guide = null, arrow = null;
const DOOR_OF = { school: 'schoolIn', m3: 'caveIn', x2: 'caveIn' };
const inSchool = (x, z) => IN(x) && z < 20, inCave = (x, z) => IN(x) && z >= 20;
function mapPos(t) { if (IN(t.x)) { const d = doors.find((o) => o.id === (inSchool(t.x, t.z) ? 'schoolIn' : 'caveIn')); return { x: d.x, z: d.z }; } return { x: t.x, z: t.z }; }
function stageStars(t) { return ((t.w === 9 ? S.w9 : t.w === 8 ? S.w8 : t.w === 7 ? S.w7 : t.w === 6 ? S.w6 : t.w === 5 ? S.w5 : t.w === 4 ? S.w4 : t.w === 3 ? S.w3 : t.w === 2 ? S.w2 : S.w).stars[t.id]) || 0; }
function stageName(t) { return t.label().split(' · ')[0]; }
function stageDone(t) { if (['m1', 'm2', 'm3'].includes(t.id)) return !!F().monsters[t.id]; if (['p_m1', 'p_m2', 'p_m3'].includes(t.id)) return !!F2().monsters[t.id]; if (t.id === 'bridge') return F().bridge; if (t.id === 'path') return F().path; if (t.id === 'code') return F().code; if (t.id === 'p_sail') return F2().sail; if (t.id === 'p_code') return F2().code; if (['c_m1', 'c_m2', 'c_m3'].includes(t.id)) return !!F3().monsters[t.id]; if (t.id === 'c_door') return F3().door; if (t.id === 'c_path') return F3().path; if (['f_m1', 'f_m2', 'f_m3'].includes(t.id)) return !!F4().monsters[t.id]; if (t.id === 'f_code') return F4().door; if (t.id === 'f_path') return F4().path; if (['r_m1', 'r_m2', 'r_m3'].includes(t.id)) return !!F5().monsters[t.id]; if (t.id === 'r_code') return F5().door; if (t.id === 'r_path') return F5().path; if (['n_m1', 'n_m2', 'n_m3'].includes(t.id)) return !!F6().monsters[t.id]; if (t.id === 'n_door') return F6().door; if (t.id === 'n_path') return F6().path; if (['k_m1', 'k_m2', 'k_m3'].includes(t.id)) return !!F7().monsters[t.id]; if (t.id === 'k_door') return F7().door; if (t.id === 'k_path') return F7().path; if (['s_m1', 's_m2', 's_m3'].includes(t.id)) return !!F8().monsters[t.id]; if (t.id === 's_door') return F8().door; if (t.id === 's_path') return F8().path; if (['o_m1', 'o_m2', 'o_m3'].includes(t.id)) return !!F9().monsters[t.id]; if (t.id === 'o_door') return F9().door; if (t.id === 'o_path') return F9().path; return stageStars(t) > 0; }
function guidePoint() {
  const tg = guide || (nextReady() ? shipTarget() : null);
  if (!tg) return null;
  const gw = tg.w || 1;
  if (gw !== WORLD()) return shipTarget();
  const tIn = IN(tg.x), pIn = IN(P.x);
  if (tIn && !pIn) return doors.find((d) => d.id === (inSchool(tg.x, tg.z) ? 'schoolIn' : 'caveIn'));
  if (!tIn && pIn) return doors.find((d) => d.id === (inSchool(P.x, P.z) ? 'schoolOut' : 'caveOut'));
  if (tIn && pIn && inSchool(tg.x, tg.z) !== inSchool(P.x, P.z)) return doors.find((d) => d.id === (inSchool(P.x, P.z) ? 'schoolOut' : 'caveOut'));
  return tg;
}
/* ship / north gate wayfinding (v0.7.5) */
const SHIP_ID = { 1: 'gate', 2: 'p_ship', 3: 'c_ship', 4: 'f_ship', 5: 'r_ship', 6: 'n_ship', 7: 'k_ship', 8: 's_ship', 9: 'o_ship' };
const NEXT_ISLE = { 1: 'Pirate Bay', 2: 'Crystal Cavern', 3: 'Frozen Peaks', 4: 'Ancient Ruins', 5: 'Future City', 6: 'Royal Kingdom', 7: 'Rainbow Sky', 8: 'Ocean Deep' };
const shipTarget = (w = WORLD()) => targets.find((t) => t.id === SHIP_ID[w]);
const shipOpen = (w = WORLD()) => w !== 1 || !!F().boss;
const shipWhere = (w = WORLD()) => w === 1 ? X('gerbang utara, di belakang pohon purba', 'north gate, behind the ancient tree') : X('dermaga selatan', 'south dock');
function nextReady(w = WORLD()) { return w === 1 ? !!F().boss && !F2().intro : w === 2 ? !!F2().boss && !F3().intro : w === 3 ? !!F3().boss && !F4().intro : w === 4 ? !!F4().boss && !F5().intro : w === 5 ? !!F5().boss && !F6().intro : w === 6 ? !!F6().boss && !F7().intro : w === 7 ? !!F7().boss && !F8().intro : w === 8 ? !!F8().boss && !F9().intro : false; }
function shipObjective() {
  const w = WORLD(), g = guidePoint(), d = g ? Math.round(Math.hypot(g.x - P.x, g.z - P.z)) : 0, nx = NEXT_ISLE[w];
  const head = [X('Kristal Alam kembali!', 'Nature Crystal restored!'), X('Kristal Arah kembali!', 'Compass Crystal restored!'), X('Kristal Logika kembali!', 'Logic Crystal restored!'), X('Kristal Ukur kembali!', 'Measure Crystal restored!'), X('Kristal Sejarah kembali!', 'History Crystal restored!'), X('Kristal Sains kembali!', 'Science Crystal restored!'), X('Ketujuh kristal kembali!', 'All seven crystals restored!'), X('Rainbow Sky bersinar!', 'Rainbow Sky shines!')][w - 1];
  const viaDoor = g && g !== shipTarget();
  return [head, viaDoor ? X(`Keluar lewat pintu dulu, lalu ke kapal · ${d} m`, `Go out through the door first, then to the ship · ${d} m`) : (w === 1 ? X(`Ikuti panah emas ke gerbang utara: kapal ke ${nx} · ${d} m`, `Follow the golden arrow to the north gate: ship to ${nx} · ${d} m`) : X(`Ikuti panah emas ke dermaga: kapal ke ${nx} · ${d} m`, `Follow the golden arrow to the dock: ship to ${nx} · ${d} m`))];
}
const beacons = [];
function makeBeacons() {
  for (const w of [1, 2, 3, 4, 5, 6, 7, 8, 9]) {
    const t = shipTarget(w); if (!t) continue;
    const top = w === 1 ? 12.5 : 10.5, bx = t.x, bz = w === 1 ? -31.5 : t.z + 2;
    const g = grp(bx, 0, bz);
    const sp = sprite('⛵', '#8fd8ff', '#14324a', 2.4); sp.position.set(0, top, 0); g.add(sp);
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.9, top, 12, 1, true), new THREE.MeshBasicMaterial({ color: 0xffd96c, transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false }));
    beam.position.y = top / 2; g.add(beam);
    beacons.push({ w, g, sp, beam, top });
  }
  // glowing exit signs inside the school and the cave
  for (const id of ['schoolOut', 'caveOut']) {
    const d = doors.find((o) => o.id === id); if (!d) continue;
    const g = grp(d.x, 0, d.z);
    box(g, 0, 0.04, 0, 2.6, 0.06, 1.6, 0x7de0b0, false, { emissive: 0x3fbf86, emissiveIntensity: 0.9 }, true);
    const ring = new THREE.Mesh(new THREE.RingGeometry(1.5, 1.7, 32), new THREE.MeshBasicMaterial({ color: 0x7de0b0, transparent: true, opacity: 0.9, side: THREE.DoubleSide })); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.1; g.add(ring);
    const em = { emissive: 0x3fbf86, emissiveIntensity: 0.8 };
    for (const sx2 of [-1.5, 1.5]) box(g, sx2, 1.5, 0.6, 0.35, 3, 0.35, 0x7de0b0, false, em, true);
    box(g, 0, 3.1, 0.6, 3.4, 0.35, 0.35, 0x7de0b0, false, em, true);
    const sp = labelSprite(X('KELUAR 🚪', 'EXIT 🚪')); sp.position.set(0, 4.3, 0.6); g.add(sp);
    exitSigns.push({ g, sp, ring });
  }
}
const exitSigns = [];
function labelSprite(text) {
  const c = document.createElement('canvas'); c.width = 320; c.height = 112; const g = c.getContext('2d');
  g.fillStyle = '#14324a'; g.beginPath(); if (g.roundRect) g.roundRect(4, 4, 312, 104, 40); else g.rect(4, 4, 312, 104); g.fill();
  g.fillStyle = '#7de0b0'; g.beginPath(); if (g.roundRect) g.roundRect(12, 12, 296, 88, 34); else g.rect(12, 12, 296, 88); g.fill();
  g.fillStyle = '#14324a'; g.font = '900 54px system-ui, -apple-system, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 160, 60);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthTest: false })); sp.scale.set(3.4, 1.2, 1); sp.renderOrder = 6; return sp;
}
function updateBeacons(el) {
  const gp = guidePoint();
  beacons.forEach((b) => {
    const open = shipOpen(b.w), hot = open && (nextReady(b.w) || (!!gp && gp === shipTarget(b.w)));
    b.g.visible = open; b.beam.visible = hot;
    b.sp.position.y = b.top + Math.sin(el * 2.4) * (hot ? 0.35 : 0.12);
    const s = hot ? 2.4 + Math.sin(el * 4) * 0.2 : 1.8; b.sp.scale.set(s, s, 1);
  });
  exitSigns.forEach((e) => { e.sp.position.y = 4.3 + Math.sin(el * 3) * 0.2; e.ring.scale.setScalar(1 + Math.sin(el * 3.4) * 0.08); });
}
function makeArrow() {
  arrow = grp(0, 0, 0); const m = { emissive: 0xffb020, emissiveIntensity: 0.5 };
  box(arrow, 0, 0, -0.35, 0.28, 0.12, 0.9, 0xffcb59, false, m, true);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.7, 4), mat(0xffcb59, m, true)); tip.rotation.x = Math.PI / 2; tip.position.z = 0.45; arrow.add(tip);
  arrow.visible = false;
}
function updateArrow(el) {
  if (!arrow) return; const g = guidePoint();
  if (!g || !active) { arrow.visible = false; return; }
  const dx = g.x - P.x, dz = g.z - P.z, d = Math.hypot(dx, dz);
  if (!guide && d < 3) { arrow.visible = false; return; }
  if (g === guide && d < 3) { toast(X(`Sampai di ${stageName(guide)}!`, `You reached ${stageName(guide)}!`)); guide = null; arrow.visible = false; updateHUD(); return; }
  arrow.visible = true; arrow.position.set(P.x + dx / d * 1.6, P.y + 3.3 + Math.sin(el * 4) * 0.12, P.z + dz / d * 1.6); arrow.rotation.y = Math.atan2(dx, dz);
}
function openMap() {
  let tab = 'island', view = WORLD(), sel = guide ? guide.id : nextReady() ? SHIP_ID[WORLD()] : null;
  const CFG = {
    1: { x0: -34, x1: 34, z0: -34, z1: 34, name: 'Emerald Forest' },
    2: { x0: -331, x1: -239, z0: -28, z1: 34, name: 'Pirate Bay' },
    3: { x0: 268, x1: 332, z0: -28, z1: 34, name: 'Crystal Cavern' },
    4: { x0: -32, x1: 32, z0: FZ - 36, z1: FZ + 34, name: 'Frozen Peaks' },
    5: { x0: -32, x1: 32, z0: RZ - 36, z1: RZ + 34, name: 'Ancient Ruins' },
    6: { x0: -32, x1: 32, z0: NZ - 36, z1: NZ + 34, name: 'Future City' },
    7: { x0: -32, x1: 32, z0: KZ - 36, z1: KZ + 34, name: 'Royal Kingdom' },
    8: { x0: -32, x1: 32, z0: SZ - 36, z1: SZ + 34, name: 'Rainbow Sky' },
    9: { x0: -32, x1: 32, z0: OZ - 36, z1: OZ + 34, name: 'Ocean Deep' }
  };
  const ISLES = [['Emerald Forest', '#8fd27f', '#5fa85e'], ['Pirate Bay', '#f3dfa2', '#d9bf7a'], ['Crystal Cavern', '#b2a6d1', '#8c7fb8'], ['Frozen Peaks', '#eef6fb', '#b9d3e6'], ['Ancient Ruins', '#e6c47e', '#c9a35a'], ['Future City', '#9fb6d8', '#7a93bd'], ['Royal Kingdom', '#d9c8ff', '#b3a0e6'], ['Rainbow Sky', '#f6f1ff', '#c9a7f5'], ['Ocean Deep', '#ffe9c2', '#5fb3d0']];
  const unlocked = (i) => i === 0 || (i === 1 && F().boss) || (i === 2 && F2().boss) || (i === 3 && F3().boss) || (i === 4 && F4().boss) || (i === 5 && F5().boss) || (i === 6 && F6().boss) || (i === 7 && F7().boss) || (i === 8 && F8().boss);
  const worldStars = (i) => [starsTotal(), stars2Total(), stars3Total(), stars4Total(), stars5Total(), stars6Total(), stars7Total(), stars8Total(), stars9Total()][i] || 0;
  const bossOf = (v) => ({ 1: ['boss', F().boss, starsTotal()], 2: ['p_boss', F2().boss, stars2Total()], 3: ['c_boss', F3().boss, stars3Total()], 4: ['f_boss', F4().boss, stars4Total()], 5: ['r_boss', F5().boss, stars5Total()], 6: ['n_boss', F6().boss, stars6Total()], 7: ['k_boss', F7().boss, stars7Total()], 8: ['s_boss', F8().boss, stars8Total()], 9: ['o_boss', F9().boss, stars9Total()] }[v]);
  // ---------- atlas drawing kit ----------
  const DEFS = `<defs><linearGradient id="kSea" x2="0" y2="1"><stop stop-color="#a5e2e8"/><stop offset="1" stop-color="#4faacb"/></linearGradient><linearGradient id="kNight" x2="0" y2="1"><stop stop-color="#5b5590"/><stop offset="1" stop-color="#26224a"/></linearGradient>
    <linearGradient id="kGrass" x2="0" y2="1"><stop stop-color="#b6df86"/><stop offset="1" stop-color="#76b66a"/></linearGradient><linearGradient id="kSand" x2="0" y2="1"><stop stop-color="#f7e6b5"/><stop offset="1" stop-color="#e2c27e"/></linearGradient>
    <linearGradient id="kStone" x2="0" y2="1"><stop stop-color="#8a83a8"/><stop offset="1" stop-color="#5f5884"/></linearGradient><linearGradient id="kSnow" x2="0" y2="1"><stop stop-color="#ffffff"/><stop offset="1" stop-color="#d3e6f2"/></linearGradient>
    <linearGradient id="kSky" x2="0" y2="1"><stop stop-color="#d9ecff"/><stop offset="1" stop-color="#f1e6ff"/></linearGradient>
    <linearGradient id="kDeep" x2="0" y2="1"><stop stop-color="#5fb3d0"/><stop offset="1" stop-color="#2a6f99"/></linearGradient>
    <filter id="kSh"><feDropShadow dx="0" dy="5" stdDeviation="4" flood-color="#24576a" flood-opacity=".25"/></filter></defs>`;
  const waves = (light = '#fff') => { let a = ''; for (let i = 0; i < 30; i++) { const x = (i * 97) % 610 + 6, y = (i * 73) % 610 + 10; a += `<path d="M${x} ${y}q9 -5 18 0t18 0" fill="none" stroke="${light}" opacity=".26" stroke-width="3" stroke-linecap="round"/>`; } return a; };
  const tx = (x, y, s, size = 14, color = '#254d4b', w = 800) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="${w}" fill="${color}">${s}</text>`;
  const tree = (x, y, s = 1) => `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${s})"><ellipse cy="8" rx="16" ry="6" fill="#447c55" opacity=".25"/><path d="M-4 0V-24H4V0Z" fill="#906442"/><path d="M-19 -12L0 -43L19 -12L0 -5Z" fill="#397e58"/><path d="M-15 -24L0 -51L15 -24L0 -18Z" fill="#67b96b"/><path d="M0 -51L15 -24L0 -18Z" fill="#4b9b61"/></g>`;
  const spine = (x, y, s = 1) => `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${s})"><ellipse cy="8" rx="16" ry="6" fill="#7aa0b8" opacity=".25"/><path d="M-4 0V-24H4V0Z" fill="#906442"/><path d="M-19 -12L0 -43L19 -12L0 -5Z" fill="#2f7f5a"/><path d="M-15 -24L0 -51L15 -24L0 -18Z" fill="#4fa274"/><path d="M-9 -37L0 -51L9 -37L0 -33Z M-14 -17L0 -38L14 -17L0 -13Z" fill="#fff" opacity=".9"/></g>`;
  const palm = (x, y, s = 1) => `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${s})"><ellipse cy="8" rx="14" ry="5" fill="#7a6a3a" opacity=".22"/><path d="M-3 4Q-6 -18 2 -38L6 -37Q0 -18 3 4Z" fill="#9a7048"/><path d="M3 -38Q-16 -46 -26 -32Q-12 -40 3 -36Z M3 -38Q22 -48 30 -30Q16 -40 3 -36Z M3 -38Q-4 -56 -16 -56Q-4 -48 3 -38Z M3 -38Q12 -56 24 -52Q12 -48 3 -38Z" fill="#4fae66"/></g>`;
  const house = (x, y, c = '#ce805c', s = 1) => `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${s})" filter="url(#kSh)"><path d="M-24 -10L4 -24L29 -9V20L0 34L-24 19Z" fill="#f1d6a4"/><path d="M0 3L29 -9V20L0 34Z" fill="#d2ad83"/><path d="M-32 -10L-8 -42L14 -46L37 -10L0 8Z" fill="${c}"/><path d="M-8 -42L0 8L37 -10L14 -46Z" fill="#000" opacity=".13"/><path d="M-14 9L-4 14V28L-14 23Z" fill="#805c45"/><path d="M9 9L20 4V15L9 20Z" fill="#73b7d3"/></g>`;
  const mtn = (x, y, c = '#9292a7', s = 1, cap = '#f2f4ef') => `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${s})"><path d="M-48 20L-13 -58L9 -37L27 -69L60 20L10 40Z" fill="${c}"/><path d="M27 -69L60 20L10 40L9 -37Z" fill="#000" opacity=".15"/><path d="M-13 -58L-26 -28L-5 -34L9 -37Z M27 -69L13 -35L30 -42L42 -29Z" fill="${cap}"/></g>`;
  const volcano = (x, y, s = 1) => `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${s})"><path d="M-60 24L-18 -50L18 -50L60 24L0 42Z" fill="#5a4a52"/><path d="M18 -50L60 24L0 42L4 -50Z" fill="#000" opacity=".18"/><path d="M-18 -50Q0 -60 18 -50Q0 -42 -18 -50Z" fill="#ff7a2a"/><path d="M-6 -48L-14 -20L-4 -30L2 -6L6 -34L12 -24L8 -48Z" fill="#ff8a3a" opacity=".9"/><path d="M-8 -64Q-14 -76 -4 -84M6 -64Q14 -78 4 -88" stroke="#c9c2cc" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/></g>`;
  const crystalIc = (x, y, s = 1, c = '#4ee0bb', d = '#159eab') => `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${s})"><path d="M0 -15L12 0L0 15L-12 0Z" fill="${c}" stroke="#205e68" stroke-width="3"/><path d="M0 -15V15L12 0Z" fill="${d}"/></g>`;
  const chip = (x, y, t, dark) => { const w = t.length * 7.6 + 18; return `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)})"><rect x="${-w / 2}" y="-12" width="${w}" height="22" rx="11" fill="${dark ? '#26224a' : '#ffffff'}" opacity=".88"/>${tx(0, 4, esc(t), 12.5, dark ? '#e9e4ff' : '#254d4b')}</g>`; };
  const land = (d, fill, stroke) => `<path d="${d}" fill="#b28d62" transform="translate(0 12)"/><path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="8"/>`;
  const rr = (x0, y0, x1, y1, r = 40) => `M${x0 + r} ${y0}L${x1 - r} ${y0}Q${x1} ${y0} ${x1} ${y0 + r}L${x1} ${y1 - r}Q${x1} ${y1} ${x1 - r} ${y1}L${x0 + r} ${y1}Q${x0} ${y1} ${x0} ${y1 - r}L${x0} ${y0 + r}Q${x0} ${y0} ${x0 + r} ${y0}Z`;
  openSheet({
    render() {
      const isW = tab === 'world', pct = Math.round(([0, 1, 2, 3, 4, 5, 6].reduce((a, i) => a + worldStars(i), 0)) / (39 * 7) * 100);
      const head = `<div class="atlashead"><div><div class="atlaskick">KENSEI ISLAND</div><div class="atlastitle">${esc(X('ATLAS PETUALANGAN', 'ADVENTURE ATLAS'))}</div></div><button class="lang" data-a="close">${esc(X('Tutup', 'Close'))}</button></div>
        <div class="atlastabs"><button class="${!isW ? 'on' : ''}" data-a="tab" data-v="island">🏝 ${esc(X('Pulau', 'Island'))}</button><button class="${isW ? 'on' : ''}" data-a="tab" data-v="world">🌍 ${esc(X('Dunia', 'World'))}</button></div>
        <div class="atlasprog">${esc(isW ? X(`Kristal ${S.crystals}/7 · Petualangan ${pct}%`, `Crystals ${S.crystals}/7 · Adventure ${pct}%`) : `${CFG[view].name} · ★ ${worldStars(view - 1)}/39`)}</div>`;
      if (isW) {
        const pos = [[110, 470], [255, 540], [400, 470], [520, 330], [420, 175], [240, 140], [150, 290], [330, 318], [560, 515]];
        let svg = `<rect width="640" height="640" fill="url(#kSea)"/>${waves()}`;
        svg += `<path d="M${pos.slice(0, 7).map((p) => p.join(' ')).join(' L')}" fill="none" stroke="#fff9dc" stroke-width="7" stroke-dasharray="3 16" stroke-linecap="round"/>`;
        const icon = (i, x, y) => [
          () => tree(x - 22, y + 4, 0.7) + tree(x + 4, y - 2, 0.85) + house(x + 30, y + 8, '#ce805c', 0.45),
          () => palm(x - 26, y + 6, 0.8) + `<g transform="translate(${x + 14} ${y + 4})"><path d="M-26 0H26L18 14H-18Z" fill="#8a5a34"/><path d="M0 -40V0" stroke="#5a3a24" stroke-width="4"/><path d="M2 -38L24 -10H2Z" fill="#fff"/><path d="M-2 -34L-20 -10H-2Z" fill="#f1e6c8"/></g>`,
          () => mtn(x - 6, y + 6, '#7a6fa6', 0.55, '#c9c1e8') + crystalIc(x + 26, y + 6, 0.9, '#b48cff', '#7a5ad8') + crystalIc(x - 32, y + 10, 0.7),
          () => mtn(x - 10, y + 8, '#a9c6dc', 0.6, '#ffffff') + volcano(x + 30, y + 10, 0.42),
          () => `<g transform="translate(${x} ${y + 8})"><path d="M-44 10L-22 -26L0 10Z" fill="#e2b866"/><path d="M-22 -26L0 10L-14 10Z" fill="#000" opacity=".15"/><path d="M-4 10L22 -34L48 10Z" fill="#d8aa52"/><path d="M22 -34L48 10L30 10Z" fill="#000" opacity=".15"/></g>`,
          () => `<g transform="translate(${x} ${y + 10})">${[[-34, 26, '#7a93bd'], [-14, 44, '#5d77a6'], [8, 34, '#8fa9d6'], [28, 20, '#6b86b8']].map(([dx, h, c]) => `<rect x="${dx}" y="${-h}" width="17" height="${h}" fill="${c}"/><rect x="${dx + 4}" y="${-h + 6}" width="9" height="3" fill="#cfe9ff"/>`).join('')}</g>`,
          () => `<g transform="translate(${x} ${y + 10})"><rect x="-30" y="-26" width="60" height="26" fill="#efe8ff"/><rect x="-40" y="-40" width="16" height="40" fill="#d9c8ff"/><rect x="24" y="-40" width="16" height="40" fill="#d9c8ff"/><path d="M-44 -40L-32 -56L-20 -40Z M20 -40L32 -56L44 -40Z" fill="#8a6ad8"/><rect x="-7" y="-14" width="14" height="14" rx="7" fill="#8a6a4a"/><path d="M-10 -26L0 -40L10 -26" fill="#ffd36b"/></g>`,
          () => `<g transform="translate(${x} ${y + 6})"><path d="M-40 4Q-44 -14 -24 -14Q-20 -30 0 -26Q18 -34 28 -16Q46 -14 40 4Z" fill="#ffffff" stroke="#d9c8ff" stroke-width="3"/>${['#ff9aa2', '#ffc48c', '#ffe58f', '#a8e6b0', '#9fd3ff', '#a7b4f5', '#c9a7f5'].map((c2, k) => `<path d="M${-34 + k * 3} -6A${34 - k * 3} ${34 - k * 3} 0 0 1 ${34 - k * 3} -6" fill="none" stroke="${c2}" stroke-width="3"/>`).join('')}<rect x="-8" y="-12" width="16" height="14" rx="3" fill="#a7b4f5"/></g>`,
          () => `<g transform="translate(${x} ${y + 8})"><path d="M-36 6Q-30 -16 -8 -10Q4 -30 22 -14Q40 -12 38 6Z" fill="#ffe9c2" stroke="#e8cf9e" stroke-width="3"/><rect x="-24" y="-22" width="6" height="18" rx="3" fill="#ff9aa2"/><rect x="-16" y="-16" width="5" height="12" rx="2" fill="#ffc48c"/><circle cx="16" cy="-14" r="9" fill="#9fe0ea" stroke="#5fb3d0" stroke-width="2"/><circle cx="16" cy="-14" r="4" fill="#fff6b0"/><circle cx="-2" cy="-30" r="3" fill="#ffffff" opacity=".8"/><circle cx="4" cy="-38" r="2" fill="#ffffff" opacity=".8"/></g>`
        ][i]();
        if (unlocked(7)) pos.slice(0, 7).forEach(([x2, y2], k) => { svg += `<path d="M${x2} ${y2}Q${(x2 + 330) / 2} ${Math.min(y2, 318) - 60} 330 318" fill="none" stroke="${['#ff9aa2', '#ffc48c', '#ffe58f', '#a8e6b0', '#9fd3ff', '#a7b4f5', '#c9a7f5'][k]}" stroke-width="5" opacity=".75" stroke-linecap="round"/>`; });
        if (unlocked(8)) svg += `<path d="M330 318Q480 360 560 515" fill="none" stroke="#bff4ff" stroke-width="6" stroke-dasharray="3 14" stroke-linecap="round"/>`;
        svg += ISLES.map(([n, c, edge], i) => {
          const [x, y] = pos[i], on = unlocked(i), here = WORLD() === i + 1;
          if (i === 8 && !on) return `<g data-a="isle" data-v="8" style="cursor:pointer" opacity=".85"><circle cx="${x}" cy="${y}" r="40" fill="#2a6f99" opacity=".55"/><circle cx="${x}" cy="${y}" r="28" fill="none" stroke="#9fe0ea" stroke-width="4" stroke-dasharray="10 8"/><circle cx="${x}" cy="${y}" r="14" fill="none" stroke="#ffffff" stroke-width="3" stroke-dasharray="6 6"/>${tx(x, y, '?', 26, '#ffffff', 900)}<g transform="translate(${x} ${y + 50})"><rect x="-58" y="-14" width="116" height="36" rx="12" fill="#ffffff" opacity=".8"/>${tx(0, 0, '9. ???', 12.5, '#254d4b', 900)}${tx(0, 15, `🔒 ${esc(X('Bonus', 'Bonus'))}`, 11, '#5d7385')}</g></g>`;
          if (i === 7 && !on) return `<g data-a="isle" data-v="7" style="cursor:pointer" opacity=".8"><path d="M${x - 46} ${y + 10}Q${x - 52} ${y - 14} ${x - 26} ${y - 16}Q${x - 18} ${y - 38} ${x + 4} ${y - 32}Q${x + 26} ${y - 42} ${x + 36} ${y - 18}Q${x + 56} ${y - 14} ${x + 48} ${y + 10}Z" fill="#f4f6fb" stroke="#c9d2dc" stroke-width="4"/>${tx(x, y, '?', 30, '#8a93a8', 900)}<g transform="translate(${x} ${y + 44})"><rect x="-58" y="-14" width="116" height="36" rx="12" fill="#ffffff" opacity=".8"/>${tx(0, 0, '8. ???', 12.5, '#254d4b', 900)}${tx(0, 15, `🔒 ${esc(X('7 kristal', '7 crystals'))}`, 11, '#5d7385')}</g></g>`;
          const blob = `M${x - 70} ${y}Q${x - 72} ${y - 44} ${x - 20} ${y - 46}Q${x + 30} ${y - 54} ${x + 64} ${y - 26}Q${x + 82} ${y + 4} ${x + 52} ${y + 30}Q${x} ${y + 46} ${x - 44} ${y + 32}Q${x - 70} ${y + 24} ${x - 70} ${y}Z`;
          const card = `<g transform="translate(${x} ${y + 62})"><rect x="-70" y="-16" width="140" height="40" rx="12" fill="${here ? '#174b53' : '#ffffff'}" opacity="${on ? 0.95 : 0.8}" filter="url(#kSh)"/>${tx(0, 0, `${i + 1}. ${esc(n)}`, 12.5, here ? '#ffffff' : '#254d4b', 900)}${tx(0, 16, on ? esc(`★ ${worldStars(i)}/39${i === 8 ? ' · Bonus' : ''}${here ? X(' · Kamu di sini', ' · You are here') : ''}`) : `🔒 ${esc(X('Terkunci', 'Locked'))}`, 11, here ? '#ffd36b' : '#5d7385')}</g>`;
          return `<g data-a="isle" data-v="${i}" style="cursor:pointer" opacity="${on ? 1 : 0.62}"><path d="${blob}" fill="#b28d62" transform="translate(0 10)"/><path d="${blob}" fill="${on ? c : '#c9d2dc'}" stroke="${here ? '#ffd36b' : on ? edge : '#aab4bf'}" stroke-width="${here ? 8 : 5}"/>${on ? icon(i, x, y) : tx(x, y + 10, '🔒', 30)}${S.crystals > i ? crystalIc(x + 58, y - 40, 0.9) : ''}${here ? `<g transform="translate(${x - 58} ${y - 44})"><circle r="15" fill="#fff"/><path d="M0 -10L8 8L0 3L-8 8Z" fill="#e74e80"/></g>` : ''}${card}</g>`;
        }).join('');
        return `${head}<svg class="atlas" viewBox="0 0 640 640" role="img" aria-label="${esc(X('Peta dunia', 'World map'))}">${DEFS}${svg}</svg>
          <div class="atlasdet">${esc(X('Bingkai emas = posisimu. Ketuk pulau yang terbuka untuk melihat petanya. Kalahkan bos untuk membuka pulau berikutnya.', 'Gold frame = where you are. Tap an unlocked island to view its map. Beat the boss to unlock the next island.'))}</div>`;
      }
      const c = CFG[view], SC = 560 / Math.max(c.x1 - c.x0, c.z1 - c.z0), ox = 40 + (560 - (c.x1 - c.x0) * SC) / 2, oy = 40 + (560 - (c.z1 - c.z0) * SC) / 2;
      const sx = (x) => ox + (x - c.x0) * SC, sy = (z) => oy + (z - c.z0) * SC;
      const R2 = (x0, z0, x1, z1, r = 40) => rr(sx(x0), sy(z0), sx(x1), sy(z1), r);
      const band = (x0, z0, x1, z1, fill, extra = '') => `<rect x="${sx(x0).toFixed(1)}" y="${sy(z0).toFixed(1)}" width="${((x1 - x0) * SC).toFixed(1)}" height="${((z1 - z0) * SC).toFixed(1)}" fill="${fill}" ${extra}/>`;
      const dark = view === 3;
      let svg = `<rect width="640" height="640" fill="url(#${dark ? 'kNight' : view === 8 ? 'kSky' : view === 9 ? 'kDeep' : 'kSea'})"/>${view === 8 ? '' : waves(dark ? '#b8b0ff' : view === 9 ? '#bff4ff' : '#fff')}`;
      if (view === 1) {
        const f = F();
        svg += land(R2(-32, -32, 32, 32, 46), 'url(#kGrass)', '#d9e9a0');
        svg += band(-32, 0, 32, 10, '#5bbad5', 'stroke="#a8e4e2" stroke-width="5"') + band(-28.6, -18, -25.4, 0, '#60bed7');
        svg += `<path d="M${sx(0)} ${sy(31)}L${sx(0)} ${sy(14)}Q${sx(-6)} ${sy(-6)} ${sx(-6)} ${sy(-20)}" fill="none" stroke="#e9d4a2" stroke-width="16" stroke-linecap="round"/>`;
        if (f.bridge) svg += band(-15.5, -1, -12.5, 11, '#966944'); if (f.path) svg += band(10, 0.5, 14, 9.5, '#d3d0e0', 'opacity=".9" rx="4"');
        svg += mtn(sx(-27), sy(-22), '#a8a39a', 0.9) + mtn(sx(21), sy(-21), '#9292a7', 1.15);
        [[-20, -12], [-12, -18], [4, -14], [10, -6], [-22, -4], [26, -6], [-28, 14], [28, 26], [-4, -26], [16, 14]].forEach(([x, z]) => { svg += tree(sx(x), sy(z), 0.62); });
        [[-17, 24.5, '#6a9ad8'], [18, 24.5, '#d88a6a'], [-6, 28.5, '#c97a5a'], [7, 28.5, '#5aa070'], [-26, 22, '#8a6ab0']].forEach(([x, z, cc]) => { svg += house(sx(x), sy(z), cc, 0.62); });
        svg += chip(sx(-26.5), sy(-29.5), X('Tebing', 'Cliff')) + chip(sx(22), sy(-29.5), X('Gunung Gua', 'Cave Mountain')) + chip(sx(-4), sy(-9), X('Hutan Utara', 'North Woods')) + chip(sx(20), sy(5), X('Sungai', 'River')) + chip(sx(0), sy(33.5), X('Desa', 'Village'));
      } else if (view === 2) {
        const f = F2();
        svg += land(R2(-328, -24, -272, 24, 40), 'url(#kSand)', '#fff1c7') + land(R2(-262, -16, -242, 4, 26), 'url(#kSand)', '#fff1c7');
        svg += band(-303, 24, -297, 32, '#c89660');
        if (f.sail) svg += band(-273, -7.4, -261, -4.6, '#966944');
        [[-322, -10], [-312, -20], [-288, -14], [-276, 8], [-326, 10], [-252, -12], [-246, 0]].forEach(([x, z]) => { svg += palm(sx(x), sy(z), 0.7); });
        [[-318, 16, '#3f8fd8'], [-280, 20, '#d88a6a'], [-327, 2, '#5aa070']].forEach(([x, z, cc]) => { svg += house(sx(x), sy(z), cc, 0.6); });
        svg += `<g transform="translate(${sx(-252).toFixed(0)} ${sy(-6).toFixed(0)})"><circle r="16" fill="#efe6d2" stroke="#8a7a62" stroke-width="3"/><circle cx="-6" cy="-3" r="4" fill="#4a3a2a"/><circle cx="6" cy="-3" r="4" fill="#4a3a2a"/></g>`;
        svg += chip(sx(-300), sy(21), X('Pelabuhan', 'Harbour')) + chip(sx(-252), sy(7.5), X('Pulau Tengkorak', 'Skull Isle')) + chip(sx(-300), sy(-21), X('Pantai Karang', 'Coral Beach'));
      } else if (view === 3) {
        const f = F3();
        svg += land(R2(272, -24, 328, 24, 40), 'url(#kStone)', '#a99fd0') + band(297, 24, 303, 31, '#8a6a4a');
        svg += band(296, -16, 314, -8, '#4fa3d8', 'rx="10" stroke="#9fd8f2" stroke-width="4"');
        svg += band(272, -16.6, 296, -15.4, '#3e3858') + band(314, -16.6, 328, -15.4, '#3e3858');
        if (f.door) svg += band(268, -8, 272, 4, '#4a4466', 'rx="4"'); if (f.path) svg += band(303, -16, 307, -8, '#d3d0e0', 'opacity=".85"');
        svg += mtn(sx(281), sy(-18), '#6a608f', 0.8, '#c9c1e8') + mtn(sx(321), sy(-20), '#6a608f', 0.75, '#c9c1e8');
        [[278, 6, '#b48cff', '#7a5ad8'], [322, 4], [290, -2, '#ff9ad5', '#d85aa8'], [318, 18, '#b48cff', '#7a5ad8'], [284, 18]].forEach(([x, z, a, b]) => { svg += crystalIc(sx(x), sy(z), 0.75, a, b); });
        [[288, 17, '#d88a6a'], [312, 17, '#5aa070']].forEach(([x, z, cc]) => { svg += house(sx(x), sy(z), cc, 0.55); });
        svg += chip(sx(300), sy(22.5), X('Kemah', 'Camp'), true) + chip(sx(305), sy(-5), X('Danau', 'Lake'), true) + chip(sx(300), sy(-25), X('Mesin Kristal', 'Crystal Engine'), true) + chip(sx(270), sy(-10.5), X('Lorong', 'Tunnel'), true);
      } else if (view === 4) {
        const f = F4();
        svg += land(R2(-28, FZ - 24, 6, FZ + 24, 44), 'url(#kSnow)', '#ffffff') + land(R2(14, FZ - 24, 28, FZ + 24, 30), '#6a5a62', '#8a7a82');
        svg += band(6, FZ - 24, 14, FZ + 24, '#ff7a2a', 'stroke="#ffb36b" stroke-width="4"') + band(-3, FZ + 24, 3, FZ + 31, '#c89660');
        if (f.path) svg += band(6.2, FZ - 2, 13.8, FZ + 2, '#4a4048', 'rx="4"');
        if (f.door) svg += band(-6, FZ - 34, 6, FZ - 23.6, '#cfeefb', 'rx="10" stroke="#ffffff" stroke-width="5"');
        svg += band(-13, FZ - 2, -3, FZ + 6, '#bfe6f7', 'rx="10" stroke="#e8f8ff" stroke-width="4"');
        svg += mtn(sx(-20), sy(FZ - 17), '#a9c6dc', 1.05, '#ffffff') + mtn(sx(-8), sy(FZ - 19), '#b9d3e6', 0.7, '#ffffff') + volcano(sx(21), sy(FZ - 12), 0.95);
        svg += `<path d="M${sx(-22)} ${sy(FZ - 4)}L${sx(-22)} ${sy(FZ - 13)}" stroke="#2c2f45" stroke-width="3" stroke-dasharray="6 4"/>`;
        [[-26, FZ + 22], [-27, FZ - 2], [-4, FZ - 18], [3, FZ - 20], [-26, FZ + 14], [4, FZ + 14], [-12, FZ - 8], [2, FZ - 6]].forEach(([x, z]) => { svg += spine(sx(x), sy(z), 0.6); });
        [[-16, FZ + 17, '#d96b6b'], [-24, FZ + 8, '#3f8fd8'], [-2, FZ + 22.5, '#5aa070']].forEach(([x, z, cc]) => { svg += house(sx(x), sy(z), cc, 0.6); });
        svg += chip(sx(-12), sy(FZ + 27), X('Desa Salju', 'Snow Village')) + chip(sx(-18), sy(FZ - 26), X('Puncak Salju', 'Snow Peaks')) + chip(sx(21), sy(FZ - 26), 'Thunder Volcano', true) + chip(sx(10), sy(FZ + 17), X('Sungai Lava', 'Lava River'), true) + chip(sx(0), sy(FZ - 35.5), X('Gua Es', 'Ice Cave'));
      }
      if (view === 5) {
        const f = F5();
        svg += land(R2(-28, RZ - 24, 6, RZ + 24, 44), 'url(#kSand)', '#fff1c7') + land(R2(14, RZ - 24, 28, RZ + 24, 30), '#e0a868', '#f0c890');
        svg += band(6, RZ - 24, 14, RZ + 24, '#b8894a', 'stroke="#d9b07a" stroke-width="4"') + band(-3, RZ + 24, 3, RZ + 31, '#c89660');
        if (f.path) svg += band(6.2, RZ - 2, 13.8, RZ + 2, '#e2c27e', 'rx="4"');
        if (f.door) svg += band(-6, RZ - 34, 6, RZ - 23.6, '#c49a5e', 'rx="10" stroke="#e9d3a0" stroke-width="5"');
        svg += band(-13, RZ - 2, -3, RZ + 6, '#5bbad5', 'rx="10" stroke="#a8e4e2" stroke-width="4"');
        const pyr = (x, y, s2) => `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${s2})"><path d="M-60 26L0 -56L60 26Z" fill="#e2b866"/><path d="M0 -56L60 26L14 26Z" fill="#000" opacity=".15"/><path d="M-36 -6H36M-20 -28H20" stroke="#c9a35a" stroke-width="4"/></g>`;
        const temple = (x, y, s2) => `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${s2})"><path d="M-50 -30H50L0 -54Z" fill="#d8aa52"/>${[-38, -14, 10, 34].map((dx) => `<rect x="${dx}" y="-30" width="8" height="46" fill="#f1e2bc"/>`).join('')}<rect x="-54" y="16" width="108" height="10" fill="#c9a35a"/></g>`;
        svg += pyr(sx(-18), sy(RZ - 16), 1.0) + temple(sx(21), sy(RZ - 11), 0.95);
        [[-26, RZ + 22], [-27, RZ - 2], [-26, RZ + 14], [4, RZ + 14], [-12, RZ - 8], [2, RZ - 6]].forEach(([x, z]) => { svg += palm(sx(x), sy(z), 0.6); });
        [[-16, RZ + 17, '#c0563a'], [-24, RZ + 8, '#3f8fd8'], [-2, RZ + 22.5, '#5aa070']].forEach(([x, z, cc]) => { svg += house(sx(x), sy(z), cc, 0.6); });
        svg += chip(sx(-12), sy(RZ + 27), X('Pasar Oasis', 'Oasis Bazaar')) + chip(sx(-18), sy(RZ - 26), X('Piramida', 'Pyramid')) + chip(sx(21), sy(RZ - 26), X('Lembah Raja', 'Valley of Kings')) + chip(sx(10), sy(RZ + 17), X('Pasir Hisap', 'Quicksand')) + chip(sx(0), sy(RZ - 35), X('Makam', 'Tomb'));
      }
      if (view === 6) {
        const f = F6();
        svg += land(R2(-28, NZ - 24, 6, NZ + 24, 44), '#dfe7f2', '#ffffff') + land(R2(14, NZ - 24, 28, NZ + 24, 30), '#c9d6ea', '#e8eef8');
        svg += band(6, NZ - 24, 14, NZ + 24, '#4fc3f7', 'stroke="#bfe9ff" stroke-width="4"') + band(-3, NZ + 24, 3, NZ + 31, '#9aa6bd');
        if (f.path) svg += band(6.2, NZ - 3, 13.8, NZ + 3, '#f2f5fa', 'rx="4"');
        if (f.door) svg += band(-6, NZ - 34, 6, NZ - 23.6, '#cfe9ff', 'rx="10" stroke="#ffffff" stroke-width="5"');
        svg += band(-28, NZ - 24, -8, NZ - 12, '#b6c1d6', 'rx="10"') + `<circle cx="${sx(-18).toFixed(0)}" cy="${sy(NZ - 18).toFixed(0)}" r="26" fill="#e8eef8" stroke="#7a93bd" stroke-width="5"/>`;
        [[16, NZ - 18, 46], [22, NZ - 12, 60], [18, NZ + 12, 40], [24, NZ + 6, 52]].forEach(([x, z, h]) => { svg += `<g transform="translate(${sx(x).toFixed(0)} ${sy(z).toFixed(0)})" filter="url(#kSh)"><rect x="-14" y="${-h}" width="28" height="${h}" rx="4" fill="#8fa9d6"/><rect x="-8" y="${-h + 8}" width="16" height="5" fill="#cfe9ff"/><rect x="-8" y="${-h + 20}" width="16" height="5" fill="#cfe9ff"/></g>`; });
        [[-16, NZ + 17, '#4f86e8'], [-24, NZ + 8, '#7de0b0'], [-2, NZ + 22.5, '#ff6a9a']].forEach(([x, z, cc]) => { svg += house(sx(x), sy(z), cc, 0.6); });
        svg += `<g transform="translate(${sx(-8).toFixed(0)} ${sy(NZ + 2).toFixed(0)})"><circle r="16" fill="#bfe9ff" stroke="#4fc3f7" stroke-width="4"/><path d="M0 -10L8 0L0 10L-8 0Z" fill="#7b4fd6"/></g>`;
        svg += chip(sx(-12), sy(NZ + 27), X('Alun-alun Kota', 'City Square')) + chip(sx(-18), sy(NZ - 26), X('Observatorium', 'Observatory')) + chip(sx(21), sy(NZ - 26), X('Distrik Sains', 'Science District')) + chip(sx(10), sy(NZ + 17), X('Kanal Energi', 'Energy Canal')) + chip(sx(0), sy(NZ - 35), X('Lab Rahasia', 'Secret Lab'));
      }
      if (view === 7) {
        const f = F7();
        svg += land(R2(-28, KZ - 24, 6, KZ + 24, 44), 'url(#kGrass)', '#d9e9a0') + land(R2(14, KZ - 24, 28, KZ + 24, 30), '#e8e0f2', '#f6f1fb');
        svg += band(6, KZ - 24, 14, KZ + 24, '#5bbad5', 'stroke="#a8e4e2" stroke-width="4"') + band(-3, KZ + 24, 3, KZ + 31, '#c89660');
        if (f.path) svg += band(5.5, KZ - 1.5, 14.5, KZ + 1.5, '#966944', 'rx="3"');
        svg += band(15, KZ - 36, 27, KZ - 20, f.door ? '#efe8ff' : '#d9c8ff', 'rx="8" stroke="#8a6ad8" stroke-width="5"');
        svg += `<g transform="translate(${sx(21).toFixed(0)} ${sy(KZ - 22).toFixed(0)})"><path d="M-14 0L0 -22L14 0Z" fill="#8a6ad8"/><rect x="-7" y="-4" width="14" height="10" rx="5" fill="${f.door ? '#ffd36b' : '#5a3f8a'}"/></g>`;
        svg += band(-28, KZ - 24, -8, KZ - 12, '#c9a77a', 'rx="8"') + `<circle cx="${sx(24).toFixed(0)}" cy="${sy(KZ - 6).toFixed(0)}" r="16" fill="#efe8ff" stroke="#8a6ad8" stroke-width="4"/>`;
        [[-26, KZ + 22], [-27, KZ - 2], [-26, KZ + 14], [4, KZ + 14], [-12, KZ - 8], [2, KZ - 6]].forEach(([x, z]) => { svg += tree(sx(x), sy(z), 0.55); });
        [[-16, KZ + 17, '#c97a5a'], [-24, KZ + 8, '#4f86e8'], [-2, KZ + 22.5, '#8a6ad8']].forEach(([x, z, cc]) => { svg += house(sx(x), sy(z), cc, 0.6); });
        svg += `<g transform="translate(${sx(-8).toFixed(0)} ${sy(KZ + 2).toFixed(0)})"><circle r="15" fill="#f6ead2" stroke="#c9b48a" stroke-width="3"/><circle r="7" fill="#8fd8ff"/></g>`;
        svg += chip(sx(-12), sy(KZ + 27), X('Kota Kerajaan', 'Royal Town')) + chip(sx(-18), sy(KZ - 26), X('Perpustakaan Raja', 'Royal Library')) + chip(sx(21), sy(KZ - 38), X('Istana', 'Palace')) + chip(sx(10), sy(KZ + 17), X('Parit', 'Moat')) + chip(sx(21), sy(KZ - 10), X('Halaman Dalam', 'Inner Courtyard'));
      }
      if (view === 8) {
        const f = F8();
        for (let k = 0; k < 9; k++) { const cx = (k * 131) % 600 + 20, cy = (k * 89) % 600 + 20; svg += `<ellipse cx="${cx}" cy="${cy}" rx="34" ry="14" fill="#ffffff" opacity=".7"/>`; }
        svg += land(R2(-28, SZ - 24, 6, SZ + 24, 44), '#fbf8ff', '#e4ddff') + land(R2(14, SZ - 24, 28, SZ + 24, 30), '#f6f1ff', '#e4ddff');
        svg += band(-3, SZ + 24, 3, SZ + 31, '#ffe3ef');
        if (f.path) svg += band(5.5, SZ - 1.5, 14.5, SZ + 1.5, '#ffd6e6', 'rx="3"');
        svg += band(15, SZ - 36, 27, SZ - 20, f.door ? '#f6f1ff' : '#d9c8ff', 'rx="8" stroke="#a7b4f5" stroke-width="5"');
        svg += `<g transform="translate(${sx(21).toFixed(0)} ${sy(SZ - 22).toFixed(0)})"><rect x="-12" y="-14" width="24" height="18" rx="3" fill="#a7b4f5"/><rect x="-7" y="-4" width="14" height="10" rx="5" fill="${f.door ? '#ffd36b' : '#46307a'}"/></g>`;
        svg += band(-28, SZ - 24, -8, SZ - 12, '#e9e2ff', 'rx="8"') + `<circle cx="${sx(24).toFixed(0)}" cy="${sy(SZ - 6).toFixed(0)}" r="16" fill="#ffffff" stroke="#c9a7f5" stroke-width="4"/>`;
        ['#ff9aa2', '#ffc48c', '#ffe58f', '#a8e6b0', '#9fd3ff', '#a7b4f5', '#c9a7f5'].forEach((c2, k) => { svg += `<path d="M${sx(-21 + k * 0.9)} ${sy(SZ - 14)}A${(15 - k * 0.9) * SC} ${(15 - k * 0.9) * SC * 0.55} 0 0 1 ${sx(9 - k * 0.9)} ${sy(SZ - 14)}" fill="none" stroke="${c2}" stroke-width="4" opacity="${f.boss ? 0.95 : 0.35 + 0.5 * stages8Done() / STAR8.length}"/>`; });
        [[-16, SZ + 17, '#ff9aa2'], [-24, SZ + 8, '#a7b4f5'], [-9, SZ + 21.5, '#9fd3ff']].forEach(([x, z, cc]) => { svg += house(sx(x), sy(z), cc, 0.6); });
        svg += `<g transform="translate(${sx(-6).toFixed(0)} ${sy(SZ + 5).toFixed(0)})"><circle r="15" fill="#ffffff" stroke="#c9a7f5" stroke-width="3"/><circle r="7" fill="#9fd3ff"/></g>`;
        svg += chip(sx(-12), sy(SZ + 27), X('Kota Awan', 'Cloud Town')) + chip(sx(-18), sy(SZ - 26), X('Menara Bintang', 'Star Tower')) + chip(sx(21), sy(SZ - 38), X('Perpustakaan Awan', 'Cloud Library')) + chip(sx(10), sy(SZ + 17), X('Celah Langit', 'Sky Gap')) + chip(sx(21), sy(SZ - 10), X('Pulau Perpustakaan', 'Library Isle'));
      }
      if (view === 9) {
        const f = F9();
        for (let k = 0; k < 14; k++) { const cx = (k * 137) % 600 + 20, cy = (k * 83) % 600 + 20; svg += `<circle cx="${cx}" cy="${cy}" r="${3 + (k % 3) * 2}" fill="#ffffff" opacity=".35"/>`; }
        svg += land(R2(-28, OZ - 24, 6, OZ + 24, 44), '#ffe9c2', '#e8cf9e') + land(R2(14, OZ - 24, 28, OZ + 24, 30), '#ffe9c2', '#e8cf9e');
        svg += band(6, OZ - 24, 14, OZ + 24, '#1f5a80', 'opacity=".7"');
        svg += band(-3, OZ + 24, 3, OZ + 31, '#cfeef5');
        if (f.path) svg += band(5.5, OZ - 1.5, 14.5, OZ + 1.5, '#ffd36b', 'rx="3"');
        svg += band(15, OZ - 36, 27, OZ - 20, f.door ? '#8a86c8' : '#5a5890', 'rx="8" stroke="#ffb3c7" stroke-width="5"');
        svg += `<g transform="translate(${sx(21).toFixed(0)} ${sy(OZ - 22).toFixed(0)})"><path d="M-13 4Q-13 -14 0 -14Q13 -14 13 4Z" fill="#ffd6e6" stroke="#ff9aa2" stroke-width="2"/><circle cy="-4" r="4" fill="${f.door ? '#ffd36b' : '#ffffff'}"/></g>`;
        svg += band(-28, OZ - 24, -8, OZ - 12, '#b08a64', 'rx="8"') + `<circle cx="${sx(24).toFixed(0)}" cy="${sy(OZ - 6).toFixed(0)}" r="16" fill="#9fb3c8" stroke="#ffc48c" stroke-width="4"/>`;
        FO.lamps.forEach((l, k) => { const on = k < STAR9_DONE(); svg += `<circle cx="${sx(l.g.position.x).toFixed(0)}" cy="${sy(l.g.position.z).toFixed(0)}" r="7" fill="${on ? '#fff6b0' : '#6f6a90'}" stroke="${on ? '#ffd36b' : '#46547b'}" stroke-width="2"/>`; });
        [[-16, OZ + 17, '#ffb3c7'], [-24, OZ + 8, '#c9a7f5'], [-9, OZ + 21.5, '#9fe0ea']].forEach(([x, z, cc]) => { svg += house(sx(x), sy(z), cc, 0.6); });
        svg += chip(sx(-12), sy(OZ + 27), X('Taman Karang', 'Coral Garden')) + chip(sx(-18), sy(OZ - 26), X('Kapal Karam', 'Shipwreck')) + chip(sx(21), sy(OZ - 38), X('Gua Okto', "Okto's Cave")) + chip(sx(10), sy(OZ + 17), X('Palung Bercahaya', 'Glowing Trench')) + chip(sx(21), sy(OZ - 10), X('Tebing Timur', 'East Reef'));
      }
      // side quest items (crystal diamonds)
      const side = [];
      if (view === 1) { const f = F(); if (f.gemsQ === 1) NPC.gems.forEach((g) => { if (!f.gems.includes(g.k) && !IN(g.x)) side.push([g.x, g.z, '#4ee0bb', '#159eab']); }); if (f.chicksQ === 1) NPC.chicks.forEach((ch) => { if (!f.chicks.includes(ch.k)) side.push([ch.x, ch.z, '#ffe08a', '#e0b040']); }); }
      else if (view === 2) { const f = F2(); if (f.shellsQ === 1) PB.shells.forEach((sh) => { if (!f.shells.includes(sh.k)) side.push([sh.x, sh.z, '#ffb3c7', '#e07a9a']); }); }
      else if (view === 3) { const f = F3(); if (f.coresQ === 1) CV.cores.forEach((co) => { if (!f.cores.includes(co.k)) side.push([co.x, co.z, '#7de0f0', '#3fa8c8']); }); }
      else if (view === 5) { const f = F5(); if (f.tabQ === 1) RU.tabs.forEach((tb) => { if (!f.tabs.includes(tb.k)) side.push([tb.x, tb.z, '#f1e2bc', '#3f6fd8']); }); }
      else if (view === 6) { const f = F6(); if (f.bitQ === 1) FC.bits.forEach((b) => { if (!f.bits.includes(b.k)) side.push([b.x, b.z, '#bfe9ff', '#4fc3f7']); }); }
      else if (view === 9) { const f = F9(); if (f.shellQ === 1) FO.shells.forEach((b) => { if (!f.shells.includes(b.k)) side.push([b.x, b.z, '#ffe58f', '#ff9aa2']); }); }
      else if (view === 8) { const f = F8(); if (f.bookQ === 1) FS.books.forEach((b) => { if (!f.books.includes(b.k)) side.push([b.x, b.z, '#ffd6e6', '#c9a7f5']); }); }
      else if (view === 7) { const f = F7(); if (f.starQ === 1) FK.crowns.forEach((b) => { if (!f.crowns.includes(b.k)) side.push([b.x, b.z, '#ffe08a', '#e0b040']); }); }
      else if (view === 4) { const f = F4(); if (f.pengQ === 1) FP.peng.forEach((pg) => { if (!f.peng.includes(pg.k)) side.push([pg.x, pg.z, '#dff3ff', '#8fc6e6']); }); }
      svg += side.map(([x, z, a, b]) => crystalIc(sx(x), sy(z), 0.8, a, b)).join('');
      // stage pins, pushed apart so numbers never overlap
      const wTs = targets.filter((t) => t.num && (t.w || 1) === view);
      const outdoor = wTs.filter((t) => !IN(t.x)), indoor = wTs.filter((t) => IN(t.x));
      const pts = outdoor.map((t) => ({ t, x: sx(t.x), y: sy(t.z) }));
      for (let it = 0; it < 50; it++) for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) { const dx = pts[j].x - pts[i].x, dy = pts[j].y - pts[i].y, d = Math.hypot(dx, dy) || 0.01; if (d < 38) { const push = (38 - d) / 2, ux = dx / d, uy = dy / d; pts[i].x -= ux * push; pts[i].y -= uy * push; pts[j].x += ux * push; pts[j].y += uy * push; } }
      pts.forEach((p) => { p.x = Math.max(20, Math.min(620, p.x)); p.y = Math.max(20, Math.min(620, p.y)); });
      const fillOf = (t) => { const st = stageStars(t), done = stageDone(t); return !done ? '#ffd36b' : st >= 3 ? '#5cc47e' : '#fff0c9'; };
      svg += pts.map(({ t, x, y }) => `<g data-a="sel" data-v="${t.id}" style="cursor:pointer" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle r="17" fill="${fillOf(t)}" stroke="${sel === t.id ? '#e74e80' : '#264c55'}" stroke-width="${sel === t.id ? 5 : 3}" filter="url(#kSh)"/>${tx(0, 5, t.num, 15, '#254d4b', 900)}${stageDone(t) && stageStars(t) >= 3 ? tx(13, -11, '★', 13, '#f2b33d', 900) : ''}</g>`).join('');
      const [bid, bossDone, bossStars] = bossOf(view); const bt = targets.find((t) => t.id === bid);
      svg += `<g data-a="sel" data-v="${bt.id}" style="cursor:pointer" transform="translate(${sx(bt.x).toFixed(1)} ${sy(bt.z).toFixed(1)})"><rect x="-19" y="-19" width="38" height="38" rx="10" fill="${bossDone ? '#5cc47e' : bossStars >= BOSS_STARS ? '#ffd36b' : '#d5dce8'}" stroke="${sel === bt.id ? '#e74e80' : '#264c55'}" stroke-width="${sel === bt.id ? 5 : 3}" filter="url(#kSh)"/>${tx(0, 6, 'B', 17, '#254d4b', 900)}</g>`;
      // ship / gate to the next island + compass
      { const sid = SHIP_ID[view], open = shipOpen(view), hot = nextReady(view), sxp = sx(view === 1 ? 0 : shipTarget(view).x), syp = view === 1 ? sy(-32.6) : sy(shipTarget(view).z + 1.5);
        const lbl = view === 1 ? (open ? X('Kapal ke Pirate Bay', 'Ship to Pirate Bay') : X('Gerbang utara · terkunci', 'North gate · locked')) : hot ? X(`Kapal ke ${NEXT_ISLE[view]}`, `Ship to ${NEXT_ISLE[view]}`) : X('Kapal', 'Ship');
        const ly = view === 1 ? syp - 2 : syp + 36;
        svg += `<g data-a="sel" data-v="${sid}" style="cursor:pointer">${hot ? `<circle cx="${sxp.toFixed(1)}" cy="${syp.toFixed(1)}" r="30" fill="none" stroke="#ffd36b" stroke-width="5" opacity=".9"><animate attributeName="r" values="24;34;24" dur="1.6s" repeatCount="indefinite"/></circle>` : ''}
          <g transform="translate(${sxp.toFixed(1)} ${syp.toFixed(1)})"><circle r="21" fill="${open ? '#8fd8ff' : '#d5dce8'}" stroke="${sel === sid ? '#e74e80' : '#264c55'}" stroke-width="${sel === sid ? 5 : 3}" filter="url(#kSh)"/><path d="M-13 3H13L8 11H-8Z" fill="#8a5a34"/><path d="M0 -14V3" stroke="#5a3a24" stroke-width="2.5"/><path d="M2 -13L11 0H2Z" fill="#fff"/><path d="M-2 -10L-9 0H-2Z" fill="#fff8e8"/>${open ? '' : tx(13, -9, '🔒', 13)}</g>
          ${chip(sxp + (view === 1 ? (lbl.length * 3.8 + 40) : 0), ly, lbl, view === 3)}</g>`; }
      svg += `<g transform="translate(598 598)" aria-hidden="true"><circle r="30" fill="#ffffff" opacity=".92" filter="url(#kSh)"/>${tx(0, -9, X('U', 'N'), 15, '#e74e80', 900)}<path d="M0 -4L7 14L0 10L-7 14Z" fill="#e74e80"/></g>`;
      if (WORLD() === view) { const me = IN(P.x) ? mapPos({ x: P.x, z: P.z }) : { x: P.x, z: P.z }; svg += `<g transform="translate(${sx(me.x).toFixed(1)} ${sy(me.z).toFixed(1)})"><circle r="19" fill="#fff" opacity=".95" filter="url(#kSh)"/><g transform="rotate(${(-P.rot * 180 / Math.PI + 180).toFixed(0)})"><path d="M0 -13L9 10L0 5L-9 10Z" fill="#e74e80"/></g></g>`; }
      const inset = indoor.length ? `<span class="lbl">${esc(X('Di dalam ruangan', 'Indoors'))}</span><div class="swrow">${indoor.map((t) => `<button class="pick ${sel === t.id ? 'sel' : ''}" data-a="sel" data-v="${t.id}" style="background:${fillOf(t)}">${t.num}. ${esc(stageName(t))} · ${esc(t.z > 20 ? X('Gua', 'Cave') : X('Sekolah', 'School'))}</button>`).join('')}</div>` : '';
      let det = `<div class="atlasdet">${esc(X('Ketuk nomor untuk melihat misinya dan memasang panah penunjuk jalan.', 'Tap a number to see the mission and set a guide arrow.'))}</div>`;
      const t = sel && targets.find((o) => o.id === sel);
      if (t && (t.w || 1) === view) {
        const isBoss = /boss$/.test(t.id), isShip = t.id === SHIP_ID[view], st = stageStars(t), done = isBoss ? bossDone : stageDone(t);
        const status = isShip ? (!shipOpen(view) ? X(`Gerbang masih terkunci. Kalahkan ${view === 1 ? 'Old Root' : 'bos'} dulu, lalu kapal menunggu di sini.`, `The gate is still locked. Beat ${view === 1 ? 'Old Root' : 'the boss'} first, then the ship waits here.`) : nextReady(view) ? X(`Siap berlayar ke ${NEXT_ISLE[view]}! Kapal ada di ${shipWhere(view)}. Jalan ke sana lalu tekan Interaksi.`, `Ready to sail to ${NEXT_ISLE[view]}! The ship is at the ${shipWhere(view)}. Walk there and press Interact.`) : X(`Kapal antar pulau di ${shipWhere(view)}. Tekan Interaksi di sana untuk memilih pulau.`, `Island ship at the ${shipWhere(view)}. Press Interact there to pick an island.`)) : isBoss ? (bossDone ? X('Sudah dikalahkan', 'Defeated') : bossStars >= BOSS_STARS ? X('Siap ditantang!', 'Ready to challenge!') : X(`Butuh ${BOSS_STARS}★ (sekarang ${bossStars})`, `Needs ${BOSS_STARS}★ (now ${bossStars})`)) : !done ? X('Belum dimainkan', 'Not played yet') : st >= 3 ? X('Sempurna', 'Perfect') : X('Ulangi untuk menambah bintang', 'Replay to earn more stars');
        const rematch = !isShip && /^([pcfrnkso]_)?m[123]$/.test(t.id) && done && st < 3;
        det = `<div class="atlasdet"><div class="li" style="flex-wrap:wrap;background:transparent;padding:0"><b>${isShip ? '⛵ ' : t.num ? t.num + '. ' : ''}${esc(isShip ? X('Kapal antar pulau', 'Island ship') : stageName(t))}</b><span class="n" style="color:#f2b33d">${isBoss || isShip ? '' : starStr(st)}</span><div style="width:100%;font-size:13px;color:#5d7385">${esc(status)}</div></div></div>
          <button class="primary" data-a="guide" data-v="${t.id}">${esc(X('Tunjukkan jalan', 'Show me the way'))}</button>${rematch ? `<button class="secondary" data-a="rematch" data-v="${t.id}">${esc(X('Duel ulang untuk bintang', 'Rematch for stars'))}</button>` : ''}`;
      }
      const need = wTs.filter((o) => stageStars(o) < 3).sort((a2, b2) => a2.num - b2.num);
      const list = `<span class="lbl">${esc(X('Tahap yang belum 3★', 'Stages below 3★'))} (${need.length})</span><div class="swrow">${need.map((o) => `<button class="pick ${sel === o.id ? 'sel' : ''}" data-a="sel" data-v="${o.id}">${o.num}. ${starStr(stageStars(o))}</button>`).join('') || `<span class="note">${esc(X('Semua sempurna!', 'All perfect!'))}</span>`}</div>`;
      return `${head}<svg class="atlas" viewBox="0 0 640 640" role="img" aria-label="${esc(X('Peta pulau', 'Island map'))}">${DEFS}${svg}</svg>
        <div class="atlaslegend"><span><i style="background:#ffd36b"></i>${esc(X('belum', 'not yet'))}</span><span><i style="background:#fff0c9"></i>${esc(X('belum 3★', 'below 3★'))}</span><span><i style="background:#5cc47e"></i>3★</span><span><i class="dia"></i>${esc(X('barang misi', 'quest item'))}</span><span><i class="bx">B</i>${esc(X('bos', 'boss'))}</span><span><i style="background:#e74e80"></i>${esc(X('kamu', 'you'))}</span><span><i style="background:#8fd8ff;font-style:normal;font-size:9px;text-align:center;line-height:10px">⛵</i>${esc(X('kapal ke pulau lain', 'ship to other islands'))}</span><span><b style="color:#e74e80">${esc(X('U', 'N'))}</b> = ${esc(X('utara (atas)', 'north (up)'))}</span></div>
        ${inset}${det}${list}`;
    },
    on(a, v) {
      if (a === 'close') return closeSheet();
      if (a === 'tab') { tab = v; renderSheet(); return; }
      if (a === 'isle') { const i = +v; if (unlocked(i)) { view = i + 1; tab = 'island'; sel = null; renderSheet(); } else toast(i === 8 ? X('Pulau bonus! Kalahkan Mega Mendung di Rainbow Sky untuk membukanya.', 'Bonus island! Beat Mega Mendung in Rainbow Sky to open it.') : i === 7 ? X('Pulau rahasia! Pulihkan 7 kristal untuk membukanya.', 'Secret island! Restore all 7 crystals to open it.') : X('Pulau ini masih terkunci. Kalahkan bos pulau sebelumnya.', 'This island is still locked. Beat the previous boss.')); return; }
      if (a === 'sel') { sel = v; renderSheet(); return; }
      if (a === 'guide') { guide = targets.find((o) => o.id === v); closeSheet(); toast(X('Ikuti panah emas!', 'Follow the golden arrow!')); return; }
      if (a === 'rematch') { closeSheet(); setTimeout(() => startDuel(v), 50); }
    }
  });
}

/* ================= daily missions, streak, badges ================= */
const todayStr = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const MISSIONS = {
  correct: [['Jawab 10 soal benar di percobaan pertama', 'Answer 10 questions right on the first try'], 10],
  stage: [['Selesaikan 2 tahap', 'Finish 2 stages'], 2],
  duel: [['Menangkan 1 duel', 'Win 1 duel'], 1],
  combo: [['Capai combo 5', 'Reach a combo of 5'], 5],
  chest: [['Buka 2 peti', 'Open 2 chests'], 2],
  puzzle: [['Selesaikan 1 teka-teki (jembatan, kode, pasar, peta, muatan, berlayar)', 'Solve 1 puzzle (bridge, code, market, map, cargo, sailing)'], 1]
};
function dailyEnsure() {
  if (!S.name) return; const t = todayStr();
  if (!S.daily || S.daily.date !== t) {
    const y = new Date(); y.setDate(y.getDate() - 1); const ys = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, '0')}-${String(y.getDate()).padStart(2, '0')}`;
    if (S.streak.last !== t) { S.streak.count = S.streak.last === ys ? S.streak.count + 1 : 1; S.streak.last = t; }
    S.daily = { date: t, list: shuffle(Object.keys(MISSIONS)).slice(0, 3).map((id) => ({ id, prog: 0 })), claimed: false };
    save();
  }
}
function dailyHit(id, n = 1) { if (!S.daily) return; const m = S.daily.list.find((x) => x.id === id); if (m && m.prog < MISSIONS[id][1]) { m.prog = Math.min(MISSIONS[id][1], m.prog + n); if (m.prog === MISSIONS[id][1]) setTimeout(() => toast(X('Misi harian selesai!', 'Daily mission complete!')), 900); } }
function dailyMax(id, v) { if (!S.daily) return; const m = S.daily.list.find((x) => x.id === id); if (m) m.prog = Math.min(MISSIONS[id][1], Math.max(m.prog, v)); }
const BADGES = [
  ['first', ['Langkah Pertama', 'First Steps'], ['Dapat bintang pertama', 'Earn your first star'], () => starsTotal() + stars2Total() > 0],
  ['math', ['Math Master', 'Math Master'], ['30 soal hitung benar', '30 maths questions right'], () => S.mastery.hitung[0] >= 30],
  ['word', ['Word Wizard', 'Word Wizard'], ['30 soal bahasa benar', '30 language questions right'], () => S.mastery.kata[0] >= 30],
  ['nature', ['Knowledge Explorer', 'Knowledge Explorer'], ['30 soal IPAS & umum benar', '30 science questions right'], () => S.mastery.alam[0] >= 30],
  ['logic', ['Logic Detective', 'Logic Detective'], ['30 soal logika benar', '30 logic questions right'], () => S.mastery.logika[0] >= 30],
  ['combo10', ['Combo 10', 'Combo 10'], ['10 benar beruntun', '10 right in a row'], () => S.best >= 10],
  ['forest', ['Pahlawan Hutan', 'Forest Hero'], ['Kalahkan Old Root', 'Defeat Old Root'], () => F().boss],
  ['sea', ['Kapten Laut', 'Sea Captain'], ['Kalahkan Captain Fog', 'Defeat Captain Fog'], () => F2().boss],
  ['cavern', ['Penakluk Gua', 'Cavern Conqueror'], ['Kalahkan Gemlord Vex', 'Defeat Gemlord Vex'], () => F3().boss],
  ['frost', ['Penjinak Badai', 'Storm Tamer'], ['Kalahkan Blizzard Wyrm', 'Defeat Blizzard Wyrm'], () => F4().boss],
  ['ruins', ['Penjaga Sejarah', 'History Keeper'], ['Kalahkan Sphinx Bayangan', 'Defeat the Shadow Sphinx'], () => F5().boss],
  ['evolve', ['Evolusi!', 'Evolution!'], ['Peliharaan mencapai bentuk akhir', 'A pet reaches its final form'], () => petLevel() >= 3],
  ['stars50', ['Kolektor Bintang', 'Star Collector'], ['Kumpulkan 50 bintang', 'Collect 50 stars'], () => starsTotal() + stars2Total() + stars3Total() + stars4Total() + stars5Total() + stars6Total() + stars7Total() + stars8Total() + stars9Total() >= 50],
  ['treasure', ['Pemburu Harta', 'Treasure Hunter'], ['Temukan 4 peti rahasia', 'Find 4 secret chests'], () => F().secrets.length + F2().secrets.length + F3().secrets.length + F4().secrets.length + F5().secrets.length + F6().secrets.length + F7().secrets.length + F8().secrets.length + F9().secrets.length >= 4],
  ['streak3', ['3 Hari Beruntun', '3-Day Streak'], ['Main 3 hari berturut-turut', 'Play 3 days in a row'], () => S.streak.count >= 3],
  ['streak7', ['7 Hari Beruntun', '7-Day Streak'], ['Main 7 hari berturut-turut', 'Play 7 days in a row'], () => S.streak.count >= 7],
  ['pets', ['Sahabat Hewan', 'Pet Friend'], ['Punya 4 peliharaan', 'Own 4 pets'], () => S.owned.pets.length >= 4],
  ['rich', ['Saudagar', 'Merchant'], ['Kumpulkan total 1.000 koin', 'Earn 1,000 coins in total'], () => (S.earned || 0) >= 1000],
  ['perfect', ['Sempurna', 'Perfect World'], ['39 bintang di satu pulau', '39 stars on one island'], () => [starsTotal(), stars2Total(), stars3Total(), stars4Total(), stars5Total(), stars6Total(), stars7Total(), stars8Total(), stars9Total()].includes(39)],
  ['science', ['Ilmuwan Cilik', 'Young Scientist'], ['Kalahkan Robo Omega', 'Defeat Robo Omega'], () => F6().boss],
  ['kingdom', ['Pahlawan Kerajaan', 'Kingdom Hero'], ['Kalahkan Lord Nebula', 'Defeat Lord Nebula'], () => F7().boss],
  ['royal', ['Royal Champion', 'Royal Champion'], ['Kumpulkan 7 kristal', 'Collect all 7 crystals'], () => S.crystals >= 7],
  ['legend', ['Legenda Kensei', 'Kensei Legend'], ['Kalahkan Mega Mendung', 'Defeat Mega Mendung'], () => F8().boss],
  ['ocean', ['Penjelajah Samudra', 'Ocean Explorer'], ['Bebaskan Okto di Ocean Deep', 'Free Okto in Ocean Deep'], () => F9().boss]
];
function checkBadges() { if (!S.name) return; let got = null; BADGES.forEach(([id, n, , test]) => { try { if (!S.badges.includes(id) && test()) { S.badges.push(id); got = n; } } catch (e) { /* not ready */ } }); if (got) { save(); setTimeout(() => toast(X(`Lencana baru: ${got[0]}!`, `New badge: ${got[1]}!`)), 1400); } }

/* ================= shop, bag, profile, review, menu ================= */
function openShop() {
  let tab = 'hats';
  openSheet({
    render() {
      const rows = tab === 'hats' ? Object.entries(HATS).map(([k, [n0, p]]) => { const n = nm(n0); const own = S.owned.hats.includes(k); return `<div class="sitem"><b>${esc(n)}</b><small style="display:block;color:#8a6ad8">${esc(EVO[k] ? '→ ' + nm(EVO[k][1]) + ' → ' + nm(EVO[k][2]) : '')}</small><small>${own ? (S.hat === k ? X('Sedang dipakai', 'Wearing') : X('Sudah punya', 'Owned')) : `${p} ${X('koin', 'coins')}`}</small><button class="${own ? 'own' : ''}" data-a="${own ? 'wear' : 'buyhat'}" data-v="${k}" ${!own && S.coins < p ? 'disabled' : ''}>${esc(own ? (S.hat === k ? X('Lepas', 'Remove') : X('Pakai', 'Wear')) : X('Beli', 'Buy'))}</button></div>`; })
        : tab === 'pets' ? Object.entries(PETS).map(([k, [n0, p]]) => { const n = nm(n0); const own = S.owned.pets.includes(k) || STARTER.includes(k); return `<div class="sitem"><b>${esc(n)}</b><small>${own ? (S.pet === k ? X('Ikut berpetualang', 'Following you') : X('Sudah punya', 'Owned')) : `${p} ${X('koin', 'coins')}`}</small><button class="${own ? 'own' : ''}" data-a="${own ? 'petuse' : 'buypet'}" data-v="${k}" ${!own && S.coins < p ? 'disabled' : ''}>${esc(own ? X('Ajak', 'Bring') : X('Beli', 'Buy'))}</button></div>`; })
        : Object.entries(ITEMS).map(([k, [n0, p, d0]]) => { const n = nm(n0), d = nm(d0); return `<div class="sitem"><b>${esc(n)} · x${S.inv[k]}</b><small>${esc(d)} · ${p} ${esc(X('koin', 'coins'))}</small><button data-a="buyitem" data-v="${k}" ${S.coins < p ? 'disabled' : ''}>${esc(X('Beli', 'Buy'))}</button></div>`; });
      return `${who('Mr. Ben', X('Toko desa · koin kamu: ', 'Village shop · your coins: ') + S.coins, '#4f86e8')}
        <div class="tabs">${[['hats', X('Topi', 'Hats')], ['pets', X('Peliharaan', 'Pets')], ['items', X('Bantuan', 'Helpers')]].map(([k, n]) => `<button class="tab ${tab === k ? 'sel' : ''}" data-a="tab" data-v="${k}">${esc(n)}</button>`).join('')}</div>
        <div class="shop">${rows.join('')}</div><p class="note">${esc(X('Koin hanya dari menjawab, misi, dan peti. Tidak ada pembelian dengan uang sungguhan.', 'Coins only come from answers, quests and chests. No real-money purchases.'))}</p><button class="secondary" data-a="close">${esc(X('Tutup', 'Close'))}</button>`;
    },
    on(a, v) {
      if (a === 'tab') tab = v;
      if (a === 'buyhat' && S.coins >= HATS[v][1]) { S.coins -= HATS[v][1]; S.owned.hats.push(v); S.hat = v; makePlayer(); }
      if (a === 'wear') { S.hat = S.hat === v ? 'default' : v; makePlayer(); }
      if (a === 'buypet' && S.coins >= PETS[v][1]) { S.coins -= PETS[v][1]; S.owned.pets.push(v); S.pet = v; makePet(); }
      if (a === 'petuse') { S.pet = v; if (!S.owned.pets.includes(v)) S.owned.pets.push(v); makePet(); }
      if (a === 'buyitem' && S.coins >= ITEMS[v][1]) { S.coins -= ITEMS[v][1]; S.inv[v]++; }
      if (a === 'close') return closeSheet();
      save(); renderSheet(); updateHUD();
    }
  });
}
function openBag() {
  openSheet({
    render() {
      const f = F();
      const li = (n, val) => `<div class="li">${esc(n)}<span class="n">${esc(val)}</span></div>`;
      return `<div class="eyebrow">${esc(X('Tas petualang', 'Adventure bag'))}</div><div class="h2">${esc(S.name)}</div>
        <div class="list">${li(X('Kristal Pengetahuan', 'Knowledge Crystals'), `${S.crystals}/7`)}${li(X('Zamrud Bercahaya', 'Glowing Emeralds'), `${f.gems.length}/3`)}${li(X('Anak ayam Lily', "Lily's chicks"), `${f.chicks.length}/4`)}${li(X('Peti rahasia', 'Secret chests'), `${f.secrets.length}/2`)}
        ${Object.entries(ITEMS).map(([k, [n]]) => li(nm(n), 'x' + S.inv[k])).join('')}</div>
        <span class="lbl">${esc(X('Peliharaan', 'Pet'))}: ${esc(petName())} · ${esc(X('Tahap', 'Stage'))} ${petLevel()}/3 ${petLevel() < 3 ? `(${S.petXp || 0}/${petLevel() === 1 ? 300 : 900} XP ${esc(X('untuk berevolusi', 'to evolve'))})` : esc(X('· bentuk akhir', '· final form'))}</span><div class="swrow">${S.owned.pets.map((p) => `<button class="pick ${S.pet === p ? 'sel' : ''}" data-a="pet" data-v="${p}">${esc(nm((PETS[p] || PET_SPECIAL[p] || [['?', '?']])[0]))}</button>`).join('')}</div>
        <span class="lbl">${esc(X('Topi', 'Hat'))}</span><div class="swrow"><button class="pick ${S.hat === 'default' ? 'sel' : ''}" data-a="hat" data-v="default">${esc(X('Bawaan', 'Default'))}</button><button class="pick ${S.hat === 'none' ? 'sel' : ''}" data-a="hat" data-v="none">${esc(X('Tanpa topi', 'None'))}</button>${S.owned.hats.map((h) => `<button class="pick ${S.hat === h ? 'sel' : ''}" data-a="hat" data-v="${h}">${esc(hatName(h))}</button>`).join('')}</div>
        <button class="primary" data-a="close">${esc(X('Tutup', 'Close'))}</button>`;
    },
    on(a, v) { if (a === 'pet') { S.pet = v; makePet(); } if (a === 'hat') { S.hat = v; makePlayer(); } if (a === 'close') return closeSheet(); save(); renderSheet(); }
  });
}
function openProfile(startTab = 'card') {
  let tab = startTab; dailyEnsure();
  openSheet({
    render() {
      const lv = levelOf(S.xp);
      const tabs = `<div class="tabs">${[['card', X('Kartu', 'Card')], ['daily', X('Misi Harian', 'Daily')], ['badges', X('Lencana', 'Badges')]].map(([k, n]) => `<button class="tab ${tab === k ? 'sel' : ''}" data-a="tab" data-v="${k}">${esc(n)}</button>`).join('')}</div>`;
      const head = `<div class="toprow"><div><div class="eyebrow">${esc(X('Kartu petualang', 'Hero card'))}</div><div class="h2">${esc(S.name)} · Level ${lv}</div></div><button class="lang" data-a="close">${esc(X('Tutup', 'Close'))}</button></div>${tabs}`;
      if (tab === 'daily') {
        const d = S.daily, all = d && d.list.every((m) => m.prog >= MISSIONS[m.id][1]);
        return `${head}<p class="sub">${esc(X(`Main beruntun: ${S.streak.count} hari`, `Streak: ${S.streak.count} day(s)`))}</p><div class="list">${d ? d.list.map((m) => { const [n, goal] = MISSIONS[m.id]; return `<div class="li" style="flex-wrap:wrap;gap:8px"><span style="flex:1;min-width:60%">${esc(nm(n))}</span><span class="n">${m.prog}/${goal}</span><div class="meter" style="flex-basis:100%"><i style="width:${m.prog / goal * 100}%"></i></div></div>`; }).join('') : ''}</div>
          <button class="primary" data-a="claim" ${all && !d.claimed ? '' : 'disabled'}>${esc(d && d.claimed ? X('Peti harian sudah diambil', 'Daily chest claimed') : X('Ambil peti harian (+50 koin & bantuan)', 'Claim daily chest (+50 coins & a helper)'))}</button><p class="note">${esc(X('Misi baru muncul setiap hari.', 'New missions every day.'))}</p>`;
      }
      if (tab === 'badges') {
        return `${head}<p class="sub">${esc(X(`${S.badges.length} dari ${BADGES.length} lencana`, `${S.badges.length} of ${BADGES.length} badges`))}</p><div class="badges">${BADGES.map(([id, n, d]) => { const got = S.badges.includes(id); return `<div class="badge ${got ? 'got' : ''}"><div class="medal">${got ? '★' : '?'}</div><b>${esc(nm(n))}</b><small>${esc(nm(d))}</small></div>`; }).join('')}</div>`;
      }
      return `${head}<p class="sub">${esc(HEROES[S.hero].role[DB.lang === 'en' ? 1 : 0])} · ${esc(X('Level soal', 'Question level'))} ${S.level === 0 ? esc(X('Pemula', 'Beginner')) : S.level} · XP ${S.xp}</p>
        <span class="lbl">${esc(X('Kekuatan ilmu (benar di percobaan pertama)', 'Knowledge power (first-try correct)'))}</span>
        <div class="list">${Object.entries(JURUS).map(([k, j]) => { const [c, t] = S.mastery[k]; const p = t ? Math.round(c / t * 100) : 0; return `<div class="li" style="gap:12px"><span style="width:70px">${esc(X(j.n[0], j.n[1]))}</span><div class="meter"><i style="width:${p}%;background:${p >= 70 ? '#3fae66' : p >= 40 ? '#f2b33d' : '#e8916a'}"></i></div><span class="n">${p}% · ${t}</span></div>`; }).join('')}</div>
        <div class="sumgrid"><div><b>${starsTotal() + stars2Total() + stars3Total() + stars4Total() + stars5Total() + stars6Total() + stars7Total() + stars8Total() + stars9Total()}</b>${esc(X('bintang', 'stars'))}</div><div><b>${S.crystals}/7</b>${esc(X('kristal', 'crystals'))}</div><div><b>${S.best}</b>${esc(X('combo terbaik', 'best combo'))}</div></div>
        <p class="note" style="text-align:left">${esc(X('Fokus latihan: ', 'Practice focus: '))}<b>${esc((() => { const e = Object.entries(S.mastery).filter(([, [, t]]) => t >= 5).sort((a2, b2) => a2[1][0] / a2[1][1] - b2[1][0] / b2[1][1])[0]; return e ? X(JURUS[e[0]].n[0], JURUS[e[0]].n[1]) + X(' (soalnya akan lebih sering muncul)', ' (it will appear more often)') : X('belum cukup data', 'not enough data yet'); })())}</b></p>
        <button class="primary" data-a="review" ${S.review.length ? '' : 'disabled'}>${esc(X(`Buku Ulang (${S.review.length} soal)`, `Review Book (${S.review.length})`))}</button>`;
    },
    on(a, v) {
      if (a === 'close') return closeSheet();
      if (a === 'tab') { tab = v; renderSheet(); return; }
      if (a === 'claim' && S.daily && !S.daily.claimed) { S.daily.claimed = true; const it = pick(['hint', 'f50', 'shield']); S.inv[it]++; gain(50, 30); save(); toast(X(`Peti harian: +50 koin dan 1 ${nm(ITEMS[it][0])}!`, `Daily chest: +50 coins and 1 ${nm(ITEMS[it][0])}!`)); renderSheet(); updateHUD(); return; }
      if (a === 'review') { closeSheet(); setTimeout(openReview, 50); }
    }
  });
}
function openReview() {
  const qs = shuffle(S.review).slice(0, Math.min(5, S.review.length)).map((q) => Object.assign({}, q));
  if (!qs.length) return toast(X('Buku Ulang kosong. Hebat!', 'Review Book is empty. Great!'));
  runQuiz({ title: X('Buku Ulang', 'Review Book'), qs, pass: 1, bonus: 10 });
}
function openMenu() {
  openSheet({
    render() {
      return `<div class="toprow"><div><div class="eyebrow">Kensei Adventure · The Lost Kingdom</div><div class="h2">${esc(X('Petualangan dijeda', 'Adventure paused'))}</div></div><button class="lang" data-a="close">${esc(X('Tutup', 'Close'))}</button></div><p class="sub">${esc(X('Tidak ada timer. Progres tersimpan otomatis di perangkat ini.', 'No timer. Progress saves automatically on this device.'))}</p>${WORLD() === 4 ? sumHTML4() : WORLD() === 3 ? sumHTML3() : WORLD() === 2 ? sumHTML2() : sumHTML()}
        <button class="primary" data-a="close">${esc(X('Lanjut bermain', 'Keep playing'))}</button>
        <button class="secondary" data-a="profile">${esc(X('Kartu petualang & Buku Ulang', 'Hero card & Review Book'))}</button>
        <button class="secondary" data-a="daily">${esc(X('Misi harian & lencana', 'Daily missions & badges'))}</button>
        <button class="secondary" data-a="map">${esc(X('Peta', 'Map'))}</button>
        <button class="secondary" data-a="train">${esc(X('Latihan bebas (pilih jurus)', 'Free practice (pick a skill)'))}</button>
        <button class="secondary" data-a="sound">${esc(soundOn() ? X('Suara: Nyala (ketuk untuk matikan)', 'Sound: On (tap to turn off)') : X('Suara: Mati (ketuk untuk nyalakan)', 'Sound: Off (tap to turn on)'))}</button>
        <button class="secondary" data-a="music">${esc(musicOn() ? X('Musik: Nyala (ketuk untuk matikan)', 'Music: On (tap to turn off)') : X('Musik: Mati (ketuk untuk nyalakan)', 'Music: Off (tap to turn on)'))}</button>
        <button class="secondary" data-a="lang">${esc(X('Bahasa: Indonesia → English', 'Language: English → Indonesia'))}</button>
        <button class="secondary" data-a="start">${esc(X('Keluar ke menu utama', 'Exit to main menu'))}</button>
        <button class="secondary" data-a="reset">${esc(WORLD() === 9 ? X('Ulangi Ocean Deep dari awal', 'Restart Ocean Deep') : WORLD() === 8 ? X('Ulangi Rainbow Sky dari awal', 'Restart Rainbow Sky') : WORLD() === 7 ? X('Ulangi Royal Kingdom dari awal', 'Restart Royal Kingdom') : WORLD() === 6 ? X('Ulangi Future City dari awal', 'Restart Future City') : WORLD() === 5 ? X('Ulangi Ancient Ruins dari awal', 'Restart Ancient Ruins') : WORLD() === 4 ? X('Ulangi Frozen Peaks dari awal', 'Restart Frozen Peaks') : WORLD() === 3 ? X('Ulangi Crystal Cavern dari awal', 'Restart Crystal Cavern') : WORLD() === 2 ? X('Ulangi Pirate Bay dari awal', 'Restart Pirate Bay') : X('Ulangi Emerald Forest dari awal', 'Restart Emerald Forest'))}</button>`;
    },
    on(a) {
      if (a === 'close') return closeSheet();
      if (a === 'profile') { closeSheet(); return setTimeout(openProfile, 50); }
      if (a === 'daily') { closeSheet(); return setTimeout(() => openProfile('daily'), 50); }
      if (a === 'map') { closeSheet(); return setTimeout(openMap, 50); }
      if (a === 'train') { closeSheet(); return setTimeout(openTraining, 50); }
      if (a === 'lang') { DB.lang = DB.lang === 'en' ? 'id' : 'en'; save(); renderSheet(); updateHUD(); return; }
      if (a === 'music') { DB.music = !musicOn(); save(); if (musicOn()) audioUnlock(); musicTick(); renderSheet(); return; }
      if (a === 'sound') { DB.sound = !soundOn(); save(); if (soundOn()) { audioUnlock(); setTimeout(() => sfx('right'), 60); } renderSheet(); return; }
      if (a === 'cam') { cam.yaw = 0; cam.dist = 17; return closeSheet(); }
      if (a === 'start') { closeSheet(); active = false; $('hud').classList.add('hidden'); renderStart(); $('start').classList.remove('hidden'); return; }
      if (a === 'reset') { if (WORLD() === 9) { S.w9 = freshWorld9(); S.w9.f.seen = true; closeSheet(); greyNow = -1; travel(9); return; } if (WORLD() === 8) { S.w8 = freshWorld8(); S.w8.f.seen = true; closeSheet(); greyNow = -1; travel(8); return; } if (WORLD() === 7) { S.w7 = freshWorld7(); closeSheet(); greyNow = -1; travel(7); return; } if (WORLD() === 6) { S.w6 = freshWorld6(); closeSheet(); greyNow = -1; travel(6); return; } if (WORLD() === 5) { S.w5 = freshWorld5(); closeSheet(); greyNow = -1; travel(5); return; } if (WORLD() === 4) { S.w4 = freshWorld4(); closeSheet(); greyNow = -1; travel(4); return; } if (WORLD() === 3) { S.w3 = freshWorld3(); closeSheet(); greyNow = -1; travel(3); return; } if (WORLD() === 2) { S.w2 = freshWorld2(); closeSheet(); greyNow = -1; travel(2); } else { S.w = freshWorld(); closeSheet(); greyNow = -1; begin(); } }
    }
  });
}
$('bagBtn').onclick = () => { if (active && !modal) openBag(); };
$('mapBtn').onclick = () => { if (active && !modal) openMap(); };
$('menuBtn').onclick = () => { if (active && !modal) openMenu(); };
$('profileBtn').onclick = () => { if (active && !modal) openProfile(); };

/* ================= start screen ================= */
function miniHTML(c) {
  const p = (l, t, w, h, col, extra = '') => `<i style="left:${l}px;top:${t}px;width:${w}px;height:${h}px;background:${col};${extra}"></i>`;
  let s = (c.girl ? p(9, 5, 28, 24, hex(c.hair)) : '') + p(13, 6, 20, 19, hex(c.skin)) + p(11, 3, 24, 8, hex(c.hair)) + p(17, 14, 3, 4, '#24303c') + p(26, 14, 3, 4, '#24303c') + p(13, 26, 20, 17, hex(c.shirt)) + p(5, 27, 7, 16, hex(c.shirt)) + p(34, 27, 7, 16, hex(c.shirt)) + p(14, 43, 8, 16, hex(c.pants)) + p(24, 43, 8, 16, hex(c.pants));
  if (c.girl) s += p(11, 40, 24, 8, hex(c.pants)) + p(14, 19, 4, 2, '#ff9eb5') + p(28, 19, 4, 2, '#ff9eb5') + p(29, 3, 5, 4, '#ff8fb1');
  const h = c.hat;
  if (h === 'explorer') s += p(7, 1, 32, 5, hex(c.acc)) + p(12, -6, 22, 8, hex(c.acc));
  if (h === 'mage' || h === 'wizard') s += p(10, 0, 26, 6, '#5a49b0') + p(15, -8, 16, 9, '#5a49b0');
  if (h === 'ninja') s += p(12, 9, 22, 4, hex(c.acc)) + p(13, 18, 20, 7, hex(c.shirt));
  if (h === 'helmet') s += p(10, 2, 26, 26, 'transparent', `border:3px solid ${hex(c.acc)};border-radius:9px`);
  if (h === 'knight') s += p(11, 1, 24, 9, '#c9d3e2') + p(31, 27, 10, 18, hex(c.acc));
  if (h === 'hood') s += p(10, 1, 26, 10, hex(c.shirt)) + p(35, 22, 5, 22, hex(c.acc));
  if (h === 'cap') s += p(11, 0, 24, 7, '#3f7fe0') + p(22, 5, 16, 3, '#3f7fe0');
  if (h === 'crown') s += p(12, -2, 22, 6, '#ffc850');
  if (h === 'sun') s += p(12, -2, 22, 6, '#ffb020') + p(21, -6, 4, 5, '#ff6a2a');
  if (h === 'holo') s += p(11, 12, 24, 6, '#4fc3f7', 'opacity:.85');
  if (h === 'hero') s += p(12, -2, 22, 6, '#ffc850') + p(14, -6, 4, 5, '#ffd84a') + p(21, -7, 4, 6, '#ffd84a') + p(28, -6, 4, 5, '#ffd84a') + p(21, -1, 4, 3, '#7b4fd6');
  if (h === 'rainbow') s += p(9, -5, 28, 3, '#ff9aa2') + p(9, -2, 28, 3, '#ffe58f') + p(9, 1, 28, 3, '#9fd3ff') + p(9, 4, 4, 8, '#c9a7f5') + p(33, 4, 4, 8, '#a8e6b0');
  if (h === 'bubble') s += p(8, 0, 30, 30, 'rgba(191,244,255,.35)', 'border:2px solid #9fe0ea;border-radius:12px') + p(10, 27, 26, 3, '#ffd36b');
  if (h === 'flower') s += p(11, 1, 24, 5, '#ffb3c7');
  if (h === 'phones') s += p(9, 10, 5, 9, '#ff9a4a') + p(32, 10, 5, 9, '#ff9a4a');
  return `<span class="mini" aria-hidden="true">${s}</span>`;
}
let startTab = 'hero';
function renderStart() {
  document.documentElement.lang = DB.lang;
  const profs = Object.values(DB.profiles);
  const h = heroSpec();
  const sw = (arr, key, cur) => `<div class="swrow">${arr.map((c) => `<button class="sw ${cur === c ? 'sel' : ''}" data-s="${key}" data-c="${c}" aria-label="${hex(c)}"><i style="background:${hex(c)}"></i></button>`).join('')}</div>`;
  $('startPanel').innerHTML = `
    <div class="toprow"><div><div class="eyebrow">The Lost Kingdom · v${VERSION}</div><h1 class="brand">KENSEI<br><span>ADVENTURE</span></h1></div><button class="lang" id="langStart">${DB.lang === 'id' ? 'EN' : 'ID'}</button></div>
    <p class="sub">${esc(X('Tujuh Kristal Pengetahuan dicuri Lord Nebula. Pulihkan Emerald Forest dengan ilmu, keberanian, dan kecerdikanmu!', 'Lord Nebula stole the seven Knowledge Crystals. Restore Emerald Forest with knowledge, courage and wit!'))}</p>
    ${profs.length ? `<span class="lbl">${esc(X('Petualang tersimpan', 'Saved heroes'))}</span><div class="profiles">${profs.map((p) => `<button class="prof ${p.id === S.id ? 'sel' : ''}" data-p="${p.id}">${esc(p.name)} · Lv ${levelOf(p.xp)}</button>`).join('')}<button class="prof" data-p="new">+ ${esc(X('Baru', 'New'))}</button></div>` : ''}
    <div class="tabs"><button class="tab ${startTab === 'hero' ? 'sel' : ''}" data-t="hero">${esc(X('Petualang', 'Hero'))}</button><button class="tab ${startTab === 'look' ? 'sel' : ''}" data-t="look">${esc(X('Penampilan', 'Look'))}</button></div>
    ${startTab === 'hero' ? `<div class="gender" role="group" aria-label="${esc(X('Versi petualang', 'Hero version'))}"><button class="pick ${S.girl ? '' : 'sel'}" data-g="0">${esc(X('Laki-laki', 'Boy'))}</button><button class="pick ${S.girl ? 'sel' : ''}" data-g="1">${esc(X('Perempuan', 'Girl'))}</button></div>
      <div class="grid3" style="margin-top:8px">${HEROES.map((c, i) => `<button class="ch ${i === S.hero ? 'sel' : ''}" data-h="${i}">${miniHTML(i === S.hero ? h : (S.girl ? { ...c, ...c.g, girl: true } : c))}${esc(c.role[DB.lang === 'en' ? 1 : 0])}<small class="chab">${ABIL[i].ic} ${esc(X(ABIL[i].n[0], ABIL[i].n[1]))}</small></button>`).join('')}</div>
      <div class="abcard"><span class="aic">${abil().ic}</span><div><b>${esc(X('Kemampuan khusus: ', 'Special ability: ') + X(abil().n[0], abil().n[1]))}</b><small>${esc(X(abil().d[0], abil().d[1]) + ' ' + X('Isi daya dengan 3 jawaban benar di percobaan pertama, lalu pakai saat duel.', 'Charge it with 3 first-try answers, then use it in a duel.'))}</small></div></div>`
      : `<div style="display:flex;gap:14px;align-items:flex-start;margin-top:10px"><div class="ch sel" style="width:92px;flex:none">${miniHTML(h)}${esc(HEROES[S.hero].role[DB.lang === 'en' ? 1 : 0])}</div><div style="flex:1">
        <span class="lbl" style="margin-top:0">${esc(X('Warna kulit', 'Skin'))}</span>${sw(SKINS, 'skin', h.skin)}<span class="lbl">${esc(X('Rambut', 'Hair'))}</span>${sw(HAIRS, 'hair', h.hair)}<span class="lbl">${esc(X('Baju', 'Shirt'))}</span>${sw(SHIRTS, 'shirt', h.shirt)}
        <span class="lbl">${esc(X('Peliharaan pertama', 'First pet'))}</span><div class="swrow">${STARTER.map((k) => `<button class="pick ${S.pet === k ? 'sel' : ''}" data-pet="${k}">${esc(nm(PETS[k][0]))}</button>`).join('')}</div>
        <span class="lbl">${esc(X('Topi', 'Hat'))}</span><div class="swrow"><button class="pick ${S.hat === 'default' ? 'sel' : ''}" data-hat="default">${esc(X('Bawaan', 'Default'))}</button><button class="pick ${S.hat === 'none' ? 'sel' : ''}" data-hat="none">${esc(X('Tanpa', 'None'))}</button>${S.owned.hats.map((k) => `<button class="pick ${S.hat === k ? 'sel' : ''}" data-hat="${k}">${esc(hatName(k))}</button>`).join('')}</div></div></div>`}
    <label class="lbl" for="nameIn">${esc(X('Nama petualang', 'Hero name'))}</label>
    <div class="namerow"><input class="txt" id="nameIn" maxlength="16" autocomplete="off" value="${esc(S.name)}" placeholder="${esc(X('Tulis namamu', 'Type your name'))}"><button class="small-btn" id="dice">${esc(X('Acak', 'Random'))}</button></div>
    <span class="lbl">${esc(X('Level soal', 'Question level'))}</span>
    <div class="grid2">${[[X('Pemula', 'Beginner'), X('Kelas 1–3', 'Grades 1–3')], [X('Level 1', 'Level 1'), X('Kelas 4–5', 'Grades 4–5')], [X('Level 2', 'Level 2'), X('Kelas 5–6', 'Grades 5–6')], [X('Level 3', 'Level 3'), X('Kelas 6 – SMP 1', 'Grades 6–7')]].map((l, i) => `<button class="lv ${S.level === i ? 'sel' : ''}" data-l="${i}">${esc(l[0])}<small>${esc(l[1])}</small></button>`).join('')}</div>
    <button class="primary" id="goBtn">${esc(S.w.f.prologue ? X('Lanjutkan petualangan', 'Continue adventure') : X('Mulai petualangan', 'Start adventure'))}</button>
    <p class="note">${esc(X('Soal diambil dari PintarKu dan diacak. Progres tersimpan di perangkat ini.', 'Questions come from PintarKu (mostly Indonesian), shuffled. Progress is saved on this device.'))}</p>
    <p class="cfoot" style="text-align:center"><span class="cbrand" style="font-size:11px">${document.querySelector('.cfox').outerHTML}<span>by CreanovativeCo</span></span><br>© 2026 CreanovativeCo · Kensei Adventure v${VERSION}</p>`;
  const sp = $('startPanel');
  sp.querySelector('#langStart').onclick = () => { DB.lang = DB.lang === 'id' ? 'en' : 'id'; save(); renderStart(); };
  sp.querySelectorAll('[data-t]').forEach((b) => b.onclick = () => { keepName(); startTab = b.dataset.t; renderStart(); });
  sp.querySelectorAll('[data-g]').forEach((b) => b.onclick = () => { keepName(); S.girl = b.dataset.g === '1'; S.skin = S.hair = S.shirt = null; renderStart(); if (world) makePlayer(); });
  sp.querySelectorAll('[data-h]').forEach((b) => b.onclick = () => { keepName(); S.hero = +b.dataset.h; S.skin = S.hair = S.shirt = null; renderStart(); if (world) makePlayer(); });
  sp.querySelectorAll('[data-s]').forEach((b) => b.onclick = () => { keepName(); S[b.dataset.s] = +b.dataset.c; renderStart(); if (world) makePlayer(); });
  sp.querySelectorAll('[data-pet]').forEach((b) => b.onclick = () => { keepName(); S.pet = b.dataset.pet; if (!S.owned.pets.includes(S.pet)) S.owned.pets.push(S.pet); renderStart(); if (world) makePet(); });
  sp.querySelectorAll('[data-hat]').forEach((b) => b.onclick = () => { keepName(); S.hat = b.dataset.hat; renderStart(); if (world) makePlayer(); });
  sp.querySelectorAll('[data-l]').forEach((b) => b.onclick = () => { keepName(); S.level = +b.dataset.l; renderStart(); });
  sp.querySelectorAll('[data-p]').forEach((b) => b.onclick = () => { if (b.dataset.p === 'new') { S = newProfile(); } else { S = DB.profiles[b.dataset.p]; DB.cur = S.id; } startTab = 'hero'; greyNow = -1; renderStart(); if (world) { makePlayer(); makePet(); refreshWorld(); } });
  sp.querySelector('#dice').onclick = () => { sp.querySelector('#nameIn').value = pick(['Kenzo', 'Keisha', 'Azil', 'Dhifa', 'Lui', 'Anin', 'Jauza', 'Algo', 'Nada', 'Akila', 'Prana', 'Ayas']); };
  sp.querySelector('#goBtn').onclick = () => { keepName(); if (!S.name) S.name = X('Petualang', 'Hero'); begin(); };
}
function keepName() { const el = $('nameIn'); if (el) S.name = el.value.trim(); }

/* ================= input & camera ================= */
const keys = new Set(); let joy = { x: 0, y: 0, id: null }, runHeld = false, jumpQ = false, drag = null;
function resetInput() { keys.clear(); joy = { x: 0, y: 0, id: null }; $('knob').style.transform = 'translate(0,0)'; runHeld = false; $('runBtn').classList.remove('held'); drag = null; }
addEventListener('keydown', (e) => {
  if (!active || modal) return; if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
  const k = e.key.toLowerCase();
  if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'shift', ' ', 'e', 'enter', 'q', 'r', 'm'].includes(k)) {
    e.preventDefault(); keys.add(k);
    if (k === ' ' && !e.repeat) jumpQ = true;
    if ((k === 'e' || k === 'enter') && !e.repeat) interact();
    if (k === 'm' && !e.repeat) { keys.delete('m'); openMap(); }
  }
});
addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()));
addEventListener('blur', resetInput); document.addEventListener('visibilitychange', () => { if (document.hidden) resetInput(); });
const joyEl = $('joy');
function joyMove(e) { if (e.pointerId !== joy.id) return; const r = joyEl.getBoundingClientRect(); let dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2; const max = r.width * 0.32, len = Math.hypot(dx, dy); if (len > max) { dx *= max / len; dy *= max / len; } joy.x = dx / max; joy.y = dy / max; $('knob').style.transform = `translate(${dx}px,${dy}px)`; }
joyEl.addEventListener('pointerdown', (e) => { if (modal || joy.id !== null) return; joy.id = e.pointerId; joyEl.setPointerCapture(e.pointerId); joyMove(e); });
joyEl.addEventListener('pointermove', joyMove);
['pointerup', 'pointercancel', 'lostpointercapture'].forEach((n) => joyEl.addEventListener(n, (e) => { if (e.pointerId === joy.id) { joy = { x: 0, y: 0, id: null }; $('knob').style.transform = 'translate(0,0)'; } }));
const runEl = $('runBtn');
runEl.addEventListener('pointerdown', (e) => { e.preventDefault(); runHeld = !runHeld; runEl.classList.toggle('held', runHeld); });
$('jumpBtn').addEventListener('pointerdown', (e) => { e.preventDefault(); jumpQ = true; });
const cv = $('scene');
cv.addEventListener('wheel', (e) => { cam.dist = Math.max(11, Math.min(26, cam.dist + e.deltaY * 0.01)); }, { passive: true });
$('actBtn').onclick = () => interact();
function interact() { if (!active || modal || !near) return; near.act(); }

/* ================= physics ================= */
const inR = (x, z, r) => x >= r.x0 && x <= r.x1 && z >= r.z0 && z <= r.z1;
function groundAt(x, z) {
  let a = null; for (const r of areas) if (r.on && inR(x, z, r)) { a = r; break; }
  if (!a) { if (NPC.bridgeArea.on && inR(x, z, NPC.bridgeArea)) a = NPC.bridgeArea; else return null; }
  const onBridge = NPC.bridgeArea.on && inR(x, z, NPC.bridgeArea);
  let h = (!onBridge && waters.some((w) => inR(x, z, w))) ? -3 : 0; let pl = null;
  for (const p of plats) { const m = p.stone ? 0 : 0.42; if (p.on && x >= p.x0 - m && x <= p.x1 + m && z >= p.z0 - m && z <= p.z1 + m && p.h >= h) { h = p.h; pl = p; } }
  groundAt.plat = pl; return h;
}
const STEP_UP = 1.2; // walk up stairs without jumping (v0.7.5)
/* auto-run (v0.8.2): the further the joystick is pushed, the faster the hero goes.
   Small push = slow and careful (stairs, doors), full push = run. Keyboard: walk first,
   then run by itself after holding a direction for a moment; Shift or the Run button = sprint at once (faster than auto-run). */
const WALK_SP = 6.5, RUN_SP = 11, SPRINT_SP = 13.5, KEY_RUN_AFTER = 0.6, KEY_RAMP = 0.4;
function moveSpeed(m, fromKeys, runNow, holdT) {
  if (m <= 0.08) return 0;
  const k = Math.min(1, m);
  if (fromKeys) { if (runNow) return SPRINT_SP; const t = Math.max(0, Math.min(1, (holdT - KEY_RUN_AFTER) / KEY_RAMP)); return WALK_SP + (RUN_SP - WALK_SP) * t; }
  if (runNow) return SPRINT_SP * Math.min(1, 0.55 + k); // v0.8.4: Run button on = sprint, even with a small push
  if (k <= 0.6) return WALK_SP * k / 0.6;
  return WALK_SP + (RUN_SP - WALK_SP) * Math.min(1, (k - 0.6) / 0.35);
}
let keyHold = 0, curSp = 0;
function blocked(x, z) {
  const g = groundAt(x, z); if (g === null) return true; if (g > P.y + (P.ground ? STEP_UP : 0.45)) return true;
  for (const c of colliders) { if (c.off || P.y >= c.h - 0.1) continue; if (c.rect ? (x > c.x0 - 0.35 && x < c.x1 + 0.35 && z > c.z0 - 0.35 && z < c.z1 + 0.35) : Math.hypot(x - c.x, z - c.z) < c.r + 0.38) return true; }
  return false;
}
function physics(dt) {
  const kx = (keys.has('d') || keys.has('arrowright') ? 1 : 0) - (keys.has('a') || keys.has('arrowleft') ? 1 : 0);
  const kz = (keys.has('s') || keys.has('arrowdown') ? 1 : 0) - (keys.has('w') || keys.has('arrowup') ? 1 : 0);
  const fromKeys = (kx !== 0 || kz !== 0) && joy.id === null;
  let ix = kx + joy.x, iz = kz + joy.y;
  const mag = Math.hypot(ix, iz); let moving = false, running = false;
  keyHold = fromKeys ? keyHold + dt : 0;
  if (mag > 0.08) {
    const want = moveSpeed(mag, fromKeys, runHeld || keys.has('shift'), keyHold);
    curSp += (want - curSp) * Math.min(1, dt * 10); // smooth speed changes, no sudden jerk
    ix /= mag; iz /= mag;
    const c = Math.cos(cam.yaw), s = Math.sin(cam.yaw); const dx = ix * c + iz * s, dz = -ix * s + iz * c;
    const sp = curSp; running = sp > 8.5; const nx = P.x + dx * sp * dt, nz = P.z + dz * sp * dt;
    if (!blocked(nx, P.z)) P.x = nx; if (!blocked(P.x, nz)) P.z = nz;
    P.rot = Math.atan2(dx, dz); moving = true;
  }
  else curSp = 0;
  const deepNow = WORLD() === 9 && !F9().path && waters.some((w) => w.deep && inR(P.x, P.z, w));
  if (jumpQ && P.ground) { P.vy = WORLD() === 9 ? 5.8 : 7.4; P.ground = false; sfx('jump'); } jumpQ = false;
  P.vy -= (WORLD() === 9 ? (deepNow ? 45 : 12) : 22) * dt; P.y += P.vy * dt;
  const g = groundAt(P.x, P.z), pl = groundAt.plat; const floor = g === null ? 0 : g;
  if (P.y <= floor && floor > -1) { const up = floor - P.y; P.y = up > 0.3 && P.ground ? P.y + Math.min(up, 12 * dt) : floor; P.vy = 0; P.ground = true; P.plat = pl; if (!(pl && pl.stone && pl.bad)) P.safe = { x: P.x, z: P.z }; }
  else P.ground = false;
  lastLava = waters.some((w) => w.lava && inR(P.x, P.z, w)); const lastSand = waters.some((w) => w.sand && inR(P.x, P.z, w)); const lastEnergy = waters.some((w) => w.energy && inR(P.x, P.z, w)); const lastSky = waters.some((w) => w.sky && inR(P.x, P.z, w)); const lastDeep = waters.some((w) => w.deep && inR(P.x, P.z, w));
  if (P.y < -1.4) { if (!lastLava && !lastEnergy && !lastSand && !lastSky && !lastDeep) sfx('splash'); Object.assign(P, { x: P.safe.x, z: P.safe.z, vy: 0 }); P.y = Math.max(0, groundAt(P.x, P.z) || 0); if (!quietSplash) toast(lastLava ? X('Aduh, panas! Coba lagi.', 'Ouch, hot! Try again.') : lastEnergy ? X('Zap! Coba lagi.', 'Zap! Try again.') : lastSand ? X('Pasir hisap! Coba lagi.', 'Quicksand! Try again.') : lastSky ? X('Wuss! Awan menangkapmu. Coba lagi.', 'Whoosh! A cloud caught you. Try again.') : lastDeep ? X('Arus palung mengangkatmu kembali. Coba lagi.', 'The trench current lifts you back. Try again.') : X('Byur! Coba lagi.', 'Splash! Try again.')); quietSplash = false; }
  checkPath();
  const f = F();
  NPC.gems.forEach((gm) => {
    if (f.gems.includes(gm.k) || Math.hypot(P.x - gm.x, P.z - gm.z) > 1.2 || Math.abs(P.y + 1.2 - gm.y) > 1.6) return;
    if (f.gemsQ === 0) { if (!gm.warned) { gm.warned = true; toast(X('Bicara dengan Elder Rowan dulu.', 'Talk to Elder Rowan first.')); } return; }
    f.gems.push(gm.k); sfx('pickup'); gain(15, 15); save(); refreshWorld(); updateHUD(); flash(); toast(X(`Zamrud Bercahaya ${f.gems.length}/3!`, `Glowing Emerald ${f.gems.length}/3!`));
  });
  checkPath3(); checkPath4(); checkPath5(); checkPath6();
  if (F6().bitQ === 1) FC.bits.forEach((b) => { if (!F6().bits.includes(b.k) && Math.hypot(P.x - b.x, P.z - b.z) < 1.4) { F6().bits.push(b.k); sfx('pickup'); gain(5, 5); save(); refreshWorld(); toast(X(`Robo-Bit ${F6().bits.length}/5 ditemukan!`, `Robo-Bit ${F6().bits.length}/5 found!`)); } });
  if (F9().shellQ === 1) FO.shells.forEach((b) => { if (!F9().shells.includes(b.k) && Math.hypot(P.x - b.x, P.z - b.z) < 1.4) { F9().shells.push(b.k); sfx('pickup'); gain(5, 5); save(); refreshWorld(); toast(X(`Kerang Bintang ${F9().shells.length}/9 ditemukan!`, `Star Shell ${F9().shells.length}/9 found!`)); } });
  if (F8().bookQ === 1) FS.books.forEach((b) => { if (!F8().books.includes(b.k) && Math.hypot(P.x - b.x, P.z - b.z) < 1.4) { F8().books.push(b.k); sfx('pickup'); gain(5, 5); save(); refreshWorld(); toast(X(`Buku Pelangi ${F8().books.length}/7 ditemukan!`, `Rainbow Book ${F8().books.length}/7 found!`)); } });
  if (F7().starQ === 1) FK.crowns.forEach((b) => { if (!F7().crowns.includes(b.k) && Math.hypot(P.x - b.x, P.z - b.z) < 1.4) { F7().crowns.push(b.k); sfx('pickup'); gain(5, 5); save(); refreshWorld(); toast(X(`Bintang Mahkota ${F7().crowns.length}/5 ditemukan!`, `Crown Star ${F7().crowns.length}/5 found!`)); } });
  if (F5().tabQ === 1) RU.tabs.forEach((tb) => { if (!F5().tabs.includes(tb.k) && Math.hypot(P.x - tb.x, P.z - tb.z) < 1.4) { F5().tabs.push(tb.k); sfx('pickup'); gain(5, 5); save(); refreshWorld(); toast(X(`Kepingan prasasti ${F5().tabs.length}/5 ditemukan!`, `Tablet piece ${F5().tabs.length}/5 found!`)); } });
  if (F4().pengQ === 1) FP.peng.forEach((pg) => { if (!F4().peng.includes(pg.k) && Math.hypot(P.x - pg.x, P.z - pg.z) < 1.4) { F4().peng.push(pg.k); sfx('pickup'); gain(5, 5); save(); refreshWorld(); toast(X(`Anak pinguin ${F4().peng.length}/5 ditemukan!`, `Baby penguin ${F4().peng.length}/5 found!`)); } });
  if (F3().coresQ === 1) CV.cores.forEach((co) => { if (F3().cores.includes(co.k) || Math.hypot(P.x - co.x, P.z - co.z) > 1.3 || Math.abs(P.y + 1 - co.y) > 1.6) return; F3().cores.push(co.k); sfx('pickup'); gain(15, 15); save(); refreshWorld(); flash(); toast(X(`Inti Kristal ${F3().cores.length}/4!`, `Crystal Core ${F3().cores.length}/4!`)); });
  if (F2().shellsQ === 1) PB.shells.forEach((sh) => { if (!F2().shells.includes(sh.k) && Math.hypot(P.x - sh.x, P.z - sh.z) < 1.4) { F2().shells.push(sh.k); sfx('pickup'); gain(5, 5); save(); refreshWorld(); toast(X(`Kerang ${F2().shells.length}/5 ditemukan!`, `Shell ${F2().shells.length}/5 found!`)); } });
  if (f.chicksQ === 1) NPC.chicks.forEach((c) => { if (!f.chicks.includes(c.k) && Math.hypot(P.x - c.x, P.z - c.z) < 1.4) { f.chicks.push(c.k); sfx('pickup'); gain(5, 5); save(); refreshWorld(); toast(X(`Anak ayam ${f.chicks.length}/4 ditemukan!`, `Chick ${f.chicks.length}/4 found!`)); } });
  return { moving, running };
}

/* ================= loop ================= */
let last = 0, el = 0, camReady = false, lastGuideTick = -1, joyLit = false;
function loop(now) {
  requestAnimationFrame(loop);
  const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now; el += dt;
  let mv = { moving: false, running: false };
  if (active && !modal) {
    mv = physics(dt);
    let best = null, bd = 1e9;
    for (const t of targets) { if (t.avail && !t.avail()) continue; const d = Math.hypot(P.x - t.x, P.z - t.z) + Math.abs(P.y - (t.y || 0)) * 0.8; if (d < (t.r || 2.6) && d < bd) { bd = d; best = t; } }
    const key = (best ? best.i : -1) + DB.lang;
    if (best !== near || key !== hudKey) { near = best; updateHUD(); hudKey = key; }
  }
  if (mv.running !== joyLit) { joyLit = mv.running; joyEl.classList.toggle('running', joyLit); } // v0.8.3: joystick glows while running
  if (player) {
    player.position.set(P.x, P.y + (mv.moving && P.ground ? Math.abs(Math.sin(el * (mv.running ? 16 : 11))) * 0.06 : 0), P.z);
    let diff = P.rot - player.rotation.y; diff = Math.atan2(Math.sin(diff), Math.cos(diff)); player.rotation.y += diff * Math.min(1, dt * 14);
    const a = mv.moving ? Math.sin(el * (mv.running ? 15 : 11)) * (mv.running ? 0.75 : 0.45) : 0, u = player.userData;
    u.l.rotation.x = P.ground ? a : -0.5; u.r.rotation.x = P.ground ? -a : 0.3; u.la.rotation.x = P.ground ? -a * 0.7 : -2.4; u.ra.rotation.x = P.ground ? a * 0.7 : -2.4;
  }
  if (pet) {
    const bx = P.x - Math.sin(P.rot) * 1.6 + 0.8, bz = P.z - Math.cos(P.rot) * 1.6;
    const fk = Math.min(1, dt * (4 + curSp * 0.7)); let px = pet.position.x + (bx - pet.position.x) * fk, pz = pet.position.z + (bz - pet.position.z) * fk; // v0.8.3: follows faster when running
    const lag = Math.hypot(bx - px, bz - pz); if (lag > 2.5 && lag <= 12) { px = bx + (px - bx) * 2.5 / lag; pz = bz + (pz - bz) * 2.5 / lag; } // never more than 2.5 behind its spot
    if (Math.hypot(bx - px, bz - pz) > 12) pet.position.set(bx, P.y, bz);
    else { const g = groundAt(px, pz); const fly = S.pet === 'bird' ? 1.9 + Math.sin(el * 3) * 0.25 : S.pet === 'cloud' ? 1.1 + Math.sin(el * 2.4) * 0.2 : S.pet === 'turtle' && WORLD() === 9 ? 0.9 + Math.sin(el * 2) * 0.2 : 0; pet.position.set(px, Math.max(0, g === null ? P.y : g) + fly + Math.abs(Math.sin(el * 9)) * 0.05, pz); }
    if (pet.userData.wings) pet.userData.wings.forEach((w, i) => { w.rotation.z = (i ? -1 : 1) * Math.sin(el * 18) * 0.6; });
    if (Math.hypot(bx - px, bz - pz) > 0.05) pet.rotation.y = Math.atan2(bx - px, bz - pz);
  }
  markers.forEach((m) => { m.g.position.y = m.y + Math.sin(el * 2.6 + m.t.i) * 0.16; m.d.rotation.y = el * 1.4; m.ring.scale.setScalar(1 + Math.sin(el * 3 + m.t.i) * 0.07); });
  NPC.gems.forEach((g) => { g.m.rotation.y = el * 2; g.g.position.y = g.y + Math.sin(el * 3 + g.k) * 0.15; });
  NPC.falls.forEach((b, i) => { b.scale.y = 4 + Math.sin(el * 6 + i) * 0.08; });
  ['m1', 'm2', 'm3', 'boss'].forEach((k) => { const g = NPC[k]; if (!g.visible) return; g.userData.fog.forEach((f, i) => { f.position.y = 0.5 + ((el * 0.6 + i * 0.5) % 3); f.rotation.y = el + i; }); });
  NPC.chicks.forEach((c) => { c.g.position.y = Math.abs(Math.sin(el * 5 + c.k)) * 0.12; });
  PB.shells.forEach((sh) => { sh.g.rotation.y = el * 1.5; }); ['p_m1', 'p_m2', 'p_m3', 'p_boss'].forEach((k) => { const g = NPC[k]; if (g.visible) g.userData.fog.forEach((f, i) => { f.position.y = 0.5 + ((el * 0.6 + i * 0.5) % 3); }); });
  if (PB.ship) PB.ship.rotation.z = Math.sin(el * 0.8) * 0.03;
  if (CV.cart) { const L4 = CV.loop, per = [40, 8, 40, 8], tot = 96; let d = (el * 3) % tot, i = 0; while (d > per[i]) { d -= per[i]; i++; } const a0 = L4[i], a1 = L4[(i + 1) % 4], f = d / per[i]; CV.cart.position.set(a0[0] + (a1[0] - a0[0]) * f, 0, a0[1] + (a1[1] - a0[1]) * f); CV.cart.rotation.y = i % 2 ? 0 : Math.PI / 2; }
  if (CV.cores) CV.cores.forEach((co) => { co.m.rotation.y = el * 2; co.g.position.y = co.y + Math.sin(el * 3 + co.k) * 0.15; });
  if (CV.core) CV.core.rotation.y = el * 0.8;
  if (FP.ship) {
    const w4 = WORLD() === 4;
    FP.snow.forEach((f) => { if (!w4) { f.b.position.y = -50; return; } f.y -= dt * f.sp; if (f.y < 0) f.y = 14; f.b.position.set(P.x + f.ox + Math.sin(el + f.oz) * 0.5, f.y, P.z + f.oz); });
    FP.peng.forEach((pg) => { pg.g.position.y = Math.abs(Math.sin(el * 4 + pg.k)) * 0.08; });
    FP.cable.position.z = FZ - 4 - ((Math.sin(el * 0.3) + 1) / 2) * 10; FP.cable.position.y = 6.6 + ((Math.sin(el * 0.3) + 1) / 2) * 0.6;
    FP.vlight.intensity = 10 + Math.sin(el * 7) * 3 + (Math.random() < 0.01 ? 25 : 0); FP.lava.material.emissiveIntensity = 0.8 + Math.sin(el * 2) * 0.2;
    ['f_m1', 'f_m2', 'f_m3', 'f_boss'].forEach((k) => { const g = NPC[k]; if (g && g.visible) { g.userData.fog.forEach((f2, i) => { f2.position.y = 0.5 + ((el * 0.6 + i * 0.5) % 3); }); if (g.userData.wings) g.userData.wings.forEach((w, i) => { w.rotation.z = (i ? -1 : 1) * Math.sin(el * 3) * 0.35; }); } });
  }
  ['c_m1', 'c_m2', 'c_m3', 'c_boss'].forEach((k) => { const g = NPC[k]; if (g && g.visible) { g.userData.fog.forEach((f2, i) => { f2.position.y = 0.5 + ((el * 0.6 + i * 0.5) % 3); }); if (g.userData.wings) g.userData.wings.forEach((w, i) => { w.rotation.z = (i ? -1 : 1) * Math.sin(el * 10) * 0.5; }); } });
  if (RU.ship) {
    const w5 = WORLD() === 5;
    RU.dust.forEach((f) => { if (!w5) { f.b.position.y = -50; return; } f.ox += dt * f.sp; if (f.ox > 17) f.ox = -17; f.b.position.set(P.x + f.ox, f.y * 0.4 + 0.2 + Math.sin(el * 2 + f.oz) * 0.2, P.z + f.oz); });
    RU.tabs.forEach((tb) => { if (F5().tabQ !== 2) tb.g.position.y = 0.1 + Math.abs(Math.sin(el * 3 + tb.k)) * 0.15; });
    RU.swirl.forEach((sw, i) => { sw.rotation.y = el * (i % 2 ? 0.8 : -0.8); });
    ['r_m1', 'r_m2', 'r_m3', 'r_boss'].forEach((k) => { const g = NPC[k]; if (g && g.visible) g.userData.fog.forEach((f2, i) => { f2.position.y = 0.5 + ((el * 0.6 + i * 0.5) % 3); }); });
  }
  if (FC.ship) {
    FC.holoGem.rotation.y = el * 1.5; FC.holoGem.position.y = 2.2 + Math.sin(el * 2) * 0.15;
    FC.pulses.forEach((p, i) => { p.position.z = NZ - 23 + ((el * 4 + i * 6) % 46); });
    FC.cars.forEach((c) => { const a = el * c.sp + c.o; c.c.position.x = Math.cos(a) * c.r; c.c.position.z = NZ + Math.sin(a) * c.r; c.c.rotation.y = -a; });
    FC.bits.forEach((b) => { if (F6().bitQ !== 2) b.g.position.y = Math.abs(Math.sin(el * 3 + b.k)) * 0.15; });
    ['n_m1', 'n_m2', 'n_m3', 'n_boss'].forEach((k) => { const g = NPC[k]; if (g && g.visible) { g.userData.fog.forEach((f2, i) => { f2.position.y = 0.5 + ((el * 0.6 + i * 0.5) % 3); }); if (k === 'n_m1') g.position.y = Math.sin(el * 2) * 0.2; } });
  }
  if (FK.ship) {
    FK.splash.position.y = 2.2 + Math.abs(Math.sin(el * 3)) * 0.3;
    FK.crowns.forEach((b) => { if (F7().starQ !== 2) { b.g.position.y = Math.abs(Math.sin(el * 3 + b.k)) * 0.15; b.g.rotation.y = el + b.k; } });
    ['k_m1', 'k_m2', 'k_m3', 'k_boss'].forEach((k) => { const g = NPC[k]; if (g && g.visible) { g.userData.fog.forEach((f2, i) => { f2.position.y = 0.5 + ((el * 0.6 + i * 0.5) % 3); }); if (g.userData.wings) g.userData.wings.forEach((w, i) => { w.rotation.z = (i ? -1 : 1) * Math.sin(el * 3) * 0.35; }); } });
  }
  if (FS.ship) {
    FS.books.forEach((b) => { if (F8().bookQ !== 2) { b.g.position.y = 0.3 + Math.abs(Math.sin(el * 2.6 + b.k)) * 0.35; b.g.rotation.y = el + b.k; } });
    ['s_m1', 's_m2', 's_m3', 's_boss'].forEach((k) => { const g = NPC[k]; if (g && g.visible) { g.userData.fog.forEach((f2, i) => { f2.position.y = 0.5 + ((el * 0.6 + i * 0.5) % 3); }); if (g.userData.wings) g.userData.wings.forEach((w, i) => { w.rotation.z = (i ? -1 : 1) * Math.sin(el * (k === 's_m1' ? 8 : 5)) * 0.4; }); } });
    if (!FS.bridgeAnim && F8().path) FS.bbr.children.forEach((m, i) => { if (i >= 9 && i % 2 === 0) m.position.y = 4.6 + Math.sin(el * 2 + i) * 0.12; });
    FS.vane.rotation.y = el * 0.8; FS.shelf.children.forEach((sh, i) => { if (i > 0) sh.position.y = 0.5 + i * 0.9 + Math.sin(el * 2 + i) * 0.12; });
    FS.fall.forEach((m, i) => { m.scale.y = 1 + Math.sin(el * 5 + i) * 0.04; });
    if (NPC.mega && NPC.mega.visible) NPC.mega.position.y = Math.sin(el * 1.6) * 0.2;
  }
  if (FO.ship) {
    if (WORLD() === 9) {
      FO.shells.forEach((b) => { if (F9().shellQ !== 2) { b.g.position.y = 0.2 + Math.abs(Math.sin(el * 2.2 + b.k)) * 0.3; b.g.rotation.y = el + b.k; } });
      ['o_m1', 'o_m2', 'o_m3', 'o_boss'].forEach((k) => { const g = NPC[k]; if (g && g.visible) { g.userData.fog.forEach((f2, i) => { f2.position.y = 0.5 + ((el * 0.6 + i * 0.5) % 3); }); if (g.userData.tail) g.userData.tail.rotation.y = Math.sin(el * 6) * 0.5; if (g.userData.tent) g.userData.tent.forEach((t, i) => { t.rotation.x = Math.sin(el * 3 + i) * 0.25; }); if (k === 'o_m2') g.position.y = Math.sin(el * 1.8) * 0.3; } });
      { const ok = NPC.o_boss; if (ok && ok.visible && ok.userData.arms) { const d = duel && duel.id === 'o_boss' ? duel : null, free = F9().boss ? 8 : d ? Math.floor((d.max - d.hp) / d.max * 8) : 0; ok.userData.arms.forEach((a, i) => { a.ink.visible = i >= free; a.arm.rotation.x = (i < free ? -0.35 : 0) + Math.sin(el * 2 + i) * 0.12; }); } }
      FO.kelp.forEach((kp, i) => { kp.userData.segs.forEach((sg, j) => { sg.rotation.z = Math.sin(el * 1.4 + i + j * 0.6) * 0.12 * (j + 1) * 0.5; }); });
      FO.bub.forEach((b, i) => { b.position.y += dt * (0.8 + (i % 4) * 0.25); if (b.position.y > 10) b.position.y = 0; });
      FO.fishes.forEach((f) => { const a = el * f.s + f.r; f.g.position.set(f.cx + Math.cos(a) * f.r, f.y + Math.sin(el * 1.3 + f.r) * 0.3, f.cz + Math.sin(a) * f.r); f.g.rotation.y = -a; });
      FO.lamps.forEach((l, i) => { if (l.halo.visible) l.halo.scale.setScalar(1.4 + Math.sin(el * 2 + i) * 0.12); });
      FO.beams.forEach((b, i) => { b.material.opacity = 0.08 + Math.sin(el * 0.8 + i) * 0.03; });
      FO.trench.material.emissiveIntensity = 0.3 + Math.sin(el * 1.5) * 0.12;
      ['olumi', 'ocici', 'opari', 'okoral'].forEach((k, i) => { const fl = NPC[k] && NPC[k].userData.float; if (fl) fl.position.y = (k === 'okoral' ? 0.4 : k === 'ocici' ? 1.3 : 1.4) + Math.sin(el * 2 + i) * 0.15; });
      if (NPC.oktoF && NPC.oktoF.visible) NPC.oktoF.position.y = Math.sin(el * 1.4) * 0.2;
    }
  }
  updateArrow(el); updateBeacons(el); if ((guide || nextReady()) && active && !modal && Math.floor(el * 2) !== lastGuideTick) { lastGuideTick = Math.floor(el * 2); const [a, b] = objective(); $('mTitle').textContent = `${a} · ★ ${curStars()}/39`; $('mHint').textContent = b; }
  for (let i = anims.length - 1; i >= 0; i--) { const a = anims[i]; a.t += dt; a.f(Math.min(1, a.t / a.d)); if (a.t >= a.d) anims.splice(i, 1); }
  for (let i = shakes.length - 1; i >= 0; i--) { const s = shakes[i]; s.t += dt; s.o.position.x = s.x + Math.sin(s.t * 60) * 0.15 * (1 - s.t / 0.4); if (s.t > 0.4) { s.o.position.x = s.x; shakes.splice(i, 1); } }
  // camera
  const narrow = camera.aspect < 0.9; const inCave = (IN(P.x) && P.z > 20) || WORLD() === 3;
  const fx = cam.focus ? cam.focus.x : P.x, fz = cam.focus ? cam.focus.z : P.z;
  const dist = cam.focus ? 13 : cam.dist * (narrow ? 1.05 : 1);
  const tgt = new THREE.Vector3(fx, P.y * 0.6, fz);
  const cp = new THREE.Vector3(fx + Math.sin(cam.yaw) * dist * 0.75, dist * (narrow ? 0.95 : 0.85) + P.y * 0.6, fz + Math.cos(cam.yaw) * dist * 0.75);
  if (!active) { cp.set(P.x + 6 * Math.sin(el * 0.15), 7, P.z + 9); tgt.set(P.x, 1.6, P.z); }
  if (!camReady) { camera.position.copy(cp); camReady = true; } else camera.position.lerp(cp, 1 - Math.exp(-dt * (active ? 6 : 2)));
  camera.lookAt(tgt.x, tgt.y + 1.1, tgt.z);
  fadeOccluders(el);
  hemi.intensity = WORLD() >= 6 ? 2.0 : WORLD() === 5 ? 2.1 : WORLD() === 4 ? 2.2 : WORLD() === 3 ? 1.15 : inCave ? 0.7 : 2.0; sun.intensity = WORLD() >= 6 ? 2.3 : WORLD() === 5 ? 2.4 : WORLD() === 3 ? 0.7 : inCave ? 0.25 : 2.3;
  sun.position.set(P.x - 15, 32, P.z + 18); sun.target.position.set(P.x, 0, P.z); sun.target.updateMatrixWorld();
  renderer.render(scene, camera);
}

/* camera stays fixed; anything between the camera and the hero turns see-through */
let fadeT = 0, ray = null; const faded = new Set(), fadeMats = new Map();
function fadeMat(m) { if (!fadeMats.has(m.uuid)) { const f = m.clone(); f.transparent = true; f.opacity = 0.22; f.depthWrite = false; fadeMats.set(m.uuid, f); } const f = fadeMats.get(m.uuid); f.color.copy(m.color); return f; }
function fadeOccluders(el) {
  if (el - fadeT < 0.1) return; fadeT = el; if (!ray) ray = new THREE.Raycaster();
  const head = new THREE.Vector3(P.x, P.y + 1.4, P.z); const dir = head.clone().sub(camera.position); const dist = dir.length(); dir.normalize();
  ray.set(camera.position, dir); ray.far = dist - 0.6;
  const hits = new Set(); ray.intersectObjects(occl, true).forEach((h) => { if (h.object.isMesh) hits.add(h.object); });
  hits.forEach((m) => { if (!faded.has(m)) { m.userData.solid = m.material; m.material = fadeMat(m.material); m.castShadow = false; faded.add(m); } });
  faded.forEach((m) => { if (!hits.has(m)) { m.material = m.userData.solid; m.castShadow = true; faded.delete(m); } });
}

/* ================= flow ================= */
function begin() {
  if (!world) return;
  combo = 0; shieldOn = false; pathRun = null; guide = null;
  Object.assign(P, { x: 0, z: 23, y: 0, vy: 0, rot: Math.PI }); P.safe = { x: 0, z: 23 }; cam.yaw = 0; cam.dist = 17;
  makePlayer(); makePet(); if (pet) pet.position.set(1, 0, 24);
  save(); greyNow = -1; refreshWorld(); active = true; camReady = false; modal = null;
  ['start', 'sheet'].forEach((id) => $(id).classList.add('hidden')); $('hud').classList.remove('hidden'); updateHUD();
  dailyEnsure(); checkBadges(); $('saved').textContent = X('Tersimpan ✓', 'Saved ✓');
  if (!F().prologue) setTimeout(prologue, 500);
  else if (F7().boss && !F8().seen) setTimeout(unlockScene8, 900);
  else if (F8().boss && !F9().seen) setTimeout(unlockScene9, 900);
}

/* ================= lock code (only the hash is stored, never the code) ================= */
const LOCK_HASHES = ['fb5b3c98c5d7360a928a1c571785b4450b11fa149d58524698fdafd79dd7e068', '0573e451d8cb838e5b5013850082fe09268a37bb62bbef80ff7b35fed858dd2e'], LOCK_KEY = 'kensei.unlock';
async function lockHash(t) { const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('kensei-lock-v1:' + t.trim().toLowerCase())); return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, '0')).join(''); }
(function lockGate() {
  let ok = false; try { ok = LOCK_HASHES.includes(localStorage.getItem(LOCK_KEY)); } catch (e) {}
  if (ok) return;
  const L = $('lock'), inp = $('lockIn'), msg = $('lockMsg'); L.classList.remove('hidden'); setTimeout(() => inp.focus(), 300);
  let tries = 0;
  const go = async () => {
    if (!inp.value.trim()) return;
    const hv = await lockHash(inp.value);
    if (LOCK_HASHES.includes(hv)) { try { localStorage.setItem(LOCK_KEY, hv); } catch (e) {} L.classList.add('hidden'); inp.value = ''; return; }
    tries++; inp.value = ''; msg.textContent = tries >= 3 ? 'Kode belum tepat. Tanya orang tuamu, ya. · Ask your parent for the code.' : 'Kode belum tepat. · Wrong code.';
    const c = L.querySelector('.lockcard'); c.classList.remove('shake'); void c.offsetWidth; c.classList.add('shake');
  };
  $('lockBtn').onclick = go; inp.onkeydown = (e) => { e.stopPropagation(); if (e.key === 'Enter') go(); };
})();
renderStart();
(async () => {
  const setLoad = (p, t) => { $('loadbar').style.width = p + '%'; if (t) $('loadtext').textContent = t; };
  setLoad(15, X('Memuat dunia 3D…', 'Loading the 3D world…'));
  try {
    THREE = await import(THREE_URL);
    setLoad(50, X('Mengambil soal dari PintarKu…', 'Fetching questions from PintarKu…'));
    PK = await loadPintarKu();
    setLoad(80, X('Membangun Emerald Forest…', 'Building Emerald Forest…'));
    buildWorld(); requestAnimationFrame(loop);
    setLoad(100); $('loading').classList.add('hidden');
    if (window.__kwOk) window.__kwOk(); // v0.8.5: the world is built; the safeguard in index.html now watches for updates
  } catch (e) { console.error(e); $('loadtext').textContent = X('Dunia 3D tidak dapat dimuat. Pastikan internet aktif lalu coba lagi.', 'The 3D world could not load. Check your internet and try again.'); $('reload').classList.remove('hidden'); if (window.__kwFail) window.__kwFail(2); }
  // auto-update now lives in the small script in index.html (v0.8.5), apart from this file, so a broken release
  // can still fetch the next fix. It reloads at a quiet moment (no question open); these two hooks tell it when that is.
  window.__kwBusy = () => !!modal;
  window.__kwSave = save;
})();
}
