/* ==============================
   WebAcademy API client (drop-in, no build step)

   <script>window.WA_API_BASE = 'https://YOUR-SERVICE.up.railway.app';</script>
   <script src="assets/js/api-client.js"></script>
   <script src="assets/js/main.js"></script>

   Every method returns a Promise. Failures reject with a WAApiError:
     err.code     stable code from the server ('INVALID_CREDENTIALS', 'LOGIN_TAKEN', ...) or a
                  client code: 'API_NOT_CONFIGURED', 'NETWORK_ERROR', 'TIMEOUT', 'SERVER_UNAVAILABLE'
     err.status   HTTP status (0 = no response)
     err.offline  true when the API could not be used at all (not configured, no network,
                  timeout, 5xx, or a response that is not from this API, e.g. a wrong URL):
                  keep working with localStorage and sync later
     err.details  the server's JSON body (e.g. { missing: [...] } for certificates)
   ============================== */
(function (global) {
  'use strict';

  var TOKEN_KEY = 'wa_token';
  var PENDING_KEY = 'wa_sync_pending';
  var DRAFT_KEY = 'final-project-draft';
  var DRAFT_MAX_CHARS = 200 * 1024; // server limit is 200 KB of JSON

  // ─── Errors ───
  function WAApiError(message, code, status, details, offline) {
    var err = new Error(message);
    Object.setPrototypeOf(err, WAApiError.prototype);
    err.name = 'WAApiError';
    err.code = code;
    err.status = status || 0;
    err.details = details || null;
    err.offline = offline !== undefined ? offline : err.status === 0 || err.status >= 500;
    return err;
  }
  WAApiError.prototype = Object.create(Error.prototype);
  WAApiError.prototype.constructor = WAApiError;

  var MESSAGES = {
    INVALID_CREDENTIALS: ['Неверный логин или пароль', "Login yoki parol noto'g'ri"],
    WRONG_PASSWORD: ['Неверный пароль', "Parol noto'g'ri"],
    LOGIN_TAKEN: ['Этот логин или email уже занят', 'Bu login yoki email band'],
    RATE_LIMITED: ['Слишком много попыток. Подожди немного и попробуй снова', "Juda ko'p urinish. Biroz kutib, qaytadan urinib ko'r"],
    AUTH_REQUIRED: ['Войди в аккаунт снова', 'Akkauntingga qaytadan kir'],
    TOKEN_EXPIRED: ['Сессия истекла, войди снова', 'Sessiya tugadi, qaytadan kir'],
    INVALID_TOKEN: ['Войди в аккаунт снова', 'Akkauntingga qaytadan kir'],
    REQUIREMENTS_NOT_MET: ['Для сертификата нужно пройти все уроки', "Sertifikat uchun barcha darslarni o'tish kerak"],
    CERT_NOT_FOUND: ['Сертификат не найден', 'Sertifikat topilmadi'],
    DRAFT_TOO_LARGE: ['Код слишком большой (максимум 200 КБ)', 'Kod juda katta (maksimum 200 KB)'],
    PAYLOAD_TOO_LARGE: ['Код слишком большой (максимум 200 КБ)', 'Kod juda katta (maksimum 200 KB)'],
    NETWORK_ERROR: ['Нет связи с сервером. Прогресс сохранён на этом устройстве', "Server bilan aloqa yo'q. Natija shu qurilmada saqlandi"],
    TIMEOUT: ['Сервер не отвечает. Прогресс сохранён на этом устройстве', 'Server javob bermayapti. Natija shu qurilmada saqlandi'],
    SERVER_UNAVAILABLE: ['Сервер временно недоступен. Прогресс сохранён на этом устройстве', 'Server vaqtincha ishlamayapti. Natija shu qurilmada saqlandi'],
    API_NOT_CONFIGURED: ['Сервер не настроен', 'Server sozlanmagan'],
    DEFAULT: ['Что-то пошло не так, попробуй ещё раз', "Nimadir xato ketdi, qaytadan urinib ko'r"],
  };
  var UZ_FIELD_MESSAGES = {
    name: 'Ismingni kirit',
    login: "Login yoki emailni to'g'ri kirit",
    password: "Parol kamida 6 ta belgidan iborat bo'lsin",
    grade: "Sinfni to'g'ri tanla",
  };

  /** Text for the user in 'ru' or 'uz' (defaults to the site's i18n.lang). */
  function errorText(err, lang) {
    lang = lang || (global.i18n && global.i18n.lang) || 'ru';
    var uz = lang === 'uz';
    if (!err) return MESSAGES.DEFAULT[uz ? 1 : 0];
    if (err.code === 'VALIDATION_ERROR') {
      if (!uz) return err.message; // the server's Russian text names the field
      return UZ_FIELD_MESSAGES[err.details && err.details.field] || "Ma'lumotlarni tekshirib, qaytadan urinib ko'r";
    }
    var pair = MESSAGES[err.code] || (err.status >= 500 ? MESSAGES.SERVER_UNAVAILABLE : null);
    if (pair) return pair[uz ? 1 : 0];
    return uz ? MESSAGES.DEFAULT[1] : err.message || MESSAGES.DEFAULT[0];
  }

  // ─── Storage helpers (localStorage may throw in private mode) ───
  function lsGet(key) {
    try { return global.localStorage.getItem(key); } catch (e) { return null; }
  }
  function lsSet(key, value) {
    try { global.localStorage.setItem(key, value); } catch (e) { /* ignore */ }
  }
  function lsRemove(key) {
    try { global.localStorage.removeItem(key); } catch (e) { /* ignore */ }
  }

  // ─── Token ───
  function decodeTokenPayload(token) {
    try {
      var part = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      while (part.length % 4) part += '=';
      return JSON.parse(atob(part));
    } catch (e) {
      return null;
    }
  }
  function getToken() {
    return lsGet(TOKEN_KEY);
  }
  function setToken(token) {
    lsSet(TOKEN_KEY, token);
  }
  function clearToken() {
    lsRemove(TOKEN_KEY);
  }
  /** Server user id the stored token belongs to, or null. */
  function tokenUserId() {
    if (!hasToken()) return null;
    var payload = decodeTokenPayload(getToken());
    return payload && /^\d+$/.test(String(payload.sub)) ? Number(payload.sub) : null;
  }
  /** True if a token is stored and not expired (an expired one is removed). */
  function hasToken() {
    var token = getToken();
    if (!token) return false;
    var payload = decodeTokenPayload(token);
    if (!payload || (payload.exp && payload.exp * 1000 <= Date.now())) {
      clearToken();
      return false;
    }
    return true;
  }

  // ─── Pending sync (progress saved while the API was unreachable) ───
  function getPending() {
    try {
      var list = JSON.parse(lsGet(PENDING_KEY) || '[]');
      return Array.isArray(list) ? list : [];
    } catch (e) {
      return [];
    }
  }
  function markPending(key) {
    var list = getPending();
    if (list.indexOf(key) === -1) list.push(key);
    lsSet(PENDING_KEY, JSON.stringify(list));
  }
  function unmarkPending(key) {
    var list = getPending().filter(function (k) { return k !== key; });
    if (list.length) lsSet(PENDING_KEY, JSON.stringify(list));
    else lsRemove(PENDING_KEY);
  }
  function clearPending() {
    lsRemove(PENDING_KEY);
  }

  // ─── HTTP ───
  function getBase() {
    return String(global.WA_API_BASE || '').trim().replace(/\/+$/, '');
  }
  function isConfigured() {
    return getBase() !== '';
  }

  function request(method, path, options) {
    options = options || {};
    var base = getBase();
    if (!base) return Promise.reject(WAApiError(MESSAGES.API_NOT_CONFIGURED[0], 'API_NOT_CONFIGURED', 0));

    var headers = { Accept: 'application/json' };
    if (options.body !== undefined) headers['Content-Type'] = 'application/json';
    if (options.auth) {
      if (!hasToken()) return Promise.reject(WAApiError(MESSAGES.AUTH_REQUIRED[0], 'AUTH_REQUIRED', 401));
      headers.Authorization = 'Bearer ' + getToken();
    }

    var controller = typeof AbortController === 'function' ? new AbortController() : null;
    var timedOut = false;
    var timer = setTimeout(function () {
      timedOut = true;
      if (controller) controller.abort();
    }, options.timeout || api.timeoutMs);

    return fetch(base + path, {
      method: method,
      headers: headers,
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
      signal: controller ? controller.signal : undefined,
      credentials: 'omit',
      cache: 'no-store',
    })
      .catch(function () {
        clearTimeout(timer);
        if (timedOut) throw WAApiError(MESSAGES.TIMEOUT[0], 'TIMEOUT', 0);
        // Also what a CORS rejection looks like: check ALLOWED_ORIGINS on the server.
        throw WAApiError(MESSAGES.NETWORK_ERROR[0], 'NETWORK_ERROR', 0);
      })
      .then(function (res) {
        return res
          .json()
          .catch(function () { return null; })
          .then(function (data) {
            clearTimeout(timer);
            if (timedOut) throw WAApiError(MESSAGES.TIMEOUT[0], 'TIMEOUT', 0);
            if (res.ok) return data;
            if (res.status === 401 && options.auth) clearToken();
            if (!data || !data.code) {
              // Not our API answering (wrong URL, a proxy page, Railway's "Application not found"
              // 404, a gateway 502): treat as unreachable so the site falls back to localStorage.
              throw WAApiError(MESSAGES.SERVER_UNAVAILABLE[0], 'SERVER_UNAVAILABLE', res.status, data, true);
            }
            throw WAApiError(data.error || MESSAGES.DEFAULT[0], data.code, res.status, data);
          });
      });
  }

  // ─── Progress shape helpers ───
  /** Server progress -> the shape the site keeps in user.progress (the draft becomes its stored value,
   *  e.g. { code, passed, total, savedAt }). */
  function toLocalProgress(serverProgress) {
    var out = {};
    Object.keys(serverProgress || {}).forEach(function (key) {
      var e = serverProgress[key];
      if (!e) return;
      if (key === DRAFT_KEY) {
        if (e.data !== undefined && e.data !== null) out[key] = e.data;
        return;
      }
      if (e.completed) out[key] = { completed: true, score: e.score, completedAt: e.completedAt };
    });
    return out;
  }

  function earliest(a, b) {
    if (!a) return b || null;
    if (!b) return a;
    return Date.parse(a) <= Date.parse(b) ? a : b;
  }
  function draftTime(d) {
    return d && typeof d === 'object' ? Date.parse(d.savedAt || d.updatedAt) : NaN;
  }
  function best(a, b) {
    if (typeof a !== 'number') return typeof b === 'number' ? b : (a === undefined ? null : a);
    if (typeof b !== 'number') return a;
    return Math.max(a, b);
  }

  /**
   * Union of local and server progress, in the local shape: a lesson completed on either side
   * stays completed, with the best score and the earliest completedAt. Drafts: the newer savedAt
   * wins; without timestamps the server's copy wins. Unknown local keys are kept.
   */
  function mergeProgress(localProgress, serverProgress) {
    var out = {};
    var local = localProgress || {};
    Object.keys(local).forEach(function (k) { out[k] = local[k]; });
    var srv = toLocalProgress(serverProgress);
    Object.keys(srv).forEach(function (k) {
      var s = srv[k];
      var l = out[k];
      if (k === DRAFT_KEY) {
        out[k] = draftTime(l) > draftTime(s) || (isFinite(draftTime(l)) && !isFinite(draftTime(s))) ? l : s;
        return;
      }
      if (!l || !l.completed) {
        out[k] = s;
        return;
      }
      out[k] = { completed: true, score: best(l.score, s.score), completedAt: earliest(l.completedAt, s.completedAt) };
    });
    return out;
  }

  // After a successful server login: merge the browser's progress and return the account's
  // progress. Never fails: progress is null when it could not be loaded (use local data then).
  function syncAfterLogin(localProgress) {
    if (!localProgress) {
      return api.me().then(
        function (m) { return { progress: m.progress, importError: null }; },
        function (err) { return { progress: null, importError: err }; }
      );
    }
    return api.importLocal(localProgress).then(
      function (imp) { return { progress: imp.progress, importError: null }; },
      function (err) {
        // Retry the completed lessons later (the draft is not forced over a newer server copy).
        if (err.offline) {
          Object.keys(localProgress).forEach(function (k) {
            if (k !== DRAFT_KEY) markPending(k);
          });
        }
        return { progress: null, importError: err };
      }
    );
  }

  // ─── Public API ───
  var api = {
    timeoutMs: 10000,
    Error: WAApiError,
    TOKEN_KEY: TOKEN_KEY,

    isConfigured: isConfigured,
    hasToken: hasToken,
    getToken: getToken,
    tokenUserId: tokenUserId,
    errorText: errorText,
    toLocalProgress: toLocalProgress,
    mergeProgress: mergeProgress,
    pendingKeys: getPending,

    health: function () {
      return request('GET', '/health', { timeout: Math.min(5000, api.timeoutMs) });
    },

    /** { name, login, password, grade } -> { token, user }; stores the token. */
    register: function (data) {
      return request('POST', '/api/auth/register', {
        body: { name: data.name, login: data.login, password: data.password, grade: data.grade || null },
      }).then(function (res) {
        setToken(res.token);
        return res;
      });
    },

    /** -> { token, user }; stores the token. Wrong login or password: err.code === 'INVALID_CREDENTIALS'. */
    login: function (login, password) {
      return request('POST', '/api/auth/login', { body: { login: login, password: password } }).then(function (res) {
        setToken(res.token);
        return res;
      });
    },

    /** Forgets the token (JWTs are stateless; nothing to call on the server). */
    logout: function () {
      clearToken();
      clearPending();
    },

    /** Deletes the signed-in account (progress and certificates too) after checking the password. */
    deleteAccount: function (password) {
      return request('POST', '/api/auth/delete-account', { auth: true, body: { password: password } }).then(function () {
        clearToken();
        clearPending();
        return true;
      });
    },

    /** -> { user, progress, certificates } */
    me: function () {
      return request('GET', '/api/me', { auth: true });
    },

    /**
     * key: 'html-1'…'js-7', 'final-project' -> entry { score, completedAt?, data? }
     * key: 'final-project-draft'            -> entry { data: <the draft as stored locally> }
     * Resolves { key, progress }. The key stays "pending" until the server confirms it, so if the
     * API is unreachable (err.offline) or the page closes mid-request, syncPending() re-sends the
     * local value on a later page load. Errors that retrying cannot fix (400, 413) are not retried.
     */
    saveProgress: function (key, entry) {
      markPending(key);
      return request('PUT', '/api/progress/' + encodeURIComponent(key), { auth: true, body: entry || {} }).then(
        function (res) {
          unmarkPending(key);
          return res;
        },
        function (err) {
          if (!err.offline && err.status !== 401) unmarkPending(key);
          throw err;
        }
      );
    },

    /** Remember that `key` must be sent to the server (e.g. before a debounced draft upload). */
    markPending: markPending,

    /** Merge a localStorage progress object into the account -> { progress, imported, skipped }. */
    importLocal: function (localProgress) {
      var progress = {};
      Object.keys(localProgress || {}).forEach(function (k) {
        var v = localProgress[k];
        if (v === undefined || v === null) return;
        // A draft over the server limit would make the whole import fail: leave it out.
        if (k === DRAFT_KEY && JSON.stringify(v).length > DRAFT_MAX_CHARS) return;
        progress[k] = v;
      });
      return request('POST', '/api/import', { auth: true, body: { progress: progress } });
    },

    /** Re-send progress the server has not confirmed yet (see saveProgress). Call on page load with
     *  the local user.progress. Resolves { synced: [keys] }; rejects like any request. */
    syncPending: function (localProgress) {
      var keys = getPending();
      if (!keys.length || !hasToken() || !isConfigured()) return Promise.resolve({ synced: [] });
      var local = localProgress || {};
      var lessons = {};
      keys.forEach(function (k) {
        if (k !== DRAFT_KEY && local[k] && local[k].completed) lessons[k] = local[k];
      });
      var chain = Object.keys(lessons).length ? api.importLocal(lessons) : Promise.resolve();
      return chain
        .then(function () {
          if (keys.indexOf(DRAFT_KEY) !== -1 && local[DRAFT_KEY] !== undefined && local[DRAFT_KEY] !== null) {
            return request('PUT', '/api/progress/' + DRAFT_KEY, { auth: true, body: { data: local[DRAFT_KEY] } });
          }
          return null;
        })
        .then(
          function () {
            keys.forEach(unmarkPending); // keys marked meanwhile stay pending
            return { synced: keys };
          },
          function (err) {
            // Offline or logged out: keep for later. Anything else (e.g. a draft over 200 KB) will
            // never succeed by retrying, so stop re-sending it.
            if (!err.offline && err.status !== 401) keys.forEach(unmarkPending);
            throw err;
          }
        );
    },

    /**
     * Log in on the server, migrating a browser-only account on first use.
     *   localAccount: the local wa_users entry whose login AND password matched (or null).
     * 1. Server login works -> import the local progress (merge) -> done.
     * 2. Server says INVALID_CREDENTIALS and localAccount is given -> register it on the server
     *    with the same login/password, then import its progress.
     *    If registering says LOGIN_TAKEN, the server account exists with another password:
     *    the original INVALID_CREDENTIALS error is thrown.
     * Resolves { token, user, progress, migrated, importError }. progress is the server's merged
     * progress, or null if it could not be loaded right after login (keep the local data then).
     * If registering fails for a reason other than LOGIN_TAKEN, the error has
     * err.migrationFailed = true (fall back to local login).
     */
    loginOrMigrate: function (login, password, localAccount) {
      var localProgress = (localAccount && localAccount.progress) || null;
      return api.login(login, password).then(
        function (res) {
          return syncAfterLogin(localProgress).then(function (r) {
            return { token: res.token, user: res.user, progress: r.progress, importError: r.importError, migrated: false };
          });
        },
        function (err) {
          if (err.code !== 'INVALID_CREDENTIALS' || !localAccount) throw err;
          return api
            .register({
              name: localAccount.name || login,
              login: localAccount.login || localAccount.email || login,
              password: password,
              grade: localAccount.grade,
            })
            .then(
              function (reg) {
                return syncAfterLogin(localProgress || {}).then(function (r) {
                  return { token: reg.token, user: reg.user, progress: r.progress, importError: r.importError, migrated: true };
                });
              },
              function (regErr) {
                if (regErr.code === 'LOGIN_TAKEN') throw err;
                regErr.migrationFailed = true;
                throw regErr;
              }
            );
        }
      );
    },

    /** type: 'html' | 'css' | 'js' | 'main' -> { certificate: { number, type, issuedAt, name }, created }.
     *  Not eligible yet: err.code === 'REQUIREMENTS_NOT_MET', err.details.missing = [...lesson ids]. */
    issueCertificate: function (type) {
      return request('POST', '/api/certificates/' + encodeURIComponent(type), { auth: true });
    },

    /** Public check -> { number, name, type, issuedAt }, or null if no such certificate. */
    verifyCertificate: function (number) {
      return request('GET', '/api/certificates/verify/' + encodeURIComponent(String(number).trim())).catch(function (err) {
        if (err.code === 'CERT_NOT_FOUND') return null;
        throw err;
      });
    },
  };

  global.WAApi = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
