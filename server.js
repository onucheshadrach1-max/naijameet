"use strict";
// NaijaMeet server. Node 18+, no packages.  Start:  node server.js
const http = require("http"), fs = require("fs"), path = require("path"), crypto = require("crypto");
try {
  for (const l of fs.readFileSync(path.join(__dirname, ".env"), "utf8").split(/\r?\n/)) {
    const m = /^\s*([A-Z_][A-Z0-9_]*)\s*=\s*(.*?)\s*$/.exec(l);
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
} catch {}
const PORT = +process.env.PORT || 3000;
const BASE = (process.env.BASE_URL || "http://localhost:" + PORT).replace(/\/$/, "");
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "", GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-3.8-flash";
const FREE_LIMIT = 5, BOOST_MINS = 30, SUPER_PACK = 5;
const PLANS = {
  once:    { label: "One-time Premium",   price: +process.env.PRICE_ONCE_NGN  || 3000 },
  monthly: { label: "Monthly Premium",    price: +process.env.PRICE_MONTH_NGN || 1000 },
  boost:   { label: "30-minute Boost",    price: +process.env.PRICE_BOOST_NGN || 500 },
  super:   { label: SUPER_PACK + " Super Likes", price: +process.env.PRICE_SUPER_NGN || 800 }
};
const BANK_NAME = process.env.BANK_NAME || "", BANK_ACCOUNT = process.env.BANK_ACCOUNT_NUMBER || "", BANK_ACCOUNT_NAME = process.env.BANK_ACCOUNT_NAME || "";
const BANK_OK = !!(BANK_NAME && BANK_ACCOUNT && BANK_ACCOUNT_NAME);
const ADMIN_KEY = process.env.ADMIN_KEY || "";
const MAIL_KEY = process.env.RESEND_API_KEY || "", MAIL_FROM = process.env.MAIL_FROM || "", MAIL_OK = !!(MAIL_KEY && MAIL_FROM);
const REQUIRE_VERIFY = MAIL_OK || process.env.FORCE_VERIFY === "1";
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, "data"), TRUST_PROXY = process.env.TRUST_PROXY === "1";
const UPLOAD_DIR = path.join(DATA_DIR, "uploads");
const REPORT_REASONS = ["Fake profile or scam", "Harassment or abuse", "Asking for money", "Inappropriate photos", "Seems under 18", "Other"];
const POSES = ["a peace sign next to your face", "a thumbs up next to your face", "your hand on your chin", "an open palm held up next to your face"];
const NAMES = ["Amara", "Tunde", "Efe", "Zainab", "Ngozi", "Femi", "Halima", "Segun", "Kemi", "Chidi", "Ife", "Bayo", "Tolu", "Sade", "Obinna", "Yetunde"];
const SAMPLE_GENDER = { Amara: "female", Tunde: "male", Efe: "male", Zainab: "female", Ngozi: "female", Femi: "male", Halima: "female", Segun: "male", Kemi: "female", Chidi: "male", Ife: "female", Bayo: "male", Tolu: "male", Sade: "female", Obinna: "male", Yetunde: "female" };
const PERSONALITY = ["Playful", "Clingy", "Chill", "Flirty", "Romantic", "Adventurous", "Funny", "Introvert", "Ambitious", "Caring", "Spontaneous", "Homebody"];
const INTENT = ["Sugar mommy", "Sugar daddy", "Sex partner", "Friends with benefits", "Casual dates"];
const REPLIES = ["Ha, that made my day. Tell me more.", "Okay, I like where this is going.", "Same here. What are you up to this weekend?", "Good answer. Now you owe me a recommendation.", "Haha stop. You’re funny.", "That’s a great idea, let’s plan it."];
const EDU_OPTS = ["Secondary school", "OND / NCE", "HND / Bachelor's", "Master's", "PhD / Doctorate", "Trade / Vocational"];
const REL_OPTS = ["Christian", "Muslim", "Traditional", "Spiritual", "Agnostic / Atheist", "Other"];
const HABIT_OPTS = ["Never", "Socially", "Regularly"];
const GOAL_OPTS = ["Marriage", "Long-term relationship", "Dating to see where it goes", "Casual / Fun", "New friends"];
const TRIBE_OPTS = ["Yoruba", "Igbo", "Hausa", "Fulani", "Ijaw", "Ibibio / Efik", "Tiv", "Edo / Esan", "Urhobo / Isoko", "Nupe", "Kanuri", "Igala", "Idoma", "Ebira", "Gbagyi", "Itsekiri", "Ogoni", "Berom", "Other"];
const LANG_OPTS = ["English", "Pidgin", "Yoruba", "Igbo", "Hausa", "Fulfulde", "Ibibio / Efik", "Tiv", "Edo", "Urhobo", "Ijaw", "Kanuri", "French"];
const STATIC = { "/": ["index.html", "text/html; charset=utf-8"], "/style.css": ["style.css", "text/css"], "/app.js": ["app.js", "text/javascript"], "/admin": ["admin.html", "text/html; charset=utf-8"], "/terms": ["terms.html", "text/html; charset=utf-8"], "/privacy": ["privacy.html", "text/html; charset=utf-8"] };

/* ---------- storage & file-based uploads ---------- */
const DBF = path.join(DATA_DIR, "db.json");
fs.mkdirSync(UPLOAD_DIR, { recursive: true });
let db = { users: {}, transfers: {}, convos: {}, reports: {}, tokens: {}, feedback: {}, secret: crypto.randomBytes(32).toString("hex") };
try { db = Object.assign(db, JSON.parse(fs.readFileSync(DBF, "utf8"))); } catch {}
db.convos = db.convos || {}; db.reports = db.reports || {}; db.tokens = db.tokens || {}; db.feedback = db.feedback || {};

function saveUpload(dataUrl, prefix) {
  if (!dataUrl || typeof dataUrl !== "string") return null;
  if (dataUrl.startsWith("uploads/")) {
    const full = path.join(UPLOAD_DIR, path.basename(dataUrl));
    return fs.existsSync(full) ? "uploads/" + path.basename(dataUrl) : null;
  }
  const m = /^data:image\/jpeg;base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl);
  if (!m || dataUrl.length >= 450000) return null;
  const rel = "uploads/" + prefix + "_" + crypto.randomBytes(6).toString("hex") + ".jpg";
  fs.writeFileSync(path.join(UPLOAD_DIR, path.basename(rel)), Buffer.from(m[1], "base64"));
  return rel;
}
function removeUpload(rel) {
  if (typeof rel !== "string" || !rel.startsWith("uploads/")) return;
  try { fs.unlinkSync(path.join(UPLOAD_DIR, path.basename(rel))); } catch {}
}
function readUpload(rel) {
  if (!rel || typeof rel !== "string") return null;
  if (rel.startsWith("data:image/")) return Buffer.from(rel.split(",")[1], "base64");
  if (rel.startsWith("uploads/")) {
    const full = path.join(UPLOAD_DIR, path.basename(rel));
    if (fs.existsSync(full)) return fs.readFileSync(full);
  }
  return null;
}
function uploadToDataUrl(rel) {
  if (!rel || typeof rel !== "string") return null;
  if (rel.startsWith("data:image/")) return rel;
  const buf = readUpload(rel);
  return buf ? "data:image/jpeg;base64," + buf.toString("base64") : null;
}

function genRefCode() {
  let code;
  do { code = "NM-" + Array.from(crypto.randomBytes(4), b => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[b % 32]).join(""); }
  while (Object.values(db.users).some(u => u.refCode === code));
  return code;
}

for (const x of Object.values(db.users)) {
  x.emailVerified = x.emailVerified !== false;
  x.sv = x.sv || 0;
  x.supers = x.supers || {};
  x.readTheirs = x.readTheirs || {};
  x.superLikes = x.superLikes || 0;
  x.swiped = x.swiped || {};
  x.liked = x.liked || {};
  x.likeNotes = x.likeNotes || {};
  x.blocked = x.blocked || {};
  x.chats = x.chats || {};
  x.matches = x.matches || [];
  x.matchedAt = x.matchedAt || {};
  x.views = x.views || {};
  x.refCode = x.refCode || genRefCode();
  x.refCount = x.refCount || 0;
  if (x.profile && Array.isArray(x.profile.imgs)) {
    x.profile.imgs = x.profile.imgs.map((img, i) => img && img.startsWith("data:image/") ? saveUpload(img, "p_" + x.id + "_" + i) : img);
  }
  if (x.selfie && x.selfie.photo && x.selfie.photo.startsWith("data:image/")) {
    x.selfie.photo = saveUpload(x.selfie.photo, "s_" + x.id);
  }
}
for (const t of Object.values(db.transfers)) {
  if (t.proof && t.proof.startsWith("data:image/")) {
    t.proof = saveUpload(t.proof, "t_" + t.id);
  }
}
let timer = null;
function save() { clearTimeout(timer); timer = setTimeout(() => { fs.writeFileSync(DBF + ".tmp", JSON.stringify(db)); fs.renameSync(DBF + ".tmp", DBF); }, 80); }
save();

/* ---------- real-time SSE hub ---------- */
const sseClients = new Map();
function pushEvent(uid, event, data) {
  const set = sseClients.get(uid);
  if (!set || !set.size) return;
  const payload = "event: " + event + "\ndata: " + JSON.stringify(data) + "\n\n";
  for (const r of set) {
    try { r.write(payload); } catch { set.delete(r); }
  }
}

/* ---------- helpers ---------- */
const bad = (status, message) => Object.assign(new Error(message), { status });
const safeEq = (a, b) => { a = Buffer.from(String(a)); b = Buffer.from(String(b)); return a.length === b.length && crypto.timingSafeEqual(a, b); };
const hits = new Map();
function limited(key, max, ms) { const now = Date.now(), l = (hits.get(key) || []).filter(t => now - t < ms); l.push(now); hits.set(key, l); return l.length > max; }
const hash = (pw, salt = crypto.randomBytes(16).toString("hex")) => new Promise((ok, no) => crypto.scrypt(pw, salt, 64, (e, k) => e ? no(e) : ok(salt + ":" + k.toString("hex"))));
const checkPw = async (pw, stored) => safeEq((await hash(pw, stored.split(":")[0])), stored);
const sign = s => crypto.createHmac("sha256", db.secret).update(s).digest("base64url");
const cookie = u => { const b = Buffer.from(u.id + "." + (Date.now() + 30 * 864e5) + "." + (u.sv || 0)).toString("base64url"); return `nm=${b}.${sign(b)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=2592000` + (BASE.startsWith("https") ? "; Secure" : ""); };
function who(req) {
  const m = /(?:^|; )nm=([^;]+)/.exec(req.headers.cookie || ""); if (!m) return null;
  const [b, sig] = m[1].split("."); if (!sig || !safeEq(sign(b), sig)) return null;
  const [id, exp, sv] = Buffer.from(b, "base64url").toString().split("."), u = db.users[id];
  if (+exp < Date.now() || !u || u.suspended || (u.sv || 0) !== +sv) return null;
  return u;
}

/* ---------- email + one-time links ---------- */
async function sendMail(to, subject, text) {
  if (!MAIL_OK) { console.log("[mail not set up] to=" + to + " | " + subject + " | " + text.replace(/\n/g, " ")); return; }
  try { await fetch("https://api.resend.com/emails", { method: "POST", headers: { authorization: "Bearer " + MAIL_KEY, "content-type": "application/json" }, body: JSON.stringify({ from: MAIL_FROM, to: [to], subject, text }) }); }
  catch (e) { console.error("mail failed:", e.message); }
}
const sha = x => crypto.createHash("sha256").update(x).digest("hex");
function makeToken(uid, type, ms) { const t = crypto.randomBytes(24).toString("hex"); db.tokens[sha(t)] = { uid, type, exp: Date.now() + ms }; save(); return t; }
function useToken(t, type) { const k = sha(String(t || "")), r = db.tokens[k]; if (!r || r.type !== type || r.exp < Date.now()) return null; delete db.tokens[k]; save(); return db.users[r.uid] || null; }
const sendVerify = u => sendMail(u.email, "Confirm your NaijaMeet email", "Welcome to NaijaMeet!\n\nConfirm your email: " + BASE + "/verify?t=" + makeToken(u.id, "verify", 864e5 * 3) + "\n\nThis link works for 3 days.");
function deleteUser(id) {
  const target = db.users[id];
  if (target) {
    if (target.profile && Array.isArray(target.profile.imgs)) target.profile.imgs.forEach(removeUpload);
    if (target.selfie && target.selfie.photo) removeUpload(target.selfie.photo);
  }
  delete db.users[id];
  for (const o of Object.values(db.users)) {
    o.matches = o.matches.filter(x => x !== "u_" + id);
    if (o.matchedAt) delete o.matchedAt["u_" + id];
    delete o.liked["u_" + id];
    if (o.likeNotes) delete o.likeNotes["u_" + id];
    delete o.swiped["u_" + id];
    delete o.blocked["u_" + id];
    if (o.views) delete o.views[id];
  }
  for (const k of Object.keys(db.convos)) if (k.split("|").includes(id)) delete db.convos[k];
  for (const [k, t] of Object.entries(db.transfers)) if (t.uid === id && t.status !== "approved") { removeUpload(t.proof); delete db.transfers[k]; }
  for (const r of Object.values(db.reports)) if (r.target === id && r.status === "open") r.status = "closed";
  save();
}
const verifyInfo = u => { if (!u.pose) { u.pose = POSES[Math.floor(Math.random() * POSES.length)]; save(); } return { status: u.verified ? "verified" : u.selfie ? "pending" : u.verifyRejected ? "rejected" : "none", pose: u.pose }; };
const latestTransfer = u => Object.values(db.transfers).filter(x => x.uid === u.id).sort((a, b) => b.at - a.at)[0];
const tinfo = t => t ? { code: t.code, status: t.status, amount: t.amount, sender: t.sender || "", plan: t.plan || "once" } : null;
const isPremium = u => !!u.premium && (!u.premiumUntil || u.premiumUntil > Date.now());
const onlineStatus = u => { const d = Date.now() - (u.onlineAt || 0); return u.showActive === false ? null : d < 3 * 60000 ? "online" : d < 20 * 60000 ? "recently" : null; };
const isSuperTo = (o, u) => !!(o.supers && o.supers["u_" + u.id]);
function grantPlan(u, plan) {
  if (plan === "boost") u.boostUntil = Math.max(Date.now(), u.boostUntil || 0) + BOOST_MINS * 60000;
  else if (plan === "super") u.superLikes = (u.superLikes || 0) + SUPER_PACK;
  else if (plan === "monthly") { if (u.premium && !u.premiumUntil) return; u.premium = true; u.premiumUntil = Math.max(Date.now(), u.premiumUntil || 0) + 30 * 864e5; }
  else { u.premium = true; u.premiumUntil = 0; }
}
function notifyUser(o, kind, subject, text) {
  if (!o || o.notify === false || !o.emailVerified) return;
  const now = Date.now(); o.lastMail = o.lastMail || {};
  if (kind !== "super" && now - (o.onlineAt || 0) < 10 * 60000) return;
  if (now - (o.lastMail[kind] || 0) < 36e5) return;
  o.lastMail[kind] = now; save();
  sendMail(o.email, subject, text + "\n\nYou can turn these emails off on your profile page.");
}
const pubProfile = o => ({
  n: o.profile.n, a: o.profile.a, state: o.profile.state || "", c: o.profile.c, b: o.profile.b,
  cat: o.profile.cat, gender: o.profile.gender || "", tpl: o.profile.tpl, tags: o.profile.tags || [], prompts: o.profile.prompts || [],
  height: o.profile.height || null, edu: o.profile.edu || "", rel: o.profile.rel || "",
  smoke: o.profile.smoke || "", drink: o.profile.drink || "", goal: o.profile.goal || "",
  origin: o.profile.origin || "", tribe: o.profile.tribe || "", langs: o.profile.langs || [],
  verified: !!o.verified, online: onlineStatus(o),
  hue: parseInt(o.id.slice(0, 4), 16) % 360,
  imgs: (o.profile.imgs || []).map((x, i) => x ? "/api/img/" + o.id + "/" + i : null)
});
const view = (u, log) => log.map(x => ({
  f: x.from === u.id ? "me" : "them",
  t: x.t,
  replyTo: x.replyTo || null,
  warn: x.from !== u.id && x.warn ? x.warn : null,
  at: x.at || Date.now()
}));
const likedMe = u => !u.profile || !u.profile.gender ? [] : Object.values(db.users).filter(o => o.id !== u.id && !o.suspended && o.profile && o.profile.gender && o.profile.gender !== u.profile.gender && o.liked["u_" + u.id] && !u.swiped["u_" + u.id] && !u.blocked["u_" + u.id] && !(o.blocked || {})["u_" + u.id])
  .sort((x, y) => (isSuperTo(y, u) ? 1 : 0) - (isSuperTo(x, u) ? 1 : 0) || y.liked["u_" + u.id] - x.liked["u_" + u.id]);

const viewedMe = u => !u.profile || !u.profile.gender ? [] : Object.entries(u.views || {})
  .map(([vid, at]) => ({ o: db.users[vid], at }))
  .filter(x => x.o && !x.o.suspended && x.o.profile && x.o.profile.gender && x.o.profile.gender !== u.profile.gender && !u.blocked["u_" + x.o.id] && !(x.o.blocked || {})["u_" + u.id])
  .sort((a, b) => b.at - a.at);

function sync(u) {
  const chats = {}, people = {}, matches = [], matchedAt = {}, unread = {}, theirRead = {};
  for (let i = 0; i < u.matches.length; i++) {
    const pid = u.matches[i];
    const fallbackTs = (u.matchedAt && u.matchedAt[pid]) || (i + 1);
    if (pid.startsWith("u_")) {
      const o = db.users[pid.slice(2)]; if (!o || !o.profile || o.suspended) continue;
      const log = db.convos[[u.id, o.id].sort().join("|")] || [];
      matches.push(pid); matchedAt[pid] = fallbackTs; people[pid] = pubProfile(o); chats[pid] = view(u, log);
      unread[pid] = Math.max(0, log.filter(x => x.from !== u.id).length - ((u.readTheirs || {})[pid] || 0));
      theirRead[pid] = ((o.readTheirs || {})["u_" + u.id]) || 0;
    } else { matches.push(pid); matchedAt[pid] = fallbackTs; chats[pid] = u.chats[pid] || []; unread[pid] = 0; }
  }
  const lm = likedMe(u), vm = viewedMe(u);
  const superSenders = lm.filter(o => isSuperTo(o, u)).map(o => Object.assign({
    pid: "u_" + o.id,
    superAt: o.liked["u_" + u.id] || Date.now(),
    note: (o.likeNotes && o.likeNotes["u_" + u.id]) || null
  }, pubProfile(o)));
  return {
    matches, matchedAt, chats, people, unread, theirRead,
    swiped: Object.keys(u.swiped).filter(x => !x.startsWith("u_")),
    likes: lm.length, viewsCount: vm.length,
    superIn: superSenders.length, superSenders,
    premium: isPremium(u), transfer: tinfo(latestTransfer(u)), plans: PLANS,
    superLikes: u.superLikes || 0, boostUntil: u.boostUntil || 0, canUndo: !!u.undoSlot,
    refCode: u.refCode, refCount: u.refCount || 0
  };
}
const pub = u => Object.assign({
  email: u.email, emailVerified: u.emailVerified, verify: verifyInfo(u),
  profile: u.profile ? pubProfile(u) : null,
  limit: FREE_LIMIT, plans: PLANS,
  prefs: { notify: u.notify !== false, showActive: u.showActive !== false, incognito: !!u.incognito },
  bankOn: BANK_OK, bank: BANK_OK ? { name: BANK_NAME, account: BANK_ACCOUNT, accountName: BANK_ACCOUNT_NAME } : null
}, sync(u));

function readRaw(req, max) {
  return new Promise((ok, no) => { let s = ""; req.on("data", c => { s += c; if (s.length > max) { no(bad(413, "Too large")); req.destroy(); } }); req.on("end", () => ok(s)); req.on("error", no); });
}
function cleanProfile(b, old, uid) {
  const n = String(b.n || "").trim(), state = String(b.state || "").trim().slice(0, 30), c = String(b.c || "").trim(), a = parseInt(b.a, 10), tpl = +b.tpl;
  if (!n || n.length > 20) throw bad(400, "Enter your first name");
  if (!(a >= 18 && a <= 99)) throw bad(400, "NaijaMeet is for people aged 18 and over");
  if (!c || c.length > 40) throw bad(400, "Choose your city");
  if (!["match", "hook"].includes(b.cat)) throw bad(400, "Choose a category");
  if (![1, 2, 3].includes(tpl)) throw bad(400, "Choose a banner template");
  if (!["male", "female"].includes(b.gender)) throw bad(400, "Choose whether you are male or female");
  if (old && old.gender && old.gender !== b.gender) throw bad(400, "Gender can’t be changed once it’s set");

  const rawImgs = Array.isArray(b.imgs) ? b.imgs.slice(0, 3) : [];
  const imgs = [0, 1, 2].map(idx => {
    const x = rawImgs[idx];
    const prev = old && Array.isArray(old.imgs) ? old.imgs[idx] : null;
    if (typeof x === "string" && x === "/api/img/" + uid + "/" + idx && prev) return prev;
    if (typeof x === "string" && x.startsWith("data:image/jpeg;base64,")) {
      const saved = saveUpload(x, "p_" + uid + "_" + idx);
      if (saved && prev && prev !== saved) removeUpload(prev);
      return saved;
    }
    if (prev) removeUpload(prev);
    return null;
  });

  const ok = new Set([...PERSONALITY, ...(b.cat === "hook" ? INTENT : [])]);
  const tags = [...new Set(Array.isArray(b.tags) ? b.tags : [])].filter(x => ok.has(x)).slice(0, 5);
  const QS = ["My ideal weekend", "Best jollof debate", "My love language", "What I'm looking for", "Unpopular opinion", "My biggest green flag", "My biggest red flag", "Change my mind"];
  const prompts = (Array.isArray(b.prompts) ? b.prompts : []).slice(0, 3).filter(p => p && QS.includes(p.q) && typeof p.a === "string" && p.a.trim()).map(p => ({ q: p.q, a: p.a.trim().slice(0, 120) }));

  const hRaw = parseInt(b.height, 10);
  const height = (hRaw >= 120 && hRaw <= 230) ? hRaw : null;
  const edu = EDU_OPTS.includes(b.edu) ? b.edu : "";
  const rel = REL_OPTS.includes(b.rel) ? b.rel : "";
  const smoke = HABIT_OPTS.includes(b.smoke) ? b.smoke : "";
  const drink = HABIT_OPTS.includes(b.drink) ? b.drink : "";
  const goal = GOAL_OPTS.includes(b.goal) ? b.goal : "";
  const origin = String(b.origin || "").trim().slice(0, 35);
  const tribe = TRIBE_OPTS.includes(b.tribe) ? b.tribe : "";
  const langs = [...new Set(Array.isArray(b.langs) ? b.langs : [])].filter(x => LANG_OPTS.includes(x)).slice(0, 5);

  return { n, a, state, c, b: String(b.b || "").slice(0, 200), cat: b.cat, gender: b.gender, tpl, imgs, tags, prompts, height, edu, rel, smoke, drink, goal, origin, tribe, langs };
}

/* ---------- contact-detail & scam detection ---------- */
function localCheck(text) {
  const t = text.toLowerCase(), nums = { zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9 };
  // Strip common date formats (e.g. 12-05-1998, 2026-12-05, 12/05/98) and comma-grouped amounts (e.g. 1,200,000)
  const stripped = t
    .replace(/\b(?:\d{4}[-/.]\d{1,2}[-/.]\d{1,2}|\d{1,2}[-/.]\d{1,2}[-/.]\d{2,4})\b/g, " ")
    .replace(/\b\d{1,3}(?:,\d{3})+(?:\.\d+)?\b/g, " ");
  const d = stripped.replace(/\b(zero|one|two|three|four|five|six|seven|eight|nine)\b/g, w => nums[w]);
  if (/(?:\d[\s().,_*\-]*){9,}/.test(d)) return "it contains a phone number";
  if (/https?:\/\/|www\.|\b[a-z0-9-]+\.(com|ng|me|link|app|io|co|net|org|ly)\b/.test(t)) return "it contains a link";
  if (/[a-z0-9._%+-]+\s*(?:@|\(at\)|\[at\]|\sat\s)\s*[a-z0-9-]+(?:\.|\s*\(dot\)\s*|\s*\[dot\]\s*|\s+dot\s+)[a-z]{2,}/.test(t)) return "it contains an email address";
  if (/(^|[\s(])@[a-z0-9_.]{2,}/.test(t)) return "it contains a social media handle";
  const c = t.replace(/[^a-z0-9]/g, "");
  if (/whatsapp|telegram|instagram|snapchat|facebook|tiktok|wechat|discord|twitter/.test(c) || /\b(wa\.me|t\.me|ig|fb|insta)\b/.test(t)) return "it mentions a messaging app or social media account";
  return null;
}

function localScamCheck(text) {
  const t = text.toLowerCase();
  if (/\b(send\s*(me\s*)?(money|cash|funds|k|naira)|urgent\s*\d+k|t-?fare|transport\s*fare|drop\s*(your\s*)?(account|aza)|send\s*(your\s*)?(account|aza)|opay|palmpay|moniepoint|kuda|cashapp|zelle|venmo)\b/.test(t)) {
    return "it asks for money or bank transfer details";
  }
  if (/\b(send\s*(me\s*)?(airtime|data|card|recharge)|sub\s*my\s*(phone|line)|gift\s*card|steam\s*card|apple\s*card|razer\s*gold)\b/.test(t)) {
    return "it asks for airtime, data, or gift cards";
  }
  if (/\b(usdt|bitcoin|btc|crypto|forex|binary\s*option|investment\s*platform|double\s*your\s*money|mining\s*pool)\b/.test(t)) {
    return "it mentions crypto or investment schemes";
  }
  return null;
}

async function callGemini(bodyObj, totalTimeoutMs = 3000) {
  if (!GEMINI_API_KEY) return null;
  const deadline = Date.now() + totalTimeoutMs;
  const models = [...new Set([GEMINI_MODEL, "gemini-3.5-flash-lite", "gemini-3.1-flash-lite", "gemini-3.8-flash"])];
  for (const model of models) {
    const remaining = deadline - Date.now();
    if (remaining <= 150) break;
    try {
      const r = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(model) + ":generateContent",
        {
          method: "POST",
          signal: AbortSignal.timeout(remaining),
          headers: { "content-type": "application/json", "x-goog-api-key": GEMINI_API_KEY },
          body: JSON.stringify(bodyObj)
        }
      );
      if (r.ok) return r;
      if (r.status === 429 || r.status === 503) continue;
      console.error("Gemini API error:", model, r.status, await r.text());
      return null;
    } catch (err) {
      if (err.name === "TimeoutError" || err.name === "AbortError" || Date.now() >= deadline) break;
      console.error("Gemini fetch error:", model, err.message);
    }
  }
  return null;
}

async function aiCheck(text, chat) {
  if (!GEMINI_API_KEY) return null;
  try {
    const r = await callGemini({
      systemInstruction: {
        parts: [{
          text: "You moderate messages in a dating app chat. Block any message that shares, asks for, or tries to share contact details outside the app: phone numbers (any format, spelled out in words, with spaces or symbols, or split across words), email addresses, usernames or handles for any messaging or social platform, links, QR codes, or coded and obfuscated versions of these. Also block clear attempts to move the chat off the app. Allow normal conversation, dates, and money amounts. Reply ONLY as JSON: {\"block\": boolean, \"reason\": string}."
        }]
      },
      contents: [{ role: "user", parts: [{ text: JSON.stringify({ recent: chat.slice(-4).map(x => x.t || x.text || ""), message: text }) }] }],
      generationConfig: { temperature: 0.2, maxOutputTokens: 120 }
    }, 3000);
    if (!r || !r.ok) return null;
    const parts = (((await r.json()).candidates || [])[0] || {}).content;
    const m = ((parts && parts.parts) || []).map(p => p.text || "").join("").match(/\{[\s\S]*\}/);
    if (!m) return null;
    const j = JSON.parse(m[0]);
    return j.block === true ? String(j.reason || "it looks like it shares contact details").slice(0, 120) : null;
  } catch { return null; }
}

async function aiScamCheck(text, chat) {
  if (!GEMINI_API_KEY) return null;
  try {
    const r = await callGemini({
      systemInstruction: {
        parts: [{
          text: "You are a safety filter in a Nigerian dating app chat. Detect if the message asks for money, transport fare (\"tfare\"), urgent financial help, airtime/data, gift cards, bank account numbers, or promotes crypto/forex/investment schemes. Normal dating conversation about jobs, restaurants, or splitting a bill on a date is fine. Reply ONLY as JSON: {\"warn\": boolean, \"reason\": string}."
        }]
      },
      contents: [{ role: "user", parts: [{ text: JSON.stringify({ recent: chat.slice(-4).map(x => x.t || x.text || ""), message: text }) }] }],
      generationConfig: { temperature: 0.2, maxOutputTokens: 120 }
    }, 3000);
    if (!r || !r.ok) return null;
    const parts = (((await r.json()).candidates || [])[0] || {}).content;
    const m = ((parts && parts.parts) || []).map(p => p.text || "").join("").match(/\{[\s\S]*\}/);
    if (!m) return null;
    const j = JSON.parse(m[0]);
    return j.warn === true ? String(j.reason || "it may be requesting money or financial assistance").slice(0, 120) : null;
  } catch { return null; }
}

/* ---------- AI opener & date spot generators ---------- */
async function aiOpener(me, them) {
  const fallback = them.prompts && them.prompts.length
    ? `Hey ${them.n}! Saw your answer about "${them.prompts[0].q}" — ${them.prompts[0].a.slice(0, 40)}... tell me more!`
    : `Hey ${them.n}! How is ${them.c || "your week"} treating you so far?`;
  if (!GEMINI_API_KEY) return fallback;
  try {
    const promptData = {
      senderName: me.n,
      recipientName: them.n,
      recipientCity: them.c,
      recipientBio: them.b,
      recipientTags: them.tags,
      recipientPrompts: them.prompts
    };
    const r = await callGemini({
      systemInstruction: { parts: [{ text: "You write fun, respectful, natural first messages for a Nigerian dating app (NaijaMeet). Based on the recipient's profile JSON, write ONE short, engaging conversation starter (max 160 characters). Do not include phone numbers, social handles, or cheesy pickup lines. Output only the message text without quotes." }] },
      contents: [{ role: "user", parts: [{ text: JSON.stringify(promptData) }] }],
      generationConfig: { temperature: 0.85, maxOutputTokens: 200 }
    }, 3000);
    if (!r || !r.ok) return fallback;
    const parts = (((await r.json()).candidates || [])[0] || {}).content;
    const txt = ((parts && parts.parts) || []).map(p => p.text || "").join("").trim().replace(/^["']|["']$/g, "");
    return txt && txt.length <= 240 ? txt : fallback;
  } catch { return fallback; }
}

async function aiDateSpot(me, them) {
  const city = them.c || me.c || "town";
  const st = (them.state || me.state || "").toLowerCase();
  const localSpots = {
    "lagos": `How about coffee and small chops at Art Cafe in VI, or a relaxed evening stroll and drinks at Nike Art Gallery & Lekki Phase 1?`,
    "fct abuja": `Want to grab coffee at Salamander Cafe in Wuse 2 or take an evening walk around Jabi Lake Mall this weekend?`,
    "rivers": `How about grabbing brunch at The Promise or a chilled evening at Pleasure Park in Port Harcourt?`,
    "oyo": `Want to check out Cocoa Mall rooftop or grab suya and drinks around Bodija in Ibadan this weekend?`,
    "enugu": `How about coffee at Bush House Arena or a relaxed lunch around Independence Layout in Enugu?`
  };
  const fallback = localSpots[st] || `How about we grab coffee or lunch at a nice public spot in ${city} this weekend?`;
  if (!GEMINI_API_KEY) return fallback;
  try {
    const promptData = {
      myCity: me.c, myState: me.state,
      theirName: them.n, theirCity: them.c, theirState: them.state,
      sharedTags: (me.tags || []).filter(t => (them.tags || []).includes(t))
    };
    const r = await callGemini({
      systemInstruction: { parts: [{ text: "Suggest a realistic, safe, public first-date idea written as a casual chat message from the sender to their match on NaijaMeet (Nigeria). Reference real neighbourhoods or public hangout types in their city/state. Keep it under 190 characters, warm, and natural. Output only the message text without quotes." }] },
      contents: [{ role: "user", parts: [{ text: JSON.stringify(promptData) }] }],
      generationConfig: { temperature: 0.85, maxOutputTokens: 200 }
    }, 3000);
    if (!r || !r.ok) return fallback;
    const parts = (((await r.json()).candidates || [])[0] || {}).content;
    const txt = ((parts && parts.parts) || []).map(p => p.text || "").join("").trim().replace(/^["']|["']$/g, "");
    return txt && txt.length <= 240 ? txt : fallback;
  } catch { return fallback; }
}

/* ---------- PWA Manifest & Service Worker ---------- */
const ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="112" fill="#008751"/><rect x="170" width="172" height="512" fill="#ffffff"/><path d="M256 410s-145-88-182-176c-25-60 9-128 75-128 38 0 67 21 107 58 40-37 69-58 107-58 66 0 100 68 75 128-37 88-182 176-182 176z" fill="#E01E37" stroke="#0C2A1D" stroke-width="14"/></svg>`;
const MANIFEST = JSON.stringify({
  name: "NaijaMeet",
  short_name: "NaijaMeet",
  description: "Meet your person, the Naija way.",
  start_url: "/#discover",
  display: "standalone",
  background_color: "#F5FAF3",
  theme_color: "#008751",
  icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any maskable" }]
});
const SW_JS = `self.addEventListener("install",e=>self.skipWaiting());self.addEventListener("activate",e=>e.waitUntil(clients.claim()));self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||e.request.url.includes("/api/events"))return;e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});`;

/* ---------- server ---------- */
http.createServer(async (req, res) => {
  const url = new URL(req.url, BASE), p = url.pathname, post = req.method === "POST", ip = TRUST_PROXY && req.headers["x-forwarded-for"] ? String(req.headers["x-forwarded-for"]).split(",")[0].trim() : req.socket.remoteAddress;
  const send = (code, obj, extra) => { res.writeHead(code, Object.assign({ "content-type": "application/json", "cache-control": "no-store", "x-content-type-options": "nosniff" }, extra)); res.end(JSON.stringify(obj)); };
  const need = v => { const u = who(req); if (!u) throw bad(401, "Please log in"); if (!u.onlineAt || Date.now() - u.onlineAt > 30000) { u.onlineAt = Date.now(); u.lastSeenAt = Date.now(); save(); } if (v && REQUIRE_VERIFY && !u.emailVerified) throw bad(403, "verify"); return u; };
  const admin = () => {
    if (!ADMIN_KEY) throw bad(503, "Admin isn’t set up. Set ADMIN_KEY first.");
    if (safeEq(req.headers["x-admin-key"] || "", ADMIN_KEY)) return;
    throw bad(limited("a" + ip, 10, 9e5) ? 429 : 401, "Wrong admin key");
  };
  try {
    if (req.method === "GET" && p === "/manifest.json") { res.writeHead(200, { "content-type": "application/manifest+json" }); return res.end(MANIFEST); }
    if (req.method === "GET" && p === "/sw.js") { res.writeHead(200, { "content-type": "application/javascript" }); return res.end(SW_JS); }
    if (req.method === "GET" && p === "/icon.svg") { res.writeHead(200, { "content-type": "image/svg+xml", "cache-control": "public, max-age=86400" }); return res.end(ICON_SVG); }

    const pm = /^\/photos\/([a-z0-9-]+)\.jpg$/.exec(p);
    if (req.method === "GET" && pm) {
      const f = path.join(__dirname, "photos", pm[1] + ".jpg");
      if (!fs.existsSync(f)) { res.writeHead(404); return res.end(); }
      res.writeHead(200, { "content-type": "image/jpeg", "cache-control": "public, max-age=3600", "x-content-type-options": "nosniff" });
      return res.end(fs.readFileSync(f));
    }
    if (req.method === "GET" && STATIC[p]) {
      res.writeHead(200, { "content-type": STATIC[p][1], "x-content-type-options": "nosniff", "x-frame-options": "DENY" });
      return res.end(fs.readFileSync(path.join(__dirname, STATIC[p][0])));
    }
    const im = /^\/api\/img\/([0-9a-f-]{36})\/([0-2])$/.exec(p);
    if (req.method === "GET" && im) {
      need(); const o = db.users[im[1]], d = o && o.profile && o.profile.imgs && o.profile.imgs[+im[2]];
      const buf = readUpload(d);
      if (!buf) { res.writeHead(404); return res.end(); }
      res.writeHead(200, { "content-type": "image/jpeg", "cache-control": "private, max-age=300", "x-content-type-options": "nosniff" });
      return res.end(buf);
    }
    if (p === "/healthz") { res.writeHead(200); return res.end("ok"); }
    if (p === "/verify" && req.method === "GET") {
      const u = useToken(url.searchParams.get("t"), "verify"); if (u) { u.emailVerified = true; save(); }
      res.writeHead(302, { location: BASE + "/?verified=" + (u ? 1 : 0) + "#home" }); return res.end();
    }

    /* ---------- real-time Server-Sent Events stream ---------- */
    if (p === "/api/events" && req.method === "GET") {
      const u = need();
      res.writeHead(200, {
        "content-type": "text/event-stream",
        "cache-control": "no-cache",
        "connection": "keep-alive",
        "x-accel-buffering": "no"
      });
      res.write(": connected\n\n");
      let set = sseClients.get(u.id);
      if (!set) { set = new Set(); sseClients.set(u.id, set); }
      set.add(res);
      const hb = setInterval(() => { try { res.write(": ping\n\n"); } catch {} }, 20000);
      req.on("close", () => {
        clearInterval(hb);
        const s = sseClients.get(u.id);
        if (s) { s.delete(res); if (!s.size) sseClients.delete(u.id); }
      });
      return;
    }

    if (!p.startsWith("/api/")) throw bad(404, "Not found");
    const raw = post || req.method === "PUT" ? await readRaw(req, p === "/api/profile" || p === "/api/transfer/submit" || p === "/api/verify/selfie" ? 1.6e6 : 8e3) : "";
    let body = {}; try { body = raw ? JSON.parse(raw) : {}; } catch { throw bad(400, "Bad JSON"); }

    if (p === "/api/signup" && post) {
      if (limited("s" + ip, 10, 36e5)) throw bad(429, "Too many attempts. Try later.");
      const email = String(body.email || "").trim().toLowerCase(), pw = String(body.password || "");
      if (!/^\S+@\S+\.\S+$/.test(email) || email.length > 120) throw bad(400, "Enter a valid email");
      if (pw.length < 8 || pw.length > 100) throw bad(400, "Password must be at least 8 characters");
      if (body.adult !== true) throw bad(400, "Please confirm you are 18 or older");
      if (body.terms !== true) throw bad(400, "Please agree to the Terms and Privacy Policy");
      if (Object.values(db.users).some(x => x.email === email)) throw bad(409, "That email already has an account");
      const refRaw = String(body.ref || "").trim().toUpperCase();
      const referrer = refRaw ? Object.values(db.users).find(x => x.refCode === refRaw) : null;
      const id = crypto.randomUUID();
      db.users[id] = {
        id, email, pass: await hash(pw), premium: false, emailVerified: !REQUIRE_VERIFY, sv: 0,
        termsAt: Date.now(), profile: null, matches: [], matchedAt: {}, chats: {}, swiped: {}, liked: {}, likeNotes: {}, blocked: {},
        supers: {}, readTheirs: {}, views: {}, superLikes: 0, incognito: false,
        refCode: genRefCode(), referredBy: referrer ? referrer.id : null, refRewarded: false, refCount: 0,
        created: Date.now(), lastSeenAt: Date.now()
      };
      save(); if (REQUIRE_VERIFY) sendVerify(db.users[id]);
      return send(200, { user: pub(db.users[id]) }, { "set-cookie": cookie(db.users[id]) });
    }
    if (p === "/api/login" && post) {
      if (limited("l" + ip, 15, 9e5)) throw bad(429, "Too many attempts. Try again in a few minutes.");
      const email = String(body.email || "").trim().toLowerCase(), u = Object.values(db.users).find(x => x.email === email);
      if (!u || !(await checkPw(String(body.password || ""), u.pass))) throw bad(401, "Wrong email or password");
      if (u.suspended) throw bad(403, "This account has been suspended");
      u.lastSeenAt = Date.now(); save();
      return send(200, { user: pub(u) }, { "set-cookie": cookie(u) });
    }
    if (p === "/api/logout" && post) return send(200, { ok: true }, { "set-cookie": "nm=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0" });
    if (p === "/api/me") { const u = who(req); if (u) { u.lastSeenAt = Date.now(); save(); } return send(200, { user: u ? pub(u) : null }); }

    if (p === "/api/password" && post) {
      const u = need();
      const cur = String(body.current || ""), next = String(body.next || "");
      if (!(await checkPw(cur, u.pass))) throw bad(401, "Current password is wrong");
      if (next.length < 8 || next.length > 100) throw bad(400, "New password must be at least 8 characters");
      u.pass = await hash(next);
      u.sv = (u.sv || 0) + 1;
      save();
      return send(200, { ok: true }, { "set-cookie": cookie(u) });
    }

    if (p === "/api/profile" && req.method === "PUT") {
      const u = need();
      u.profile = cleanProfile(body, u.profile, u.id);
      if (u.referredBy && !u.refRewarded) {
        const refUser = db.users[u.referredBy];
        u.refRewarded = true;
        grantPlan(u, "boost");
        if (refUser && !refUser.suspended) {
          grantPlan(refUser, "boost");
          refUser.refCount = (refUser.refCount || 0) + 1;
        }
      }
      save();
      return send(200, { user: pub(u) });
    }

    if (p === "/api/feedback" && post) {
      if (limited("fb" + ip, 10, 36e5)) throw bad(429, "Too many messages sent. Try again later.");
      const u = who(req);
      const text = String(body.text || "").trim().slice(0, 1000);
      if (text.length < 3) throw bad(400, "Please describe what happened");
      const id = crypto.randomUUID();
      db.feedback[id] = {
        id, text, page: String(body.page || "").slice(0, 80),
        uid: u ? u.id : null, email: u ? u.email : String(body.email || "Guest").slice(0, 120),
        at: Date.now(), resolved: false
      };
      save();
      return send(200, { ok: true });
    }

    if (p === "/api/views" && req.method === "GET") {
      const u = need(true), list = viewedMe(u).slice(0, 50);
      if (!isPremium(u)) return send(200, { locked: true, items: list.map(x => ({ locked: true, at: x.at })) });
      return send(200, { items: list.map(x => Object.assign({ pid: "u_" + x.o.id, at: x.at, likedBack: !!u.liked["u_" + x.o.id] }, pubProfile(x.o))) });
    }

    if (p === "/api/view" && post) {
      const u = need(true), pid = String(body.pid || "");
      if (pid.startsWith("u_")) {
        const o = db.users[pid.slice(2)];
        if (o && o.id !== u.id && !o.suspended) {
          o.views = o.views || {};
          if (!o.views[u.id] || Date.now() - o.views[u.id] > 864e5) {
            o.views[u.id] = Date.now();
            save();
          }
        }
      }
      return send(200, { ok: true });
    }

    if (p === "/api/typing" && post) {
      const u = need(true), pid = String(body.pid || "");
      if (pid.startsWith("u_") && u.matches.includes(pid)) {
        pushEvent(pid.slice(2), "typing", { from: "u_" + u.id, typing: !!body.typing });
      }
      return send(200, { ok: true });
    }

    if (p === "/api/ai/opener" && post) {
      const u = need(true), pid = String(body.pid || "");
      if (!u.matches.includes(pid)) throw bad(403, "You haven’t matched with that person");
      if (limited("op" + u.id, 20, 36e5)) throw bad(429, "Too many suggestions right now. Try again shortly.");
      let them = null;
      if (pid.startsWith("u_")) {
        const o = db.users[pid.slice(2)];
        if (o && o.profile) them = pubProfile(o);
      } else {
        them = { n: pid, c: "", b: "", tags: [], prompts: [] };
      }
      if (!them) throw bad(404, "Member not found");
      const suggestion = await aiOpener(u.profile, them);
      return send(200, { suggestion });
    }

    if (p === "/api/ai/datespot" && post) {
      const u = need(true), pid = String(body.pid || "");
      if (!u.matches.includes(pid)) throw bad(403, "You haven’t matched with that person");
      if (limited("ds" + u.id, 20, 36e5)) throw bad(429, "Too many suggestions right now. Try again shortly.");
      let them = null;
      if (pid.startsWith("u_")) {
        const o = db.users[pid.slice(2)];
        if (o && o.profile) them = pubProfile(o);
      } else {
        them = { n: pid, c: u.profile.c || "", state: u.profile.state || "", tags: [] };
      }
      if (!them) throw bad(404, "Member not found");
      const suggestion = await aiDateSpot(u.profile, them);
      return send(200, { suggestion });
    }

    if (p === "/api/likes" && req.method === "GET") {
      const u = need(true), list = likedMe(u).slice(0, 50);
      if (!isPremium(u)) return send(200, { locked: true, items: list.map(o => ({ locked: true, super: isSuperTo(o, u) })) });
      return send(200, {
        items: list.map(o => Object.assign({
          pid: "u_" + o.id,
          super: isSuperTo(o, u),
          note: (o.likeNotes && o.likeNotes["u_" + u.id]) || null
        }, pubProfile(o)))
      });
    }
    if (p === "/api/sync") { const u = need(); return send(200, sync(u)); }
    if (p === "/api/discover" && req.method === "GET") {
      const u = need(true), cat = url.searchParams.get("cat");
      if (!u.profile || !u.profile.gender) throw bad(400, "Complete your profile first");
      if (!["match", "hook"].includes(cat)) throw bad(400, "Bad request");
      const minAge = +url.searchParams.get("minAge") || 18, maxAge = +url.searchParams.get("maxAge") || 99;
      const state = (url.searchParams.get("state") || "").trim().toLowerCase();
      const city = (url.searchParams.get("city") || "").trim().toLowerCase();
      const origin = (url.searchParams.get("origin") || "").trim().toLowerCase();
      const tribe = (url.searchParams.get("tribe") || "").trim().toLowerCase();
      const lang = (url.searchParams.get("lang") || "").trim().toLowerCase();
      const verifiedOnly = url.searchParams.get("verified") === "1";
      const now = Date.now();
      const items = Object.values(db.users).filter(o => o.id !== u.id && !o.suspended && o.profile && o.profile.gender && o.profile.gender !== u.profile.gender && o.profile.cat === cat
          && (!(o.incognito && isPremium(o)) || !!(o.liked && o.liked["u_" + u.id]))
          && !u.swiped["u_" + o.id] && !(o.blocked || {})["u_" + u.id] && !u.blocked["u_" + o.id]
          && o.profile.a >= minAge && o.profile.a <= maxAge
          && (!state || (o.profile.state || "").toLowerCase() === state)
          && (!city || (o.profile.c || "").toLowerCase().includes(city))
          && (!origin || (o.profile.origin || "").toLowerCase() === origin)
          && (!tribe || (o.profile.tribe || "").toLowerCase() === tribe)
          && (!lang || (o.profile.langs || []).some(l => l.toLowerCase() === lang))
          && (!verifiedOnly || !!o.verified))
        .sort((x, y) => (y.boostUntil > now ? 1 : 0) - (x.boostUntil > now ? 1 : 0) || y.created - x.created)
        .slice(0, 20).map(o => Object.assign({ pid: "u_" + o.id, boosted: o.boostUntil > now }, pubProfile(o)));
      return send(200, { items });
    }
    if (p === "/api/like" && post) {
      const u = need(true), pid = String(body.pid || ""), cat = body.cat;
      if (!["match", "hook"].includes(cat)) throw bad(400, "Bad request");
      if (!u.profile || !u.profile.gender) throw bad(400, "Complete your profile first");
      const isSuper = body.super === true && body.like === true;
      const comment = body.like === true ? String(body.comment || "").trim().slice(0, 200) : "";
      const promptQuote = body.like === true ? String(body.promptQuote || "").trim().slice(0, 200) : "";
      if (comment && !isPremium(u)) {
        const why = localCheck(comment);
        if (why) throw bad(422, "Comment not sent: " + why);
      }
      let match = false;
      if (NAMES.includes(pid)) {
        if (SAMPLE_GENDER[pid] === u.profile.gender || isSuper) throw bad(400, isSuper ? "Super Likes only work on real members" : "Bad request");
        u.swiped[pid] = 1; u.undoSlot = null;
        if (body.like === true && !u.matches.includes(pid) && (comment || Math.random() < 0.6)) {
          u.matches.push(pid);
          (u.matchedAt = u.matchedAt || {})[pid] = Date.now();
          u.chats[pid] = comment ? [
            { f: "me", t: comment, replyTo: promptQuote || undefined, at: Date.now() },
            { f: "them", t: REPLIES[Math.floor(Math.random() * REPLIES.length)], at: Date.now() + 500 }
          ] : [];
          match = true;
        }
      } else if (pid.startsWith("u_")) {
        const o = db.users[pid.slice(2)];
        if (!o || o.id === u.id || !o.profile || !o.profile.gender || o.profile.gender === u.profile.gender || o.blocked["u_" + u.id] || u.blocked[pid]) throw bad(400, "Bad request");
        if (isSuper && (u.superLikes || 0) < 1) throw bad(402, "You have no Super Likes left. Get more from Premium & extras.");
        u.swiped[pid] = 1; u.undoSlot = body.like === true ? null : pid;
        if (body.like === true) {
          if (isSuper) { u.superLikes--; (u.supers = u.supers || {})[pid] = 1; }
          u.liked[pid] = Date.now();
          if (comment) {
            (u.likeNotes = u.likeNotes || {})[pid] = { comment, promptQuote, at: Date.now() };
          }
          if (o.liked["u_" + u.id] && !u.matches.includes(pid)) {
            const now = Date.now();
            u.matches.push(pid); o.matches.push("u_" + u.id); match = true;
            (u.matchedAt = u.matchedAt || {})[pid] = now;
            (o.matchedAt = o.matchedAt || {})["u_" + u.id] = now;
            const key = [u.id, o.id].sort().join("|");
            const log = (db.convos[key] = db.convos[key] || []);
            const theirNote = o.likeNotes && o.likeNotes["u_" + u.id];
            if (theirNote && theirNote.comment) {
              log.push({ from: o.id, t: theirNote.comment, replyTo: theirNote.promptQuote || undefined, at: theirNote.at || now });
              delete o.likeNotes["u_" + u.id];
            }
            if (comment) {
              log.push({ from: u.id, t: comment, replyTo: promptQuote || undefined, at: now });
              if (u.likeNotes) delete u.likeNotes[pid];
            }
            pushEvent(o.id, "sync", { kind: "match", from: "u_" + u.id });
            notifyUser(o, "match", "It’s a match on NaijaMeet!", u.profile.n + " liked you back. Open NaijaMeet to say hello: " + BASE);
          } else {
            pushEvent(o.id, "sync", { kind: isSuper ? "super" : "like", from: "u_" + u.id });
            if (isSuper) notifyUser(o, "super", "Someone Super Liked you on NaijaMeet", u.profile.n + " Super Liked you! Open NaijaMeet to see their profile: " + BASE);
          }
        }
      } else throw bad(400, "Bad request");
      save(); return send(200, { match });
    }
    if (p === "/api/undo" && post) {
      const u = need(true), pid = u.undoSlot;
      if (!pid) throw bad(400, "Nothing to undo");
      delete u.swiped[pid]; u.undoSlot = null; save(); return send(200, { ok: true, pid });
    }
    if (p === "/api/read" && post) {
      const u = need(), pid = String(body.pid || "");
      if (pid.startsWith("u_") && u.matches.includes(pid) && db.users[pid.slice(2)]) {
        const log = db.convos[[u.id, pid.slice(2)].sort().join("|")] || [];
        const cnt = log.filter(x => x.from !== u.id).length;
        (u.readTheirs = u.readTheirs || {})[pid] = cnt;
        pushEvent(pid.slice(2), "read", { by: "u_" + u.id, count: cnt });
        save();
      }
      return send(200, { ok: true });
    }
    if (p === "/api/prefs" && post) {
      const u = need();
      if (typeof body.notify === "boolean") u.notify = body.notify;
      if (typeof body.showActive === "boolean") u.showActive = body.showActive;
      if (typeof body.incognito === "boolean") {
        if (body.incognito && !isPremium(u)) throw bad(402, "Incognito mode is a Premium feature");
        u.incognito = body.incognito;
      }
      save();
      return send(200, { prefs: { notify: u.notify !== false, showActive: u.showActive !== false, incognito: !!u.incognito } });
    }
    if (p === "/api/reset-seen" && post) {
      const u = need();
      const includeReal = body.includeReal === true;
      for (const k of Object.keys(u.swiped)) {
        if ((u.liked && u.liked[k]) || (u.matches && u.matches.includes(k))) continue;
        if (!k.startsWith("u_") || includeReal) delete u.swiped[k];
      }
      if (includeReal) u.undoSlot = null;
      save();
      return send(200, { ok: true });
    }
    if (p === "/api/skipped" && req.method === "GET") {
      const u = need(true);
      if (!u.profile || !u.profile.gender) throw bad(400, "Complete your profile first");
      const now = Date.now();
      const items = Object.keys(u.swiped || {})
        .filter(k => k.startsWith("u_") && !u.liked[k] && !u.matches.includes(k))
        .map(k => ({ pid: k, o: db.users[k.slice(2)] }))
        .filter(x => x.o && !x.o.suspended && x.o.profile && x.o.profile.gender
          && x.o.profile.gender !== u.profile.gender
          && !(u.blocked || {})[x.pid]
          && !((x.o.blocked || {})["u_" + u.id]))
        .map(x => Object.assign({ pid: x.pid, boosted: (x.o.boostUntil || 0) > now }, pubProfile(x.o)));
      return send(200, { items });
    }
    if (p === "/api/block" && post) {
      const u = need(), pid = String(body.pid || "");
      u.matches = u.matches.filter(x => x !== pid);
      if (u.matchedAt) delete u.matchedAt[pid];
      u.swiped[pid] = 1;
      if (pid.startsWith("u_")) {
        u.blocked[pid] = 1;
        const o = db.users[pid.slice(2)];
        if (o) {
          o.matches = o.matches.filter(x => x !== "u_" + u.id);
          if (o.matchedAt) delete o.matchedAt["u_" + u.id];
        }
      }
      save(); return send(200, { ok: true });
    }
    const m = /^\/api\/chat\/([^/]+)$/.exec(p);
    if (m && post) {
      const u = need(true), pid = decodeURIComponent(m[1]);
      if (!u.matches.includes(pid)) throw bad(403, "You haven’t matched with that person");
      const text = String(body.text || "").trim().slice(0, 300); if (!text) throw bad(400, "Write a message first");
      const replyTo = String(body.replyTo || "").trim().slice(0, 300);
      const real = pid.startsWith("u_"), o = real ? db.users[pid.slice(2)] : null;
      if (real && !o) throw bad(404, "That member is no longer available");
      const key = real ? [u.id, o.id].sort().join("|") : "";
      const log = real ? (db.convos[key] = db.convos[key] || []) : (u.chats[pid] = u.chats[pid] || []);
      const mine = () => log.filter(x => real ? x.from === u.id : x.f === "me").length;

      let scamWhy = null;
      if (!isPremium(u)) {
        if (mine() >= FREE_LIMIT) throw bad(402, "limit");
        const why = localCheck(text) || await aiCheck(text, log);
        if (why) return send(422, { error: "contact", reason: why });
        if (mine() >= FREE_LIMIT) throw bad(402, "limit");
      }
      if (real) {
        scamWhy = localScamCheck(text) || await aiScamCheck(text, log);
      }

      const at = Date.now();
      if (real) {
        log.push({ from: u.id, t: text, replyTo: replyTo || undefined, warn: scamWhy || undefined, at });
        pushEvent(o.id, "sync", { kind: "msg", from: "u_" + u.id });
        notifyUser(o, "msg", "New message on NaijaMeet", u.profile.n + " sent you a message. Open NaijaMeet to reply: " + BASE);
      } else {
        log.push({ f: "me", t: text, replyTo: replyTo || undefined, at }, { f: "them", t: REPLIES[Math.floor(Math.random() * REPLIES.length)], at: Date.now() });
      }
      save();
      return send(200, { chat: real ? view(u, log) : log, sample: !real });
    }
    if (p === "/api/transfer/start" && post) {
      const u = need(), plan = PLANS[body.plan] ? body.plan : "once";
      if ((plan === "once" || plan === "monthly") && u.premium && !u.premiumUntil) throw bad(400, "You already have Premium for life");
      if (!BANK_OK) throw bad(503, "Bank transfer isn’t set up yet");
      let t = latestTransfer(u);
      if (t && t.status === "awaiting" && t.plan !== plan) t.status = "cancelled";
      if (!t || !["awaiting", "submitted"].includes(t.status) || t.plan !== plan) {
        let code; do { code = "NM-" + Array.from(crypto.randomBytes(6), b => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[b % 32]).join(""); } while (Object.values(db.transfers).some(x => x.code === code));
        const id = crypto.randomUUID(); t = db.transfers[id] = { id, uid: u.id, code, plan, amount: PLANS[plan].price, status: "awaiting", at: Date.now() }; save();
      }
      return send(200, { transfer: tinfo(t) });
    }
    if (p === "/api/transfer/submit" && post) {
      const u = need(), t = latestTransfer(u);
      if (!t || t.status !== "awaiting") throw bad(400, "Start a transfer first");
      const sender = String(body.sender || "").trim().slice(0, 60); if (sender.length < 2) throw bad(400, "Enter the name on the account you sent from");
      t.sender = sender;
      t.proof = typeof body.proof === "string" ? saveUpload(body.proof, "t_" + t.id) : null;
      t.status = "submitted"; t.submittedAt = Date.now(); save();
      return send(200, { transfer: tinfo(t) });
    }
    if (p === "/api/resend-verify" && post) {
      const u = need(); if (u.emailVerified) return send(200, { ok: true });
      if (limited("rv" + u.id, 3, 36e5)) throw bad(429, "Too many emails. Try again later.");
      await sendVerify(u); return send(200, { ok: true });
    }
    if (p === "/api/forgot" && post) {
      if (limited("f" + ip, 5, 36e5)) throw bad(429, "Too many attempts. Try again later.");
      const email = String(body.email || "").trim().toLowerCase(), u = Object.values(db.users).find(x => x.email === email);
      if (u) await sendMail(u.email, "Reset your NaijaMeet password", "Reset your password: " + BASE + "/#reset/" + makeToken(u.id, "reset", 36e5) + "\n\nThis link works for 1 hour. If you didn’t ask for it, ignore this email.");
      return send(200, { ok: true });
    }
    if (p === "/api/reset" && post) {
      if (limited("r" + ip, 10, 36e5)) throw bad(429, "Too many attempts. Try again later.");
      const pw = String(body.password || ""); if (pw.length < 8 || pw.length > 100) throw bad(400, "Password must be at least 8 characters");
      const u = useToken(body.token, "reset"); if (!u) throw bad(400, "This reset link has expired. Ask for a new one.");
      u.pass = await hash(pw); u.sv = (u.sv || 0) + 1; save();
      return send(200, { ok: true });
    }
    if (p === "/api/account/delete" && post) {
      const u = need(); if (!(await checkPw(String(body.password || ""), u.pass))) throw bad(401, "Wrong password");
      deleteUser(u.id); return send(200, { ok: true }, { "set-cookie": "nm=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0" });
    }
    if (p === "/api/report" && post) {
      const u = need(true), pid = String(body.pid || ""), o = pid.startsWith("u_") ? db.users[pid.slice(2)] : null;
      if (!o || o.id === u.id) throw bad(400, "Bad request");
      if (!REPORT_REASONS.includes(body.reason)) throw bad(400, "Choose a reason");
      if (limited("rp" + u.id, 10, 864e5)) throw bad(429, "Too many reports today");
      const key = [u.id, o.id].sort().join("|"), ctx = (db.convos[key] || []).slice(-10).map(x => ({ who: x.from === u.id ? "reporter" : "reported", t: x.t }));
      const id = crypto.randomUUID();
      db.reports[id] = { id, by: u.id, target: o.id, reason: body.reason, details: String(body.details || "").slice(0, 300), context: ctx, at: Date.now(), status: "open" };
      u.blocked[pid] = 1; u.swiped[pid] = 1; u.matches = u.matches.filter(x => x !== pid); o.matches = o.matches.filter(x => x !== "u_" + u.id);
      if (u.matchedAt) delete u.matchedAt[pid];
      if (o.matchedAt) delete o.matchedAt["u_" + u.id];
      save(); return send(200, { ok: true });
    }
    if (p === "/api/verify/selfie" && post) {
      const u = need(); if (!u.profile) throw bad(400, "Create your profile first");
      if (u.verified) throw bad(400, "You’re already verified");
      const saved = saveUpload(body.photo, "s_" + u.id);
      if (!saved) throw bad(400, "Send a clear selfie");
      if (u.selfie && u.selfie.photo) removeUpload(u.selfie.photo);
      u.selfie = { photo: saved, at: Date.now() }; u.verifyRejected = false; save(); return send(200, { user: pub(u) });
    }

    /* ---------- admin endpoints ---------- */
    if (p === "/api/admin/stats" && req.method === "GET") {
      admin();
      const users = Object.values(db.users);
      const now = Date.now(), day = 864e5;
      const eligibleRetention = users.filter(u => now - u.created >= day);
      const retainedDay1 = eligibleRetention.filter(u => (u.lastSeenAt || u.onlineAt || u.created) - u.created >= day);
      const approvedTransfers = Object.values(db.transfers).filter(t => t.status === "approved");
      const totalRevenue = approvedTransfers.reduce((sum, t) => sum + (+t.amount || 0), 0);
      const totalMatches = Math.floor(users.reduce((sum, u) => sum + (u.matches || []).filter(m => m.startsWith("u_")).length, 0) / 2);
      const totalMessages = Object.values(db.convos).reduce((sum, log) => sum + log.length, 0);
      return send(200, {
        totalUsers: users.length,
        verifiedEmails: users.filter(u => u.emailVerified).length,
        withProfile: users.filter(u => !!u.profile).length,
        verifiedPhotos: users.filter(u => !!u.verified).length,
        premiumUsers: users.filter(u => isPremium(u)).length,
        totalMatches,
        totalMessages,
        totalRevenue,
        approvedCount: approvedTransfers.length,
        retentionEligible: eligibleRetention.length,
        retentionKept: retainedDay1.length
      });
    }

    if (p === "/api/admin/feedback" && req.method === "GET") {
      admin();
      const items = Object.values(db.feedback).sort((a, b) => (a.resolved ? 1 : 0) - (b.resolved ? 1 : 0) || b.at - a.at);
      return send(200, { items });
    }
    const fbm = /^\/api\/admin\/feedback\/([\w-]+)$/.exec(p);
    if (fbm && post) {
      admin();
      const f = db.feedback[fbm[1]]; if (!f) throw bad(404, "Not found");
      if (body.action === "resolve") f.resolved = !f.resolved;
      else if (body.action === "delete") delete db.feedback[fbm[1]];
      else throw bad(400, "Bad action");
      save(); return send(200, { ok: true });
    }

    if (p === "/api/admin/reports" && req.method === "GET") {
      admin(); const cnt = {}; for (const r of Object.values(db.reports)) cnt[r.target] = (cnt[r.target] || 0) + 1;
      return send(200, { items: Object.values(db.reports).filter(r => r.status === "open").sort((a, b) => a.at - b.at).map(r => { const t = db.users[r.target], by = db.users[r.by];
        return { id: r.id, reason: r.reason, details: r.details, context: r.context, at: r.at, total: cnt[r.target] || 1, by: by ? by.email : "(deleted)",
          target: t ? { id: t.id, email: t.email, name: t.profile && t.profile.n, suspended: !!t.suspended } : null }; }) });
    }
    const rm = /^\/api\/admin\/reports\/([\w-]+)$/.exec(p);
    if (rm && post) {
      admin(); const r = db.reports[rm[1]]; if (!r) throw bad(404, "Not found");
      if (body.action === "suspend" && db.users[r.target]) db.users[r.target].suspended = true;
      else if (body.action === "delete") deleteUser(r.target);
      else if (body.action !== "dismiss") throw bad(400, "Bad action");
      r.status = "closed"; save(); return send(200, { ok: true });
    }
    if (p === "/api/admin/selfies" && req.method === "GET") {
      admin(); return send(200, { items: Object.values(db.users).filter(u => u.selfie && !u.verified).sort((a, b) => a.selfie.at - b.selfie.at)
        .map(u => ({ id: u.id, email: u.email, name: u.profile && u.profile.n, pose: u.pose, selfie: uploadToDataUrl(u.selfie.photo), photos: ((u.profile && u.profile.imgs) || []).map(uploadToDataUrl).filter(Boolean) })) });
    }
    const sm = /^\/api\/admin\/selfies\/([\w-]+)$/.exec(p);
    if (sm && post) {
      admin(); const u = db.users[sm[1]]; if (!u || !u.selfie) throw bad(404, "Not found");
      if (body.action === "approve") u.verified = true; else if (body.action === "reject") u.verifyRejected = true; else throw bad(400, "Bad action");
      removeUpload(u.selfie.photo);
      delete u.selfie; save(); return send(200, { ok: true });
    }
    if (p === "/api/admin/users" && req.method === "GET") {
      admin(); const q = (url.searchParams.get("q") || "").toLowerCase(), rep = {}; for (const r of Object.values(db.reports)) rep[r.target] = (rep[r.target] || 0) + 1;
      const items = Object.values(db.users).filter(u => !q || u.email.includes(q) || ((u.profile && u.profile.n) || "").toLowerCase().includes(q)).sort((a, b) => b.created - a.created).slice(0, 100)
        .map(u => ({ id: u.id, email: u.email, name: u.profile && u.profile.n, cat: u.profile && u.profile.cat, premium: isPremium(u), verified: !!u.verified, emailVerified: !!u.emailVerified, suspended: !!u.suspended, reports: rep[u.id] || 0, created: u.created }));
      return send(200, { items, total: Object.keys(db.users).length });
    }
    const um = /^\/api\/admin\/users\/([\w-]+)$/.exec(p);
    if (um && post) {
      admin(); const u = db.users[um[1]]; if (!u) throw bad(404, "Not found"); const a = body.action;
      if (a === "suspend") u.suspended = true; else if (a === "unsuspend") u.suspended = false; else if (a === "delete") deleteUser(u.id);
      else if (a === "grant") { u.premium = true; u.premiumUntil = 0; } else if (a === "revoke") { u.premium = false; u.premiumUntil = 0; } else throw bad(400, "Bad action");
      save(); return send(200, { ok: true });
    }
    if (p === "/api/admin/transfers" && req.method === "GET") {
      admin();
      const items = Object.values(db.transfers).filter(t => ["submitted", "awaiting"].includes(t.status))
        .sort((a, b) => (a.status === "submitted" ? 0 : 1) - (b.status === "submitted" ? 0 : 1) || a.at - b.at)
        .map(t => ({ id: t.id, email: db.users[t.uid] && db.users[t.uid].email, code: t.code, amount: t.amount, plan: t.plan || "once", planLabel: (PLANS[t.plan || "once"] || {}).label, sender: t.sender || "", proof: uploadToDataUrl(t.proof), status: t.status, at: t.at }));
      return send(200, { items });
    }
    const am = /^\/api\/admin\/transfers\/([\w-]+)$/.exec(p);
    if (am && post) {
      admin(); const t = db.transfers[am[1]]; if (!t) throw bad(404, "Not found");
      if (body.action === "approve") { t.status = "approved"; if (db.users[t.uid]) grantPlan(db.users[t.uid], t.plan || "once"); }
      else if (body.action === "reject") { if (t.status === "approved") throw bad(400, "Already approved"); t.status = "rejected"; }
      else throw bad(400, "Bad action");
      t.decidedAt = Date.now(); save(); return send(200, { ok: true });
    }
    throw bad(404, "Not found");
  } catch (e) {
    if (!e.status) console.error(e);
    send(e.status || 500, { error: e.status ? e.message : "Server error" });
  }
}).listen(PORT, () => console.log("NaijaMeet running at " + BASE + (BANK_OK ? "" : "  (bank details not set: transfer off)") + (ADMIN_KEY ? "" : "  (no ADMIN_KEY: /admin off)")));
// Only listen locally; Vercel handles the server in production
if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`Server running on ${PORT}`));
}

module.exports = app;