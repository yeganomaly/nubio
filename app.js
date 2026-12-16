/* ================================================================
   NUBIO — AI Agency demo site
   Vanilla JS: onboarding wizard, personalised dashboard, requests
   ================================================================ */

const KEYS = {
  profile: 'nubio.profile.v1',
  orders:  'nubio.orders.v1',
  checks:  'nubio.checks.v1'
};

const $  = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];

function read(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
  catch { return fallback; }
}
function write(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode */ }
}

/* -------------------- content model -------------------- */
const QUESTIONS = {
  creator: [
    { id: 'platform', title: 'پلتفرم اصلیت کجاست؟', hint: 'جایی که بیشتر وقتت رو میگذرانی',
      options: ['اینستاگرام', 'یوتیوب', 'تیک تاک', 'X / توییتر', 'تلگرام'] },
    { id: 'challenge', title: 'بزرگترین چالشت چیه؟', hint: 'یه گزینه رو انتخاب کن',
      options: ['تولید محتوا', 'مدیریت پیام و همکاریها', 'رشد فالوور', 'کمبود زمان'] }
  ],
  business: [
    { id: 'field', title: 'کسب و کارت تو چه حوزهایه؟', hint: 'نزدیکترین گزینه رو بگیر',
      options: ['فروشگاه و تجارت الکترونیک', 'خدمات و استارتاپ', 'حقوقی و مشاوره', 'آموزش و دوره', 'سایر'] },
    { id: 'goal', title: 'اولین کاری که میخوای خودکار کنی چیه؟', hint: 'قرار نیست الان تصمیم نهایی بگیری',
      options: ['پاسخ به مشتریان', 'فروش و سفارش', 'تولید محتوا', 'مدیریت تیم و گزارشها'] }
  ]
};

const SERVICES = [
  { id:'automation', title:'اتوماسیون کسب و کار', glyph:'A',
    desc:'پاسخ خودکار به پیامها، ثبت سفارش و کارهای تکراری تا وقتت رو برای تصمیمهای مهم بگذرانی.' },
  { id:'content', title:'تولید محتوا', glyph:'C',
    desc:'پست، اسکریپت، کپشن و تقویم محتوایی با لحن خودت — نه متنهای کلیشهای.' },
  { id:'social', title:'سوشال منیجر', glyph:'S',
    desc:'مدیریت صفحات، زمانبندی انتشار و تحویل منظم محتوا، حتی وقتی خودت سر کار دیگهای.' },
  { id:'telegram', title:'مینی اپ تلگرامی', glyph:'T',
    desc:'کاتالوگ، سبد خرید و فروش خودکار داخل تلگرام — مخصوص کسب و کارهای اینستاگرامی.' },
  { id:'deals', title:'مدیر درخواستهای تبلیغاتی', glyph:'M',
    desc:'دریافت، غربال و پیگیری همکاریها در یه جای واحد. دیگه پیغامی گم نمیشود.' },
  { id:'legal', title:'کتابخانه و ایجنت حقوقی', glyph:'L',
    desc:'آرشیو شخصی قوانین و ایجنتی که تو تبصرهها دقیقاً چیزی را که دنبالشی پیدا میکند.' },
  { id:'custom', title:'ایجنت سفارشی', glyph:'X',
    desc:'هر کاری که تو ذهنت هست، از ایده تا اجرا براه میاندازیم.' }
];

const ICON = {
  automation:'icon-bolt', content:'icon-pen', social:'icon-grid',
  telegram:'icon-bag', deals:'icon-deal', legal:'icon-book', custom:'icon-bolt'
};

const ROLE_LABEL = { creator: 'کریتور / اینفلوئنسر', business: 'صاحب کسب و کار' };

/* -------------------- state -------------------- */
let profile = read(KEYS.profile, null);
let orders  = read(KEYS.orders, []);
let checks  = read(KEYS.checks, { account:false, answers:false, review:false, request:false });
let draft   = { role:null, answers:{} };
let currentStep = 1;

/* -------------------- helpers -------------------- */
function toast(message) {
  const el = $('#toast');
  el.textContent = message;
  el.hidden = false;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { el.hidden = true; }, 3600);
}
function showView(name) {
  $('#landingView').hidden = name !== 'landing';
  $('#onboardView').hidden = name !== 'onboard';
  $('#dashboardView').hidden = name !== 'dashboard';
  window.scrollTo({ top:0, behavior:'instant' });
}
function updateHeader() {
  const cta = $('[data-start-onboard].btn-primary');
  if (cta) cta.textContent = profile ? 'داشبورد من' : 'ثبت نام رایگان';
  $('#headerLogin').textContent = profile ? 'خروج' : 'ورود';
}
function markCheck(key) {
  if (!checks[key]) { checks[key] = true; write(KEYS.checks, checks); }
  renderChecklist();
}
function escapeHtml(str) {
  return String(str ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

/* -------------------- onboarding -------------------- */
function openOnboard() {
  if (profile) {
    draft = { role: profile.role, answers: { ...profile.answers } };
  } else {
    draft = { role:null, answers:{} };
  }
  currentStep = 1;
  $$('.role-card').forEach(c => c.classList.toggle('selected', c.dataset.role === draft.role));
  $('#userName').value = profile?.name || '';
  $('#userEmail').value = profile?.email || '';
  renderQuestions();
  renderSummary();
  setStep(1);
  showView('onboard');
}
function closeOnboard() {
  if (profile) showView('dashboard'); else showView('landing');
}
function setStep(n) {
  currentStep = n;
  $$('.wiz-step').forEach(s => { s.hidden = Number(s.dataset.step) !== n; });
  $$('.step-item').forEach(s => {
    const i = Number(s.dataset.stepLabel);
    s.classList.toggle('active', i === n);
    s.classList.toggle('done', i < n);
    s.querySelector('span').textContent = i < n ? '✓' : String(i);
  });
  if (n === 2) validateStep2();
  if (n === 3) renderSummary();
}
function renderQuestions() {
  const host = $('#detailQuestions');
  const list = QUESTIONS[draft.role] || [];
  host.innerHTML = list.map(q => `
    <div class="question-block" data-q="${q.id}">
      <h3>${escapeHtml(q.title)}</h3>
      <p class="q-hint">${escapeHtml(q.hint)}</p>
      <div class="option-chips">
        ${q.options.map(o => `<button type="button" class="option-chip ${draft.answers[q.id] === o ? 'selected' : ''}" data-value="${escapeHtml(o)}">${escapeHtml(o)}</button>`).join('')}
      </div>
    </div>`).join('');
  $$('.option-chip', host).forEach(btn => btn.addEventListener('click', () => {
    const qid = btn.closest('.question-block').dataset.q;
    draft.answers[qid] = btn.dataset.value;
    $$('.option-chip', btn.parentElement).forEach(b => b.classList.toggle('selected', b === btn));
    validateStep2();
  }));
  validateStep2();
}
function validateStep2() {
  const qs = QUESTIONS[draft.role] || [];
  const ok = qs.length > 0 && qs.every(q => !!draft.answers[q.id]);
  $('#toStep3').disabled = !ok;
}
function renderSummary() {
  const rows = [`<p><b>نقش:</b> ${escapeHtml(ROLE_LABEL[draft.role] || '—')}</p>`];
  (QUESTIONS[draft.role] || []).forEach(q => {
    rows.push(`<p><b>${escapeHtml(q.title)}</b> ${escapeHtml(draft.answers[q.id] || '—')}</p>`);
  });
  $('#wizardSummary').innerHTML = `<h4>خلاصهای که پس زدی</h4>${rows.join('')}`;
}

/* -------------------- scoring / personalisation -------------------- */
function recommend(prof) {
  const a = prof.answers || {};
  const score = Object.fromEntries(SERVICES.map(s => [s.id, 0]));
  const add = (id, n) => { if (id in score) score[id] += n; };

  if (prof.role === 'creator') {
    ['content','deals','social'].forEach(id => add(id, 2));
    if (a.platform === 'تلگرام') add('telegram', 4);
    if (a.platform === 'اینستاگرام') add('telegram', 2);
    if (a.platform === 'یوتیوب') add('content', 2);
    if (a.challenge === 'تولید محتوا') add('content', 4);
    if (a.challenge === 'مدیریت پیام و همکاریها') { add('deals', 5); add('automation', 2); }
    if (a.challenge === 'رشد فالوور') { add('social', 4); add('content', 1); }
    if (a.challenge === 'کمبود زمان') { add('automation', 4); add('social', 1); }
  } else {
    ['automation','telegram','social'].forEach(id => add(id, 2));
    if (a.field === 'فروشگاه و تجارت الکترونیک') { add('telegram', 4); add('automation', 2); }
    if (a.field === 'خدمات و استارتاپ') add('automation', 4);
    if (a.field === 'حقوقی و مشاوره') { add('legal', 8); add('automation', 1); }
    if (a.field === 'آموزش و دوره') { add('content', 3); add('social', 2); }
    if (a.goal === 'پاسخ به مشتریان') add('automation', 4);
    if (a.goal === 'فروش و سفارش') add('telegram', 4);
    if (a.goal === 'تولید محتوا') { add('content', 4); add('social', 2); }
    if (a.goal === 'مدیریت تیم و گزارشها') { add('automation', 3); add('custom', 2); }
  }
  return SERVICES.slice().sort((x, y) => score[y.id] - score[x.id]).slice(0, 3);
}
function toolsFor(prof) {
  if (prof.role === 'creator') return [
    { title:'مدیر درخواستهای تبلیغاتی', desc:'همکاریها رو یه جا پیگیری کن', service:'deals' },
    { title:'تقویم محتوای هفتگی', desc:'پستهای هفته رو آماده کن', service:'content' },
    { title:'ربات پاسخگوی پیج', desc:'پیغامها خودکار جواب بگیرن', service:'automation' }
  ];
  if (prof.answers?.field === 'حقوقی و مشاوره') return [
    { title:'کتابخانه شخصی قوانین', desc:'همه منابعی که باید، یه جا', service:'legal' },
    { title:'ایجنت جستجوی تبصرهها', desc:'جواب دقیق، با منبع', service:'legal' },
    { title:'خلاصهسازی پرونده', desc:'گزارش و یادداشت خودکار', service:'automation' }
  ];
  return [
    { title:'مینی اپ فروش تلگرام', desc:'فروش خودکار، حتی شبها', service:'telegram' },
    { title:'اتوماسیون پاسخ مشتری', desc:'پیامها بیجواب نمیمانند', service:'automation' },
    { title:'سوشال منیجر', desc:'صفحاتت همیشه زنده باشن', service:'social' }
  ];
}

/* -------------------- dashboard rendering -------------------- */
function renderDashboard() {
  if (!profile) return;
  const a = profile.answers || {};
  $('#roleBadge').textContent = ROLE_LABEL[profile.role];
  $('#welcomeTitle').textContent = `سلام ${profile.name}، خوش اومدی!`;
  $('#welcomeText').textContent = profile.role === 'creator'
    ? `ابزارهای مخصوص کریتورها رو برات چیدیم. پلتفرم اصلیت: ${a.platform || '—'} — از همینجا شروع کن.`
    : `داشبوردت بر اساس حوزه «${a.field || 'کسب و کارت'}» تنظیم شد. هر سرویسی خواستی، یه کلیک فاصله است.`;

  const recs = recommend(profile);
  $('#recommendGrid').innerHTML = recs.map((s, i) => `
    <article class="rec-card">
      <span class="rec-icon s-icon ${ICON[s.id] || 'icon-bolt'}" aria-hidden="true"></span>
      ${i === 0 ? '<span class="rec-flag">اولین پیشنهاد برات</span>' : ''}
      <h3>${escapeHtml(s.title)}</h3>
      <p>${escapeHtml(s.desc)}</p>
      <button class="btn btn-primary btn-sm" data-request="${escapeHtml(s.title)}" type="button">درخواست میدم</button>
    </article>`).join('');

  $('#toolList').innerHTML = toolsFor(profile).map(t => `
    <div class="tool-item">
      <span class="tool-glyph s-icon ${ICON[t.service] || 'icon-bolt'}" aria-hidden="true"></span>
      <div><strong>${escapeHtml(t.title)}</strong><small>${escapeHtml(t.desc)}</small></div>
      <button class="btn btn-outline btn-sm" data-request="${escapeHtml(t.service)}" type="button">سفارش</button>
    </div>`).join('');

  $('#allServices').innerHTML = SERVICES.map(s => `
    <article class="service-card">
      <div class="s-icon ${ICON[s.id] || 'icon-bolt'}" aria-hidden="true"></div>
      <h3>${escapeHtml(s.title)}</h3>
      <p>${escapeHtml(s.desc)}</p>
      <button class="btn btn-outline btn-sm" data-request="${escapeHtml(s.title)}" type="button">درخواست سرویس</button>
    </article>`).join('');

  const highlighted = recs[0];
  $('#nextTitle').textContent = `شروع کن با: ${highlighted.title}`;
  $('#nextText').textContent = highlighted.desc;
  $('#nextAction').onclick = () => { markCheck('review'); openModal(highlighted.title); };

  renderChecklist();
  renderOrders();
  renderSettings();
}

function renderChecklist() {
  const items = [
    { key:'account', label:'اکانتت ساخته شد', done:true },
    { key:'answers', label:'نقش و چالشت مشخص شد', done:true },
    { key:'review',  label:'پیشنهادها رو بررسی کردی', done:!!checks.review },
    { key:'request', label:'اولین درخواستت رو دادی', done:!!checks.request }
  ];
  const done = items.filter(i => i.done).length;
  $('#progressLabel').textContent = `${done} از ${items.length}`;
  $('#setupChecklist').innerHTML = items.map(i => `
    <label class="check-item">
      <input type="checkbox" ${i.done ? 'checked' : ''} ${i.key === 'account' || i.key === 'answers' ? 'disabled' : ''} data-check="${i.key}" />
      <span>${i.label}</span>
    </label>`).join('');
  $$('#setupChecklist input[data-check]').forEach(input => {
    if (input.disabled) return;
    input.addEventListener('change', () => {
      checks[input.dataset.check] = input.checked;
      write(KEYS.checks, checks);
      renderChecklist();
    });
  });
}
function renderOrders() {
  $('#orderCount').textContent = orders.length;
  if (!orders.length) {
    $('#ordersList').innerHTML = `
      <div class="empty-state">
        <img src="assets/mascot.jpeg" alt="" />
        <h3>هنوز درخواستی نداری</h3>
        <p>از تب «همه خدمات» یه سرویس انتخاب کن، اولین درخواستت همینجا میماند.</p>
        <button class="btn btn-primary" data-goto="services" type="button">دیدن خدمات</button>
      </div>`;
    return;
  }
  $('#ordersList').innerHTML = orders.map(o => `
    <article class="order-item">
      <div><h3>${escapeHtml(o.subject)}</h3><p>${escapeHtml(o.desc || 'جزئیات بیشتری ثبت نشده است.')}</p>
      <p style="margin-top:6px;font-size:11.5px;color:#a29db6">${escapeHtml(o.date)} · ${escapeHtml(o.contact)}</p></div>
      <div class="order-meta"><span class="status">در انتظار بررسی</span></div>
    </article>`).join('');
}
function renderSettings() {
  const a = profile.answers || {};
  const qLabels = {};
  (QUESTIONS[profile.role] || []).forEach(q => qLabels[q.id] = q.title);
  $('#settingsCard').innerHTML = `
    <div class="setting-row"><span>نام</span><b>${escapeHtml(profile.name)}</b></div>
    <div class="setting-row"><span>ایمیل</span><b dir="ltr">${escapeHtml(profile.email)}</b></div>
    <div class="setting-row"><span>نقش</span><b>${escapeHtml(ROLE_LABEL[profile.role])}</b></div>
    ${Object.keys(a).map(k => `<div class="setting-row"><span>${escapeHtml(qLabels[k] || k)}</span><b>${escapeHtml(a[k])}</b></div>`).join('')}
    <div class="setting-row"><span>تعداد درخواستها</span><b>${orders.length}</b></div>`;
}
function switchTab(tab) {
  $$('.dash-nav-item').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  $$('.dash-panel').forEach(p => { p.hidden = p.dataset.panel !== tab; });
  const names = { overview:'خلاصه', services:'همه خدمات', orders:'درخواستهای من', settings:'تنظیمات' };
  $('#crumbTab').textContent = names[tab];
  if (tab === 'services') markCheck('review');
  window.scrollTo({ top:0, behavior:'instant' });
}

/* -------------------- request modal -------------------- */
let modalOpen = false;
function openModal(subject) {
  $('#requestSubject').value = subject || 'مشاوره عمومی';
  $('#modalTitle').textContent = subject || 'درخواست مشاوره';
  $('#requestName').value = profile?.name || '';
  $('#requestContact').value = profile?.email || '';
  $('#requestDesc').value = '';
  $('#requestModal').hidden = false;
  modalOpen = true;
  document.body.style.overflow = 'hidden';
  setTimeout(() => $('#requestDesc').focus(), 50);
}
function closeModal() {
  $('#requestModal').hidden = true;
  modalOpen = false;
  document.body.style.overflow = '';
}

/* -------------------- events -------------------- */
$$('[data-start-onboard]').forEach(b => b.addEventListener('click', () => {
  if (profile && b.classList.contains('btn-primary') && b.closest('#landingView')) {
    showView('dashboard');
  } else openOnboard();
}));
$('#headerLogin').addEventListener('click', () => {
  if (profile) {
    profile = null; updateHeader(); showView('landing');
    toast('از اکانتت خارج شدی. میتونی دوباره وارد شی.');
  } else {
    const saved = read(KEYS.profile, null);
    if (saved) {
      profile = saved; renderDashboard(); updateHeader(); showView('dashboard');
      toast(`دوباره خوش اومدی، ${saved.name}!`);
    } else openOnboard();
  }
});
$('#onboardClose').addEventListener('click', closeOnboard);

$$('.role-card').forEach(card => card.addEventListener('click', () => {
  draft.role = card.dataset.role;
  draft.answers = {};
  $$('.role-card').forEach(c => c.classList.toggle('selected', c === card));
  $('#toStep2').disabled = false;
  renderQuestions();
}));
$('#toStep2').addEventListener('click', () => { if (draft.role) setStep(2); });
$('#backTo1').addEventListener('click', () => setStep(1));
$('#toStep3').addEventListener('click', () => { if (!$('#toStep3').disabled) setStep(3); });
$('#backTo2').addEventListener('click', () => setStep(2));

$('#createAccount').addEventListener('click', () => {
  const name = $('#userName').value.trim();
  const email = $('#userEmail').value.trim();
  let ok = true;
  $('#nameError').hidden = !!name; $('#emailError').hidden = /^\S+@\S+\.\S+$/.test(email);
  $('#userName').classList.toggle('invalid', !name);
  $('#userEmail').classList.toggle('invalid', !/^\S+@\S+\.\S+$/.test(email));
  if (!name) ok = false;
  if (!/^\S+@\S+\.\S+$/.test(email)) ok = false;
  if (!ok) return;
  profile = { name, email, role:draft.role, answers:{...draft.answers}, createdAt:new Date().toISOString() };
  write(KEYS.profile, profile);
  checks.account = true; checks.answers = true;
  write(KEYS.checks, checks);
  updateHeader();
  renderDashboard();
  switchTab('overview');
  showView('dashboard');
  toast(`اکانتت ساخته شد، ${name}! این داشبورد مال توست.`);
});

$$('.dash-nav-item').forEach(b => b.addEventListener('click', () => switchTab(b.dataset.tab)));
$$('[data-goto]').forEach(b => b.addEventListener('click', () => switchTab(b.dataset.goto)));

document.addEventListener('click', e => {
  const req = e.target.closest('[data-request]');
  if (req) { openModal(req.dataset.request); return; }
  if (e.target.closest('[data-close-modal]')) closeModal();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && modalOpen) closeModal();
});
$('#logoutBtn').addEventListener('click', () => {
  profile = null;
  showView('landing');
  updateHeader();
  toast('از اکانتت خارج شدی. میتونی دوباره وارد شی.');
});
$('#editProfile').addEventListener('click', () => openOnboard());
$('#resetAccount').addEventListener('click', () => {
  profile = null;
  write(KEYS.profile, null);
  write(KEYS.orders, []);
  write(KEYS.checks, { account:false, answers:false, review:false, request:false });
  orders = []; checks = { account:false, answers:false, review:false, request:false };
  updateHeader(); showView('landing'); toast('اکانت و اطلاعاتش پاک شد.');
});

$('#requestForm').addEventListener('submit', e => {
  e.preventDefault();
  const subject = $('#requestSubject').value;
  const name = $('#requestName').value.trim();
  const contact = $('#requestContact').value.trim();
  const desc = $('#requestDesc').value.trim();
  if (!name || !contact) return;
  orders.unshift({ id:Date.now(), subject, name, contact, desc,
    date:new Date().toLocaleDateString('fa-IR', { day:'numeric', month:'long', year:'numeric' }) });
  write(KEYS.orders, orders);
  checks.request = true; write(KEYS.checks, checks);
  closeModal();
  renderChecklist();
  if (profile) { renderOrders(); renderSettings(); switchTab('orders'); }
  toast('درخواستت ثبت شد! توی «درخواستهای من» میتونی ببینیش.');
});

/* -------------------- boot -------------------- */
updateHeader();
if (profile) {
  renderDashboard();
  showView('dashboard');
} else {
  showView('landing');
}
