// Austin4all: multilingual navigator for City of Austin resources.
// No npm dependencies. Run: node server.js  (Node 18+)
//
// Tavily: uses TAVILY_API_KEY if set, otherwise the signed-in `tvly` CLI.
// Translation: uses ANTHROPIC_API_KEY if set (full AI mode). Without it the app
// still works using pre-translated program cards and keyword matching.

import http from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3000);
const ANTHROPIC_KEY = process.env.ANTHROPIC_API_KEY;
const TAVILY_KEY = process.env.TAVILY_API_KEY;
const MODEL = process.env.CLAUDE_MODEL || 'claude-opus-5-5';

// Search trusted sources first: City, County, State, Federal and vetted nonprofits.
// If they return too little, fall back to the open web and label those results.
const TRUSTED_DOMAINS = [
  // City of Austin and regional
  'austintexas.gov', 'austinenergy.com', 'capmetro.org',
  // Travis County
  'traviscountytx.gov', 'centralhealth.net', 'apply4map.com',
  // State of Texas
  'hhs.texas.gov', 'yourtexasbenefits.com', 'twc.texas.gov', 'texaslifeline.org', 'texaslawhelp.org',
  // Federal
  'benefits.gov', 'usa.gov', 'healthcare.gov', 'uscis.gov', 'lifelinesupport.org',
  // Nonprofits
  'unitedwayaustin.org', 'centraltexasfoodbank.org', 'trla.org', 'communitycaretx.org',
  'immigrationlawhelp.org', 'americangateways.org', 'wfscapitalarea.com', 'austincc.edu', 'findhelp.org',
];
const isTrusted = (url) => {
  try { const h = new URL(url).hostname; return TRUSTED_DOMAINS.some((d) => h === d || h.endsWith('.' + d)); }
  catch { return false; }
};

const LANG_NAMES = { en: 'English', es: 'Spanish', vi: 'Vietnamese', zh: 'Simplified Chinese', ar: 'Arabic' };

// Keyword fallback when no AI key is set. Covers the 5 launch languages.
const TOPIC_KEYWORDS = {
  utilities: ['electric', 'electricity', 'utility', 'utilities', 'water bill', 'power', 'bill', 'luz', 'electricidad', 'agua', 'factura', 'recibo', 'điện', 'nước', 'hóa đơn', '电', '水费', '账单', 'كهرباء', 'فاتورة', 'ماء'],
  food: ['food', 'hungry', 'groceries', 'snap', 'pantry', 'eat', 'comida', 'alimentos', 'hambre', 'despensa', 'thức ăn', 'đồ ăn', 'thực phẩm', 'đói', '食物', '食品', '吃', '饿', 'طعام', 'أكل', 'غذاء', 'جوع'],
  health: ['doctor', 'sick', 'health', 'medicine', 'dental', 'dentist', 'clinic', 'insurance', 'médico', 'salud', 'medicina', 'dentista', 'enfermo', 'clínica', 'bác sĩ', 'bệnh', 'thuốc', 'sức khỏe', 'nha', '医生', '看病', '药', '医疗', '牙', 'طبيب', 'مريض', 'دواء', 'صحة', 'أسنان'],
  housing: ['rent', 'evict', 'eviction', 'landlord', 'housing', 'apartment', 'renta', 'alquiler', 'desalojo', 'dueño', 'vivienda', 'tiền nhà', 'thuê nhà', 'đuổi', 'chủ nhà', '房租', '驱逐', '房东', '住房', 'إيجار', 'إخلاء', 'المالك', 'سكن'],
  transit: ['bus', 'fare', 'transit', 'ride', 'autobús', 'camión', 'pasaje', 'xe buýt', 'vé xe', '公交', '公车', '车费', 'حافلة', 'أجرة', 'مواصلات'],
  family: ['wic', 'pregnant', 'baby', 'infant', 'embarazada', 'bebé', 'mang thai', 'em bé', '怀孕', '婴儿', 'حامل', 'رضيع'],
  legal: ['lawyer', 'legal', 'immigration', 'asylum', 'visa', 'green card', 'court', 'abogado', 'inmigración', 'asilo', 'corte', 'luật sư', 'di trú', 'tị nạn', 'pháp lý', '律师', '移民', '庇护', '法律', 'محامي', 'هجرة', 'لجوء', 'قانوني', 'محكمة'],
  english: ['english class', 'learn english', 'esl', 'clases de inglés', 'aprender inglés', 'học tiếng anh', 'lớp tiếng anh', '英语课', '学英语', 'تعلم الإنجليزية', 'دروس الإنجليزية', 'دروس اللغة'],
  jobs: ['job', 'work', 'employment', 'training', 'trabajo', 'empleo', 'việc làm', 'tìm việc', '工作', '找工作', '就业', 'عمل', 'وظيفة', 'تدريب'],
  phone: ['phone', 'internet', 'wifi', 'cell', 'teléfono', 'celular', 'điện thoại', 'mạng', '手机', '电话', '网络', 'هاتف', 'إنترنت', 'جوال'],
};
// Extra cards to show alongside a topic's own programs.
const ALSO_SHOW = { utilities: ['county-help'], housing: ['lawhelp'] };
const TOPIC_QUERIES = {
  utilities: 'Austin Energy Customer Assistance Program utility bill help',
  food: 'Austin free food pantry SNAP application help',
  health: 'Central Health MAP uninsured low cost health care Travis County',
  housing: 'Austin eviction help tenant rights legal aid',
  transit: 'CapMetro reduced fare low income',
  family: 'City of Austin WIC apply',
  legal: 'free immigration legal help low income Austin TX',
  english: 'free English ESL classes adults Austin TX',
  jobs: 'free job search help training Austin TX Workforce Solutions',
  phone: 'Texas Lifeline phone internet discount low income apply',
  general: 'free help for low income residents Austin Travis County',
};

const programs = JSON.parse(await readFile(path.join(ROOT, 'data/programs.json'), 'utf8'));

function detectTopic(text) {
  const t = text.toLowerCase();
  let best = 'general', bestScore = 0;
  // Longer matches win, so "điện thoại" (phone) beats "điện" (electric).
  for (const [topic, words] of Object.entries(TOPIC_KEYWORDS)) {
    const score = words.filter((w) => t.includes(w)).reduce((n, w) => n + w.length, 0);
    if (score > bestScore) { best = topic; bestScore = score; }
  }
  return best;
}

function cardsFor(topic, lang) {
  const extra = ALSO_SHOW[topic] || [];
  const list = programs.programs.filter((p) => p.topic === topic || extra.includes(p.id));
  const chosen = list.length ? list : programs.programs.filter((p) => p.topic === 'general');
  return chosen.map((p) => ({ id: p.id, url: p.url, phone: p.phone, provider: p.provider, ...(p.text[lang] || p.text.en) }));
}

// ---------- Tavily ----------
// Trusted sites first; top up from the open web if fewer than 3 results.
async function tavilySearch(query) {
  const trusted = (await tavilyRaw(query, TRUSTED_DOMAINS)).map((r) => ({ ...r, trusted: true }));
  if (trusted.length >= 3) return trusted;
  const open = await tavilyRaw(`${query} Austin Texas`, null).catch(() => []);
  const seen = new Set(trusted.map((r) => r.url));
  return [...trusted, ...open.filter((r) => !seen.has(r.url)).map((r) => ({ ...r, trusted: isTrusted(r.url) }))];
}

async function tavilyRaw(query, domains) {
  if (TAVILY_KEY) {
    const r = await fetch('https://api.tavily.com/search', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${TAVILY_KEY}` },
      body: JSON.stringify({ query, ...(domains ? { include_domains: domains } : {}), max_results: 5, search_depth: 'basic' }),
    });
    if (!r.ok) throw new Error(`Tavily search ${r.status}`);
    return (await r.json()).results || [];
  }
  const args = ['search', '--json', '--depth', 'basic', '--max-results', '5'];
  if (domains) args.push('--include-domains', domains.join(','));
  const out = await runCli([...args, query]);
  const data = JSON.parse(out);
  const first = Array.isArray(data) ? data[0] : data;
  if (first?.error) throw new Error(first.error);
  return first?.results || [];
}

async function tavilyExtract(url) {
  if (TAVILY_KEY) {
    const r = await fetch('https://api.tavily.com/extract', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${TAVILY_KEY}` },
      body: JSON.stringify({ urls: [url] }),
    });
    if (!r.ok) throw new Error(`Tavily extract ${r.status}`);
    return (await r.json()).results?.[0]?.raw_content || '';
  }
  const data = JSON.parse(await runCli(['extract', '--json', url]));
  return data.results?.[0]?.raw_content || '';
}

function runCli(args) {
  return new Promise((resolve, reject) => {
    execFile('tvly', args, { maxBuffer: 20 * 1024 * 1024, timeout: 60000 }, (err, stdout, stderr) => {
      if (err) reject(new Error(`tvly failed: ${stderr || err.message}`));
      else resolve(stdout);
    });
  });
}

// ---------- Claude (optional) ----------
async function claude(system, user, maxTokens = 1200) {
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-api-key': ANTHROPIC_KEY, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({ model: MODEL, max_tokens: maxTokens, system, messages: [{ role: 'user', content: user }] }),
  });
  if (!r.ok) throw new Error(`Claude ${r.status}: ${await r.text()}`);
  const data = await r.json();
  return data.content.map((c) => c.text || '').join('');
}

function parseJson(text) {
  const m = text.match(/\{[\s\S]*\}/);
  return m ? JSON.parse(m[0]) : null;
}

async function understand(message) {
  const sys = 'You route messages for a help line for low-income Austin, Texas residents. Reply with JSON only.';
  const user = `Message: """${message}"""
Return {"lang": ISO 639-1 code of the message language, "english_query": a short web search query in English about the need, focused on Austin TX, "topic": one of ${Object.keys(TOPIC_QUERIES).join(', ')}}`;
  return parseJson(await claude(sys, user, 300));
}

async function compose(message, lang, cards, results) {
  const langName = LANG_NAMES[lang] || lang;
  const sys = `You help low-income Austin residents with limited English find help from the City, Travis County, the State, federal programs and nonprofits.
Write in ${langName} at a 5th-grade reading level. Be warm and brief (under 120 words).
Use ONLY facts from the provided program cards and search results. Prefer results marked trusted; if you use an untrusted one, say it is a community source to double-check. Never invent phone numbers, prices or rules.
Keep program names, phone numbers and website names exactly as given so the person can say them on the phone.
Say "you may qualify", never promise approval. Do not ask about immigration status.
End with one line telling them which number to call and the exact English words to say to get an interpreter, e.g. "${langName}, interpreter please".`;
  const user = `Resident wrote: """${message}"""

Program cards (verified ${programs.lastVerified}):
${JSON.stringify(cards, null, 1)}

Live results via Tavily:
${results.map((r, i) => `[${i + 1}] ${r.trusted ? '(trusted)' : '(community, verify)'} ${r.title} (${r.url})\n${(r.content || '').slice(0, 600)}`).join('\n\n')}`;
  return claude(sys, user, 700);
}

// ---------- Handlers ----------
async function handleChat(body) {
  const message = String(body.message || '').slice(0, 1000);
  let lang = LANG_NAMES[body.lang] ? body.lang : 'en';
  let topic, query, reply = null, mode = ANTHROPIC_KEY ? 'ai' : 'basic';

  if (ANTHROPIC_KEY) {
    try {
      const u = await understand(message);
      if (u) { lang = u.lang || lang; topic = u.topic; query = u.english_query; }
    } catch (e) { console.error(e.message); mode = 'basic'; }
  }
  topic = TOPIC_QUERIES[topic] ? topic : detectTopic(message);
  query = query || TOPIC_QUERIES[topic];

  const cardLang = programs.programs[0].text[lang] ? lang : 'en';
  const cards = cardsFor(topic, cardLang);

  let results = [];
  try { results = await tavilySearch(query); } catch (e) { console.error(e.message); }

  if (mode === 'ai') {
    try { reply = await compose(message, lang, cards, results); } catch (e) { console.error(e.message); mode = 'basic'; }
  }

  return {
    mode, lang, topic, query, reply, cards,
    sources: results.slice(0, 5).map((r) => ({ title: r.title, url: r.url, trusted: r.trusted })),
  };
}

// Freshness monitor: re-extract each program's source page with Tavily and
// compare a hash against the last snapshot.
async function handleFreshness() {
  const snapPath = path.join(ROOT, 'data/snapshots.json');
  let snaps = {};
  try { snaps = JSON.parse(await readFile(snapPath, 'utf8')); } catch {}
  const urls = [...new Set(programs.programs.map((p) => p.sourceUrl))];
  const checks = await Promise.all(urls.map(async (url) => {
    try {
      const text = await tavilyExtract(url);
      const hash = createHash('sha256').update(text).digest('hex').slice(0, 16);
      const prev = snaps[url];
      const status = !prev ? 'baseline' : prev.hash === hash ? 'unchanged' : 'changed';
      snaps[url] = { hash, checkedAt: new Date().toISOString(), preview: text.slice(0, 200) };
      return { url, status, chars: text.length };
    } catch (e) {
      return { url, status: 'error', error: e.message.slice(0, 200) };
    }
  }));
  await writeFile(snapPath, JSON.stringify(snaps, null, 2));
  return { checkedAt: new Date().toISOString(), checks };
}

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };

const server = http.createServer(async (req, res) => {
  try {
    if (req.method === 'POST' && req.url === '/api/chat') {
      let raw = '';
      for await (const chunk of req) raw += chunk;
      return send(res, 200, await handleChat(JSON.parse(raw || '{}')));
    }
    if (req.method === 'POST' && req.url === '/api/freshness') return send(res, 200, await handleFreshness());
    if (req.url === '/api/programs') return send(res, 200, programs);
    if (req.url === '/api/status') return send(res, 200, { ai: !!ANTHROPIC_KEY, tavily: TAVILY_KEY ? 'api' : 'cli' });

    const file = req.url === '/' ? 'index.html' : req.url.split('?')[0].replace(/^\/+/, '');
    const full = path.join(ROOT, 'public', path.normalize(file));
    if (!full.startsWith(path.join(ROOT, 'public'))) return send(res, 403, { error: 'forbidden' });
    const data = await readFile(full);
    res.writeHead(200, { 'Content-Type': MIME[path.extname(full)] || 'application/octet-stream' });
    res.end(data);
  } catch (e) {
    if (e.code === 'ENOENT') return send(res, 404, { error: 'not found' });
    console.error(e);
    send(res, 500, { error: e.message });
  }
});

function send(res, code, obj) {
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(obj));
}

server.listen(PORT, () => {
  console.log(`Austin4all running at http://localhost:${PORT}`);
  console.log(`AI translation: ${ANTHROPIC_KEY ? 'on (' + MODEL + ')' : 'off (set ANTHROPIC_API_KEY to enable)'}`);
  console.log(`Tavily: ${TAVILY_KEY ? 'API key' : 'tvly CLI'}`);
});
