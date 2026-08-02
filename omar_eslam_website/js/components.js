/* ============================================================
   Omar Eslam Code Studio — Reusable UI components
   Plain functions returning HTML strings, mirroring the Flutter
   app's shared widgets (AppCard, CourseGridCard, LanguageTile...).
   ============================================================ */

const Icon = (name, opts = '') => `<span class="material-symbols-rounded" ${opts}>${name}</span>`;

function TopBar({ title, back = false, actions = '' }) {
  return `
    <div class="topbar">
      ${back ? `<button class="btn-icon" onclick="history.back()">${Icon('arrow_forward')}</button>` : ''}
      <div class="title">${title}</div>
      ${actions}
    </div>`;
}

const NAV_TABS = [
  { route: '#/home', icon: 'home', label: 'الرئيسية' },
  { route: '#/favorites', icon: 'bookmark', label: 'المفضلة' },
  { route: '#/challenges', icon: 'emoji_events', label: 'تحديات' },
  { route: '#/categories', icon: 'menu_book', label: 'الدورات' },
  { route: '#/profile', icon: 'grid_view', label: 'المزيد' },
];

function BottomNav(activeRoute) {
  return `
    <nav class="bottom-nav">
      ${NAV_TABS.map(t => `
        <button class="nav-item ${activeRoute === t.route ? 'active' : ''}" onclick="location.hash='${t.route}'">
          ${Icon(t.icon)}
          <span class="lbl">${t.label}</span>
        </button>
      `).join('')}
    </nav>`;
}

function priceHtml(course) {
  if (course.price <= 0) return `<span class="text-title text-success">مجاني</span>`;
  let html = `<span class="text-title text-primary-c">$${course.price.toFixed(2)}</span>`;
  if (course.originalPrice) {
    html += ` <span class="text-small text-secondary" style="text-decoration:line-through">$${course.originalPrice.toFixed(2)}</span>`;
  }
  return html;
}

function CourseGridCard(c) {
  return `
    <div class="card pressable col" style="padding:14px" onclick="location.hash='#/course/${c.id}'">
      <div style="height:90px;border-radius:14px;display:flex;align-items:center;justify-content:center;
                  background:linear-gradient(135deg, ${c.color}, ${c.color}CC); margin-bottom:10px;">
        ${Icon(c.icon, 'style="font-size:40px;color:#fff"')}
      </div>
      ${c.popular ? `<div class="row gap-sm mb-2" style="background:rgba(255,138,30,.15);border-radius:20px;padding:3px 8px;width:fit-content;">
        ${Icon('local_fire_department', 'style="font-size:12px;color:var(--accent)"')}
        <span class="text-caption text-accent-c">الأكثر شعبية</span>
      </div>` : ''}
      <div class="text-title" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${c.title}</div>
      <div class="text-small text-secondary mt-1" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${c.subtitle}</div>
      <div class="row gap-sm mt-2">
        ${Icon('star', 'style="font-size:16px;color:#FFB800"')}
        <span class="text-small">${c.rating}</span>
        <span class="text-small text-secondary">• ${c.lessonsCount} درس</span>
      </div>
    </div>`;
}

function ContinueCourseCard(c) {
  const nextLesson = c.lessons[Math.min(c.completedLessons, c.lessons.length - 1)];
  return `
    <div class="card pressable row gap-md" onclick="location.hash='#/course/${c.id}'">
      <div class="icon-tile" style="background:${c.color}24;color:${c.color}">${Icon(c.icon)}</div>
      <div class="col" style="flex:1;min-width:0">
        <div class="text-title" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${c.title}</div>
        <div class="text-small text-secondary mt-1" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">
          الدرس ${c.completedLessons + 1}: ${nextLesson ? nextLesson.title : c.subtitle}
        </div>
        <div class="progress-track mt-2" style="height:6px">
          <div class="progress-fill" style="width:${c.progress * 100}%;background:${c.color}"></div>
        </div>
      </div>
      <div style="width:40px;height:40px;border-radius:50%;background:${c.color};display:flex;align-items:center;justify-content:center;flex-shrink:0">
        ${Icon('play_arrow', 'style="color:#fff"')}
      </div>
    </div>`;
}

function LanguageTile(t) {
  return `
    <div class="card pressable col" style="padding:16px 8px;text-align:center;min-width:96px" onclick="openLanguageSheet('${t.id}')">
      <div class="icon-tile" style="background:${t.color}24;color:${t.color};margin:0 auto 10px">${Icon(t.icon)}</div>
      <div class="text-body">${t.name}</div>
      <div class="text-caption text-secondary mt-1">${t.lessons} درس</div>
    </div>`;
}

function EmptyState(icon, title, subtitle) {
  return `
    <div class="empty-state">
      <div class="icon-circle">${Icon(icon, 'style="font-size:40px"')}</div>
      <div class="text-title mb-2">${title}</div>
      <div class="text-small text-secondary">${subtitle}</div>
    </div>`;
}

function toast(msg) {
  let el = document.getElementById('toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'toast';
    el.style.cssText = `position:fixed;bottom:90px;left:50%;transform:translateX(-50%);
      background:var(--text-primary);color:var(--bg);padding:12px 20px;border-radius:14px;
      font-size:13px;font-weight:600;z-index:999;opacity:0;transition:opacity .25s;max-width:80%;text-align:center`;
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.style.opacity = '1';
  clearTimeout(el._t);
  el._t = setTimeout(() => { el.style.opacity = '0'; }, 2200);
}

function openLanguageSheet(langId) {
  const lang = LANGUAGES.find(l => l.id === langId);
  const courses = DB.coursesByLanguage(langId);
  openSheet(`
    <div class="text-h3 mb-4">دورات ${lang.name}</div>
    ${courses.map(c => `
      <div class="row gap-md pressable" style="padding:10px 0" onclick="closeSheet();location.hash='#/course/${c.id}'">
        <div class="icon-tile" style="background:${c.color}24;color:${c.color};width:44px;height:44px">${Icon(c.icon)}</div>
        <div class="col">
          <div class="text-body" style="font-weight:700">${c.title}</div>
          <div class="text-small text-secondary">${c.lessonsCount} درس • ${DB.levelLabel(c.level)}</div>
        </div>
      </div>
    `).join('<hr style="border:none;border-top:1px solid var(--border)">')}
  `);
}

function openSheet(innerHtml) {
  closeSheet();
  const overlay = document.createElement('div');
  overlay.id = 'sheet-overlay';
  overlay.style.cssText = `position:fixed;inset:0;background:rgba(0,0,0,.4);z-index:100;display:flex;align-items:flex-end;justify-content:center`;
  overlay.onclick = (e) => { if (e.target === overlay) closeSheet(); };
  overlay.innerHTML = `
    <div style="background:var(--surface);width:100%;max-width:480px;border-radius:24px 24px 0 0;
                padding:20px;max-height:75vh;overflow-y:auto;animation:slideUp .25s ease">
      ${innerHtml}
    </div>`;
  document.body.appendChild(overlay);
}
function closeSheet() {
  const el = document.getElementById('sheet-overlay');
  if (el) el.remove();
}

const style = document.createElement('style');
style.textContent = `@keyframes slideUp { from { transform: translateY(40px); opacity:0 } to { transform:translateY(0); opacity:1 } }`;
document.head.appendChild(style);
