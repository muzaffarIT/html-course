/* ==============================
   WebAcademy — lesson language
   Every lesson has a Russian file (name.html) and an Uzbek one
   (name.uz.html) in the same folder, with the same lesson id, so
   progress is shared. Loaded in <head> so the switch happens before
   the page is drawn.
   ============================== */
(function () {
  var KEY = 'wa_lang';
  var path = location.pathname;
  var isUz = /\.uz\.html$/.test(path);
  var toUz = function (p) { return p.replace(/\.html$/, '.uz.html'); };
  var toRu = function (p) { return p.replace(/\.uz\.html$/, '.html'); };

  // An Uzbek link is always honoured (and remembered); a Russian link
  // is the default everywhere, so it follows the remembered choice.
  if (isUz) {
    localStorage.setItem(KEY, 'uz');
  } else if (localStorage.getItem(KEY) === 'uz') {
    location.replace(toUz(path) + location.search + location.hash);
    return;
  }

  document.addEventListener('DOMContentLoaded', function () {
    var bar = document.querySelector('.lesson-topbar');
    if (!bar || document.getElementById('lesson-lang')) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'lesson-lang';
    btn.className = 'lesson-lang-btn';
    btn.textContent = isUz ? '🇷🇺 RU' : '🇺🇿 UZ';
    btn.title = isUz ? 'Русский язык' : "O'zbek tili";
    btn.addEventListener('click', function () {
      localStorage.setItem(KEY, isUz ? 'ru' : 'uz');
      location.href = (isUz ? toRu(path) : toUz(path)) + location.hash;
    });
    bar.appendChild(btn);
  });
})();
