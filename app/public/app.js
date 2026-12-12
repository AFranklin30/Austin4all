// Austin4all front end: chat, eligibility screener, freshness monitor.

const T = {
  en: {
    tagline: 'Free help in Austin, in your language', tabChat: 'Ask', tabCheck: 'What can I get?', tabUpdates: 'Updates',
    placeholder: 'Type your question in any language…', send: 'Send',
    welcome: 'Hi! Tell me what you need help with, like a high electric bill, food, a doctor, rent or the bus. You can write in any language.',
    chips: ['My electric bill is too high', 'I need food', 'I have no health insurance', 'My landlord wants me to leave', 'Cheaper bus fare', 'Free English classes', 'Immigration lawyer', 'I need a job'],
    thinking: 'Looking up official City sources…', sources: 'Checked live with Tavily:',
    call: 'Call', website: 'Website', sayThis: 'When they answer, say:', sayThisNote: 'They will connect a free interpreter.',
    qSize: 'How many people live in your home?', qIncome: 'Total monthly income before taxes ($)', qBenefits: 'Does anyone in your home get:',
    qSituation: 'Check any that are true:', sUninsured: 'Someone has no health insurance', sBaby: 'Someone is pregnant or there is a child under 5',
    sKids: 'There is a child 18 or younger', sNotice: 'I got an eviction or late-rent notice', seeResults: 'See what I may get',
    likely: 'You likely qualify', maybe: 'Worth checking', already: 'You may already have this',
    resultsNote: 'This is an estimate, not an approval. The program makes the final decision.',
    updatesIntro: 'Programs change. Austin4all re-reads official pages with Tavily to catch changes. Recent changes we found:',
    known: ['The City\'s emergency rent help (I Belong in Austin) closed after March 2026.', 'CapMetro Equifare ends January 10, 2027. Riders move to Reduced Fare automatically, now for incomes up to 150% of the poverty level.', 'Central Health MAP income limits update every March 1.'],
    runCheck: 'Check official pages now', checking: 'Reading official pages with Tavily…',
    footer: 'Not a government site. Always confirm with the program.', error: 'Sorry, something went wrong. You can call 2-1-1 any time for help.',
    providers: { city: 'City of Austin', county: 'Travis County', state: 'State of Texas', federal: 'Federal', nonprofit: 'Nonprofit', regional: 'Transit agency' }, community: 'community source, double-check',
    phoneLang: 'English',
  },
  es: {
    tagline: 'Ayuda gratis en Austin, en su idioma', tabChat: 'Preguntar', tabCheck: '¿Qué puedo recibir?', tabUpdates: 'Novedades',
    placeholder: 'Escriba su pregunta…', send: 'Enviar',
    welcome: '¡Hola! Dígame con qué necesita ayuda: la factura de luz, comida, un doctor, la renta o el autobús.',
    chips: ['Mi factura de luz está muy alta', 'Necesito comida', 'No tengo seguro médico', 'Me quieren desalojar', 'Pasaje de autobús más barato', 'Clases de inglés gratis', 'Abogado de inmigración', 'Necesito trabajo'],
    thinking: 'Buscando en fuentes oficiales de la Ciudad…', sources: 'Revisado ahora con Tavily:',
    call: 'Llamar', website: 'Sitio web', sayThis: 'Cuando contesten, diga:', sayThisNote: 'Le conectarán con un intérprete gratis.',
    qSize: '¿Cuántas personas viven en su casa?', qIncome: 'Ingreso total al mes antes de impuestos ($)', qBenefits: '¿Alguien en su casa recibe:',
    qSituation: 'Marque lo que aplique:', sUninsured: 'Alguien no tiene seguro médico', sBaby: 'Alguien está embarazada o hay un niño menor de 5 años',
    sKids: 'Hay un niño de 18 años o menos', sNotice: 'Recibí un aviso de desalojo o de renta atrasada', seeResults: 'Ver qué puedo recibir',
    likely: 'Probablemente califica', maybe: 'Vale la pena revisar', already: 'Puede que ya lo tenga',
    resultsNote: 'Esto es un cálculo, no una aprobación. El programa toma la decisión final.',
    updatesIntro: 'Los programas cambian. Austin4all vuelve a leer las páginas oficiales con Tavily. Cambios recientes:',
    known: ['La ayuda de emergencia para la renta de la Ciudad (I Belong in Austin) cerró después de marzo de 2026.', 'Equifare de CapMetro termina el 10 de enero de 2027. Los usuarios pasan automáticamente a Tarifa Reducida, ahora para ingresos de hasta 150% del nivel de pobreza.', 'Los límites de ingreso de MAP de Central Health cambian cada 1 de marzo.'],
    runCheck: 'Revisar páginas oficiales ahora', checking: 'Leyendo páginas oficiales con Tavily…',
    footer: 'No es un sitio del gobierno. Confirme siempre con el programa.', error: 'Lo sentimos, algo salió mal. Puede llamar al 2-1-1 en cualquier momento.',
    providers: { city: 'Ciudad de Austin', county: 'Condado de Travis', state: 'Estado de Texas', federal: 'Federal', nonprofit: 'Sin fines de lucro', regional: 'Transporte público' }, community: 'fuente comunitaria, confirme',
    phoneLang: 'Spanish',
  },
  vi: {
    tagline: 'Trợ giúp miễn phí ở Austin, bằng ngôn ngữ của bạn', tabChat: 'Hỏi', tabCheck: 'Tôi được nhận gì?', tabUpdates: 'Cập nhật',
    placeholder: 'Nhập câu hỏi của quý vị…', send: 'Gửi',
    welcome: 'Xin chào! Quý vị cần giúp gì: hóa đơn điện cao, thực phẩm, bác sĩ, tiền nhà hay xe buýt?',
    chips: ['Hóa đơn điện của tôi quá cao', 'Tôi cần thực phẩm', 'Tôi không có bảo hiểm y tế', 'Chủ nhà muốn đuổi tôi', 'Vé xe buýt rẻ hơn', 'Học tiếng Anh miễn phí', 'Luật sư di trú', 'Tôi cần việc làm'],
    thinking: 'Đang tìm trên các trang chính thức của Thành phố…', sources: 'Đã kiểm tra trực tiếp bằng Tavily:',
    call: 'Gọi', website: 'Trang web', sayThis: 'Khi họ trả lời, hãy nói:', sayThisNote: 'Họ sẽ nối máy với thông dịch viên miễn phí.',
    qSize: 'Có bao nhiêu người sống trong nhà?', qIncome: 'Tổng thu nhập mỗi tháng trước thuế ($)', qBenefits: 'Có ai trong nhà đang nhận:',
    qSituation: 'Đánh dấu những điều đúng:', sUninsured: 'Có người không có bảo hiểm y tế', sBaby: 'Có người mang thai hoặc có trẻ dưới 5 tuổi',
    sKids: 'Có trẻ từ 18 tuổi trở xuống', sNotice: 'Tôi nhận được thông báo đuổi nhà hoặc trễ tiền nhà', seeResults: 'Xem tôi có thể nhận gì',
    likely: 'Có thể quý vị đủ điều kiện', maybe: 'Nên kiểm tra', already: 'Có thể quý vị đã có',
    resultsNote: 'Đây chỉ là ước tính, không phải chấp thuận. Chương trình sẽ quyết định cuối cùng.',
    updatesIntro: 'Các chương trình thay đổi. Austin4all dùng Tavily đọc lại trang chính thức để phát hiện thay đổi. Thay đổi gần đây:',
    known: ['Chương trình hỗ trợ tiền nhà khẩn cấp của Thành phố (I Belong in Austin) đã đóng sau tháng 3 năm 2026.', 'Equifare của CapMetro kết thúc ngày 10 tháng 1 năm 2027. Người dùng được chuyển tự động sang Vé Giảm Giá, nay cho thu nhập đến 150% mức nghèo.', 'Mức thu nhập của MAP (Central Health) cập nhật mỗi ngày 1 tháng 3.'],
    runCheck: 'Kiểm tra trang chính thức ngay', checking: 'Đang đọc trang chính thức bằng Tavily…',
    footer: 'Không phải trang của chính phủ. Hãy luôn xác nhận với chương trình.', error: 'Xin lỗi, đã có lỗi. Quý vị có thể gọi 2-1-1 bất cứ lúc nào.',
    providers: { city: 'Thành phố Austin', county: 'Quận Travis', state: 'Tiểu bang Texas', federal: 'Liên bang', nonprofit: 'Phi lợi nhuận', regional: 'Cơ quan giao thông' }, community: 'nguồn cộng đồng, hãy kiểm tra lại',
    phoneLang: 'Vietnamese',
  },
  zh: {
    tagline: '奥斯汀免费帮助，用您的语言', tabChat: '提问', tabCheck: '我能获得什么？', tabUpdates: '最新变化',
    placeholder: '请输入您的问题…', send: '发送',
    welcome: '您好！请告诉我您需要什么帮助：电费太高、食物、看医生、房租或公交车。',
    chips: ['我的电费太高了', '我需要食物', '我没有医疗保险', '房东要赶我走', '更便宜的公交车费', '免费英语课', '移民律师', '我需要找工作'],
    thinking: '正在查询市政府官方信息…', sources: '已通过 Tavily 实时查询：',
    call: '拨打', website: '网站', sayThis: '对方接听后，请说：', sayThisNote: '他们会为您接通免费翻译员。',
    qSize: '您家里住几个人？', qIncome: '每月税前总收入（美元）', qBenefits: '您家里有人领取：',
    qSituation: '请勾选符合的情况：', sUninsured: '有人没有医疗保险', sBaby: '有人怀孕或有 5 岁以下儿童',
    sKids: '有 18 岁或以下的孩子', sNotice: '我收到了驱逐或欠租通知', seeResults: '查看我可能获得的帮助',
    likely: '您很可能符合条件', maybe: '值得查询', already: '您可能已经有了',
    resultsNote: '这只是估算，不是批准。最终由项目决定。',
    updatesIntro: '项目会变化。Austin4all 使用 Tavily 重新读取官方网页以发现变化。最近的变化：',
    known: ['市政府紧急房租援助（I Belong in Austin）已于 2026 年 3 月后关闭。', 'CapMetro 的 Equifare 将于 2027 年 1 月 10 日结束。用户将自动转入优惠票，收入上限为贫困线的 150%。', 'Central Health MAP 的收入标准每年 3 月 1 日更新。'],
    runCheck: '立即检查官方网页', checking: '正在用 Tavily 读取官方网页…',
    footer: '本网站不是政府网站。请务必与项目方确认。', error: '抱歉，出了点问题。您可以随时拨打 2-1-1 寻求帮助。',
    providers: { city: '奥斯汀市政府', county: 'Travis 县', state: '德州政府', federal: '联邦政府', nonprofit: '非营利组织', regional: '公交机构' }, community: '社区来源，请核实',
    phoneLang: 'Mandarin',
  },
  ar: {
    tagline: 'مساعدة مجانية في أوستن بلغتك', tabChat: 'اسأل', tabCheck: 'ما الذي يمكنني الحصول عليه؟', tabUpdates: 'التحديثات',
    placeholder: 'اكتب سؤالك…', send: 'إرسال',
    welcome: 'مرحبًا! أخبرني بما تحتاج إليه: فاتورة كهرباء مرتفعة، طعام، طبيب، الإيجار أو الحافلة.',
    chips: ['فاتورة الكهرباء مرتفعة جدًا', 'أحتاج إلى طعام', 'ليس لدي تأمين صحي', 'المالك يريد إخلائي', 'أجرة حافلة أرخص', 'دروس إنجليزية مجانية', 'محامي هجرة', 'أحتاج إلى عمل'],
    thinking: 'جارٍ البحث في مصادر المدينة الرسمية…', sources: 'تم التحقق مباشرة عبر Tavily:',
    call: 'اتصل', website: 'الموقع', sayThis: 'عندما يردّون، قل:', sayThisNote: 'سيوصلونك بمترجم مجاني.',
    qSize: 'كم عدد الأشخاص الذين يعيشون في منزلك؟', qIncome: 'إجمالي الدخل الشهري قبل الضرائب (بالدولار)', qBenefits: 'هل يحصل أحد في منزلك على:',
    qSituation: 'اختر ما ينطبق:', sUninsured: 'شخص ما ليس لديه تأمين صحي', sBaby: 'توجد امرأة حامل أو طفل دون 5 سنوات',
    sKids: 'يوجد طفل عمره 18 عامًا أو أقل', sNotice: 'استلمت إشعار إخلاء أو تأخر في الإيجار', seeResults: 'اعرض ما قد أحصل عليه',
    likely: 'من المرجح أنك مؤهل', maybe: 'يستحق التحقق', already: 'قد يكون لديك هذا بالفعل',
    resultsNote: 'هذا تقدير وليس موافقة. القرار النهائي للبرنامج.',
    updatesIntro: 'البرامج تتغير. يعيد Austin4all قراءة الصفحات الرسمية باستخدام Tavily لاكتشاف التغييرات. تغييرات حديثة:',
    known: ['أُغلق برنامج المدينة لمساعدة الإيجار الطارئة (I Belong in Austin) بعد مارس 2026.', 'ينتهي برنامج Equifare من CapMetro في 10 يناير 2027. ينتقل المستخدمون تلقائيًا إلى الأجرة المخفضة، للدخل حتى 150% من خط الفقر.', 'تُحدَّث حدود الدخل لبرنامج MAP من Central Health في 1 مارس من كل عام.'],
    runCheck: 'تحقق من الصفحات الرسمية الآن', checking: 'جارٍ قراءة الصفحات الرسمية باستخدام Tavily…',
    footer: 'ليس موقعًا حكوميًا. تأكد دائمًا من البرنامج.', error: 'عذرًا، حدث خطأ. يمكنك الاتصال بالرقم 2-1-1 في أي وقت.',
    providers: { city: 'مدينة أوستن', county: 'مقاطعة ترافيس', state: 'ولاية تكساس', federal: 'فيدرالي', nonprofit: 'منظمة غير ربحية', regional: 'هيئة النقل' }, community: 'مصدر مجتمعي، تحقق منه',
    phoneLang: 'Arabic',
  },
};

const $ = (s) => document.querySelector(s);
let lang = localStorage.getItem('lang') || guessLang();
let programs = null;

function guessLang() {
  const l = (navigator.language || 'en').slice(0, 2);
  return T[l] ? l : 'en';
}
const t = (k) => T[lang][k] ?? T.en[k];

function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  $('#lang').value = lang;
  document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => { el.placeholder = t(el.dataset.i18nPlaceholder); });
  $('#chips').replaceChildren(...t('chips').map((c) => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = c;
    b.onclick = () => ask(c); return b;
  }));
  $('#knownChanges').replaceChildren(...t('known').map((k) => { const li = document.createElement('li'); li.textContent = k; return li; }));
  if (!$('#messages').children.length) addMsg('bot', t('welcome'));
}

$('#lang').onchange = (e) => {
  lang = e.target.value; localStorage.setItem('lang', lang);
  $('#messages').replaceChildren(); $('#results').replaceChildren();
  applyLang();
};

document.querySelectorAll('.tabs button').forEach((b) => b.onclick = () => {
  document.querySelectorAll('.tabs button, .panel').forEach((x) => x.classList.remove('active'));
  b.classList.add('active'); $('#' + b.dataset.tab).classList.add('active');
});

// ---------- Chat ----------
function addMsg(who, text) {
  const d = document.createElement('div');
  d.className = `msg ${who}`; d.textContent = text;
  $('#messages').append(d); d.scrollIntoView({ behavior: 'smooth', block: 'end' });
  return d;
}

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}

// Keep phone numbers left-to-right inside Arabic text.
function textWithNumbers(tag, text) {
  const e = el(tag);
  text.split(/(\d[\d-]{4,}\d)/).forEach((part, i) => {
    if (i % 2) { const b = document.createElement('bdi'); b.dir = 'ltr'; b.textContent = part; e.append(b); }
    else e.append(part);
  });
  return e;
}

function programCard(c, badge) {
  const card = el('div', 'card' + (badge === 'likely' ? ' likely' : ''));
  if (badge) card.append(el('span', 'badge' + (badge === 'maybe' ? ' maybe' : ''), t(badge)));
  if (c.provider) card.append(el('span', 'badge provider', t('providers')[c.provider]));
  card.append(el('h3', null, c.name), textWithNumbers('p', c.summary), textWithNumbers('p', c.how));
  const actions = el('div', 'actions');
  if (c.phone) { const a = el('a', null, `📞 ${t('call')} `); const n = document.createElement('bdi'); n.dir = 'ltr'; n.textContent = c.phone; a.append(n); a.href = 'tel:' + c.phone.replace(/[^0-9]/g, ''); actions.append(a); }
  if (c.url) { const a = el('a', null, `🌐 ${t('website')}`); a.href = c.url; a.target = '_blank'; a.rel = 'noopener'; actions.append(a); }
  card.append(actions);
  return card;
}

function speakBox(phoneLang) {
  const box = el('div', 'speak');
  box.append(el('div', null, t('sayThis')));
  const b = el('b', null, `“${phoneLang}, interpreter please.”`);
  box.append(b, el('div', null, t('sayThisNote')));
  return box;
}

async function ask(text) {
  if (!text.trim()) return;
  addMsg('user', text);
  const wait = addMsg('bot', t('thinking')); wait.classList.add('thinking');
  try {
    const r = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: text, lang }) });
    const data = await r.json();
    if (!r.ok) throw new Error(data.error);
    wait.remove();
    const replyLang = T[data.lang] ? data.lang : lang;
    if (data.reply) addMsg('bot', data.reply);
    const wrap = el('div', 'msg bot');
    data.cards.forEach((c) => wrap.append(programCard(c)));
    wrap.append(speakBox(T[replyLang].phoneLang));
    if (data.sources?.length) {
      const s = el('div', 'sources', t('sources') + ' ');
      data.sources.forEach((src, i) => {
        const label = !src.title || src.title.startsWith('http') ? new URL(src.url).hostname.replace('www.', '') : src.title;
        const a = el('a', null, src.trusted ? label : `${label} (${t('community')})`); a.href = src.url; a.target = '_blank'; a.rel = 'noopener';
        s.append(a); if (i < data.sources.length - 1) s.append(' · ');
      });
      wrap.append(s);
    }
    $('#messages').append(wrap); wrap.scrollIntoView({ behavior: 'smooth', block: 'end' });
  } catch (e) {
    console.error(e); wait.classList.remove('thinking'); wait.textContent = t('error');
  }
}

$('#chatForm').onsubmit = (e) => { e.preventDefault(); const v = $('#chatInput').value; $('#chatInput').value = ''; ask(v); };

// ---------- Screener ----------
// 200% of the Federal Poverty Level, monthly, from Central Health's FY2026 table.
const FPL200 = [2660, 3607.07, 4554, 5500];
const fpl200 = (n) => (n <= 4 ? FPL200[n - 1] : 5500 + 947 * (n - 4));

function card(id) {
  const p = programs.programs.find((x) => x.id === id);
  return { url: p.url, phone: p.phone, provider: p.provider, ...(p.text[lang] || p.text.en) };
}

$('#screener').onsubmit = (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const size = Number(f.get('size')), income = Number(f.get('income') || 0);
  const on = (k) => f.get(k) === 'on';
  const onBenefits = on('snap') || on('medicaid') || on('ssi');
  const under200 = income <= fpl200(size) || onBenefits;
  const under150 = income <= fpl200(size) * 0.75;

  const out = [];
  if (onBenefits) out.push(['cap', 'already']); else if (under200) out.push(['cap', 'likely']);
  if (on('uninsured') && under200) out.push(['map', 'likely']);
  if (on('uninsured')) out.push(['clinics', 'likely']);
  if (on('notice')) out.push(['tenant', 'likely'], ['county-help', 'maybe'], ['lawhelp', null]);
  else if (under200) out.push(['county-help', 'maybe']);
  if (on('baby')) out.push(['wic', under200 ? 'likely' : 'maybe']);
  if (!on('snap') && under200) out.push(['snap', 'maybe']);
  if (under150 || on('kids')) out.push(['transit', under150 ? 'likely' : 'maybe']);
  if (under200) out.push(['pantry', 'likely'], ['foodbank', 'likely']);
  if (onBenefits) out.push(['lifeline', 'likely']); else if (under150) out.push(['lifeline', 'maybe']);
  out.push(['esl', null], ['jobs', null], ['immigration', null]);
  out.push(['help-lines', null]);

  const res = $('#results');
  res.replaceChildren(el('p', 'sources', t('resultsNote')), ...out.map(([id, badge]) => programCard(card(id), badge)), speakBox(t('phoneLang')));
  res.firstChild.scrollIntoView({ behavior: 'smooth' });
};

// ---------- Freshness ----------
$('#runCheck').onclick = async () => {
  const box = $('#freshness');
  box.replaceChildren(el('p', 'sources', t('checking')));
  try {
    const r = await fetch('/api/freshness', { method: 'POST' });
    const data = await r.json();
    box.replaceChildren(...data.checks.map((c) => {
      const row = el('div', 'fresh-row');
      const a = el('a', null, c.url.replace(/^https?:\/\//, '').slice(0, 60)); a.href = c.url; a.target = '_blank';
      row.append(a, el('span', 'status-' + c.status, c.status));
      return row;
    }));
  } catch (e) { box.replaceChildren(el('p', null, t('error'))); }
};

// ---------- Boot ----------
programs = await (await fetch('/api/programs')).json();
const status = await (await fetch('/api/status')).json();
$('#mode').textContent = `Tavily ✓ · AI ${status.ai ? '✓' : 'off'}`;
applyLang();
