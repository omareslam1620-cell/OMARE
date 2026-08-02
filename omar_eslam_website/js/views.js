/* ============================================================
   Omar Eslam Code Studio — Screen views
   Each function returns an HTML string for #view. Interactive
   behaviour is wired via inline onclick calling small helper
   functions defined alongside each view.
   ============================================================ */

const Views = {};

/* ---------------- 1. Splash ---------------- */
Views.splash = () => {
  setTimeout(() => {
    const onboarded = localStorage.getItem('oe_onboarded') === 'true';
    location.hash = onboarded ? '#/login' : '#/onboarding';
  }, 1800);
  return `
    <div class="col" style="min-height:100vh;align-items:center;justify-content:center;text-align:center;padding:32px">
      <div style="width:120px;height:120px;border:3px solid var(--primary);border-radius:50%;
                  display:flex;align-items:center;justify-content:center;position:relative;margin-bottom:24px;
                  animation:popIn .6s cubic-bezier(.2,1.4,.4,1)">
        ${Icon('code', 'style="font-size:52px;color:var(--primary-dark)"')}
        <span style="position:absolute;top:14px;right:8px;font-size:26px;font-weight:800;color:var(--accent)">E</span>
      </div>
      <h1 class="text-h1">Omar Eslam<br><span class="text-accent-c">Code Studio</span></h1>
      <p class="text-body text-secondary mt-3">تعلم البرمجة. ابنِ مستقبلك.</p>
      <div class="mt-6" style="width:26px;height:26px;border:3px solid var(--border);border-top-color:var(--accent);
                  border-radius:50%;animation:spin .8s linear infinite"></div>
    </div>
    <style>
      @keyframes popIn { from{transform:scale(.6);opacity:0} to{transform:scale(1);opacity:1} }
      @keyframes spin { to { transform: rotate(360deg) } }
    </style>`;
};

/* ---------------- 2. Onboarding ---------------- */
const ONBOARD_SLIDES = [
  { icon: 'rocket_launch', color: 'var(--primary)', title: 'ابدأ رحلتك في البرمجة', body: 'تعلم Python وHTML وJavaScript والمزيد من خلال دروس تفاعلية مصممة بعناية.' },
  { icon: 'emoji_events', color: 'var(--accent)', title: 'اكسب نقاط واحصل على إنجازات', body: 'حافظ على تتابعك اليومي، اجمع نقاط الخبرة، وافتح شارات جديدة مع كل تقدم.' },
  { icon: 'workspace_premium', color: 'var(--success)', title: 'احصل على شهادات معتمدة', body: 'أكمل الدورات واحصل على شهادات تثبت مهاراتك البرمجية الجديدة.' },
];
let onboardIndex = 0;
function onboardGo(i) {
  onboardIndex = Math.max(0, Math.min(ONBOARD_SLIDES.length - 1, i));
  renderOnboardSlide();
}
function onboardNext() {
  if (onboardIndex === ONBOARD_SLIDES.length - 1) { finishOnboarding(); return; }
  onboardGo(onboardIndex + 1);
}
function finishOnboarding() {
  localStorage.setItem('oe_onboarded', 'true');
  location.hash = '#/login';
}
function renderOnboardSlide() {
  const s = ONBOARD_SLIDES[onboardIndex];
  const slideEl = document.getElementById('onboard-slide');
  const dotsEl = document.getElementById('onboard-dots');
  const btnEl = document.getElementById('onboard-btn');
  if (!slideEl) return;
  slideEl.style.opacity = 0;
  setTimeout(() => {
    slideEl.innerHTML = `
      <div style="width:190px;height:190px;border-radius:50%;background:${s.color}1F;
                  display:flex;align-items:center;justify-content:center;margin:0 auto 36px">
        ${Icon(s.icon, `style="font-size:84px;color:${s.color}"`)}
      </div>
      <h2 class="text-h1">${s.title}</h2>
      <p class="text-body text-secondary mt-3">${s.body}</p>`;
    slideEl.style.opacity = 1;
  }, 150);
  dotsEl.innerHTML = ONBOARD_SLIDES.map((_, i) => `
    <span style="display:inline-block;height:8px;width:${i === onboardIndex ? 26 : 8}px;border-radius:8px;
      background:${i === onboardIndex ? 'var(--primary)' : 'var(--border)'};margin:0 3px;transition:all .25s"></span>
  `).join('');
  btnEl.textContent = onboardIndex === ONBOARD_SLIDES.length - 1 ? 'ابدأ الآن' : 'التالي';
}
Views.onboarding = () => {
  onboardIndex = 0;
  setTimeout(renderOnboardSlide, 0);
  return `
    <div class="col" style="min-height:100vh">
      <div style="padding:16px"><button class="btn-ghost" onclick="finishOnboarding()">تخطي</button></div>
      <div class="col" style="flex:1;align-items:center;justify-content:center;text-align:center;padding:0 32px">
        <div id="onboard-slide" style="transition:opacity .15s"></div>
      </div>
      <div style="text-align:center;margin-bottom:24px" id="onboard-dots"></div>
      <div class="container" style="margin-bottom:32px">
        <button class="btn btn-primary btn-block" id="onboard-btn" onclick="onboardNext()">التالي</button>
      </div>
    </div>`;
};

/* ---------------- 3. Login ---------------- */
function doLogin(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value.trim();
  const pass = document.getElementById('login-pass').value;
  const errEl = document.getElementById('login-error');
  if (!email || pass.length < 6) {
    errEl.textContent = 'يرجى إدخال بريد إلكتروني وكلمة مرور صحيحة (6 أحرف على الأقل)';
    errEl.style.display = 'block';
    return;
  }
  Store.login(email);
  location.hash = '#/home';
}
function togglePassVisibility(inputId, btnEl) {
  const input = document.getElementById(inputId);
  const isPass = input.type === 'password';
  input.type = isPass ? 'text' : 'password';
  btnEl.textContent = isPass ? 'visibility' : 'visibility_off';
}
Views.login = () => `
  <div class="container" style="padding-top:24px">
    <div class="icon-tile" style="background:#1348C71A;color:var(--primary);width:64px;height:64px;border-radius:18px">${Icon('code')}</div>
    <h1 class="text-h1 mt-5">أهلاً بعودتك 👋</h1>
    <p class="text-body text-secondary mt-2">سجّل الدخول لمتابعة رحلتك التعليمية</p>

    <form onsubmit="doLogin(event)" class="mt-6">
      <div class="field">
        <label>البريد الإلكتروني</label>
        <div class="input-wrap">
          <input type="email" id="login-email" placeholder="example@email.com" value="omar@example.com" required>
          <span class="icon-prefix">${Icon('mail')}</span>
        </div>
      </div>
      <div class="field">
        <label>كلمة المرور</label>
        <div class="input-wrap">
          <input type="password" id="login-pass" placeholder="••••••••" value="123456" required>
          <span class="icon-prefix">${Icon('lock')}</span>
          <button type="button" class="icon-suffix" onclick="togglePassVisibility('login-pass', this)">${Icon('visibility_off')}</button>
        </div>
      </div>
      <div style="text-align:left"><button type="button" class="btn-ghost" onclick="toast('رابط إعادة التعيين تجريبي')">نسيت كلمة المرور؟</button></div>
      <div id="login-error" class="text-small text-error mt-2" style="display:none"></div>
      <button type="submit" class="btn btn-primary btn-block mt-4">تسجيل الدخول</button>
    </form>

    <div class="row gap-md mt-5">
      <div style="flex:1;height:1px;background:var(--border)"></div>
      <span class="text-small text-secondary">أو</span>
      <div style="flex:1;height:1px;background:var(--border)"></div>
    </div>
    <button class="btn btn-outline btn-block mt-5" onclick="Store.login('guest@demo.com');location.hash='#/home'">
      ${Icon('g_mobiledata', 'style="font-size:26px"')} المتابعة باستخدام Google
    </button>

    <p class="text-body text-secondary mt-6" style="text-align:center;padding-bottom:24px">
      ليس لديك حساب؟ <a href="#/signup" class="text-primary-c" style="font-weight:700">إنشاء حساب</a>
    </p>
  </div>`;

/* ---------------- 4. Signup ---------------- */
function doSignup(e) {
  e.preventDefault();
  const name = document.getElementById('signup-name').value.trim();
  const email = document.getElementById('signup-email').value.trim();
  const pass = document.getElementById('signup-pass').value;
  const agree = document.getElementById('signup-agree').checked;
  const errEl = document.getElementById('signup-error');
  if (!name || !email || pass.length < 6 || !agree) {
    errEl.textContent = 'يرجى تعبئة جميع الحقول والموافقة على الشروط';
    errEl.style.display = 'block';
    return;
  }
  Store.state.user.name = name;
  Store.login(email);
  location.hash = '#/home';
}
Views.signup = () => `
  ${TopBar({ title: '', back: true })}
  <div class="container">
    <h1 class="text-h1">أنشئ حسابك 🚀</h1>
    <p class="text-body text-secondary mt-2">ابدأ رحلتك التعليمية في البرمجة اليوم</p>

    <form onsubmit="doSignup(event)" class="mt-6">
      <div class="field">
        <label>الاسم الكامل</label>
        <div class="input-wrap">
          <input type="text" id="signup-name" placeholder="مثال: عمر إسلام" required>
          <span class="icon-prefix">${Icon('person')}</span>
        </div>
      </div>
      <div class="field">
        <label>البريد الإلكتروني</label>
        <div class="input-wrap">
          <input type="email" id="signup-email" placeholder="example@email.com" required>
          <span class="icon-prefix">${Icon('mail')}</span>
        </div>
      </div>
      <div class="field">
        <label>كلمة المرور</label>
        <div class="input-wrap">
          <input type="password" id="signup-pass" placeholder="6 أحرف على الأقل" required>
          <span class="icon-prefix">${Icon('lock')}</span>
          <button type="button" class="icon-suffix" onclick="togglePassVisibility('signup-pass', this)">${Icon('visibility_off')}</button>
        </div>
      </div>
      <label class="row gap-sm text-small text-secondary" style="cursor:pointer">
        <input type="checkbox" id="signup-agree" checked style="width:18px;height:18px">
        أوافق على شروط الاستخدام وسياسة الخصوصية
      </label>
      <div id="signup-error" class="text-small text-error mt-2" style="display:none"></div>
      <button type="submit" class="btn btn-primary btn-block mt-4">إنشاء حساب</button>
    </form>

    <p class="text-body text-secondary mt-6" style="text-align:center;padding-bottom:24px">
      لديك حساب بالفعل؟ <a href="#/login" class="text-primary-c" style="font-weight:700">تسجيل الدخول</a>
    </p>
  </div>`;

/* ---------------- 5. Home ---------------- */
Views.home = () => {
  const u = Store.state.user;
  const inProgress = DB.inProgressCourses();
  const popular = DB.popularCourses();
  const unread = Store.unreadCount();
  const cartCount = Store.state.cart.length;
  return `
    <div class="topbar">
      <button class="btn-icon">${Icon('menu')}</button>
      <div style="flex:1;cursor:pointer" onclick="location.hash='#/profile'">
        <div class="text-title">${u.name}</div>
        <div class="text-caption text-accent-c">Code Studio</div>
      </div>
      <button class="btn-icon" onclick="location.hash='#/cart'">
        ${Icon('shopping_cart')}
        ${cartCount > 0 ? `<span class="badge-count">${cartCount}</span>` : ''}
      </button>
      <button class="btn-icon" onclick="location.hash='#/notifications'">
        ${Icon('notifications')}
        ${unread > 0 ? `<span class="badge-dot"></span>` : ''}
      </button>
    </div>
    <div class="container">
      <div style="border-radius:24px;padding:22px;background:linear-gradient(135deg,#0B2E8A,#1348C7,#3B6BFF);color:#fff">
        <div class="row between">
          <div class="text-h3">مرحباً ${u.name.split(' ')[0]}! 👋</div>
          <button class="btn-icon" style="background:rgba(255,255,255,.15);color:#fff" onclick="location.hash='#/xp-level'">${Icon('rocket_launch')}</button>
        </div>
        <p class="text-body mt-1" style="color:rgba(255,255,255,.85)">استمر في التعلم، أنت على الطريق الصحيح!</p>
        <div class="row between mt-4"><span class="text-small">مستوى ${u.level}</span><span class="text-small">${u.xp} / ${u.xpToNext} XP</span></div>
        <div class="progress-track mt-2" style="background:rgba(255,255,255,.25)">
          <div class="progress-fill" style="width:${(u.xp / u.xpToNext) * 100}%"></div>
        </div>
      </div>

      <div class="row between mt-6 mb-3"><h3 class="text-h3">مسارات التعلم</h3><button class="btn-ghost" onclick="location.hash='#/categories'">عرض الكل</button></div>
      <div class="hscroll">${LANGUAGES.map(t => LanguageTile(t)).join('')}</div>

      ${inProgress.length ? `
        <h3 class="text-h3 mt-6 mb-3">استكمل حيث توقفت</h3>
        <div class="col" style="gap:12px">${inProgress.map(c => ContinueCourseCard(c)).join('')}</div>
      ` : ''}

      <h3 class="text-h3 mt-6 mb-3">تحديات اليوم 🔥</h3>
      <div class="card pressable row gap-md" onclick="location.hash='#/challenges'">
        <div class="icon-tile" style="background:#FF8A1E24;color:var(--accent)">${Icon('emoji_events')}</div>
        <div class="col" style="flex:1">
          <div class="text-title">حل 3 تمارين في JavaScript</div>
          <div class="text-small text-success mt-1">+50 XP</div>
        </div>
      </div>

      <div class="row between mt-6 mb-3"><h3 class="text-h3">الأكثر شعبية 🔥</h3><button class="btn-ghost" onclick="location.hash='#/all-courses'">عرض الكل</button></div>
      <div class="hscroll">${popular.map(c => `<div style="min-width:210px">${CourseGridCard(c)}</div>`).join('')}</div>
    </div>`;
};

/* ---------------- 6. Search ---------------- */
function doSearch(q) {
  const results = DB.search(q);
  const resultsEl = document.getElementById('search-results');
  const suggestEl = document.getElementById('search-suggestions');
  if (!q.trim()) {
    suggestEl.style.display = 'block';
    resultsEl.innerHTML = '';
    return;
  }
  suggestEl.style.display = 'none';
  resultsEl.innerHTML = results.length
    ? `<div class="col" style="gap:12px">${results.map(c => ContinueCourseCard(c)).join('')}</div>`
    : EmptyState('search_off', 'لا توجد نتائج', 'جرّب كلمات بحث أخرى مثل اسم لغة برمجة.');
}
Views.search = () => `
  ${TopBar({ title: 'البحث', back: true })}
  <div class="container">
    <div class="input-wrap">
      <input type="search" placeholder="ابحث عن دورة أو لغة برمجة..." oninput="doSearch(this.value)" autofocus>
      <span class="icon-prefix">${Icon('search')}</span>
    </div>
    <div id="search-suggestions" class="mt-5">
      <div class="text-title mb-3">عمليات بحث شائعة</div>
      <div class="row gap-sm" style="flex-wrap:wrap">
        ${['Python', 'HTML', 'Flutter', 'JavaScript'].map(s => `<button class="chip" onclick="document.querySelector('input[type=search]').value='${s}'; doSearch('${s}')">${s}</button>`).join('')}
      </div>
    </div>
    <div id="search-results" class="mt-5"></div>
  </div>`;

/* ---------------- 7. Categories ---------------- */
Views.categories = () => `
  ${TopBar({ title: 'لغات البرمجة', actions: `<button class="btn-icon" onclick="location.hash='#/search'">${Icon('search')}</button>` })}
  <div class="container">
    <div class="grid-2">
      <div class="card pressable col" style="background:var(--primary);color:#fff" onclick="location.hash='#/all-courses'">
        ${Icon('apps', 'style="font-size:30px"')}
        <div class="spacer"></div>
        <div style="font-weight:800;font-size:16px">جميع الدورات</div>
        <div class="text-small mt-1" style="opacity:.8">تصفح كل الدورات والفلاتر</div>
      </div>
      ${LANGUAGES.map(t => `
        <div class="card pressable col" onclick="openLanguageSheet('${t.id}')">
          <div class="icon-tile" style="background:${t.color}24;color:${t.color}">${Icon(t.icon)}</div>
          <div class="spacer"></div>
          <div class="text-title">${t.name}</div>
          <div class="text-small text-secondary mt-1">${t.courses} دورة • ${t.lessons} درس</div>
        </div>
      `).join('')}
    </div>
  </div>`;

/* ---------------- 8. All Courses + Filters ---------------- */
let allCoursesTab = 'all';
let allCoursesFilters = { level: null, maxHours: null };
function setAllCoursesTab(tab) { allCoursesTab = tab; renderAllCoursesList(); }
function applyAllCoursesFilters() {
  closeSheet();
  renderAllCoursesList();
}
function resetAllCoursesFilters() {
  allCoursesFilters = { level: null, maxHours: null };
  applyAllCoursesFilters();
}
function renderAllCoursesList() {
  let list = allCoursesTab === 'popular' ? DB.popularCourses() : allCoursesTab === 'inProgress' ? DB.inProgressCourses() : COURSES;
  if (allCoursesFilters.level) list = list.filter(c => c.level === allCoursesFilters.level);
  if (allCoursesFilters.maxHours) list = list.filter(c => c.hours <= allCoursesFilters.maxHours);
  document.querySelectorAll('.ac-tab').forEach(el => el.classList.toggle('active', el.dataset.tab === allCoursesTab));
  const grid = document.getElementById('ac-grid');
  grid.innerHTML = list.length ? `<div class="grid-2">${list.map(c => CourseGridCard(c)).join('')}</div>`
    : EmptyState('filter_alt_off', 'لا توجد نتائج', 'جرّب تعديل الفلاتر المستخدمة.');
}
function openAllCoursesFilterSheet() {
  openSheet(`
    <div class="row between mb-4"><h3 class="text-h3">الفلاتر</h3><button class="btn-ghost" onclick="resetAllCoursesFilters()">إعادة تعيين</button></div>
    <div class="text-title mb-2">المستوى</div>
    <div class="row gap-sm mb-5" style="flex-wrap:wrap">
      ${['beginner', 'intermediate', 'advanced'].map(l => `
        <button class="chip ${allCoursesFilters.level === l ? 'active' : ''}" onclick="allCoursesFilters.level = allCoursesFilters.level==='${l}'?null:'${l}'; openAllCoursesFilterSheet()">${DB.levelLabel(l)}</button>
      `).join('')}
    </div>
    <div class="text-title mb-2">المدة</div>
    <div class="row gap-sm mb-5" style="flex-wrap:wrap">
      ${[[5, 'أقل من 5 ساعات'], [10, '5 - 10 ساعات'], [100, 'كل المدد']].map(([h, label]) => `
        <button class="chip ${allCoursesFilters.maxHours === h ? 'active' : ''}" onclick="allCoursesFilters.maxHours = allCoursesFilters.maxHours===${h}?null:${h}; openAllCoursesFilterSheet()">${label}</button>
      `).join('')}
    </div>
    <button class="btn btn-primary btn-block" onclick="applyAllCoursesFilters()">تطبيق الفلاتر</button>
  `);
}
Views.allCourses = () => {
  allCoursesTab = 'all'; allCoursesFilters = { level: null, maxHours: null };
  setTimeout(renderAllCoursesList, 0);
  return `
    ${TopBar({ title: 'جميع الدورات', back: true, actions: `<button class="btn-icon" onclick="location.hash='#/search'">${Icon('search')}</button>` })}
    <div class="container">
      <div class="row gap-sm" style="overflow-x:auto">
        <button class="chip ac-tab active" data-tab="all" onclick="setAllCoursesTab('all')">الكل</button>
        <button class="chip ac-tab" data-tab="popular" onclick="setAllCoursesTab('popular')">الأكثر شعبية</button>
        <button class="chip ac-tab" data-tab="inProgress" onclick="setAllCoursesTab('inProgress')">قيد التقدم</button>
        <span class="spacer"></span>
        <button class="btn-icon" onclick="openAllCoursesFilterSheet()">${Icon('tune')}</button>
      </div>
      <div id="ac-grid" class="mt-4"></div>
    </div>`;
};

/* ---------------- 9. Course Details ---------------- */
function toggleFav(id) { Store.toggleFavorite(id); renderCourseDetailsActions(id); }
function renderCourseDetailsActions(id) {
  const el = document.getElementById('fav-btn');
  if (el) el.innerHTML = Icon(Store.isFavorite(id) ? 'bookmark' : 'bookmark_border');
}
function setDetailsTab(tab, id) {
  document.querySelectorAll('.cd-tab').forEach(el => {
    const isActive = el.dataset.tab === tab;
    el.classList.toggle('active', isActive);
    el.style.color = isActive ? 'var(--primary)' : 'var(--text-secondary)';
    el.style.borderBottom = isActive ? '2px solid var(--primary)' : 'none';
  });
  document.getElementById('cd-tab-content').innerHTML = CourseDetailsTabs[tab](DB.getCourse(id));
}
const CourseDetailsTabs = {
  about: (c) => `
    <p class="text-body text-secondary mt-4">${c.description}</p>
    <div class="text-title mt-5 mb-3">ماذا ستتعلم</div>
    ${c.learn.map(l => `<div class="row gap-sm mb-3">${Icon('check_circle', 'style="color:var(--success);font-size:18px"')} <span class="text-body">${l}</span></div>`).join('')}
  `,
  content: (c) => `
    <div class="row between mt-4"><span class="text-h3" style="color:${c.color}">${Math.round(c.progress * 100)}%</span><span class="text-small text-secondary">${c.completedLessons} / ${c.lessons.length} درس</span></div>
    <div class="progress-track mt-2"><div class="progress-fill" style="width:${c.progress * 100}%;background:${c.color}"></div></div>
    <div class="col mt-4" style="gap:2px">
      ${c.lessons.map((l, i) => {
        const locked = l.status === 'locked';
        const done = l.status === 'completed';
        return `
          <div class="row gap-md ${locked ? '' : 'pressable'}" style="padding:10px 0" ${locked ? '' : `onclick="location.hash='#/lesson/${c.id}/${l.id}'"`}>
            <div style="width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0;
              background:${done ? '#17B26A24' : locked ? 'var(--surface-variant)' : c.color + '24'};color:${done ? 'var(--success)' : locked ? 'var(--text-secondary)' : c.color}">
              ${Icon(done ? 'check' : locked ? 'lock' : 'play_arrow', 'style="font-size:18px"')}
            </div>
            <div class="col" style="flex:1"><div class="text-body">${i + 1}. ${l.title}</div><div class="text-caption text-secondary mt-1">${l.duration}</div></div>
          </div>`;
      }).join('')}
    </div>
  `,
  reviews: (c) => {
    const reviews = [['سارة أحمد', 5, 'محتوى ممتاز وشرح مبسط جداً، استفدت كثيراً!'], ['محمد علي', 4, 'دورة رائعة لكن أتمنى المزيد من الأمثلة العملية.'], ['ليلى حسن', 5, 'أفضل دورة برمجة جربتها على الإطلاق.']];
    return `<div class="col mt-4" style="gap:20px">${reviews.map(([name, stars, text]) => `
      <div class="row gap-md" style="align-items:flex-start">
        <div style="width:40px;height:40px;border-radius:50%;background:${c.color}24;color:${c.color};display:flex;align-items:center;justify-content:center;font-weight:800;flex-shrink:0">${name[0]}</div>
        <div class="col">
          <div class="text-title">${name}</div>
          <div class="row mt-1">${Array.from({ length: 5 }).map((_, i) => Icon('star', `style="font-size:14px;color:${i < stars ? '#FFB800' : 'var(--text-secondary)'}"`)).join('')}</div>
          <div class="text-small text-secondary mt-2">${text}</div>
        </div>
      </div>`).join('')}</div>`;
  },
};
function courseBottomBar(c) {
  const needsPurchase = c.price > 0 && c.progress === 0 && c.completedLessons === 0;
  if (needsPurchase) {
    return `
      <div class="row gap-md" style="padding:10px 20px 20px">
        <button class="btn-icon" style="width:56px;height:56px;background:${c.color}1A;color:${c.color}" onclick="Store.addToCart('${c.id}');toast('أُضيف للسلة');renderCartBadgeEverywhere()">${Icon(Store.inCart(c.id) ? 'shopping_cart' : 'add_shopping_cart')}</button>
        <button class="btn btn-primary" style="flex:1;background:${c.color}" onclick="Store.addToCart('${c.id}');location.hash='#/checkout'">
          ${Icon('shopping_bag')} اشترِ الآن • $${c.price.toFixed(2)}
        </button>
      </div>`;
  }
  return `
    <div class="row gap-md" style="padding:10px 20px 20px">
      <button class="btn-icon" style="width:56px;height:56px" onclick="Store.isDownloaded('${c.id}') ? null : (Store.download('${c.id}'), toast('تم التحميل ✅'), setDetailsTab('content','${c.id}'))">
        ${Icon(Store.isDownloaded(c.id) ? 'download_done' : 'download')}
      </button>
      <button class="btn btn-primary" style="flex:1;background:${c.color}" onclick="location.hash='#/lesson/${c.id}/${c.lessons[0].id}'">
        ${Icon('play_arrow')} ${c.progress > 0 ? 'استكمل الدورة' : 'ابدأ الدورة الآن'}
      </button>
    </div>`;
}
Views.courseDetails = (params) => {
  const c = DB.getCourse(params.id);
  if (!c) return EmptyState('error', 'الدورة غير موجودة', '');
  return `
    <div style="height:220px;background:linear-gradient(135deg, ${c.color}, ${c.color}CC);display:flex;align-items:center;justify-content:center;position:relative">
      <button class="btn-icon" style="position:absolute;top:14px;right:14px;background:rgba(0,0,0,.25);color:#fff" onclick="history.back()">${Icon('arrow_forward')}</button>
      <button class="btn-icon" style="position:absolute;top:14px;left:60px;background:rgba(0,0,0,.25);color:#fff" onclick="location.hash='#/share/${c.id}'">${Icon('share')}</button>
      <button id="fav-btn" class="btn-icon" style="position:absolute;top:14px;left:14px;background:rgba(0,0,0,.25);color:#fff" onclick="toggleFav('${c.id}')">${Icon(Store.isFavorite(c.id) ? 'bookmark' : 'bookmark_border')}</button>
      ${Icon(c.icon, 'style="font-size:88px;color:rgba(255,255,255,.9)"')}
    </div>
    <div class="container mt-5">
      ${c.popular ? `<div class="row gap-sm mb-3" style="background:#FF8A1E24;border-radius:20px;padding:5px 10px;width:fit-content">${Icon('local_fire_department', 'style="font-size:14px;color:var(--accent)"')}<span class="text-caption text-accent-c">الأكثر شعبية</span></div>` : ''}
      <h1 class="text-h1">${c.title}</h1>
      <p class="text-body text-secondary mt-2">${c.subtitle}</p>
      <div class="row gap-sm mt-4" style="flex-wrap:wrap">
        <span class="chip">${Icon('bar_chart', 'style="font-size:14px"')} ${DB.levelLabel(c.level)}</span>
        <span class="chip">${Icon('schedule', 'style="font-size:14px"')} ${c.hours} ساعات</span>
        <span class="chip">${Icon('menu_book', 'style="font-size:14px"')} ${c.lessonsCount} درس</span>
      </div>
      <div class="row between mt-4">
        <div>${priceHtml(c)}</div>
        <div class="row gap-sm">${Icon('star', 'style="font-size:18px;color:#FFB800"')}<span class="text-small text-secondary">${c.rating} (${c.students})</span></div>
      </div>
      <div class="row gap-md mt-5" style="border-bottom:1px solid var(--border)">
        <button class="cd-tab active" data-tab="about" style="background:none;border:none;padding:10px 4px;font-weight:700;font-family:inherit;cursor:pointer;color:var(--primary);border-bottom:2px solid var(--primary)" onclick="setDetailsTab('about','${c.id}')">عن الدورة</button>
        <button class="cd-tab" data-tab="content" style="background:none;border:none;padding:10px 4px;font-weight:700;font-family:inherit;cursor:pointer;color:var(--text-secondary)" onclick="setDetailsTab('content','${c.id}')">محتوى الدورة</button>
        <button class="cd-tab" data-tab="reviews" style="background:none;border:none;padding:10px 4px;font-weight:700;font-family:inherit;cursor:pointer;color:var(--text-secondary)" onclick="setDetailsTab('reviews','${c.id}')">المراجعات</button>
      </div>
      <div id="cd-tab-content">${CourseDetailsTabs.about(c)}</div>
    </div>
    <div style="position:sticky;bottom:0;background:var(--bg)">${courseBottomBar(c)}</div>`;
};

/* ---------------- 10. Lesson ---------------- */
Views.lesson = (params) => {
  const c = DB.getCourse(params.courseId);
  const l = c.lessons.find(x => x.id === params.lessonId) || c.lessons[0];
  const typeLabel = { video: 'فيديو تعليمي', reading: 'قراءة', interactive: 'درس تفاعلي', quiz: 'اختبار', challenge: 'تحدي برمجي' }[l.type];
  const typeIcon = { video: 'play_circle', reading: 'menu_book', interactive: 'terminal', quiz: 'quiz', challenge: 'emoji_events' }[l.type];
  return `
    ${TopBar({ title: l.title, back: true })}
    <div style="aspect-ratio:16/9;background:#000;display:flex;align-items:center;justify-content:center;position:relative">
      ${Icon('play_circle', 'style="font-size:64px;color:rgba(255,255,255,.9)"')}
      <span style="position:absolute;bottom:12px;left:12px;background:rgba(0,0,0,.6);color:#fff;padding:3px 8px;border-radius:6px;font-size:12px">${l.duration}</span>
    </div>
    <div class="container mt-5">
      <div class="row gap-sm">${Icon(typeIcon, `style="font-size:18px;color:${c.color}"`)} <span class="text-small" style="color:${c.color}">${typeLabel}</span></div>
      <h2 class="text-h2 mt-3">${l.title}</h2>
      <p class="text-body text-secondary mt-3">في هذا الدرس ستتعلم المفاهيم الأساسية خطوة بخطوة مع أمثلة عملية تطبيقية تساعدك على الفهم والتطبيق الفوري لما تتعلمه.</p>
      ${l.type === 'interactive' ? `<button class="btn btn-outline mt-4" onclick="location.hash='#/code-editor/${c.languageId}'">${Icon('code')} جرّب الكود بنفسك</button>` : ''}
      <div class="row gap-sm mt-5" style="background:var(--surface-variant);border-radius:16px;padding:16px">
        ${Icon('lightbulb', 'style="color:var(--accent)"')}
        <span class="text-small">نصيحة: راجع الدرس مرة أخرى إذا لم تفهم أي جزء قبل الانتقال للاختبار.</span>
      </div>
    </div>
    <div class="container mt-5" style="padding-bottom:20px">
      <button class="btn btn-primary btn-block" id="lesson-btn" style="background:${c.color}" onclick="completeLessonBtn('${c.id}')">إنهاء الدرس ✓</button>
    </div>`;
};
function completeLessonBtn(courseId) {
  const btn = document.getElementById('lesson-btn');
  if (btn.dataset.done) { location.hash = `#/quiz/${courseId}`; return; }
  btn.dataset.done = '1';
  btn.textContent = 'إكمال والانتقال للاختبار';
  Store.completeLesson();
  toast('أحسنت! حصلت على +20 XP 🎉');
}

/* ---------------- 11. Code Editor ---------------- */
Views.codeEditor = (params) => {
  const lang = params.language || 'python';
  const code = CODE_STARTERS[lang] || CODE_STARTERS.python;
  return `
    <div style="background:#1E1E2E;min-height:100vh" class="col">
      <div class="topbar" style="background:#1E1E2E;color:#fff">
        <button class="btn-icon" style="background:transparent;color:#fff" onclick="history.back()">${Icon('arrow_forward')}</button>
        <div class="title" style="color:#fff">محرر الكود — ${lang.toUpperCase()}</div>
        <button class="btn-icon" style="background:transparent;color:#fff" onclick="document.getElementById('code-input').value = CODE_STARTERS['${lang}'] || ''">${Icon('restart_alt')}</button>
      </div>
      <textarea id="code-input" spellcheck="false" style="flex:2;min-height:220px;background:#282A36;color:#f8f8f2;border:none;
        padding:16px;font-family:'Courier New',monospace;font-size:14px;line-height:1.6;resize:none;outline:none">${code}</textarea>
      <div style="padding:12px;background:#1E1E2E">
        <button class="btn btn-block" style="background:var(--success);color:#fff" onclick="runCode('${lang}')" id="run-btn">
          ${Icon('play_arrow')} تشغيل الكود
        </button>
      </div>
      <div style="min-height:120px;max-height:180px;overflow-y:auto;background:#11121C;padding:16px">
        <div class="text-caption" style="color:rgba(255,255,255,.5)">المخرجات</div>
        <pre id="code-output" style="color:#9CFFB0;font-family:'Courier New',monospace;font-size:13px;margin-top:8px;white-space:pre-wrap">// اضغط "تشغيل الكود" لرؤية النتيجة</pre>
      </div>
    </div>`;
};
function runCode(lang) {
  const btn = document.getElementById('run-btn');
  const out = document.getElementById('code-output');
  btn.disabled = true; btn.textContent = 'جارِ التشغيل...';
  const simulated = {
    python: 'Hello, Omar!\nLearning Python 🐍 0\nLearning Python 🐍 1\nLearning Python 🐍 2\n\n✅ تم التنفيذ بنجاح',
    javascript: 'Hello, Omar!\n\n✅ تم التنفيذ بنجاح',
    sql: '| name  | level |\n|-------|-------|\n| Omar  | 12    |\n\n✅ تم تنفيذ الاستعلام بنجاح',
  };
  setTimeout(() => {
    out.textContent = simulated[lang] || '✅ تم التنفيذ بنجاح — لا توجد أخطاء';
    btn.disabled = false;
    btn.innerHTML = `${Icon('play_arrow')} تشغيل الكود`;
  }, 700);
}

/* ---------------- 12. Quiz ---------------- */
let quizState = { index: 0, correct: 0, answered: false };
Views.quiz = (params) => {
  quizState = { index: 0, correct: 0, answered: false, courseId: params.courseId };
  return renderQuizQuestion();
};
function renderQuizQuestion() {
  if (quizState.index >= QUIZ_QUESTIONS.length) return renderQuizResults();
  const q = QUIZ_QUESTIONS[quizState.index];
  return `
    <div class="topbar"><div class="title">اختبار سريع</div><button class="btn-icon" onclick="history.back()">${Icon('close')}</button></div>
    <div class="container">
      <div class="progress-track"><div class="progress-fill" style="width:${((quizState.index + 1) / QUIZ_QUESTIONS.length) * 100}%;background:var(--primary)"></div></div>
      <div class="text-small text-secondary mt-2">السؤال ${quizState.index + 1} من ${QUIZ_QUESTIONS.length}</div>
      <h2 class="text-h3 mt-4">${q.q}</h2>
      <div class="col mt-5" style="gap:12px" id="quiz-options">
        ${q.options.map((opt, i) => `
          <div class="quiz-option" data-i="${i}" style="padding:16px;border-radius:16px;border:1.5px solid var(--border);cursor:pointer;background:var(--surface)" onclick="answerQuiz(${i})">
            <span class="text-body">${opt}</span>
          </div>`).join('')}
      </div>
      <div id="quiz-explain"></div>
      <button class="btn btn-primary btn-block mt-5" id="quiz-next-btn" disabled onclick="nextQuizQuestion()">
        ${quizState.index === QUIZ_QUESTIONS.length - 1 ? 'إنهاء الاختبار' : 'السؤال التالي'}
      </button>
    </div>`;
}
function answerQuiz(i) {
  if (quizState.answered) return;
  quizState.answered = true;
  const q = QUIZ_QUESTIONS[quizState.index];
  const correct = i === q.correct;
  if (correct) { quizState.correct++; Store.addXp(10); }
  document.querySelectorAll('.quiz-option').forEach(el => {
    const idx = parseInt(el.dataset.i);
    if (idx === q.correct) { el.style.background = '#17B26A1A'; el.style.borderColor = 'var(--success)'; }
    else if (idx === i) { el.style.background = '#F044381A'; el.style.borderColor = 'var(--error)'; }
  });
  document.getElementById('quiz-explain').innerHTML = `
    <div class="row gap-sm mt-4" style="background:#2E90FA14;border-radius:14px;padding:14px">
      ${Icon('info', 'style="color:var(--info)"')} <span class="text-small">${q.explain}</span>
    </div>`;
  document.getElementById('quiz-next-btn').disabled = false;
}
function nextQuizQuestion() {
  quizState.index++;
  quizState.answered = false;
  document.getElementById('view').querySelector('.screen').innerHTML = renderQuizQuestion();
}
function renderQuizResults() {
  const score = Math.round((quizState.correct / QUIZ_QUESTIONS.length) * 100);
  setTimeout(() => confettiBurst(), 100);
  return `
    <div class="col" style="min-height:100vh;align-items:center;justify-content:center;text-align:center;padding:32px">
      <div class="icon-circle" style="background:#17B26A1F;color:var(--success)">${Icon('emoji_events', 'style="font-size:60px"')}</div>
      <h1 class="text-h1 mt-5">أحسنت! 🎉</h1>
      <p class="text-body text-secondary mt-3">أجبت بشكل صحيح على ${quizState.correct} من ${QUIZ_QUESTIONS.length} أسئلة</p>
      <div class="text-display text-success mt-2">${score}%</div>
      <button class="btn btn-primary btn-block mt-6" onclick="history.back()">متابعة التعلم</button>
    </div>
    <canvas id="confetti-canvas" style="position:fixed;inset:0;pointer-events:none;z-index:999"></canvas>`;
}

/* ---------------- 13. Challenges ---------------- */
Views.challenges = () => `
  ${TopBar({ title: 'تحديات' })}
  <div class="container">
    <div style="border-radius:22px;padding:20px;background:linear-gradient(135deg,#FFB25C,#FF8A1E);color:#fff" class="row gap-md">
      ${Icon('local_fire_department', 'style="font-size:36px"')}
      <div class="col"><div class="text-title">تتابع ${Store.state.user.streak} أيام 🔥</div><div class="text-small mt-1" style="opacity:.9">أكمل تحدياً اليوم للحفاظ على تتابعك</div></div>
    </div>
    <h3 class="text-h3 mt-6 mb-3">تحديات برمجية</h3>
    <div class="col" style="gap:12px">
      ${CHALLENGES.map(ch => `
        <div class="card pressable row gap-md" onclick="location.hash='#/code-editor/${ch.lang}'">
          <div class="icon-tile" style="background:#1348C71A;color:var(--primary)">${Icon('terminal')}</div>
          <div class="col" style="flex:1">
            <div class="text-title">${ch.title}</div>
            <div class="text-small text-secondary mt-1">${ch.desc}</div>
            <div class="row gap-sm mt-2">
              <span class="chip" style="background:#2E90FA1A;color:var(--info);padding:3px 8px">${ch.difficulty}</span>
              ${Icon('bolt', 'style="font-size:14px;color:var(--accent)"')}<span class="text-caption text-accent-c">+${ch.xp} XP</span>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  </div>`;

/* ---------------- 14. Certificates ---------------- */
Views.certificates = () => `
  ${TopBar({ title: 'الشهادات', back: true })}
  <div class="container col" style="gap:16px">
    ${CERTIFICATES.length ? CERTIFICATES.map(c => `
      <div style="border-radius:22px;padding:22px;background:linear-gradient(135deg, ${c.color}, ${c.color}CC);color:#fff">
        <div class="row between">${Icon('workspace_premium', 'style="font-size:32px"')}<button class="btn-icon" style="background:rgba(255,255,255,.15);color:#fff" onclick="toast('مشاركة تجريبية')">${Icon('share')}</button></div>
        <div class="text-small mt-3" style="opacity:.85">شهادة إتمام دورة</div>
        <div class="text-h3 mt-1">${c.course}</div>
        <div class="row between mt-4"><span class="text-body">Omar Eslam</span><span class="text-small" style="opacity:.85">${c.date}</span></div>
      </div>
    `).join('') : EmptyState('workspace_premium', 'لا توجد شهادات بعد', 'أكمل دورة كاملة للحصول على أول شهادة لك.')}
  </div>`;

/* ---------------- 15. XP & Level ---------------- */
Views.xpLevel = () => {
  const u = Store.state.user;
  const weekly = [3, 6, 4, 8, 5, 9, 7];
  const days = ['س', 'ح', 'ن', 'ث', 'ر', 'خ', 'ج'];
  return `
    ${TopBar({ title: 'النقاط والمستوى', back: true })}
    <div class="container">
      <div style="border-radius:24px;padding:24px;text-align:center;background:linear-gradient(135deg,#0B2E8A,#1348C7,#3B6BFF);color:#fff">
        <div style="width:84px;height:84px;border-radius:50%;background:rgba(255,255,255,.15);display:flex;align-items:center;justify-content:center;margin:0 auto 14px;font-size:32px;font-weight:800">${u.level}</div>
        <div class="text-h2">المستوى ${u.level}</div>
        <div class="text-small mt-1" style="opacity:.85">${u.xp} / ${u.xpToNext} XP</div>
        <div class="progress-track mt-3" style="height:12px;background:rgba(255,255,255,.25)"><div class="progress-fill" style="height:12px;width:${(u.xp / u.xpToNext) * 100}%"></div></div>
      </div>
      <div class="grid-2 mt-5">
        <div class="card col">${Icon('local_fire_department', 'style="color:var(--accent)"')}<div class="text-h3 mt-2">${u.streak} أيام</div><div class="text-small text-secondary mt-1">تتابع</div></div>
        <div class="card col">${Icon('menu_book', 'style="color:var(--primary)"')}<div class="text-h3 mt-2">${u.completedLessons}</div><div class="text-small text-secondary mt-1">دروس مكتملة</div></div>
        <div class="card col">${Icon('school', 'style="color:var(--success)"')}<div class="text-h3 mt-2">${u.completedCourses}</div><div class="text-small text-secondary mt-1">دورات مكتملة</div></div>
        <div class="card col">${Icon('emoji_events', 'style="color:var(--warning)"')}<div class="text-h3 mt-2">${Store.state.earnedAchievements.length}</div><div class="text-small text-secondary mt-1">إنجازات</div></div>
      </div>
      <h3 class="text-h3 mt-6 mb-3">نشاط الأسبوع</h3>
      <div class="card row" style="align-items:flex-end;height:160px;gap:8px;justify-content:space-around">
        ${weekly.map((v, i) => `
          <div class="col" style="align-items:center;gap:6px">
            <div style="width:20px;height:${v * 12}px;border-radius:6px;background:${i === weekly.length - 1 ? 'var(--accent)' : 'var(--primary)'}"></div>
            <span class="text-caption text-secondary">${days[i]}</span>
          </div>`).join('')}
      </div>
    </div>`;
};

/* ---------------- 16. Achievements ---------------- */
Views.achievements = () => {
  const earned = Store.state.earnedAchievements;
  return `
    ${TopBar({ title: 'الإنجازات', back: true })}
    <div class="container">
      <div class="card row gap-md">
        <div class="icon-tile" style="background:#FF8A1E24;color:var(--accent)">${Icon('emoji_events')}</div>
        <div class="col"><div class="text-title">${earned.length} من ${ACHIEVEMENTS.length} إنجاز</div><div class="text-small text-secondary mt-1">استمر لفتح المزيد من الشارات</div></div>
      </div>
      <div class="grid-2 mt-5">
        ${ACHIEVEMENTS.map(a => {
          const isEarned = earned.includes(a.id);
          return `
          <div class="card col">
            <div class="icon-tile" style="background:${isEarned ? a.color + '24' : 'var(--surface-variant)'};color:${isEarned ? a.color : 'var(--text-secondary)'}">${Icon(a.icon)}</div>
            <div class="spacer" style="min-height:8px"></div>
            <div class="text-title" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${a.title}</div>
            <div class="text-caption text-secondary mt-1" style="min-height:28px">${a.desc}</div>
            ${isEarned
              ? `<div class="row gap-sm mt-2">${Icon('check_circle', 'style="font-size:14px;color:var(--success)"')}<span class="text-caption text-success">مكتمل</span></div>`
              : `<div class="progress-track mt-2"><div class="progress-fill" style="width:${(a.progress || 0) * 100}%;background:${a.color}"></div></div>`}
          </div>`;
        }).join('')}
      </div>
    </div>`;
};

/* ---------------- 17. Profile ---------------- */
Views.profile = () => {
  const u = Store.state.user;
  const menu = [
    ['workspace_premium', 'الشهادات', '#/certificates'],
    ['emoji_events', 'الإنجازات', '#/achievements'],
    ['bookmark_border', 'المفضلة', '#/favorites'],
    ['download', 'الدورات المحملة', '#/downloads'],
    ['leaderboard', 'النقاط والمستوى', '#/xp-level'],
    ['notifications', 'الإشعارات', '#/notifications'],
    ['settings', 'الإعدادات', '#/settings'],
  ];
  return `
    ${TopBar({ title: 'حسابي' })}
    <div class="container">
      <div class="col" style="align-items:center;text-align:center">
        <div style="width:96px;height:96px;border-radius:50%;background:#1348C71F;display:flex;align-items:center;justify-content:center;font-size:34px;font-weight:800;color:var(--primary)">
          ${u.name[0].toUpperCase()}
        </div>
        <div class="text-h2 mt-3">${u.name}</div>
        <div class="text-small text-secondary mt-1">${u.email}</div>
        <div class="chip mt-3" style="background:#1348C71A;color:var(--primary)">المستوى ${u.level} • ${u.xp} XP</div>
      </div>
      <div class="grid-2 mt-6" style="grid-template-columns:repeat(4,1fr);gap:8px;text-align:center">
        <div><div class="text-h3">${u.completedCourses}</div><div class="text-caption text-secondary mt-1">دورات</div></div>
        <div><div class="text-h3">${u.completedLessons}</div><div class="text-caption text-secondary mt-1">دروس</div></div>
        <div><div class="text-h3">${u.streak}</div><div class="text-caption text-secondary mt-1">أيام تتابع</div></div>
        <div><div class="text-h3">${Store.state.earnedAchievements.length}</div><div class="text-caption text-secondary mt-1">إنجازات</div></div>
      </div>
      <div class="col mt-6" style="gap:12px">
        ${menu.map(([icon, label, route]) => `
          <div class="card pressable row gap-md" style="padding:14px 16px" onclick="location.hash='${route}'">
            ${Icon(icon, 'style="color:var(--primary)"')}
            <span class="text-body" style="flex:1;font-weight:700">${label}</span>
            ${Icon('chevron_left', 'style="color:var(--text-secondary)"')}
          </div>
        `).join('')}
        <div class="card pressable row gap-md" style="padding:14px 16px" onclick="doLogout()">
          ${Icon('logout', 'style="color:var(--error)"')}
          <span class="text-body text-error" style="flex:1;font-weight:700">تسجيل الخروج</span>
        </div>
      </div>
    </div>`;
};
function doLogout() { Store.logout(); location.hash = '#/login'; }

/* ---------------- 18. Settings ---------------- */
Views.settings = () => `
  ${TopBar({ title: 'الإعدادات', back: true })}
  <div class="container col" style="gap:20px">
    <div>
      <div class="text-caption text-secondary mb-2">المظهر</div>
      <div class="card">
        <div class="row between" style="padding:6px 0">
          <div class="row gap-md">${Icon('dark_mode', 'style="color:var(--primary)"')}<div><div class="text-body" style="font-weight:700">الوضع الداكن</div><div class="text-caption text-secondary mt-1">تفعيل المظهر الداكن للتطبيق</div></div></div>
          <label class="switch"><input type="checkbox" id="dark-toggle" ${Store.state.theme === 'dark' ? 'checked' : ''} onchange="Store.toggleTheme()"><span class="slider"></span></label>
        </div>
      </div>
    </div>
    <div>
      <div class="text-caption text-secondary mb-2">الإشعارات</div>
      <div class="card col" style="gap:14px">
        ${['إشعارات الدفع', 'تحديثات البريد الإلكتروني', 'المؤثرات الصوتية'].map((l, i) => `
          <div class="row between">
            <span class="text-body">${l}</span>
            <label class="switch"><input type="checkbox" ${i !== 1 ? 'checked' : ''}><span class="slider"></span></label>
          </div>`).join('')}
      </div>
    </div>
    <div>
      <div class="text-caption text-secondary mb-2">الحساب</div>
      <div class="card col" style="gap:14px">
        <div class="row pressable" onclick="toast('صفحة تجريبية')"><span class="text-body" style="flex:1">تغيير كلمة المرور</span>${Icon('chevron_left')}</div>
        <div class="row pressable" onclick="toast('صفحة تجريبية')"><span class="text-body" style="flex:1">سياسة الخصوصية</span>${Icon('chevron_left')}</div>
        <div class="row pressable" onclick="toast('صفحة تجريبية')"><span class="text-body text-error" style="flex:1">حذف الحساب</span></div>
      </div>
    </div>
    <div class="text-caption text-secondary" style="text-align:center">الإصدار 1.0.0</div>
  </div>
  <style>
    .switch { position:relative; display:inline-block; width:46px; height:26px; flex-shrink:0 }
    .switch input { opacity:0; width:0; height:0 }
    .slider { position:absolute; cursor:pointer; inset:0; background:var(--border); border-radius:30px; transition:.2s }
    .slider:before { content:""; position:absolute; height:20px; width:20px; left:3px; bottom:3px; background:#fff; border-radius:50%; transition:.2s }
    input:checked + .slider { background:var(--primary) }
    input:checked + .slider:before { transform: translateX(-20px) }
  </style>`;

/* ---------------- 19. Notifications ---------------- */
Views.notifications = () => {
  const items = Store.state.notifications;
  const meta = { streak: ['local_fire_department', 'var(--accent)'], achievement: ['emoji_events', 'var(--warning)'], course: ['menu_book', 'var(--primary)'], system: ['info', 'var(--info)'], reminder: ['alarm', 'var(--error)'] };
  return `
    ${TopBar({ title: 'الإشعارات', back: true, actions: Store.unreadCount() ? `<button class="btn-ghost" onclick="Store.markAllRead();location.hash='#/notifications';Router.resolve()">تعليم الكل كمقروء</button>` : '' })}
    <div class="container col" style="gap:10px">
      ${items.length ? items.map(n => {
        const [icon, color] = meta[n.type];
        return `
        <div class="row gap-md pressable" style="padding:16px;border-radius:18px;border:1px solid var(--border);background:${n.read ? 'var(--surface)' : color + '0F'}"
             onclick="Store.markRead('${n.id}');Router.resolve()">
          <div class="icon-tile" style="background:${color}24;color:${color};width:44px;height:44px">${Icon(icon)}</div>
          <div class="col" style="flex:1">
            <div class="text-title">${n.title}</div>
            <div class="text-small text-secondary mt-1">${n.body}</div>
            <div class="text-caption text-secondary mt-2">${n.hoursAgo < 24 ? `منذ ${n.hoursAgo} ساعة` : `منذ ${Math.floor(n.hoursAgo / 24)} يوم`}</div>
          </div>
          ${!n.read ? `<span class="badge-dot" style="position:static"></span>` : ''}
        </div>`;
      }).join('') : EmptyState('notifications_none', 'لا توجد إشعارات', 'ستظهر إشعاراتك هنا عند وصولها.')}
    </div>`;
};

/* ---------------- 20. Favorites ---------------- */
Views.favorites = () => {
  const list = COURSES.filter(c => Store.isFavorite(c.id));
  return `
    ${TopBar({ title: 'المفضلة' })}
    <div class="container col" style="gap:12px">
      ${list.length ? list.map(c => `
        <div style="position:relative">${ContinueCourseCard(c)}
          <button class="btn-icon" style="position:absolute;top:8px;left:8px;background:#F044381A;color:var(--error);width:32px;height:32px"
            onclick="event.stopPropagation();Store.toggleFavorite('${c.id}');Router.resolve()">${Icon('close', 'style="font-size:16px"')}</button>
        </div>`).join('') : EmptyState('bookmark_border', 'لا توجد دورات مفضلة', 'أضف الدورات التي تهمك للوصول إليها بسرعة من هنا.')}
    </div>`;
};

/* ---------------- 21. Downloads ---------------- */
function sizeMbFor(id) {
  const hash = [...id].reduce((a, c) => a + c.charCodeAt(0), 0);
  return 60 + (hash % 80);
}
Views.downloads = () => {
  const list = COURSES.filter(c => Store.isDownloaded(c.id));
  const totalMb = list.reduce((sum, c) => sum + sizeMbFor(c.id), 0);
  return `
    ${TopBar({ title: 'الدورات المحملة', back: true })}
    <div class="container col" style="gap:14px">
      ${list.length ? `
        <div class="row gap-md" style="background:#1348C714;border-radius:16px;padding:16px">
          ${Icon('sd_storage', 'style="color:var(--primary)"')}
          <span class="text-body">${list.length} دورة • ${(totalMb / 1000).toFixed(2)} GB مستخدمة</span>
        </div>
        ${list.map(c => `
          <div class="card row gap-md">
            <div class="icon-tile" style="background:${c.color}24;color:${c.color}">${Icon(c.icon)}</div>
            <div class="col" style="flex:1"><div class="text-title">${c.title}</div><div class="text-small text-secondary mt-1">${sizeMbFor(c.id)} MB • متاح بدون اتصال</div></div>
            <span class="chip" style="background:#17B26A1F;color:var(--success)">100%</span>
            <button class="btn-icon" onclick="Store.removeDownload('${c.id}');Router.resolve()">${Icon('delete', 'style="color:var(--error)"')}</button>
          </div>
        `).join('')}
      ` : EmptyState('download', 'لا توجد دورات محملة', 'حمّل دورة لمتابعة التعلم بدون اتصال بالإنترنت.')}
    </div>`;
};

/* ---------------- 22. Cart ---------------- */
function renderCartBadgeEverywhere() { /* home re-renders on next route change */ }
Views.cart = () => {
  const list = COURSES.filter(c => Store.inCart(c.id));
  return `
    ${TopBar({ title: 'سلة التسوق', back: true })}
    <div class="container col" style="gap:12px">
      ${list.length ? list.map(c => `
        <div class="card row gap-md">
          <div class="icon-tile" style="background:${c.color}24;color:${c.color}">${Icon(c.icon)}</div>
          <div class="col" style="flex:1"><div class="text-title">${c.title}</div><div class="mt-1">${priceHtml(c)}</div></div>
          <button class="btn-icon" onclick="Store.removeFromCart('${c.id}');Router.resolve()">${Icon('close', 'style="color:var(--error)"')}</button>
        </div>
      `).join('') : EmptyState('shopping_cart', 'السلة فارغة', 'أضف دورة مدفوعة للمتابعة إلى الدفع.')}
    </div>
    ${list.length ? `
      <div style="position:sticky;bottom:0;background:var(--surface);padding:16px 20px 20px;box-shadow:0 -4px 12px rgba(0,0,0,.06)">
        <div class="row between"><span class="text-body text-secondary">الإجمالي</span><span class="text-h3">$${Store.cartTotal().toFixed(2)}</span></div>
        <button class="btn btn-primary btn-block mt-3" onclick="location.hash='#/checkout'">إتمام الشراء</button>
      </div>` : ''}`;
};

/* ---------------- 23. Checkout ---------------- */
function doCheckout(e) {
  e.preventDefault();
  const btn = document.getElementById('pay-btn');
  btn.disabled = true; btn.textContent = 'جارِ المعالجة...';
  setTimeout(() => {
    Store.clearCart();
    location.hash = '#/payment-success';
  }, 1200);
}
Views.checkout = () => {
  const list = COURSES.filter(c => Store.inCart(c.id));
  return `
    ${TopBar({ title: 'الدفع', back: true })}
    <div class="container">
      <div class="text-title mb-3">معلومات البطاقة</div>
      <form onsubmit="doCheckout(event)">
        <div class="field"><label>رقم البطاقة</label><input type="text" value="•••• •••• •••• 4242" required></div>
        <div class="row gap-md">
          <div class="field" style="flex:1"><label>MM / YY</label><input type="text" value="12 / 28" required></div>
          <div class="field" style="flex:1"><label>CVV</label><input type="password" value="123" required></div>
        </div>
        <div class="field"><label>اسم صاحب البطاقة</label><input type="text" value="عمر إسلام" required></div>

        <div class="text-title mt-4 mb-3">ملخص الطلب</div>
        <div class="card col" style="gap:10px">
          ${list.map(c => `<div class="row between"><span class="text-body">${c.title}</span><span class="text-body">$${c.price.toFixed(2)}</span></div>`).join('')}
          <hr style="border:none;border-top:1px solid var(--border);margin:6px 0">
          <div class="row between"><span class="text-title">الإجمالي</span><span class="text-h3 text-primary-c">$${Store.cartTotal().toFixed(2)}</span></div>
        </div>
        <div class="row gap-sm mt-3">${Icon('lock', 'style="font-size:14px;color:var(--success)"')}<span class="text-caption text-secondary">هذه شاشة دفع تجريبية للعرض فقط — لا تتم أي عملية دفع حقيقية.</span></div>
        <button type="submit" class="btn btn-primary btn-block mt-5" id="pay-btn" style="margin-bottom:24px">${Icon('lock')} ادفع الآن</button>
      </form>
    </div>`;
};

/* ---------------- 24. Payment Success ---------------- */
Views.paymentSuccess = () => `
  <div class="col" style="min-height:100vh;align-items:center;justify-content:center;text-align:center;padding:32px">
    <div style="width:110px;height:110px;border-radius:50%;background:var(--success);display:flex;align-items:center;justify-content:center;animation:popIn .5s cubic-bezier(.2,1.4,.4,1)">
      ${Icon('check', 'style="font-size:56px;color:#fff"')}
    </div>
    <h1 class="text-h1 mt-6">تم الدفع بنجاح!</h1>
    <p class="text-body text-secondary mt-3">تم تأكيد الطلب وإرسال إيصال الدفع إلى بريدك الإلكتروني.</p>
    <button class="btn btn-primary btn-block mt-6" onclick="location.hash='#/home'">العودة إلى الدورات</button>
  </div>`;

/* ---------------- 25. Share ---------------- */
Views.share = (params) => {
  const c = DB.getCourse(params.courseId);
  const options = [['WhatsApp', 'chat', '#25D366'], ['Facebook', 'thumb_up', '#1877F2'], ['Twitter', 'alternate_email', '#1DA1F2'], ['Telegram', 'send', '#229ED9']];
  return `
    ${TopBar({ title: 'مشاركة الدورة', back: true })}
    <div class="container">
      ${c ? `
        <div style="border-radius:22px;padding:20px;background:linear-gradient(135deg, ${c.color}, ${c.color}CC);color:#fff" class="row gap-md">
          <div style="width:56px;height:56px;border-radius:16px;background:rgba(255,255,255,.15);display:flex;align-items:center;justify-content:center">${Icon(c.icon)}</div>
          <div class="col"><div class="text-title">${c.title}</div><div class="text-small mt-1" style="opacity:.85">${Math.round(c.progress * 100)}% مكتمل • ${c.lessonsCount} درس</div></div>
        </div>` : ''}
      <div class="text-title mt-6 mb-4">مشاركة عبر</div>
      <div class="row" style="justify-content:space-around">
        ${options.map(([name, icon, color]) => `
          <div class="col pressable" style="align-items:center;gap:8px" onclick="toast('مشاركة عبر ${name} (تجريبي)')">
            <div style="width:56px;height:56px;border-radius:50%;background:${color}1F;color:${color};display:flex;align-items:center;justify-content:center">${Icon(icon)}</div>
            <span class="text-caption text-secondary">${name}</span>
          </div>
        `).join('')}
      </div>
      <div class="row gap-md mt-6" style="background:var(--surface-variant);border-radius:14px;padding:14px">
        <span class="text-body" style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">codestudio.app/course/${params.courseId}</span>
        <button class="btn-ghost" onclick="toast('تم نسخ الرابط')">نسخ الرابط</button>
      </div>
    </div>`;
};
