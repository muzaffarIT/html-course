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
