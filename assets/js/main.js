/* ==============================
   WebAcademy — Музаффар Хаётов
   Auth & Utilities
   ============================== */

const WA = {
  // ─── Storage Keys ───
  USERS_KEY: 'wa_users',
  CURRENT_KEY: 'wa_current_user',

  // ─── Auth ───
  register(name, email, password, grade) {
    const users = this.getUsers();
    if (users.find(u => u.email === email)) return { ok: false, msg: 'Этот email уже используется' };
    const user = {
      id: Date.now(), name, email, grade,
      password: btoa(unescape(encodeURIComponent(password))),
      createdAt: new Date().toISOString(),
      progress: {}
    };
    users.push(user);
    this.saveUsers(users);
    this.setCurrentUser(user);
    return { ok: true, user };
  },

  login(email, password) {
    const users = this.getUsers();
    const encoded = btoa(unescape(encodeURIComponent(password)));
    const user = users.find(u => u.email === email && u.password === encoded);
    if (!user) return { ok: false, msg: 'Неверный email или пароль' };
    this.setCurrentUser(user);
    return { ok: true, user };
  },

  logout() {
    localStorage.removeItem(this.CURRENT_KEY);
    // Use relative path so it works on GitHub Pages subdirectory
    const base = window.location.pathname.replace(/\/[^/]*$/, '/');
    window.location.href = base + 'login.html';
  },

  getCurrentUser() {
    try { return JSON.parse(localStorage.getItem(this.CURRENT_KEY)); }
    catch { return null; }
  },

  setCurrentUser(user) {
    localStorage.setItem(this.CURRENT_KEY, JSON.stringify(user));
  },

  getUsers() {
    try { return JSON.parse(localStorage.getItem(this.USERS_KEY)) || []; }
    catch { return []; }
  },

  saveUsers(users) {
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
  },

  requireAuth() {
    const user = this.getCurrentUser();
    if (!user) {
      const base = window.location.pathname.replace(/\/[^/]*$/, '/');
      window.location.href = base + 'login.html';
      return null;
    }
    return user;
  },

  // ─── Progress ───
  // Writes one entry into the logged-in user's progress (in wa_users and in
  // the session copy). Returns false when nobody is logged in.
  saveProgressEntry(key, entry) {
    const user = this.getCurrentUser();
    if (!user) return false;
    const users = this.getUsers();
    const idx = users.findIndex(u => u.id === user.id);
    if (idx === -1) return false;
    users[idx].progress = users[idx].progress || {};
    users[idx].progress[key] = entry;
    this.saveUsers(users);
    this.setCurrentUser(users[idx]);
    return true;
  },

  completeLesson(lessonId, score) {
    this.saveProgressEntry(lessonId, { completed: true, score, completedAt: new Date().toISOString() });
  },

  getLessonProgress(lessonId) {
    const user = this.getCurrentUser();
    if (!user) return null;
    return (user.progress || {})[lessonId] || null;
  },

  // Lessons of the course only: the final project and its draft live in
  // progress too, but they are not lessons.
  getTotalCompleted() {
    const user = this.getCurrentUser();
    if (!user) return 0;
    const p = user.progress || {};
    return this.courses.reduce((s, c) => s + c.lessons.filter(l => p[l.id]?.completed).length, 0);
  },

  // ─── Certificates ───
  // html / css / js: every lesson of that track.
  // main («Frontend-разработчик»): all 25 lessons + the accepted final project.
  FINAL_PROJECT_ID: 'final-project',
  FINAL_DRAFT_ID: 'final-project-draft',
  CERT_TYPES: ['html', 'css', 'js', 'main'],
  CERT_CODES: { html: 'HTML', css: 'CSS', js: 'JS', main: 'FE' },

  // Latest valid ISO date of a list, or null.
  _latestDate(dates) {
    let best = null;
    for (const d of dates) {
      const t = d ? Date.parse(d) : NaN;
      if (!isNaN(t) && (best === null || t > best)) best = t;
    }
    return best === null ? null : new Date(best).toISOString();
  },

  getTrackStatus(track, user = this.getCurrentUser()) {
    const course = this.courses.find(c => c.id === track);
    if (!course) return null;
    const p = (user && user.progress) || {};
    const done = course.lessons.filter(l => p[l.id]?.completed);
    const missing = course.lessons.filter(l => !p[l.id]?.completed);
    const complete = !!user && missing.length === 0;
    return {
      track, done: done.length, total: course.lessons.length, complete,
      completedAt: complete ? this._latestDate(done.map(l => p[l.id].completedAt)) : null,
      missing
    };
  },

  isFinalProjectDone(user = this.getCurrentUser()) {
    return !!(user && user.progress && user.progress[this.FINAL_PROJECT_ID]?.completed);
  },

  // { type, done, total, complete, issuedAt, missing: [lessons], needsProject, projectDone }
  // issuedAt = the moment the last requirement was met (not today).
  getCertificateStatus(type = 'main', user = this.getCurrentUser()) {
    if (type !== 'main') {
      const t = this.getTrackStatus(type, user);
      if (!t) return null;
      return { type, done: t.done, total: t.total, complete: t.complete, issuedAt: t.completedAt,
               missing: t.missing, needsProject: false, projectDone: false };
    }
    const p = (user && user.progress) || {};
    const tracks = this.courses.map(c => this.getTrackStatus(c.id, user));
    const done = tracks.reduce((s, t) => s + t.done, 0);
    const total = tracks.reduce((s, t) => s + t.total, 0);
    const projectDone = this.isFinalProjectDone(user);
    const complete = !!user && done === total && projectDone;
    const dates = complete
      ? this.courses.flatMap(c => c.lessons.map(l => p[l.id].completedAt)).concat(p[this.FINAL_PROJECT_ID].completedAt)
      : [];
    return { type: 'main', done, total, complete, issuedAt: complete ? this._latestDate(dates) : null,
             missing: tracks.flatMap(t => t.missing), needsProject: true, projectDone };
  },

  // Kept for old callers: now means the main certificate (or the given type).
  canGetCertificate(type = 'main') {
    return !!this.getCertificateStatus(type)?.complete;
  },

  // Deterministic number, e.g. NW-2026-HTML-7F3A2C: FNV-1a of user id + type + issue day.
  getCertificateNumber(type, user, issuedAt) {
    const day = String(issuedAt || '').slice(0, 10);
    const src = `${user && user.id}|${type}|${day}`;
    let h = 0x811c9dc5;
    for (let i = 0; i < src.length; i++) { h ^= src.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    const year = day.slice(0, 4) || String(new Date().getFullYear());
    return `NW-${year}-${this.CERT_CODES[type] || 'FE'}-${(h >>> 8).toString(16).toUpperCase().padStart(6, '0')}`;
  },

  // ─── Final project ───
  getFinalProjectDraft(user = this.getCurrentUser()) {
    return (user && user.progress && user.progress[this.FINAL_DRAFT_ID]) || null;
  },

  // The draft has no `completed` flag, so it never counts as a lesson.
  saveFinalProjectDraft(code, passed, total) {
    try {
      return this.saveProgressEntry(this.FINAL_DRAFT_ID, { code, passed, total, savedAt: new Date().toISOString() });
    } catch (e) {
      return false; // storage full (a huge pasted picture, for example)
    }
  },

  // allChecksPassed comes from the page's checker. Needs login + all 25 lessons.
  submitFinalProject(allChecksPassed) {
    const user = this.getCurrentUser();
    if (!user) return { ok: false, reason: 'login' };
    const st = this.getCertificateStatus('main', user);
    if (st.done < st.total) return { ok: false, reason: 'lessons' };
    if (!allChecksPassed) return { ok: false, reason: 'checks' };
    if (st.projectDone) return { ok: true, already: true };
    const ok = this.saveProgressEntry(this.FINAL_PROJECT_ID, { completed: true, completedAt: new Date().toISOString(), score: 100 });
    return ok ? { ok: true } : { ok: false, reason: 'save' };
  },

  // ─── Helpers for pages ───
  isUz() { return typeof i18n !== 'undefined' && i18n.lang === 'uz'; },

  // Lesson link in the current language (every lesson has a .uz.html twin).
  lessonUrl(lesson, prefix = '') {
    const file = this.isUz() ? lesson.file.replace(/\.html$/, '.uz.html') : lesson.file;
    return prefix + file;
  },

  // Lesson title in the current language (titles live in PHRASES_UZ).
  lessonTitle(lesson) {
    if (this.isUz() && typeof PHRASES_UZ !== 'undefined' && PHRASES_UZ[lesson.title]) return PHRASES_UZ[lesson.title];
    return lesson.title;
  },

  // Lessons still to do, grouped by track, each a link to the lesson.
  missingLessonsHtml(lessons) {
    return this.courses.map(c => {
      const list = c.lessons.filter(l => lessons.includes(l));
      if (!list.length) return '';
      const chips = list.map(l =>
        `<a class="lesson-chip" href="${this.lessonUrl(l)}"><span class="lesson-chip-num">${c.lessons.indexOf(l) + 1}</span>${this.lessonTitle(l)}</a>`
      ).join('');
      return `<div class="lesson-chips-group"><span class="lesson-chips-track">${c.icon} ${c.label}</span><div class="lesson-chips">${chips}</div></div>`;
    }).join('');
  },

  // «13 декабря 2026 г.» / «13-dekabr, 2026-yil» (browsers format Uzbek dates poorly).
  formatDate(iso, uz = this.isUz()) {
    const d = new Date(iso);
    if (!iso || isNaN(d)) return '—';
    const UZ_MONTHS = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];
    return uz
      ? `${d.getDate()}-${UZ_MONTHS[d.getMonth()]}, ${d.getFullYear()}-yil`
      : d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
  },

  // ─── Courses definition ───
  courses: [
    {
      id: 'html', label: 'HTML', icon: '🌐', color: '#EF4444',
      lessons: [
        { id: 'html-1', title: 'Введение в HTML', file: 'lessons/html/1-intro.html', duration: '35 мин' },
        { id: 'html-2', title: 'Теги и элементы', file: 'lessons/html/2-tags.html', duration: '40 мин' },
        { id: 'html-3', title: 'Текст и заголовки', file: 'lessons/html/3-text.html', duration: '35 мин' },
        { id: 'html-4', title: 'Ссылки и изображения', file: 'lessons/html/4-links-images.html', duration: '40 мин' },
        { id: 'html-5', title: 'Списки и таблицы', file: 'lessons/html/5-lists-tables.html', duration: '40 мин' },
        { id: 'html-6', title: 'Формы', file: 'lessons/html/6-forms.html', duration: '45 мин' },
        { id: 'html-7', title: 'Семантический HTML', file: 'lessons/html/7-semantic.html', duration: '35 мин' },
        { id: 'html-8', title: 'HTML5 Медиа', file: 'lessons/html/8-html5-media.html', duration: '40 мин' },
        { id: 'html-9', title: 'Финальный проект', file: 'lessons/html/9-html-project.html', duration: '60 мин' },
      ]
    },
    {
      id: 'css', label: 'CSS', icon: '🎨', color: '#3B82F6',
      lessons: [
        { id: 'css-1', title: 'Введение в CSS', file: 'lessons/css/1-intro.html', duration: '35 мин' },
        { id: 'css-2', title: 'Цвета и фоны', file: 'lessons/css/2-colors-bg.html', duration: '40 мин' },
        { id: 'css-3', title: 'Текст и шрифты', file: 'lessons/css/3-text-fonts.html', duration: '35 мин' },
        { id: 'css-4', title: 'Блочная модель', file: 'lessons/css/4-box-model.html', duration: '40 мин' },
        { id: 'css-5', title: 'Flexbox', file: 'lessons/css/5-display-flex.html', duration: '45 мин' },
        { id: 'css-6', title: 'Позиционирование', file: 'lessons/css/6-position-hover.html', duration: '40 мин' },
        { id: 'css-7', title: 'Анимации', file: 'lessons/css/7-animations.html', duration: '40 мин' },
        { id: 'css-8', title: 'CSS Grid', file: 'lessons/css/8-css-grid.html', duration: '45 мин' },
        { id: 'css-9', title: 'Финальный проект', file: 'lessons/css/9-css-project.html', duration: '60 мин' },
      ]
    },
    {
      id: 'js', label: 'JavaScript', icon: '⚡', color: '#F59E0B',
      lessons: [
        { id: 'js-1', title: 'Переменные и типы', file: 'lessons/js/1-intro-vars.html', duration: '40 мин' },
        { id: 'js-2', title: 'Условия и циклы', file: 'lessons/js/2-conditions.html', duration: '45 мин' },
        { id: 'js-3', title: 'Функции', file: 'lessons/js/3-functions.html', duration: '40 мин' },
        { id: 'js-4', title: 'DOM — управление страницей', file: 'lessons/js/4-dom.html', duration: '45 мин' },
        { id: 'js-5', title: 'Проект: мини-сайт', file: 'lessons/js/5-project.html', duration: '50 мин' },
        { id: 'js-6', title: 'Массивы и объекты', file: 'lessons/js/6-arrays-objects.html', duration: '45 мин' },
        { id: 'js-7', title: 'Финальный проект', file: 'lessons/js/7-js-project.html', duration: '60 мин' },
      ]
    }
  ],

  getTotalLessons() { return this.courses.reduce((s, c) => s + c.lessons.length, 0); }
};

// ─── Navbar scroll effect ───
document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('.navbar');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 50);
    });
  }

  // ─── Hamburger Menu ───
  const hamburger = document.getElementById('nav-hamburger');
  const drawer = document.getElementById('nav-mobile-drawer');
  const drawerInner = drawer?.querySelector('.nav-drawer-inner');

  function openDrawer() {
    hamburger?.classList.add('open');
    drawer?.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeDrawer() {
    hamburger?.classList.remove('open');
    drawer?.classList.remove('open');
    document.body.style.overflow = '';
  }

  hamburger?.addEventListener('click', () => {
    drawer?.classList.contains('open') ? closeDrawer() : openDrawer();
  });

  // Close on backdrop click (not on drawer itself)
  drawer?.addEventListener('click', (e) => {
    if (!drawerInner?.contains(e.target)) closeDrawer();
  });

  // Close when a link in drawer is clicked
  drawer?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  // Close on ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawer();
  });

  // Animate numbers
  document.querySelectorAll('.stat-number[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    let count = 0;
    const step = Math.ceil(target / 80);
    const timer = setInterval(() => {
      count = Math.min(count + step, target);
      el.textContent = count.toLocaleString('ru') + (el.dataset.suffix || '');
      if (count >= target) clearInterval(timer);
    }, 20);
  });

  // Particle hero
  const hero = document.querySelector('.hero-particles');
  if (hero) createParticles(hero);

  // Update nav for logged user
  const user = WA.getCurrentUser();
  const loginLink = document.getElementById('nav-login');
  const dashLink = document.getElementById('nav-dash');
  if (user) {
    if (loginLink) loginLink.style.display = 'none';
    if (dashLink) { dashLink.style.display = 'flex'; dashLink.textContent = '👤 ' + user.name.split(' ')[0]; }
  }
});

function createParticles(container) {
  const colors = ['#7C3AED', '#EC4899', '#F59E0B', '#3B82F6', '#10B981'];
  for (let i = 0; i < 25; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 6 + 3;
    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random()*100}%;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      animation-duration:${Math.random()*15+10}s;
      animation-delay:${Math.random()*10}s;
    `;
    container.appendChild(p);
  }
}

// ─── Form helpers ───
function showError(id, msg) {
  const el = document.getElementById(id);
  if (el) { el.textContent = msg; el.classList.add('show'); }
}
function hideError(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('show');
}

/* ─── Server accounts (webacademy-api) ───────────────────────────────── */
window.WA_API_BASE = window.WA_API_BASE || 'https://webacademy-api-production.up.railway.app'; // '' = local-only

Object.assign(WA, {
  // Originals, still used as the offline fallback.
  registerLocal: WA.register,
  logoutLocal: WA.logout,
  saveProgressEntryLocal: WA.saveProgressEntry,
  getCertificateNumberLocal: WA.getCertificateNumber,

  // The API client, or null when api-client.js is missing or no URL is set (then all stays local).
  api() {
    return typeof WAApi !== 'undefined' && WAApi.isConfigured() ? WAApi : null;
  },

  // Same encoding WA.register uses for wa_users[].password.
  encodePassword(password) {
    return btoa(unescape(encodeURIComponent(password)));
  },

  sameLogin(a, b) {
    return String(a || '').trim().toLowerCase() === String(b || '').trim().toLowerCase();
  },

  // Local account whose login (case-insensitive, like the server) AND password match.
  findLocalAccount(login, password) {
    const enc = this.encodePassword(password);
    return this.getUsers().find(u => this.sameLogin(u.email, login) && (u.password === enc || u.password === password)) || null;
  },

  // Writes the server account into wa_users + wa_current_user, so every existing reader
  // (getCurrentUser, getLessonProgress, certificates…) keeps working from localStorage.
  // Reuses the local entry with id `localId`, or the one already linked to this server account.
  cacheServerAccount(serverUser, serverProgress, { password, localId, certificates } = {}) {
    const users = this.getUsers();
    let idx = localId !== undefined ? users.findIndex(u => u.id === localId) : -1;
    if (idx === -1) idx = users.findIndex(u => u.serverId === serverUser.id);
    const local = idx === -1 ? { id: Date.now(), createdAt: serverUser.createdAt, progress: {} } : users[idx];
    const before = JSON.stringify([local.progress, local.certificates]);
    const account = {
      ...local,
      serverId: serverUser.id,
      name: serverUser.name,
      email: serverUser.login,
      grade: serverUser.grade || local.grade || '',
      progress: serverProgress ? WAApi.mergeProgress(local.progress, serverProgress) : (local.progress || {}),
    };
    if (password !== undefined) account.password = this.encodePassword(password); // for offline login
    if (certificates) account.certificates = Object.fromEntries(certificates.map(c => [c.type, c]));
    if (idx === -1) users.push(account); else users[idx] = account;
    this.saveUsers(users);
    this.setCurrentUser(account);
    return { account, changed: JSON.stringify([account.progress, account.certificates]) !== before };
  },

  // Offline login: like the old WA.login, but the login is case-insensitive.
  loginLocal(login, password) {
    const user = this.findLocalAccount(login, password);
    if (!user) return { ok: false, msg: 'Неверный email или пароль' };
    this.setCurrentUser(user);
    return { ok: true, user };
  },

  // Returns a Promise of { ok, msg, user }: register.html must await it.
  async register(name, login, password, grade) {
    const api = this.api();
    if (typeof WAApi !== 'undefined') WAApi.logout(); // never keep a previous student's token
    if (api) {
      try {
        const res = await api.register({ name, login, password, grade });
        // The same login + password was used on this device without the server: bring its progress.
        const local = this.findLocalAccount(login, password);
        let progress = {};
        if (local && local.progress && Object.keys(local.progress).length) {
          const imp = await api.importLocal(local.progress).catch(() => null);
          progress = imp ? imp.progress : null; // null: keep the local copy, it syncs later
        }
        this.cacheServerAccount(res.user, progress, { password, localId: local ? local.id : undefined, certificates: [] });
        return { ok: true, user: this.getCurrentUser() };
      } catch (err) {
        if (!err.offline) return { ok: false, msg: api.errorText(err) };
        // Server unreachable: create the account on this device only.
        // The first login while the server is reachable moves it to the server.
      }
    }
    return this.registerLocal(name, login, password, grade);
  },

  // Returns a Promise of { ok, msg, user }: login.html must await it.
  async login(login, password) {
    const api = this.api();
    const local = this.findLocalAccount(login, password);
    if (typeof WAApi !== 'undefined') WAApi.logout(); // never keep a previous student's token
    if (api) {
      try {
        // Server login; if the server does not know this login yet but `local` matched,
        // the local account is registered on the server and its progress imported.
        const res = await api.loginOrMigrate(login, password, local);
        this.cacheServerAccount(res.user, res.progress, { password, localId: local ? local.id : undefined });
        return { ok: true, user: this.getCurrentUser() };
      } catch (err) {
        // Wrong password, rate limit…: show it. Offline (or the migration failed): use the local account.
        if (!err.offline && !err.migrationFailed) return { ok: false, msg: api.errorText(err) };
      }
    }
    return this.loginLocal(login, password);
  },

  logout() {
    if (typeof WAApi !== 'undefined') WAApi.logout();
    return this.logoutLocal();
  },

  // Every progress write (completeLesson, saveFinalProjectDraft, submitFinalProject) goes through here.
  saveProgressEntry(key, entry) {
    const ok = this.saveProgressEntryLocal(key, entry);
    if (ok) this.pushProgress(key, entry);
    return ok;
  },

  // True when the stored token belongs to the student who is logged in on this page.
  signedInOnServer() {
    const api = this.api();
    const user = this.getCurrentUser();
    return !!(api && user && user.serverId && api.tokenUserId() === user.serverId);
  },

  pushProgress(key, entry) {
    const api = this.api();
    if (!this.signedInOnServer()) return; // not signed in on the server: the next login imports everything
    if (key === 'final-project-draft') {
      // The project page saves the draft 0.5 s after every pause in typing: upload at most every 5 s.
      api.markPending(key); // if the page closes first, the next page load uploads it
      clearTimeout(this._draftTimer);
      this._draftTimer = setTimeout(() => {
        const draft = this.getLessonProgress(key);
        if (draft) api.saveProgress(key, { data: draft }).catch(() => {});
      }, 5000);
      return;
    }
    if (!entry || !entry.completed) return;
    api.saveProgress(key, { score: typeof entry.score === 'number' ? entry.score : null, completedAt: entry.completedAt })
      .catch(() => {}); // offline: stays pending and is re-sent by syncFromServer()
  },

  // Once per page load: re-send what the server has not confirmed, then pull the account
  // (progress from other computers, certificates). Never throws.
  // Fires `wa:synced` with detail.changed = true when the local copy changed.
  async syncFromServer() {
    const api = this.api();
    const user = this.getCurrentUser();
    if (!this.signedInOnServer()) return false;
    try {
      await api.syncPending(user.progress || {}).catch(err => { if (err.offline || err.status === 401) throw err; });
      const me = await api.me();
      if (user.serverId !== me.user.id) { api.logout(); return false; } // token of another account
      const { changed } = this.cacheServerAccount(me.user, me.progress, { localId: user.id, certificates: me.certificates });
      document.dispatchEvent(new CustomEvent('wa:synced', { detail: { changed } }));
      return true;
    } catch (err) {
      return false; // offline or the session expired: keep using local data
    }
  },

  // Students who were logged in before the server existed have a local session but no token.
  // Sign them in on the server (this also moves their account there). At most once a day.
  async connectLocalSession() {
    const api = this.api();
    const user = this.getCurrentUser();
    if (!api || !user || this.signedInOnServer() || !user.password) return false;
    const last = Number(localStorage.getItem('wa_server_login_try') || 0);
    if (Date.now() - last < 24 * 3600 * 1000) return false;
    localStorage.setItem('wa_server_login_try', String(Date.now()));
    let password;
    try { password = decodeURIComponent(escape(atob(user.password))); } catch (e) { return false; }
    const res = await this.login(user.email, password);
    return res.ok && this.signedInOnServer();
  },

  // Server-issued certificate { number, type, issuedAt, name }, stored on the local user.
  // null when offline, not signed in on the server, or not eligible.
  async fetchCertificate(type) {
    const api = this.api();
    const user = this.getCurrentUser();
    if (!this.signedInOnServer()) return null;
    const issue = () => api.issueCertificate(type).then(r => r.certificate);
    let cert;
    try {
      cert = await issue();
    } catch (err) {
      if (err.code !== 'REQUIREMENTS_NOT_MET') return null;
      // This device has lessons the server does not know yet: send them and try once more.
      try { await api.importLocal(user.progress || {}); cert = await issue(); } catch (e) { return null; }
    }
    const users = this.getUsers();
    const idx = users.findIndex(u => u.id === user.id);
    if (idx !== -1) {
      users[idx].certificates = { ...(users[idx].certificates || {}), [cert.type]: cert };
      this.saveUsers(users);
      this.setCurrentUser(users[idx]);
    }
    return cert;
  },

  // Deletes the logged-in account: on the server (progress and certificates too) when it lives
  // there, then on this device. Returns a Promise of { ok, msg }.
  async deleteAccount(password) {
    const t = (ru, uz) => (this.isUz() ? uz : ru);
    const user = this.getCurrentUser();
    if (!user) return { ok: false, msg: t('Сначала войди в аккаунт', 'Avval akkauntingga kir') };
    if (!password) return { ok: false, msg: t('Введи пароль', 'Parolni kirit') };
    const needServer = t('Нужна связь с сервером. Проверь интернет и попробуй снова', "Server bilan aloqa kerak. Internetni tekshirib, qaytadan urinib ko'r");
    if (user.serverId) {
      const api = this.api();
      if (!api) return { ok: false, msg: needServer };
      if (!this.signedInOnServer()) {
        const r = await this.login(user.email, password); // gets a fresh token
        if (!r.ok) return r;
        if (!this.signedInOnServer()) return { ok: false, msg: needServer };
      }
      try {
        await api.deleteAccount(password);
      } catch (err) {
        return { ok: false, msg: err.offline ? needServer : api.errorText(err) };
      }
    } else if (user.password !== this.encodePassword(password) && user.password !== password) {
      return { ok: false, msg: t('Неверный пароль', "Parol noto'g'ri") };
    }
    this.saveUsers(this.getUsers().filter(u => u.id !== user.id));
    localStorage.removeItem(this.CURRENT_KEY);
    if (typeof WAApi !== 'undefined') WAApi.logout();
    return { ok: true };
  },

  // The server's number once issued (verifiable); before that the local deterministic one.
  getCertificateNumber(type, user, issuedAt) {
    const cert = user && user.certificates && user.certificates[type];
    return cert ? cert.number : this.getCertificateNumberLocal(type, user, issuedAt);
  },
});

document.addEventListener('DOMContentLoaded', () => {
  WA.connectLocalSession().catch(() => {}).then(() => WA.syncFromServer());
});
/* ─── end of server accounts ─────────────────────────────────────────── */
