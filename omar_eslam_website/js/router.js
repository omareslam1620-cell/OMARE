/* ============================================================
   Omar Eslam Code Studio — Router
   Minimal hash-based SPA router with :param support.
   ============================================================ */

const Router = {
  routes: [],
  add(pattern, render, opts = {}) {
    const paramNames = [];
    const regexStr = pattern.replace(/:[^/]+/g, (m) => {
      paramNames.push(m.slice(1));
      return '([^/]+)';
    });
    this.routes.push({ regex: new RegExp('^' + regexStr + '$'), paramNames, render, opts });
  },
  match(hash) {
    const path = hash.replace(/^#/, '') || '/splash';
    for (const r of this.routes) {
      const m = path.match(r.regex);
      if (m) {
        const params = {};
        r.paramNames.forEach((name, i) => params[name] = decodeURIComponent(m[i + 1]));
        return { render: r.render, params, opts: r.opts, path };
      }
    }
    return null;
  },
  async resolve() {
    const found = this.match(location.hash);
    const view = document.getElementById('view');
    const shell = document.getElementById('nav-shell');
    if (!found) {
      view.innerHTML = EmptyState('error_outline', 'الصفحة غير موجودة', 'تحقق من الرابط وحاول مرة أخرى.');
      return;
    }
    // Auth guard: everything except splash/onboarding/login/signup requires a session.
    const publicRoutes = ['/splash', '/onboarding', '/login', '/signup'];
    if (!Store.state.isLoggedIn && !publicRoutes.includes(found.path)) {
      location.hash = '#/login';
      return;
    }

    window.scrollTo(0, 0);
    if (view.scrollTo) view.scrollTop = 0;

    const html = await found.render(found.params);
    view.innerHTML = `<div class="screen">${html}</div>`;

    // Show bottom nav only on the 5 primary tab routes.
    const tabRoutes = NAV_TABS.map(t => t.route.replace('#', ''));
    shell.innerHTML = tabRoutes.includes(found.path) ? BottomNav('#' + found.path) : '';

    if (found.opts.after) found.opts.after(found.params);
  },
};

window.addEventListener('hashchange', () => Router.resolve());
window.addEventListener('DOMContentLoaded', () => {
  if (!location.hash) location.hash = '#/splash';
  Router.resolve();
});
