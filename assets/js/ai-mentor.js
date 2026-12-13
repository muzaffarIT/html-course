/* ==============================
   WebAcademy — AI Mentor widget
   Answers from a built-in bank of ready-made questions (ru + uz).
   No API key, no network calls.

   A page needs only one tag:
     <script src="<path to site root>/assets/js/ai-mentor.js"></script>
   The script finds the site root from its own address and loads
   assets/css/ai-mentor.css and assets/js/ai-mentor-kb.js itself.

   Other scripts can use window.aiMentor.open(), .close(), .ask(text).
   ============================== */
(function () {
  'use strict';

  // The old widget kept a Claude API key here; it is no longer used.
  try { localStorage.removeItem('wa_claude_api_key'); } catch (e) { /* storage blocked */ }

  var hasDOM = typeof document !== 'undefined';
  var loc = (typeof location !== 'undefined') ? location : { pathname: '/', search: '' };
  var path = loc.pathname || '/';

  function readLang() {
    if (/\.uz\.html$/.test(path)) return 'uz';
    try { if (localStorage.getItem('wa_lang') === 'uz') return 'uz'; } catch (e) { /* ignore */ }
    return 'ru';
  }
  var LANG = readLang();
  var UZ = LANG === 'uz';
  var IS_LESSON = /\/lessons\//.test(path);
  var trackMatch = path.match(/\/lessons\/(html|css|js)\//);
  var TRACK = trackMatch ? trackMatch[1] : null;

  /* ─── Text of the widget ─── */
  var T = UZ ? {
    toggle: 'AI Mentor',
    toggleOpen: 'AI Mentorni ochish',
    toggleClose: 'AI Mentorni yopish',
    title: 'AI Mentor',
    status: 'Tez-tez beriladigan savollarga tayyor javoblar',
    dialog: 'AI Mentor: tayyor javoblar',
    close: 'Yopish',
    restart: 'Boshidan boshlash',
    topics: 'Mavzular',
    placeholder: 'Savolingni yoz…',
    inputLabel: 'Savoling',
    send: 'Yuborish',
    hello: "Salom! 👋 Men **AI Mentor**man. Tez-tez beriladigan savollarga tayyor javoblarim bor.\nPastdan mavzuni tanla yoki savolingni yoz. 👇",
    helloTrack: function (name) { return name + " bo'yicha ko'p so'raladigan savollar:"; },
    helloPopular: "Ko'p so'raladigan savollar:",
    catList: function (name) { return name + ' bo\'yicha savollar. Keraklisini tanla:'; },
    related: "O'xshash savollar:",
    more: '📘 Batafsil:',
    lessonWord: function (track, n) { return track + ' ' + n + '-dars'; },
    notFound: "🤔 Bu savolga aniq javob topmadim.\nBalki shulardan biri kerakdir:",
    notFoundCats: 'Yoki mavzuni tanla:',
    copy: '📋 Nusxa olish',
    copied: '✅ Nusxa olindi!',
    kbError: "😔 Javoblar bazasi yuklanmadi. Sahifani yangilab ko'r."
  } : {
    toggle: 'AI Ментор',
    toggleOpen: 'Открыть AI Ментора',
    toggleClose: 'Закрыть AI Ментора',
    title: 'AI Ментор',
    status: 'Готовые ответы на частые вопросы',
    dialog: 'AI Ментор: готовые ответы',
    close: 'Закрыть',
    restart: 'Начать сначала',
    topics: 'Темы',
    placeholder: 'Напиши вопрос…',
    inputLabel: 'Твой вопрос',
    send: 'Отправить',
    hello: 'Привет! 👋 Я **AI Ментор**. У меня есть готовые ответы на частые вопросы.\nВыбери тему внизу или напиши свой вопрос. 👇',
    helloTrack: function (name) { return 'Частые вопросы по ' + name + ':'; },
    helloPopular: 'Частые вопросы:',
    catList: function (name) { return 'Вопросы по теме «' + name + '». Выбирай:'; },
    related: 'Похожие вопросы:',
    more: '📘 Подробнее:',
    lessonWord: function (track, n) { return 'урок ' + track + ' ' + n; },
    notFound: '🤔 Я не нашёл точного ответа на этот вопрос.\nМожет быть, тебе подойдёт один из этих:',
    notFoundCats: 'Или выбери тему:',
    copy: '📋 Копировать',
    copied: '✅ Скопировано!',
    kbError: '😔 База ответов не загрузилась. Попробуй обновить страницу.'
  };

  /* ─── Matching (pure functions, no DOM) ─── */
  var APOS = /['`´ʹʻʼʽ‘’‛′]/g;

  // lowercase, ё→е, every apostrophe variant → ', punctuation → space
  function normalize(text) {
    return String(text == null ? '' : text)
      .toLowerCase()
      .replace(/ё/g, 'е')
      .replace(APOS, "'")
      .replace(/[^0-9a-zЀ-ӿ'\s]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // words for matching: apostrophes dropped so o'zgaruvchi = ozgaruvchi
  function tokens(text) {
    var n = normalize(text).replace(/'/g, '');
    return n ? n.split(' ') : [];
  }

  var STOP = {};
  ('и в во на с со к ко у о об а но или ли же бы то не ни за по из от до для при про над под без ' +
   'как что чем где когда почему зачем какой какая какие какое такое такой это этот эта эти тот ' +
   'мне меня мой моя мое мои я ты тебя тебе твой он она оно они его ее их есть быть был была было ' +
   'можно нужно надо сделать делать хочу сам все весь очень еще уже там тут здесь вот так да нет ну ' +
   'пожалуйста подскажи скажи объясни расскажи вопрос просто ' +
   'va bilan uchun nima nimaga nega qanday qanaqa qilib qilish qilaman qilsam qilay qachon qayerda qayer ' +
   'men mening menga sen sening senga bu shu ular mi ham esa kerak bormi bor yoq yoki deb edi emas ekan ' +
   'iltimos ayt aytib ber tushuntir savol endi juda ' +
   'the an is are was what how why to in of and or do does did my me you it this that can with for on be')
    .split(' ').forEach(function (w) { STOP[w] = 1; });

  function contentTokens(list) {
    return list.filter(function (t) { return t.length > 1 && !STOP[t]; });
  }

  function commonPrefix(a, b) {
    var i = 0, n = Math.min(a.length, b.length);
    while (i < n && a.charCodeAt(i) === b.charCodeAt(i)) i++;
    return i;
  }

  // two words are «the same word» (very rough stemming for ru/uz/en)
  function similar(a, b) {
    if (a === b) return true;
    var m = Math.min(a.length, b.length);
    return m >= 4 && commonPrefix(a, b) >= Math.min(5, m);
  }

  function parseKw(raw) {
    var s = String(raw), w = 0, exact = false;
    while (s && '~!='.indexOf(s.charAt(0)) !== -1) {
      var c = s.charAt(0);
      if (c === '~') w = 1; else if (c === '!') w = 3; else exact = true;
      s = s.slice(1);
    }
    var words = tokens(s);
    if (!words.length) return null;
    var phrase = words.length > 1;
    return { words: words, w: w || (phrase ? 3 : 2), exact: exact, phrase: phrase };
  }

  function stemHit(token, stem, exact) {
    return exact ? token === stem : token.indexOf(stem) === 0;
  }

  function phraseHit(all, words) {
    for (var i = 0; i + words.length <= all.length; i++) {
      var ok = true;
      for (var j = 0; j < words.length && ok; j++) ok = all[i + j].indexOf(words[j]) === 0;
      if (ok) return true;
    }
    return false;
  }

  var compiledFor = null, compiled = [];
  function compile(kb) {
    if (compiledFor === kb) return compiled;
    compiledFor = kb;
    compiled = (kb && kb.entries || []).map(function (e) {
      var kws = (e.kw || []).map(parseKw).filter(Boolean);
      var qt = contentTokens(tokens((e.q && e.q.ru) || '').concat(tokens((e.q && e.q.uz) || '')));
      return {
        entry: e,
        single: kws.filter(function (k) { return !k.phrase; }),
        phrases: kws.filter(function (k) { return k.phrase; }),
        qTokens: qt,
        qNorm: [normalize(e.q && e.q.ru), normalize(e.q && e.q.uz)]
      };
    });
    return compiled;
  }

  function scoreOne(c, all, content, norm) {
    if (norm && (norm === c.qNorm[0] || norm === c.qNorm[1])) return 100;
    var s = 0;
    c.phrases.forEach(function (k) { if (phraseHit(all, k.words)) s += k.w; });
    content.forEach(function (t) {
      var best = 0;
      c.single.forEach(function (k) {
        if (k.w > best && stemHit(t, k.words[0], k.exact)) best = k.w;
      });
      if (!best && c.qTokens.some(function (q) { return similar(t, q); })) best = 1;
      s += best;
    });
    return s;
  }

  var THRESHOLD = 2;

  // → { best: entry|null, score, ranked: [{ entry, score }] }
  function match(text, opts) {
    opts = opts || {};
    var kb = opts.kb || (typeof window !== 'undefined' && window.WA_MENTOR_KB);
    var prefer = opts.prefer === undefined ? TRACK : opts.prefer;
    var all = tokens(text);
    var content = contentTokens(all);
    var norm = normalize(text);
    var ranked = compile(kb).map(function (c, i) {
      return { entry: c.entry, score: scoreOne(c, all, content, norm), i: i };
    }).filter(function (r) { return r.score > 0; });
    ranked.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      var pa = a.entry.cat === prefer ? 1 : 0, pb = b.entry.cat === prefer ? 1 : 0;
      if (pb !== pa) return pb - pa;
      return a.i - b.i;
    });
    ranked = ranked.map(function (r) { return { entry: r.entry, score: r.score }; });
    var top = ranked[0];
    return {
      best: top && top.score >= THRESHOLD ? top.entry : null,
      score: top ? top.score : 0,
      ranked: ranked
    };
  }

  /* ─── Formatter: escape first, then code blocks, inline code, bold, line breaks ─── */
  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function format(text) {
    var blocks = [], inline = [];
    var html = escapeHtml(text);
    html = html.replace(/```[a-zA-Z0-9-]*\n?([\s\S]*?)```/g, function (m, code) {
      blocks.push(code.replace(/^\n+|\n+$/g, ''));
      return '\u0000B' + (blocks.length - 1) + '\u0000';
    });
    html = html.replace(/`([^`\n]+)`/g, function (m, code) {
      inline.push(code);
      return '\u0000I' + (inline.length - 1) + '\u0000';
    });
    html = html.replace(/\*\*([^*\n]+?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\n/g, '<br>');
    html = html.replace(/\u0000I(\d+)\u0000/g, function (m, i) {
      return '<code class="wam-ic">' + inline[+i] + '</code>';
    });
    html = html.replace(/(?:<br>)?\u0000B(\d+)\u0000(?:<br>)?/g, function (m, i) {
      return '<div class="wam-code"><button type="button" class="wam-copy" data-wam-copy>' +
        escapeHtml(T.copy) + '</button><pre class="wam-pre"><code>' + blocks[+i] + '</code></pre></div>';
    });
    return html;
  }

  function pick(v) {
    if (v == null) return '';
    if (typeof v === 'string') return v;
    return (UZ ? v.uz : v.ru) || v.ru || v.uz || '';
  }

  /* ─── Public API (works before the widget is drawn) ─── */
  var ready = false, queue = [], els = {};
  function whenReady(fn) { if (ready) fn(); else queue.push(fn); }

  var api = {
    lang: LANG,
    isOpen: false,
    open: function () { whenReady(function () { openPanel(); }); },
    close: function () { whenReady(function () { closePanel(); }); },
    toggle: function () { whenReady(function () { api.isOpen ? closePanel() : openPanel(); }); },
    ask: function (text) {
      whenReady(function () { openPanel(); handleQuestion(String(text == null ? '' : text)); });
    },
    _match: match,
    _normalize: normalize,
    _tokens: tokens,
    _format: format
  };
  if (typeof window !== 'undefined') window.aiMentor = api;

  if (!hasDOM) return;

  /* ─── Loading: site root from this script's own address ─── */
  var script = document.currentScript || (function () {
    var list = document.querySelectorAll('script[src*="ai-mentor.js"]');
    return list[list.length - 1];
  })();
  var src = (script && script.src) || '';
  var BASE;
  try { BASE = new URL('../../', src || loc.href).href; } catch (e) { BASE = ''; }
  var query = src.indexOf('?') !== -1 ? '?' + src.split('?')[1].split('#')[0] : '';

  var cssDone = false, kbDone = false, domDone = document.readyState !== 'loading';

  function tryMount() {
    if (!cssDone || !kbDone || !domDone || ready) return;
    mount();
    ready = true;
    var q = queue; queue = [];
    q.forEach(function (fn) { try { fn(); } catch (e) { console.error(e); } });
  }

  (function loadCss() {
    if (document.querySelector('link[data-wam-css]')) { cssDone = true; return; }
    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = BASE + 'assets/css/ai-mentor.css' + query;
    link.setAttribute('data-wam-css', '');
    var done = function () { if (!cssDone) { cssDone = true; tryMount(); } };
    link.onload = done; link.onerror = done;
    setTimeout(done, 4000);
    (document.head || document.documentElement).appendChild(link);
  })();

  (function loadKb() {
    if (window.WA_MENTOR_KB) { kbDone = true; return; }
    var s = document.createElement('script');
    s.src = BASE + 'assets/js/ai-mentor-kb.js' + query;
    s.onload = s.onerror = function () { kbDone = true; tryMount(); };
    (document.head || document.documentElement).appendChild(s);
  })();

  if (!domDone) {
    document.addEventListener('DOMContentLoaded', function () { domDone = true; tryMount(); });
  }
  tryMount();

  /* ─── Widget ─── */
  function kb() { return window.WA_MENTOR_KB || { categories: [], entries: [], lessons: {} }; }
  function entryById(id) {
    var list = kb().entries;
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function categoryById(id) {
    var list = kb().categories;
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function entriesOf(cat) { return kb().entries.filter(function (e) { return e.cat === cat; }); }
  function orderedCategories() {
    var cats = kb().categories.slice();
    if (TRACK) {
      cats.sort(function (a, b) { return (b.id === TRACK) - (a.id === TRACK); });
    }
    return cats;
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function mount() {
    var old = document.getElementById('ai-mentor-widget');
    if (old) old.parentNode.removeChild(old);

    var root = el('div', 'wam-root' + (IS_LESSON ? ' wam-compact' : ''));
    root.id = 'ai-mentor-widget';
    root.setAttribute('lang', UZ ? 'uz' : 'ru');

    var toggle = el('button', 'wam-toggle');
    toggle.type = 'button';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', 'wam-panel');
    toggle.setAttribute('aria-label', T.toggleOpen);
    toggle.title = T.toggle;
    var ti = el('span', 'wam-toggle-icon', '🤖'); ti.setAttribute('aria-hidden', 'true');
    toggle.appendChild(ti);
    toggle.appendChild(el('span', 'wam-toggle-label', T.toggle));

    var panel = el('div', 'wam-panel');
    panel.id = 'wam-panel';
    panel.hidden = true;
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', T.dialog);

    // header
    var head = el('div', 'wam-head');
    var av = el('span', 'wam-head-avatar', '🤖'); av.setAttribute('aria-hidden', 'true');
    var info = el('div', 'wam-head-info');
    info.appendChild(el('div', 'wam-head-title', T.title));
    var st = el('div', 'wam-head-status');
    var dot = el('span', 'wam-dot'); dot.setAttribute('aria-hidden', 'true');
    st.appendChild(dot);
    st.appendChild(document.createTextNode(T.status));
    info.appendChild(st);
    var restart = el('button', 'wam-icon-btn wam-restart', '↺');
    restart.type = 'button'; restart.title = T.restart; restart.setAttribute('aria-label', T.restart);
    var close = el('button', 'wam-icon-btn wam-close', '✕');
    close.type = 'button'; close.title = T.close; close.setAttribute('aria-label', T.close);
    head.appendChild(av); head.appendChild(info); head.appendChild(restart); head.appendChild(close);

    // messages
    var msgs = el('div', 'wam-msgs');
    msgs.setAttribute('aria-live', 'polite');

    // topics bar
    var topics = el('div', 'wam-topics');
    topics.setAttribute('role', 'group');
    topics.setAttribute('aria-label', T.topics);
    orderedCategories().forEach(function (c) { topics.appendChild(catChip(c)); });

    // input
    var form = el('form', 'wam-form');
    form.setAttribute('autocomplete', 'off');
    var input = el('input', 'wam-input');
    input.type = 'text';
    input.maxLength = 300;
    input.placeholder = T.placeholder;
    input.setAttribute('aria-label', T.inputLabel);
    input.setAttribute('enterkeyhint', 'send');
    var send = el('button', 'wam-send', '➤');
    send.type = 'submit'; send.title = T.send; send.setAttribute('aria-label', T.send);
    form.appendChild(input); form.appendChild(send);

    panel.appendChild(head); panel.appendChild(msgs); panel.appendChild(topics); panel.appendChild(form);
    root.appendChild(panel);
    root.appendChild(toggle);
    document.body.appendChild(root);

    els = { root: root, toggle: toggle, panel: panel, msgs: msgs, input: input };

    toggle.addEventListener('click', function () { api.isOpen ? closePanel() : openPanel(); });
    close.addEventListener('click', function () { closePanel(); });
    restart.addEventListener('click', function () { greet(); input.focus(); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var text = input.value.trim();
      if (!text) return;
      input.value = '';
      handleQuestion(text);
    });
    panel.addEventListener('click', onPanelClick);
    document.addEventListener('keydown', function (e) {
      if (api.isOpen && (e.key === 'Escape' || e.key === 'Esc')) {
        closePanel();
        toggle.focus();
      }
    });

    greet();
  }

  function onPanelClick(e) {
    var t = e.target.closest ? e.target.closest('[data-wam-q],[data-wam-cat],[data-wam-copy]') : null;
    if (!t || !els.panel.contains(t)) return;
    if (t.hasAttribute('data-wam-copy')) { copyCode(t); return; }
    if (t.hasAttribute('data-wam-q')) {
      var entry = entryById(t.getAttribute('data-wam-q'));
      if (entry) { var u = addUser(pick(entry.q)); showAnswer(entry, u); }
      return;
    }
    if (t.hasAttribute('data-wam-cat')) showCategory(t.getAttribute('data-wam-cat'));
  }

  function openPanel() {
    if (!els.panel) return;
    api.isOpen = true;
    els.panel.hidden = false;
    els.root.classList.add('wam-open');
    els.toggle.setAttribute('aria-expanded', 'true');
    els.toggle.setAttribute('aria-label', T.toggleClose);
    try { els.input.focus({ preventScroll: true }); } catch (e) { els.input.focus(); }
  }

  function closePanel() {
    if (!els.panel) return;
    api.isOpen = false;
    els.panel.hidden = true;
    els.root.classList.remove('wam-open');
    els.toggle.setAttribute('aria-expanded', 'false');
    els.toggle.setAttribute('aria-label', T.toggleOpen);
  }

  /* ─── Messages ─── */
  function catChip(c) {
    var b = el('button', 'wam-chip wam-chip-cat', c.icon + ' ' + pick(c));
    b.type = 'button';
    b.setAttribute('data-wam-cat', c.id);
    return b;
  }

  function qChip(entry) {
    var b = el('button', 'wam-chip wam-chip-q', pick(entry.q));
    b.type = 'button';
    b.setAttribute('data-wam-q', entry.id);
    return b;
  }

  function chips(list, make) {
    var box = el('div', 'wam-chips');
    list.forEach(function (x) { box.appendChild(make(x)); });
    return box;
  }

  function addUser(text) {
    var m = el('div', 'wam-msg wam-msg-user');
    m.appendChild(el('div', 'wam-bubble', text));
    els.msgs.appendChild(m);
    return m;
  }

  function addBot(text) {
    var m = el('div', 'wam-msg wam-msg-bot');
    var av = el('span', 'wam-avatar', '🤖'); av.setAttribute('aria-hidden', 'true');
    var body = el('div', 'wam-body');
    var bubble = el('div', 'wam-bubble');
    bubble.innerHTML = format(text);
    body.appendChild(bubble);
    m.appendChild(av); m.appendChild(body);
    els.msgs.appendChild(m);
    return { msg: m, body: body, bubble: bubble };
  }

  function addNote(body, text) { body.appendChild(el('div', 'wam-note', text)); }

  // keep the start of a new exchange in view (long answers stay readable)
  function reveal(node) {
    var box = els.msgs;
    if (!node) { box.scrollTop = box.scrollHeight; return; }
    box.scrollTop = Math.max(0, node.offsetTop - 8);
  }

  function greet() {
    els.msgs.textContent = '';
    var b = addBot(T.hello);
    var list, label;
    if (TRACK && entriesOf(TRACK).length) {
      var c = categoryById(TRACK);
      label = T.helloTrack(c ? pick(c) : TRACK.toUpperCase());
      list = entriesOf(TRACK).slice(0, 4);
    } else {
      label = T.helloPopular;
      list = ['start', 'pass-lesson', 'certificates'].map(entryById).filter(Boolean);
    }
    if (list.length) { addNote(b.body, label); b.body.appendChild(chips(list, qChip)); }
    reveal(null);
  }

  function showCategory(id) {
    var c = categoryById(id);
    if (!c) return;
    var u = addUser(c.icon + ' ' + pick(c));
    var b = addBot(T.catList(pick(c)));
    b.body.appendChild(chips(entriesOf(id), qChip));
    reveal(u);
  }

  function lessonLink(see) {
    var m = String(see).match(/^(html|css|js)\/(\d+)-/);
    var a = el('a', 'wam-more');
    a.href = BASE + 'lessons/' + see + (UZ ? '.uz.html' : '.html');
    var title = kb().lessons && kb().lessons[see];
    var track = m ? (m[1] === 'js' ? 'JS' : m[1].toUpperCase()) : '';
    var label = T.more + ' ' + (m ? T.lessonWord(track, m[2]) : see) + (title ? ' · ' + pick(title) : '');
    a.textContent = label;
    return a;
  }

  function relatedOf(entry) {
    var same = entriesOf(entry.cat);
    var picked = [];
    (entry.rel || []).forEach(function (id) {
      var r = entryById(id);
      if (r && r !== entry && picked.indexOf(r) === -1) picked.push(r);
    });
    var i = same.indexOf(entry);
    for (var k = 1; k < same.length && picked.length < 3; k++) {
      var r = same[(i + k) % same.length];
      if (r !== entry && picked.indexOf(r) === -1) picked.push(r);
    }
    return picked.slice(0, 3);
  }

  function showAnswer(entry, userMsg) {
    var text = pick(entry.a);
    var code = pick(entry.code);
    if (code) text += '\n```\n' + code + '\n```';
    var b = addBot(text);
    if (entry.see) b.bubble.appendChild(lessonLink(entry.see));
    if (entry.link && entry.link.href) {
      var a = el('a', 'wam-more wam-page', pick(entry.link));
      a.href = BASE + entry.link.href;
      b.bubble.appendChild(a);
    }
    var rel = relatedOf(entry);
    if (rel.length) { addNote(b.body, T.related); b.body.appendChild(chips(rel, qChip)); }
    reveal(userMsg || b.msg);
  }

  function handleQuestion(text) {
    if (!text) return;
    var u = addUser(text);
    if (!kb().entries.length) { addBot(T.kbError); reveal(u); return; }
    var res = match(text);
    if (res.best) { showAnswer(res.best, u); return; }
    var close3 = res.ranked.slice(0, 3).map(function (r) { return r.entry; });
    var fill = (TRACK ? entriesOf(TRACK) : []).concat(['start', 'pass-lesson', 'bug-console'].map(entryById));
    for (var i = 0; i < fill.length && close3.length < 3; i++) {
      if (fill[i] && close3.indexOf(fill[i]) === -1) close3.push(fill[i]);
    }
    var b = addBot(T.notFound);
    b.body.appendChild(chips(close3, qChip));
    addNote(b.body, T.notFoundCats);
    b.body.appendChild(chips(orderedCategories(), catChip));
    reveal(u);
  }

  function copyCode(btn) {
    var pre = btn.parentNode.querySelector('pre');
    var text = pre ? pre.textContent : '';
    var done = function () {
      btn.textContent = T.copied;
      setTimeout(function () { btn.textContent = T.copy; }, 1800);
    };
    var fallback = function () {
      var ta = el('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:-1000px;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { /* ignore */ }
      document.body.removeChild(ta);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else {
      fallback();
    }
  }
})();
