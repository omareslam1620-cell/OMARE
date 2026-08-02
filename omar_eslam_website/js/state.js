/* ============================================================
   Omar Eslam Code Studio — App state
   Lightweight reactive-ish state store backed by localStorage.
   ============================================================ */

const Store = {
  state: {
    theme: localStorage.getItem('oe_theme') || 'light',
    user: {
      name: 'Omar Eslam',
      email: 'omar@example.com',
      level: 12,
      xp: 1650,
      xpToNext: 2500,
      streak: 7,
      completedCourses: 2,
      completedLessons: 34,
    },
    favorites: JSON.parse(localStorage.getItem('oe_favorites') || '["python-beginners"]'),
    downloads: JSON.parse(localStorage.getItem('oe_downloads') || '["html-basics"]'),
    cart: JSON.parse(localStorage.getItem('oe_cart') || '[]'),
    earnedAchievements: JSON.parse(localStorage.getItem('oe_achievements') || '["first_lesson","week_streak","first_course"]'),
    notifications: JSON.parse(localStorage.getItem('oe_notifications') || 'null') || NOTIFICATIONS.map(n => ({ ...n })),
    quizAnswers: {},
    isLoggedIn: localStorage.getItem('oe_logged_in') === 'true',
  },

  persist() {
    localStorage.setItem('oe_favorites', JSON.stringify(this.state.favorites));
    localStorage.setItem('oe_downloads', JSON.stringify(this.state.downloads));
    localStorage.setItem('oe_cart', JSON.stringify(this.state.cart));
    localStorage.setItem('oe_achievements', JSON.stringify(this.state.earnedAchievements));
    localStorage.setItem('oe_notifications', JSON.stringify(this.state.notifications));
  },

  setTheme(mode) {
    this.state.theme = mode;
    localStorage.setItem('oe_theme', mode);
    document.documentElement.setAttribute('data-theme', mode);
  },
  toggleTheme() {
    this.setTheme(this.state.theme === 'dark' ? 'light' : 'dark');
  },

  login(email) {
    this.state.isLoggedIn = true;
    this.state.user.email = email || this.state.user.email;
    localStorage.setItem('oe_logged_in', 'true');
  },
  logout() {
    this.state.isLoggedIn = false;
    localStorage.setItem('oe_logged_in', 'false');
  },

  isFavorite(id) { return this.state.favorites.includes(id); },
  toggleFavorite(id) {
    const i = this.state.favorites.indexOf(id);
    if (i >= 0) this.state.favorites.splice(i, 1); else this.state.favorites.push(id);
    this.persist();
  },

  isDownloaded(id) { return this.state.downloads.includes(id); },
  download(id) {
    if (!this.state.downloads.includes(id)) this.state.downloads.push(id);
    this.persist();
  },
  removeDownload(id) {
    this.state.downloads = this.state.downloads.filter(d => d !== id);
    this.persist();
  },

  inCart(id) { return this.state.cart.includes(id); },
  addToCart(id) {
    if (!this.state.cart.includes(id)) this.state.cart.push(id);
    this.persist();
  },
  removeFromCart(id) {
    this.state.cart = this.state.cart.filter(c => c !== id);
    this.persist();
  },
  clearCart() {
    this.state.cart = [];
    this.persist();
  },
  cartTotal() {
    return this.state.cart.reduce((sum, id) => {
      const c = DB.getCourse(id);
      return sum + (c ? c.price : 0);
    }, 0);
  },

  addXp(amount) {
    const u = this.state.user;
    u.xp += amount;
    while (u.xp >= u.xpToNext) {
      u.xp -= u.xpToNext;
      u.level += 1;
      u.xpToNext += 500;
    }
  },
  completeLesson() {
    this.state.user.completedLessons += 1;
    this.addXp(20);
  },

  unlockAchievement(id) {
    if (!this.state.earnedAchievements.includes(id)) {
      this.state.earnedAchievements.push(id);
      this.persist();
    }
  },

  unreadCount() { return this.state.notifications.filter(n => !n.read).length; },
  markAllRead() {
    this.state.notifications.forEach(n => n.read = true);
    this.persist();
  },
  markRead(id) {
    const n = this.state.notifications.find(n => n.id === id);
    if (n) { n.read = true; this.persist(); }
  },
};

// Apply saved theme immediately (before first paint) to avoid a flash.
document.documentElement.setAttribute('data-theme', Store.state.theme);
