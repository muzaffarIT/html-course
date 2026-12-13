/* ==============================
   WebAcademy — AI Mentor knowledge base
   Ready-made questions and answers (ru + uz). No network, no API key.
   Loaded by assets/js/ai-mentor.js; a page never includes this file itself.

   Entry fields:
     id    unique id (other scripts may update an entry by id, e.g. 'progress-saved')
     cat   'platform' | 'html' | 'css' | 'js' | 'bugs'
     q     { ru, uz }  the question as shown on a chip
     a     { ru, uz }  the answer, 2–6 short lines; **bold** and `inline code` allowed
     code  optional sample: a string, or { ru, uz } when comments/texts differ
     kw    keyword stems for matching (ru, uz, en). Normalised like the student's
           text: lowercase, ё→е, apostrophes dropped. A stem matches the start of a
           word ('центр' matches «центрировать»). Prefixes:
             '=' whole word only ('=let'), '~' weak hint (weight 1), '!' strong (3).
           A stem with a space is a phrase: its words must follow one another.
     see   optional lesson path ('css/5-display-flex') → «📘 Подробнее» link
     link  optional site page { href, ru, uz } (href relative to the site root)

   Uzbek: Latin script, ASCII apostrophe in prose (o'zbek). Inside JS string
   literals of code samples the apostrophe is ʻ (U+02BB) so quotes never break.
   ============================== */
(function () {
  'use strict';
  var L = function () { return Array.prototype.slice.call(arguments).join('\n'); };

  var categories = [
    { id: 'platform', icon: '🧭', ru: 'Платформа', uz: 'Platforma' },
    { id: 'html',     icon: '🌐', ru: 'HTML',      uz: 'HTML' },
    { id: 'css',      icon: '🎨', ru: 'CSS',       uz: 'CSS' },
    { id: 'js',       icon: '⚡', ru: 'JavaScript', uz: 'JavaScript' },
    { id: 'bugs',     icon: '🐞', ru: 'Ошибки',    uz: 'Xatolar' }
  ];

  // Short lesson titles for the «📘 Подробнее» link.
  var lessons = {
    'html/1-intro':          { ru: 'Введение в HTML',          uz: 'HTMLga kirish' },
    'html/2-tags':           { ru: 'Теги и элементы',          uz: 'Teglar va elementlar' },
    'html/3-text':           { ru: 'Текст и форматирование',   uz: 'Matn va formatlash' },
    'html/4-links-images':   { ru: 'Ссылки и изображения',     uz: 'Havolalar va rasmlar' },
    'html/5-lists-tables':   { ru: 'Списки и таблицы',         uz: "Ro'yxatlar va jadvallar" },
    'html/6-forms':          { ru: 'Формы',                    uz: 'Formalar' },
    'html/7-semantic':       { ru: 'Семантический HTML',       uz: 'Semantik HTML' },
    'html/8-html5-media':    { ru: 'HTML5 медиа',              uz: 'HTML5 media' },
    'html/9-html-project':   { ru: 'Финальный проект HTML',    uz: 'HTML yakuniy loyihasi' },
    'css/1-intro':           { ru: 'Введение в CSS',           uz: "CSS'ga kirish" },
    'css/2-colors-bg':       { ru: 'Цвета и фоны',             uz: 'Ranglar va fonlar' },
    'css/3-text-fonts':      { ru: 'Текст и шрифты',           uz: 'Matn va shriftlar' },
    'css/4-box-model':       { ru: 'Блочная модель',           uz: 'Blok modeli' },
    'css/5-display-flex':    { ru: 'Flexbox',                  uz: 'Flexbox' },
    'css/6-position-hover':  { ru: 'Позиционирование и hover', uz: 'Joylashtirish va hover' },
    'css/7-animations':      { ru: 'Анимации',                 uz: 'Animatsiyalar' },
    'css/8-css-grid':        { ru: 'CSS Grid',                 uz: 'CSS Grid' },
    'css/9-css-project':     { ru: 'Финальный проект CSS',     uz: 'CSS yakuniy loyihasi' },
    'js/1-intro-vars':       { ru: 'Переменные',               uz: "O'zgaruvchilar" },
    'js/2-conditions':       { ru: 'Условия и циклы',          uz: 'Shartlar va sikllar' },
    'js/3-functions':        { ru: 'Функции',                  uz: 'Funksiyalar' },
    'js/4-dom':              { ru: 'DOM',                      uz: 'DOM' },
    'js/5-project':          { ru: 'Проект: мини-сайт',        uz: 'Loyiha: mini-sayt' },
    'js/6-arrays-objects':   { ru: 'Массивы и объекты',        uz: 'Massivlar va obyektlar' },
    'js/7-js-project':       { ru: 'Финальный проект JS',      uz: 'JS yakuniy loyihasi' }
  };

  var entries = [

    /* ─────────────── Platform ─────────────── */
    {
      id: 'start', cat: 'platform',
      q: { ru: 'С чего начать обучение?', uz: "O'qishni nimadan boshlayman?" },
      a: {
        ru: L('1️⃣ Нажми **«🚀 Начать бесплатно»** и зарегистрируйся: имя, email и пароль.',
              '2️⃣ После этого откроется твой **Кабинет**: там все уроки и твой прогресс.',
              '3️⃣ Начни с урока **HTML 1** и иди по порядку: HTML → CSS → JavaScript.',
              'Один урок занимает 35–60 минут. Лучше понемногу, но каждый день! 🚀'),
        uz: L("1️⃣ **«🚀 Bepul boshlash»** tugmasini bos va ro'yxatdan o't: ism, email va parol.",
              "2️⃣ Shundan keyin **Kabinet** ochiladi: u yerda barcha darslar va natijalaring bor.",
              "3️⃣ **HTML 1-dars**dan boshla va tartib bilan o't: HTML → CSS → JavaScript.",
              "Bitta dars 35–60 daqiqa davom etadi. Oz-ozdan, lekin har kuni o'qi! 🚀")
      },
      kw: ['начат', 'начин', 'начн', 'с чего', 'регистр', 'зарегистр', 'первый урок', 'аккаунт',
           'boshla', 'ro\'yxatdan', 'birinchi dars', 'akkaunt',
           'start', 'begin', 'register', 'sign up', 'account'],
      link: { href: 'register.html', ru: '📝 Регистрация', uz: "📝 Ro'yxatdan o'tish" }
    },
    {
      id: 'pass-lesson', cat: 'platform',
      q: { ru: 'Как пройти урок?', uz: "Dars qanday o'tiladi?" },
      a: {
        ru: L('📖 Прочитай урок и попробуй примеры в **редакторе**: меняй код, результат виден сразу.',
              '📝 В конце ответь на вопросы теста и нажми **«✅ Проверить ответы»**.',
              '✅ После проверки станет активной кнопка **«✅ Завершить урок»**: нажми её, и урок засчитан.',
              '🔒 Прогресс сохраняется, только если ты вошёл в свой аккаунт.',
              '💡 Меньше 80%? Перечитай тему и обнови страницу, чтобы пройти тест ещё раз.'),
        uz: L("📖 Darsni o'qi va misollarni **muharrir**da sinab ko'r: kodni o'zgartirsang, natija darhol ko'rinadi.",
              "📝 Oxirida test savollariga javob ber va **«✅ Javoblarni tekshirish»** tugmasini bos.",
              "✅ Tekshiruvdan keyin **«✅ Darsni yakunlash»** tugmasi faollashadi: uni bos, dars hisoblanadi.",
              "🔒 Natija faqat akkauntingga kirgan bo'lsang saqlanadi.",
              "💡 80% dan kam bo'ldimi? Mavzuni qayta o'qi va testni yana ishlash uchun sahifani yangila.")
      },
      kw: ['пройти урок', 'пройд', 'прохожд', 'заверш', 'засчит', 'тест', 'квиз', 'викторин', 'не нажима', 'серая кнопк',
           'dars o\'t', 'darsni o\'t', 'o\'tiladi', 'yakunla', 'test', 'bosilmay', 'hisoblan',
           'complete', 'quiz', 'pass lesson', 'finish']
    },
    {
      id: 'progress-saved', cat: 'platform',
      q: { ru: 'Где сохраняется мой прогресс?', uz: 'Natijalarim qayerda saqlanadi?' },
      a: {
        ru: L('💾 Аккаунт и прогресс хранятся **на сервере WebAcademy**.',
              'Войди со своим логином и паролем на любом компьютере или телефоне, и пройденные уроки будут там.',
              '📶 Нет интернета? Урок сохранится в браузере и отправится на сервер, когда связь вернётся.',
              '💡 Если ты учился здесь раньше, при первом входе твой старый прогресс сам перенесётся на сервер.'),
        uz: L("💾 Akkaunt va natijalar **WebAcademy serverida** saqlanadi.",
              "Istalgan kompyuter yoki telefonda login va parolingni kiritsang, o'tgan darslaring o'sha yerda bo'ladi.",
              "📶 Internet yo'qmi? Dars brauzerda saqlanadi va aloqa tiklanganda serverga yuboriladi.",
              "💡 Avval shu yerda o'qigan bo'lsang, birinchi kirishingda eski natijalaring serverga o'zi ko'chadi.")
      },
      kw: ['прогресс', 'сохраня', 'сохранен', 'пропал', 'исчез', 'другом компьютер', 'другой компьютер', 'телефон', 'устройств', 'другом браузер', 'другой браузер',
           'natija', 'saqlan', 'yo\'qol', 'o\'chib', 'boshqa brauzer', 'boshqa kompyuter', 'qurilma',
           'progress', 'saved', 'lost', 'device']
    },
    {
      id: 'certificates', cat: 'platform',
      q: { ru: 'Как получить сертификат?', uz: 'Sertifikatni qanday olaman?' },
      a: {
        ru: L('🏆 Есть сертификаты по трекам: **HTML** (все 9 уроков), **CSS** (все 9) и **JavaScript** (все 7).',
              '🎓 Главный сертификат **«Frontend-разработчик»** дают, когда пройдены все 25 уроков и сдан **итоговый проект**.',
              '📍 Где смотреть: **Кабинет** → **«Сертификаты»**.',
              '💡 Урок засчитан, только когда ты нажал **«✅ Завершить урок»**.'),
        uz: L("🏆 Yo'nalishlar bo'yicha sertifikatlar bor: **HTML** (barcha 9 dars), **CSS** (barcha 9) va **JavaScript** (barcha 7).",
              "🎓 Asosiy **«Frontend-dasturchi»** sertifikati barcha 25 dars o'tilib, **yakuniy loyiha** topshirilganda beriladi.",
              "📍 Qayerda: **Kabinet** → **«Sertifikatlar»**.",
              "💡 Dars faqat **«✅ Darsni yakunlash»** tugmasini bosganingda hisoblanadi.")
      },
      kw: ['сертификат', 'диплом', 'грамот', 'наград', 'фронтенд',
           'sertifikat', 'diplom', 'mukofot',
           'certificat', 'frontend'],
      link: { href: 'dashboard.html', ru: '👤 Открыть Кабинет', uz: '👤 Kabinetni ochish' }
    },
    {
      id: 'final-project', cat: 'platform',
      q: { ru: 'Что такое итоговый проект?', uz: 'Yakuniy loyiha nima?' },
      a: {
        ru: L('🎯 **Итоговый проект**: твой личный сайт на HTML, CSS и JavaScript из всего, что ты выучил.',
              'В нём нужны: рассказ о себе, хобби и навыки (список или таблица), форма связи и интерактив на JavaScript.',
              '✅ Код пишешь слева, справа сразу видно результат, а список требований внизу проверяется сам.',
              '🎓 Он нужен для главного сертификата **«Frontend-разработчик»** (вместе со всеми 25 уроками).',
              '📍 Открыть: кнопка **«🎯 Итоговый проект»** вверху Кабинета.'),
        uz: L("🎯 **Yakuniy loyiha**: o'rganganlaring asosida HTML, CSS va JavaScript'da yasaladigan shaxsiy sayting.",
              "Unda kerak: o'zing haqingda, qiziqish va ko'nikmalaring (ro'yxat yoki jadval), aloqa formasi va JavaScript'dagi interaktiv.",
              "✅ Kodni chap tomonda yozasan, o'ngda natija darhol ko'rinadi, pastdagi talablar ro'yxati esa o'zi tekshiriladi.",
              "🎓 U asosiy **«Frontend-dasturchi»** sertifikati uchun kerak (barcha 25 dars bilan birga).",
              "📍 Ochish: Kabinet tepasidagi **«🎯 Yakuniy loyiha»** tugmasi.")
      },
      kw: ['финальн', 'итогов', 'проект', 'требован', 'личный сайт',
           'yakuniy', 'loyiha', 'talab', 'shaxsiy sayt',
           'final', 'project', 'requirement'],
      link: { href: 'final-project.html', ru: '🎯 Открыть итоговый проект', uz: '🎯 Yakuniy loyihani ochish' }
    },
    {
      id: 'switch-language', cat: 'platform',
      q: { ru: 'Как переключить язык?', uz: 'Tilni qanday almashtiraman?' },
      a: {
        ru: L('🌐 На главной и в Кабинете нажми кнопку **🇺🇿 UZ** вверху (на телефоне она в меню ☰).',
              '📘 В уроке кнопка **🇺🇿 UZ** стоит в верхней полосе, рядом с прогрессом.',
              'Прогресс общий: урок, пройденный на одном языке, засчитан и на другом. 👍'),
        uz: L("🌐 Bosh sahifa va Kabinetda yuqoridagi **🇷🇺 RU** tugmasini bos (telefonda u ☰ menyuda).",
              "📘 Darsda **🇷🇺 RU** tugmasi yuqoridagi chiziqda, natija yonida turadi.",
              "Natija umumiy: bir tilda o'tilgan dars ikkinchi tilda ham hisoblanadi. 👍")
      },
      kw: ['язык', 'русск', 'узбек', 'перевод', 'переключ',
           '=til', 'tilni', 'tilga', 'tilda', 'o\'zbek', 'ruscha', 'rus tili', 'tarjima', 'almashtir',
           'language', 'uzbek', 'russian', '=uz', '=ru', 'translat']
    },
    {
      id: 'forgot-password', cat: 'platform',
      q: { ru: 'Я забыл пароль. Что делать?', uz: 'Parolni unutdim. Nima qilay?' },
      a: {
        ru: L('😔 Честно: восстановления пароля пока **нет**.',
              'Сайт пока не умеет отправлять письмо для сброса пароля.',
              '🔍 Сначала проверь: не включён ли **Caps Lock**, та ли раскладка (рус/англ), тот ли email.',
              'Не помогло? Попроси учителя помочь или зарегистрируйся заново с **другим логином**. Старый прогресс останется на старом аккаунте.'),
        uz: L("😔 Rostini aytsam: parolni tiklash hozircha **yo'q**.",
              "Sayt hozircha parolni tiklash uchun xat yubora olmaydi.",
              "🔍 Avval tekshir: **Caps Lock** yoqilmaganmi, klaviatura tili to'g'rimi (rus/ingliz), email to'g'rimi.",
              "Yordam bermadimi? O'qituvchingdan yordam so'ra yoki **boshqa login** bilan qaytadan ro'yxatdan o't. Eski natijalar eski akkauntda qoladi.")
      },
      kw: ['парол', 'забыл', 'не могу войти', 'не пускает', 'войти', 'логин', 'восстанов',
           'parol', 'unutdim', 'unutib', 'kira olmay', 'kirolmay', 'tikla',
           'password', 'forgot', 'login', 'log in']
    },
    {
      id: 'about-mentor', cat: 'platform',
      q: { ru: 'Привет! Что ты умеешь?', uz: 'Salom! Sen nimalarni bilasan?' },
      a: {
        ru: L('Привет! 👋 Я **AI Ментор** WebAcademy.',
              'У меня есть готовые ответы на частые вопросы: про платформу, **HTML**, **CSS**, **JavaScript** и типичные ошибки.',
              'Выбери тему внизу или напиши вопрос своими словами, например: «как сделать ссылку».',
              '💡 Твой код я не вижу, поэтому ошибки ищем вместе с консолью (**F12**).'),
        uz: L("Salom! 👋 Men WebAcademy'ning **AI Mentori**man.",
              "Menda tez-tez beriladigan savollarga tayyor javoblar bor: platforma, **HTML**, **CSS**, **JavaScript** va ko'p uchraydigan xatolar haqida.",
              "Pastdan mavzuni tanla yoki savolingni o'z so'zlaring bilan yoz, masalan: «havola qanday qilinadi».",
              "💡 Kodingni men ko'rmayman, shuning uchun xatolarni konsol (**F12**) yordamida qidiramiz.")
      },
      kw: ['привет', 'здравств', 'салам', 'добрый', 'кто ты', 'что ты умеешь', 'ментор',
           'salom', 'assalom', 'sen kim', 'nima qila olasan', 'mentor',
           'hello', '=hi', '=hey']
    },

    /* ─────────────── HTML ─────────────── */
    {
      id: 'html-what', cat: 'html', see: 'html/1-intro',
      q: { ru: 'Что такое HTML?', uz: 'HTML nima?' },
      a: {
        ru: L('📖 **HTML**: язык разметки. Он говорит браузеру, что есть на странице: заголовок, абзац, картинка, кнопка.',
              '💡 Представь дом: HTML это стены и комнаты, CSS краска и мебель, а JavaScript свет и двери, которые открываются.',
              'HTML состоит из **тегов**, например `<h1>` (заголовок) и `<p>` (абзац).'),
        uz: L("📖 **HTML**: belgilash tili. U brauzerga sahifada nima borligini aytadi: sarlavha, matn, rasm, tugma.",
              "💡 Uyni tasavvur qil: HTML devor va xonalar, CSS bo'yoq va mebel, JavaScript esa chiroq va ochiladigan eshiklar.",
              "HTML **teglar**dan iborat, masalan `<h1>` (sarlavha) va `<p>` (paragraf).")
      },
      code: {
        ru: '<h1>Привет, мир!</h1>\n<p>Это моя первая страница.</p>',
        uz: '<h1>Salom, dunyo!</h1>\n<p>Bu mening birinchi sahifam.</p>'
      },
      kw: ['=html', 'такое html', 'html nima', 'разметк', 'belgilash', 'markup', 'hypertext']
    },
    {
      id: 'html-skeleton', cat: 'html', see: 'html/1-intro',
      q: { ru: 'Как выглядит каркас HTML-страницы?', uz: "HTML sahifaning asosiy tuzilishi qanday?" },
      a: {
        ru: L('Каждая страница начинается с одного и того же каркаса:',
              '• `<!DOCTYPE html>`: «это современный HTML»',
              '• `<head>`: служебная часть: кодировка, название вкладки `<title>`, подключение CSS',
              '• `<body>`: всё, что видно на странице',
              '💡 `<meta charset="UTF-8">` нужен, чтобы буквы не превратились в непонятные значки.'),
        uz: L("Har bir sahifa bir xil asosdan boshlanadi:",
              "• `<!DOCTYPE html>`: «bu zamonaviy HTML» degani",
              "• `<head>`: xizmat qismi: kodlash, tab nomi `<title>`, CSS ulash",
              "• `<body>`: sahifada ko'rinadigan hamma narsa",
              "💡 `<meta charset=\"UTF-8\">` harflar tushunarsiz belgilarga aylanib qolmasligi uchun kerak.")
      },
      code: {
        ru: '<!DOCTYPE html>\n<html lang="ru">\n<head>\n  <meta charset="UTF-8">\n  <title>Моя страница</title>\n</head>\n<body>\n  <h1>Привет!</h1>\n</body>\n</html>',
        uz: '<!DOCTYPE html>\n<html lang="uz">\n<head>\n  <meta charset="UTF-8">\n  <title>Mening sahifam</title>\n</head>\n<body>\n  <h1>Salom!</h1>\n</body>\n</html>'
      },
      kw: ['каркас', 'скелет', 'структур', 'шаблон', 'заготов', 'doctype', '=head', '=body', 'charset', 'кодировк',
           'karkas', 'skelet', 'tuzilish', 'shablon', 'asosiy tuzil',
           'skeleton', 'structure', 'template', 'boilerplate']
    },
    {
      id: 'html-tags-attrs', cat: 'html', see: 'html/2-tags',
      q: { ru: 'Что такое теги и атрибуты?', uz: 'Teg va atribut nima?' },
      a: {
        ru: L('🏷️ **Тег**: команда в угловых скобках. `<p>` открывает абзац, `</p>` закрывает.',
              'Открывающий тег + содержимое + закрывающий тег = **элемент**.',
              '⚙️ **Атрибут**: настройка внутри открывающего тега, пишется так: `имя="значение"`.',
              'Например, у ссылки `href` говорит, куда вести, а у картинки `src` говорит, какой файл показать.',
              '💡 Некоторые теги без пары: `<img>`, `<br>`, `<input>`.'),
        uz: L("🏷️ **Teg**: burchakli qavs ichidagi buyruq. `<p>` paragrafni ochadi, `</p>` yopadi.",
              "Ochuvchi teg + ichidagi matn + yopuvchi teg = **element**.",
              "⚙️ **Atribut**: ochuvchi teg ichidagi sozlama, bunday yoziladi: `nom=\"qiymat\"`.",
              "Masalan, havolada `href` qayerga olib borishini, rasmda `src` qaysi faylni ko'rsatishni aytadi.",
              "💡 Ba'zi teglar juftsiz bo'ladi: `<img>`, `<br>`, `<input>`.")
      },
      code: {
        ru: '<!-- тег p с атрибутом class -->\n<p class="note">Это абзац</p>\n\n<!-- тег a с атрибутом href -->\n<a href="https://example.com">Ссылка</a>',
        uz: '<!-- class atributli p tegi -->\n<p class="note">Bu paragraf</p>\n\n<!-- href atributli a tegi -->\n<a href="https://example.com">Havola</a>'
      },
      kw: ['тег', 'атрибут', 'элемент', 'открывающ', 'закрывающ', 'парный', 'непарн',
           'teg', 'atribut', 'yopuvchi', 'ochuvchi', 'juftsiz',
           '=tag', '=tags', 'attribut', '~html', '~element']
    },
    {
      id: 'html-links', cat: 'html', see: 'html/4-links-images',
      q: { ru: 'Как сделать ссылку?', uz: 'Havola qanday qilinadi?' },
      a: {
        ru: L('🔗 Ссылка делается тегом `<a>`, а адрес пишется в атрибуте `href`.',
              'На другой сайт: полный адрес с `https://`. На свою страницу: просто имя файла, например `about.html`.',
              '`target="_blank"` откроет ссылку в новой вкладке.'),
        uz: L("🔗 Havola `<a>` tegi bilan qilinadi, manzil esa `href` atributiga yoziladi.",
              "Boshqa saytga: `https://` bilan to'liq manzil. O'z sahifangga: faqat fayl nomi, masalan `about.html`.",
              "`target=\"_blank\"` havolani yangi tabda ochadi.")
      },
      code: {
        ru: '<a href="https://google.com" target="_blank">Открыть Google</a>\n<a href="about.html">Обо мне</a>',
        uz: '<a href="https://google.com" target="_blank">Google\'ni ochish</a>\n<a href="about.html">Men haqimda</a>'
      },
      kw: ['ссылк', 'ссылоч', 'переход на', 'другую страниц', 'href', 'новой вкладк',
           'havola', 'yangi tab', 'boshqa sahifa',
           '~link', 'hyperlink', 'target']
    },
    {
      id: 'html-images', cat: 'html', see: 'html/4-links-images',
      q: { ru: 'Как вставить картинку и почему она не показывается?', uz: "Rasmni qanday qo'yaman va nega u chiqmayapti?" },
      a: {
        ru: L('🖼️ Картинка: `<img src="cat.jpg" alt="Кот">`. В `src` путь к файлу, в `alt` описание.',
              'Не показывается? Проверь:',
              '1️⃣ Имя файла и расширение совпадают **буква в букву**: `Cat.JPG` и `cat.jpg` это разные файлы.',
              '2️⃣ Путь верный: если картинка в папке `img`, пиши `img/cat.jpg`.',
              '3️⃣ Ссылка из интернета ведёт прямо на картинку (заканчивается на `.jpg`, `.png` и т.п.).'),
        uz: L("🖼️ Rasm: `<img src=\"cat.jpg\" alt=\"Mushuk\">`. `src`da fayl yo'li, `alt`da tavsif yoziladi.",
              "Chiqmayaptimi? Tekshir:",
              "1️⃣ Fayl nomi va kengaytmasi **harfma-harf** mos bo'lsin: `Cat.JPG` va `cat.jpg` boshqa-boshqa fayllar.",
              "2️⃣ Yo'l to'g'ri bo'lsin: rasm `img` papkasida bo'lsa, `img/cat.jpg` deb yoz.",
              "3️⃣ Internetdagi havola to'g'ridan-to'g'ri rasmga olib borsin (`.jpg`, `.png` kabi bilan tugasin).")
      },
      code: {
        ru: '<!-- картинка лежит в папке img -->\n<img src="img/cat.jpg" alt="Рыжий кот" width="300">',
        uz: '<!-- rasm img papkasida turibdi -->\n<img src="img/cat.jpg" alt="Sariq mushuk" width="300">'
      },
      kw: ['картин', 'изображ', 'фото', 'рисун', '=img', '=src', '=alt',
           'rasm', 'surat', 'tasvir',
           'image', 'picture', 'photo',
           '~не показ', '~не видн', '~не отобра', '~не грузит', '~chiqmay', '~ko\'rinmay']
    },
    {
      id: 'html-lists-tables', cat: 'html', see: 'html/5-lists-tables',
      q: { ru: 'Как сделать список или таблицу?', uz: "Ro'yxat yoki jadval qanday qilinadi?" },
      a: {
        ru: L('📋 **Список**: `<ul>` с точками, `<ol>` с цифрами. Каждый пункт пишется в `<li>`.',
              '📊 **Таблица**: `<table>` → строки `<tr>` → ячейки `<td>` (ячейки-заголовки `<th>`).',
              '💡 Таблица нужна для данных (расписание, оценки), а не для раскладки страницы.'),
        uz: L("📋 **Ro'yxat**: `<ul>` nuqtali, `<ol>` raqamli. Har bir band `<li>` ichiga yoziladi.",
              "📊 **Jadval**: `<table>` → qatorlar `<tr>` → katakchalar `<td>` (sarlavha katakchalar `<th>`).",
              "💡 Jadval ma'lumotlar uchun (dars jadvali, baholar), sahifani joylashtirish uchun emas.")
      },
      code: {
        ru: '<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n</ul>\n\n<table>\n  <tr><th>Предмет</th><th>Оценка</th></tr>\n  <tr><td>Математика</td><td>5</td></tr>\n</table>',
        uz: '<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n</ul>\n\n<table>\n  <tr><th>Fan</th><th>Baho</th></tr>\n  <tr><td>Matematika</td><td>5</td></tr>\n</table>'
      },
      kw: ['список', 'списк', 'пункт', 'таблиц', 'ячейк', 'маркир', 'нумер', '=ul', '=ol', '=li', '=tr', '=td', '=th',
           'ro\'yxat', 'jadval', 'katak', 'band',
           '=list', 'table', '~строк', '~qator']
    },
    {
      id: 'html-forms', cat: 'html', see: 'html/6-forms',
      q: { ru: 'Как сделать форму с полями и кнопкой?', uz: 'Maydon va tugmali forma qanday qilinadi?' },
      a: {
        ru: L('📝 Форма это тег `<form>`, внутри поля `<input>` и кнопка `<button>`.',
              'Тип поля задаёт атрибут `type`: `text`, `email`, `password`, `number`, `checkbox`.',
              '`<label>` подпись к полю, `placeholder` подсказка внутри поля, `required` делает поле обязательным.'),
        uz: L("📝 Forma bu `<form>` tegi, ichida `<input>` maydonlari va `<button>` tugmasi bo'ladi.",
              "Maydon turini `type` atributi belgilaydi: `text`, `email`, `password`, `number`, `checkbox`.",
              "`<label>` maydon nomi, `placeholder` maydon ichidagi maslahat, `required` maydonni majburiy qiladi.")
      },
      code: {
        ru: '<form>\n  <label for="name">Имя</label>\n  <input id="name" type="text" placeholder="Твоё имя" required>\n  <button type="submit">Отправить</button>\n</form>',
        uz: '<form>\n  <label for="name">Ism</label>\n  <input id="name" type="text" placeholder="Isming" required>\n  <button type="submit">Yuborish</button>\n</form>'
      },
      kw: ['форм', 'поле', 'поля', 'ввода', 'инпут', '=input', 'label', 'placeholder', 'чекбокс', 'checkbox', 'отправ',
           'forma', 'maydon', 'kiritish',
           '=form', 'submit', 'кнопк', 'tugma', 'button']
    },
    {
      id: 'html-semantic', cat: 'html', see: 'html/7-semantic',
      q: { ru: 'Что такое семантические теги?', uz: 'Semantik teglar nima?' },
      a: {
        ru: L('🧱 Семантические теги говорят, **какая это часть** страницы:',
              '`<header>` шапка, `<nav>` меню, `<main>` главное, `<section>` раздел, `<article>` статья, `<footer>` подвал.',
              'Выглядят они как обычный `<div>`, но так страницу легче понять тебе, поисковикам и программам, которые читают сайты вслух для незрячих.'),
        uz: L("🧱 Semantik teglar sahifaning **qaysi qismi** ekanini aytadi:",
              "`<header>` yuqori qism, `<nav>` menyu, `<main>` asosiy qism, `<section>` bo'lim, `<article>` maqola, `<footer>` pastki qism.",
              "Ular oddiy `<div>`ga o'xshaydi, lekin sahifani senga, qidiruv tizimlariga va ko'zi ojizlar uchun saytni ovoz chiqarib o'qiydigan dasturlarga tushunarli qiladi.")
      },
      code: {
        ru: '<header>Логотип и меню</header>\n<main>\n  <section>Обо мне</section>\n</main>\n<footer>© 2026</footer>',
        uz: '<header>Logotip va menyu</header>\n<main>\n  <section>Men haqimda</section>\n</main>\n<footer>© 2026</footer>'
      },
      kw: ['семант', 'header', 'footer', '=nav', '=main', 'section', 'article', 'шапк', 'подвал',
           'semantik', 'semantic']
    },

    /* ─────────────── CSS ─────────────── */
    {
      id: 'css-connect', cat: 'css', see: 'css/1-intro',
      q: { ru: 'Что такое CSS и как его подключить?', uz: "CSS nima va uni qanday ulayman?" },
      a: {
        ru: L('🎨 **CSS**: язык стилей. Он отвечает за цвета, шрифты, отступы и расположение блоков.',
              'Лучше всего подключать отдельный файл: в `<head>` добавь `<link rel="stylesheet" href="style.css">`.',
              'Можно и прямо в странице: тег `<style>` внутри `<head>`.',
              '💡 Файл `style.css` должен лежать рядом с HTML-файлом (или пропиши путь к папке).'),
        uz: L("🎨 **CSS**: stillar tili. U ranglar, shriftlar, bo'sh joylar va bloklarning joylashuvi uchun javob beradi.",
              "Eng yaxshisi alohida faylni ulash: `<head>` ichiga `<link rel=\"stylesheet\" href=\"style.css\">` qo'sh.",
              "Sahifaning o'zida ham bo'ladi: `<head>` ichida `<style>` tegi.",
              "💡 `style.css` fayli HTML fayl bilan bir papkada tursin (yoki papkagacha yo'lni yoz).")
      },
      code: {
        ru: '<head>\n  <!-- способ 1: отдельный файл -->\n  <link rel="stylesheet" href="style.css">\n\n  <!-- способ 2: прямо в странице -->\n  <style>\n    h1 { color: #7C3AED; }\n  </style>\n</head>',
        uz: '<head>\n  <!-- 1-usul: alohida fayl -->\n  <link rel="stylesheet" href="style.css">\n\n  <!-- 2-usul: sahifaning o\'zida -->\n  <style>\n    h1 { color: #7C3AED; }\n  </style>\n</head>'
      },
      kw: ['css', 'такое css', 'css nima', 'подключ', 'связать', 'stylesheet', '=style', '=link',
           'ulash', 'ulay', 'ulan', 'ulab', 'bog\'la',
           'connect', 'include', '~стил', '~stil']
    },
    {
      id: 'css-class-id', cat: 'css', see: 'css/1-intro',
      q: { ru: 'Чем class отличается от id?', uz: 'class va id ning farqi nima?' },
      a: {
        ru: L('🏷️ `class` для **группы** элементов: один класс можно дать многим. В CSS пишется с точкой: `.card`.',
              '🆔 `id` это **уникальное** имя, только у одного элемента на странице. В CSS пишется с решёткой: `#logo`.',
              '💡 Для стилей почти всегда бери `class`. А `id` удобен, чтобы найти элемент в JavaScript.'),
        uz: L("🏷️ `class` elementlar **guruhi** uchun: bitta klassni ko'p elementga berish mumkin. CSS'da nuqta bilan yoziladi: `.card`.",
              "🆔 `id` **yagona** nom, sahifada faqat bitta elementda bo'ladi. CSS'da panjara bilan yoziladi: `#logo`.",
              "💡 Stillar uchun deyarli doim `class` ishlat. `id` esa JavaScript'da elementni topish uchun qulay.")
      },
      code: {
        ru: '<p class="card">Карточка 1</p>\n<p class="card">Карточка 2</p>\n<h1 id="logo">WebAcademy</h1>\n\n<style>\n  .card { background: #1A1A38; }\n  #logo { color: #A78BFA; }\n</style>',
        uz: '<p class="card">Kartochka 1</p>\n<p class="card">Kartochka 2</p>\n<h1 id="logo">WebAcademy</h1>\n\n<style>\n  .card { background: #1A1A38; }\n  #logo { color: #A78BFA; }\n</style>'
      },
      kw: ['class', 'класс', '=id', 'айди', 'селектор', 'решетк', 'klass', 'selektor', 'panjara', 'selector',
           '~farq', '~отлич', '~разниц', '~difference']
    },
    {
      id: 'css-colors', cat: 'css', see: 'css/2-colors-bg',
      q: { ru: 'Как задать цвет текста и фона?', uz: 'Matn va fon rangini qanday beraman?' },
      a: {
        ru: L('🎨 `color` задаёт цвет текста, `background-color` (или просто `background`) задаёт цвет фона.',
              'Цвет можно написать словом (`red`), кодом HEX (`#7C3AED`) или через `rgb(124, 58, 237)`.',
              '🌈 Градиент: `background: linear-gradient(90deg, #7C3AED, #EC4899);`'),
        uz: L("🎨 `color` matn rangini, `background-color` (yoki shunchaki `background`) fon rangini beradi.",
              "Rangni so'z bilan (`red`), HEX kod bilan (`#7C3AED`) yoki `rgb(124, 58, 237)` orqali yozish mumkin.",
              "🌈 Gradiyent: `background: linear-gradient(90deg, #7C3AED, #EC4899);`")
      },
      code: 'body {\n  background-color: #0D0D1A;\n  color: #E2E8F0;\n}\nh1 { color: #A78BFA; }',
      kw: ['цвет', 'фон', 'градиент', 'покрас', 'color', 'colour', 'background', '=hex', '=rgb',
           'rang', '=fon', '=foni', '=fonni', '=fonga', 'gradient', 'gradiyent', 'bo\'ya']
    },
    {
      id: 'css-fonts', cat: 'css', see: 'css/3-text-fonts',
      q: { ru: 'Как поменять шрифт и размер текста?', uz: "Shrift va matn o'lchamini qanday o'zgartiraman?" },
      a: {
        ru: L('🔤 `font-family` выбирает шрифт, `font-size` размер, `font-weight` толщину (`bold` или `700`).',
              '`text-align: center` ставит текст по центру, `line-height` задаёт расстояние между строками.',
              '💡 Красивые бесплатные шрифты есть на **Google Fonts**: подключи шрифт через `<link>` и укажи его в `font-family`.'),
        uz: L("🔤 `font-family` shriftni, `font-size` o'lchamni, `font-weight` qalinlikni (`bold` yoki `700`) tanlaydi.",
              "`text-align: center` matnni o'rtaga qo'yadi, `line-height` qatorlar orasidagi masofani beradi.",
              "💡 Chiroyli bepul shriftlar **Google Fonts**da bor: shriftni `<link>` orqali ula va `font-family`da ko'rsat.")
      },
      code: "h1 {\n  font-family: 'Nunito', sans-serif;\n  font-size: 32px;\n  font-weight: 800;\n}",
      kw: ['шрифт', 'размер текст', 'размер букв', 'жирн', 'font', 'text align', 'line height',
           'shrift', 'qalin', 'harf o\'lcham', 'matn o\'lcham',
           'typograph', '~google', '~размер', '~o\'lcham']
    },
    {
      id: 'css-box-model', cat: 'css', see: 'css/4-box-model',
      q: { ru: 'Чем margin отличается от padding?', uz: 'margin va padding ning farqi nima?' },
      a: {
        ru: L('📦 Каждый элемент это коробка из слоёв: **содержимое** → `padding` → `border` → `margin`.',
              '`padding` это отступ **внутри**, между текстом и рамкой (фон его тоже закрашивает).',
              '`margin` это отступ **снаружи**, между элементом и соседями (он всегда прозрачный).',
              '💡 Добавь `box-sizing: border-box;`, чтобы `padding` и рамка не увеличивали ширину.'),
        uz: L("📦 Har bir element qatlamli quti: **ichidagi narsa** → `padding` → `border` → `margin`.",
              "`padding` **ichki** bo'sh joy, matn va chegara orasida (fon uni ham bo'yaydi).",
              "`margin` **tashqi** bo'sh joy, element va qo'shnilari orasida (u doim shaffof).",
              "💡 `padding` va chegara kenglikka qo'shilmasligi uchun `box-sizing: border-box;` yoz.")
      },
      code: {
        ru: '.box {\n  padding: 20px;              /* внутри */\n  border: 2px solid #7C3AED;\n  margin: 16px;               /* снаружи */\n  box-sizing: border-box;\n}',
        uz: '.box {\n  padding: 20px;              /* ichki */\n  border: 2px solid #7C3AED;\n  margin: 16px;               /* tashqi */\n  box-sizing: border-box;\n}'
      },
      kw: ['margin', 'padding', 'отступ', 'border', 'рамк', 'блочн', 'коробк', 'box model', 'box sizing',
           'bo\'sh joy', 'chegara', 'blok model', 'ichki', 'tashqi', 'quti',
           '~farq', '~отлич', '~разниц', '~difference']
    },
    {
      id: 'css-center', cat: 'css', see: 'css/5-display-flex',
      q: { ru: 'Как отцентрировать элемент?', uz: 'Elementni qanday markazga joylashtiraman?' },
      a: {
        ru: L('🎯 **Текст** по центру: `text-align: center;`',
              '📦 **Блок** по горизонтали: дай ему ширину и `margin: 0 auto;`',
              '✨ **И по горизонтали, и по вертикали**: родителю `display: flex; justify-content: center; align-items: center;`',
              '💡 Для вертикали у родителя должна быть высота, например `min-height: 100vh;`'),
        uz: L("🎯 **Matnni** o'rtaga: `text-align: center;`",
              "📦 **Blokni** gorizontal o'rtaga: unga kenglik ber va `margin: 0 auto;` yoz.",
              "✨ **Ham gorizontal, ham vertikal** markazga: ota elementga `display: flex; justify-content: center; align-items: center;`",
              "💡 Vertikal markazlash uchun ota elementda balandlik bo'lishi kerak, masalan `min-height: 100vh;`")
      },
      code: {
        ru: '.parent {\n  display: flex;\n  justify-content: center; /* по горизонтали */\n  align-items: center;     /* по вертикали */\n  min-height: 100vh;\n}',
        uz: '.parent {\n  display: flex;\n  justify-content: center; /* gorizontal */\n  align-items: center;     /* vertikal */\n  min-height: 100vh;\n}'
      },
      kw: ['центр', 'посередин', 'середин', 'выровн', 'выравн',
           'markaz', 'o\'rtaga', 'o\'rtada', 'o\'rtasiga', '~tekisla',
           'center', 'centre', 'align', 'justify', '~=div', '~=flex']
    },
    {
      id: 'css-flex-grid', cat: 'css', see: 'css/8-css-grid',
      q: { ru: 'Flex или Grid: что выбрать?', uz: 'Flex yoki Grid: qaysi birini tanlayman?' },
      a: {
        ru: L('↔️ **Flexbox** для одной линии: меню, ряд кнопок, карточки в строку. `display: flex;`',
              '🔲 **Grid** для сетки из строк и столбцов: галерея, раскладка всей страницы. `display: grid;`',
              '💡 Простое правило: элементы в один ряд → flex, сетка из клеток → grid. Их можно сочетать!'),
        uz: L("↔️ **Flexbox** bitta chiziq uchun: menyu, tugmalar qatori, bir qatordagi kartochkalar. `display: flex;`",
              "🔲 **Grid** qator va ustunlardan iborat setka uchun: galereya, butun sahifa maketi. `display: grid;`",
              "💡 Oddiy qoida: bir qatorda → flex, kataklardan iborat setka → grid. Ularni birga ishlatsa ham bo'ladi!")
      },
      code: '.menu { display: flex; gap: 16px; }\n\n.gallery {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 16px;\n}',
      kw: ['flex', 'grid', 'сетк', 'гибк', 'колонк', 'столбц', 'макет', 'раскладк',
           'setka', 'ustun', 'maket', 'moslashuvchan',
           'layout', 'column', '=gap', '~ряд', '~qator']
    },
    {
      id: 'css-hover', cat: 'css', see: 'css/6-position-hover',
      q: { ru: 'Как сделать эффект при наведении мыши?', uz: 'Sichqoncha ustiga kelganda effekt qanday qilinadi?' },
      a: {
        ru: L('🖱️ Псевдокласс `:hover` срабатывает, когда мышка над элементом.',
              '✨ Чтобы изменение было плавным, добавь элементу `transition: 0.3s;`',
              'Так можно менять цвет, фон, размер (`transform: scale(1.1)`), тень и многое другое.',
              '💡 На телефоне мышки нет, поэтому важное не прячь только под `:hover`.'),
        uz: L("🖱️ `:hover` psevdoklassi sichqoncha element ustida turganda ishlaydi.",
              "✨ O'zgarish silliq bo'lishi uchun elementga `transition: 0.3s;` qo'sh.",
              "Shunday qilib rang, fon, o'lcham (`transform: scale(1.1)`), soya va boshqa ko'p narsani o'zgartirish mumkin.",
              "💡 Telefonda sichqoncha yo'q, shuning uchun muhim narsani faqat `:hover` ichiga yashirma.")
      },
      code: '.btn {\n  background: #7C3AED;\n  transition: 0.3s;\n}\n.btn:hover {\n  background: #A78BFA;\n  transform: scale(1.1);\n}',
      kw: ['hover', 'навед', 'наводи', 'мыш', 'курсор', 'transition', 'плавн', 'анимац', 'transform', 'эффект',
           'sichqoncha', 'ustiga', 'silliq', 'animats', 'effekt',
           'animation', 'effect', 'mouse']
    },

    /* ─────────────── JavaScript ─────────────── */
    {
      id: 'js-connect', cat: 'js', see: 'js/1-intro-vars',
      q: { ru: 'Что такое JavaScript и как его подключить?', uz: "JavaScript nima va uni qanday ulayman?" },
      a: {
        ru: L('⚡ **JavaScript**: язык программирования. Он оживляет страницу: кнопки, игры, подсчёты.',
              'Код пишется в теге `<script>`, лучше всего в самом конце `<body>`.',
              'Отдельный файл подключается так: `<script src="script.js"></script>`.',
              '💡 Почему в конце? Тогда все элементы уже есть на странице, и `getElementById` их найдёт.'),
        uz: L("⚡ **JavaScript**: dasturlash tili. U sahifani jonlantiradi: tugmalar, o'yinlar, hisob-kitoblar.",
              "Kod `<script>` tegi ichiga yoziladi, eng yaxshisi `<body>`ning eng oxirida.",
              "Alohida fayl bunday ulanadi: `<script src=\"script.js\"></script>`.",
              "💡 Nega oxirida? Shunda sahifadagi hamma element tayyor bo'ladi va `getElementById` ularni topadi.")
      },
      code: {
        ru: '<body>\n  <h1 id="title">Привет</h1>\n\n  <script src="script.js"></script>\n  <script>\n    console.log("Скрипт работает!");\n  </script>\n</body>',
        uz: '<body>\n  <h1 id="title">Salom</h1>\n\n  <script src="script.js"></script>\n  <script>\n    console.log("Skript ishlayapti!");\n  </script>\n</body>'
      },
      kw: ['javascript', '=js', 'джаваскрипт', 'скрипт', 'script', 'такое javascript', 'javascript nima', 'подключ',
           'skript', 'ulash', 'ulay', 'ulan', 'ulab', 'bog\'la',
           'connect', 'include']
    },
    {
      id: 'js-vars', cat: 'js', see: 'js/1-intro-vars',
      q: { ru: 'Что такое переменные: let, const и var?', uz: "O'zgaruvchilar nima: let, const va var?" },
      a: {
        ru: L('📦 Переменная это коробка с названием, в которой хранится значение.',
              '`let`: значение можно менять. `const`: менять нельзя (константа).',
              '`var`: старый способ, сейчас его почти не используют. Пиши `let` и `const`.',
              '💡 Правило: сначала пиши `const`, а если значение придётся менять, бери `let`.'),
        uz: L("📦 O'zgaruvchi ichida qiymat saqlanadigan nomli quti.",
              "`let`: qiymatini o'zgartirish mumkin. `const`: o'zgartirib bo'lmaydi (o'zgarmas).",
              "`var`: eski usul, hozir deyarli ishlatilmaydi. `let` va `const` yoz.",
              "💡 Qoida: avval `const` yoz, qiymat o'zgarishi kerak bo'lsa, `let` ishlat.")
      },
      code: {
        ru: 'const name = "Алишер"; // не меняется\nlet score = 0;         // будет меняться\nscore = score + 10;\nconsole.log(name, score); // Алишер 10',
        uz: "const name = \"Alisher\"; // o'zgarmaydi\nlet score = 0;          // o'zgaradi\nscore = score + 10;\nconsole.log(name, score); // Alisher 10"
      },
      kw: ['=let', '=const', '=var', 'переменн', 'констант',
           'o\'zgaruvchi', 'o\'zgarmas',
           'variable', 'constant', '~значени', '~qiymat',
           '~farq', '~отлич', '~разниц', '~difference']
    },
    {
      id: 'js-if', cat: 'js', see: 'js/2-conditions',
      q: { ru: 'Как работает if / else?', uz: 'if / else qanday ishlaydi?' },
      a: {
        ru: L('🔀 `if` проверяет условие: если оно **true** (правда), выполняется код в фигурных скобках `{ }`.',
              '`else if` добавляет ещё одну проверку, а `else` срабатывает «во всех остальных случаях».',
              'Сравнение: `===` равно, `!==` не равно, `>`, `<`, `>=`, `<=`. «И» это `&&`, «или» это `||`.',
              '⚠️ Не путай: `=` кладёт значение в переменную, а `===` сравнивает.'),
        uz: L("🔀 `if` shartni tekshiradi: agar u **true** (rost) bo'lsa, jingalak qavs `{ }` ichidagi kod bajariladi.",
              "`else if` yana bitta tekshiruv qo'shadi, `else` esa «qolgan barcha holatlarda» ishlaydi.",
              "Taqqoslash: `===` teng, `!==` teng emas, `>`, `<`, `>=`, `<=`. «Va» bu `&&`, «yoki» bu `||`.",
              "⚠️ Adashtirma: `=` o'zgaruvchiga qiymat beradi, `===` esa taqqoslaydi.")
      },
      code: {
        ru: 'const score = 85;\n\nif (score >= 90) {\n  console.log("Отлично! 🏆");\n} else if (score >= 60) {\n  console.log("Хорошо 👍");\n} else {\n  console.log("Попробуй ещё раз 💪");\n}',
        uz: 'const score = 85;\n\nif (score >= 90) {\n  console.log("Ajoyib! 🏆");\n} else if (score >= 60) {\n  console.log("Yaxshi 👍");\n} else {\n  console.log("Yana urinib koʻr 💪");\n}'
      },
      kw: ['=if', '=else', 'услов', 'ветвлен', 'если', 'иначе', 'сравн',
           'shart', '=agar', 'aks holda', 'taqqos',
           'condition', 'compare']
    },
    {
      id: 'js-loops', cat: 'js', see: 'js/2-conditions',
      q: { ru: 'Как работают циклы for и while?', uz: 'for va while sikllari qanday ishlaydi?' },
      a: {
        ru: L('🔁 Цикл повторяет код много раз, чтобы не копировать его вручную.',
              '`for (let i = 1; i <= 5; i++)`: начало; условие «пока»; шаг после каждого круга.',
              '`while (условие)` повторяет код, пока условие верно.',
              '⚠️ Условие когда-нибудь должно стать ложным, иначе цикл будет бесконечным и вкладка зависнет.'),
        uz: L("🔁 Sikl kodni qo'lda nusxalamaslik uchun uni ko'p marta takrorlaydi.",
              "`for (let i = 1; i <= 5; i++)`: boshlanish; «toki» sharti; har aylanadan keyingi qadam.",
              "`while (shart)` shart rost bo'lguncha kodni takrorlaydi.",
              "⚠️ Shart qachondir yolg'on bo'lishi kerak, aks holda sikl cheksiz bo'ladi va tab qotib qoladi.")
      },
      code: {
        ru: 'for (let i = 1; i <= 5; i++) {\n  console.log("Круг номер " + i);\n}\n\nlet n = 3;\nwhile (n > 0) {\n  console.log(n); // 3, 2, 1\n  n--;\n}',
        uz: 'for (let i = 1; i <= 5; i++) {\n  console.log(i + "-aylana");\n}\n\nlet n = 3;\nwhile (n > 0) {\n  console.log(n); // 3, 2, 1\n  n--;\n}'
      },
      kw: ['цикл', 'повтор', '=for', 'while', 'перебор', 'итерац', 'бесконечн',
           'sikl', 'takror', 'aylan', 'cheksiz',
           'loop', 'repeat', 'iterat']
    },
    {
      id: 'js-functions', cat: 'js', see: 'js/3-functions',
      q: { ru: 'Что такое функция?', uz: 'Funksiya nima?' },
      a: {
        ru: L('🧩 Функция это кусочек кода с именем, который можно запускать сколько угодно раз.',
              '💡 Как рецепт: записал один раз, а готовить можно когда угодно.',
              'В скобках пишут **параметры** (входные данные), а `return` возвращает результат.',
              'Вызов функции: имя и скобки, например `greet("Аня")`.'),
        uz: L("🧩 Funksiya nomli kod bo'lagi, uni xohlagancha ishga tushirish mumkin.",
              "💡 Retseptga o'xshaydi: bir marta yozib qo'yasan, xohlagan payt pishirasan.",
              "Qavs ichida **parametrlar** (kiruvchi ma'lumotlar) yoziladi, `return` esa natijani qaytaradi.",
              "Funksiyani chaqirish: nomi va qavslar, masalan `greet(\"Anvar\")`.")
      },
      code: {
        ru: 'function greet(name) {\n  return "Привет, " + name + "! 👋";\n}\n\nconsole.log(greet("Аня")); // Привет, Аня! 👋',
        uz: 'function greet(name) {\n  return "Salom, " + name + "! 👋";\n}\n\nconsole.log(greet("Anvar")); // Salom, Anvar! 👋'
      },
      kw: ['функци', 'return', 'вызов', 'вызва', 'параметр', 'аргумент', 'стрелочн',
           'funksiya', 'funktsiya', 'qaytar', 'chaqir', 'parametr',
           'function', 'argument', '=arrow']
    },
    {
      id: 'js-dom', cat: 'js', see: 'js/4-dom',
      q: { ru: 'Как найти элемент и поменять его текст?', uz: "Elementni qanday topib, matnini o'zgartiraman?" },
      a: {
        ru: L('🔍 `document.getElementById("title")` находит элемент по его `id`.',
              '`document.querySelector(".card")` находит по любому CSS-селектору (первый подходящий).',
              '✏️ `textContent` меняет текст, `style` меняет стиль, `classList.add()` добавляет класс.',
              '💡 Получил `null`? Значит, элемент не найден: проверь `id` и что скрипт стоит в конце `<body>`.'),
        uz: L("🔍 `document.getElementById(\"title\")` elementni uning `id`si bo'yicha topadi.",
              "`document.querySelector(\".card\")` istalgan CSS selektor bo'yicha topadi (birinchi mosini).",
              "✏️ `textContent` matnni, `style` stilni o'zgartiradi, `classList.add()` klass qo'shadi.",
              "💡 `null` chiqdimi? Demak, element topilmadi: `id`ni va skript `<body>` oxirida turganini tekshir.")
      },
      code: {
        ru: '<h1 id="title">Привет</h1>\n\n<script>\n  const title = document.getElementById("title");\n  title.textContent = "Привет, JavaScript!";\n  title.style.color = "#A78BFA";\n</script>',
        uz: '<h1 id="title">Salom</h1>\n\n<script>\n  const title = document.getElementById("title");\n  title.textContent = "Salom, JavaScript!";\n  title.style.color = "#A78BFA";\n</script>'
      },
      kw: ['=dom', 'getelement', 'queryselector', 'textcontent', 'innerhtml', 'innertext', 'найти элемент', 'поменять текст', 'изменить текст', 'менять текст',
           'elementni top', 'matnini o\'zgartir', 'matnni o\'zgartir',
           '~document', '~найт', '~элемент', '~topi', '~element']
    },
    {
      id: 'js-click', cat: 'js', see: 'js/4-dom',
      q: { ru: 'Как сделать, чтобы что-то происходило по клику?', uz: "Bosganda biror narsa bo'lishini qanday qilaman?" },
      a: {
        ru: L('🖱️ Найди элемент и повесь на него «слушателя»: `addEventListener("click", функция)`.',
              'Функция будет запускаться при каждом нажатии.',
              'Другие события: `input` (ввод текста), `submit` (отправка формы), `keydown` (нажатие клавиши), `mouseover` (наведение мыши).'),
        uz: L("🖱️ Elementni top va unga «tinglovchi» qo'sh: `addEventListener(\"click\", funksiya)`.",
              "Funksiya har bosilganda ishga tushadi.",
              "Boshqa hodisalar: `input` (matn kiritish), `submit` (formani yuborish), `keydown` (klaviatura tugmasini bosish), `mouseover` (sichqonchani olib kelish).")
      },
      code: {
        ru: '<button id="btn">Нажми меня</button>\n<p id="out"></p>\n\n<script>\n  const btn = document.getElementById("btn");\n  btn.addEventListener("click", function () {\n    document.getElementById("out").textContent = "Ура, клик! 🎉";\n  });\n</script>',
        uz: '<button id="btn">Meni bos</button>\n<p id="out"></p>\n\n<script>\n  const btn = document.getElementById("btn");\n  btn.addEventListener("click", function () {\n    document.getElementById("out").textContent = "Ura, bosildi! 🎉";\n  });\n</script>'
      },
      kw: ['клик', 'кликн', 'нажат', 'нажим', 'нажал', 'событи', 'слушател', 'addeventlistener', 'onclick',
           'по клику', 'при клике', 'на кнопку', 'нажать на', 'нажимаю на',
           'bosganda', 'bosil', 'bossa', 'bosish', '=bos', 'hodisa', 'tinglovchi', 'tugmani bos', 'tugma bos',
           'click', 'event', 'listener', 'on click', '~кнопк', '~tugma', '~button']
    },
    {
      id: 'js-arrays-objects', cat: 'js', see: 'js/6-arrays-objects',
      q: { ru: 'Что такое массивы и объекты?', uz: 'Massiv va obyekt nima?' },
      a: {
        ru: L('📚 **Массив**: список значений по порядку, например `["яблоко", "банан"]`. Счёт идёт с **0**: `fruits[0]`.',
              '`push()` добавляет элемент в конец, `length` показывает, сколько элементов.',
              '🗂️ **Объект**: набор пар «ключ: значение», например `{ name: "Аня", age: 12 }`. Обращение: `user.name`.',
              '💡 Их часто сочетают: массив объектов, например список задач.'),
        uz: L("📚 **Massiv**: qiymatlarning tartibli ro'yxati, masalan `[\"olma\", \"banan\"]`. Sanash **0** dan boshlanadi: `fruits[0]`.",
              "`push()` oxiriga element qo'shadi, `length` nechta element borligini ko'rsatadi.",
              "🗂️ **Obyekt**: «kalit: qiymat» juftliklari to'plami, masalan `{ name: \"Anvar\", age: 12 }`. Murojaat: `user.name`.",
              "💡 Ularni ko'pincha birga ishlatishadi: obyektlar massivi, masalan vazifalar ro'yxati.")
      },
      code: {
        ru: 'const fruits = ["яблоко", "банан"];\nfruits.push("груша");\nconsole.log(fruits[0], fruits.length); // яблоко 3\n\nconst user = { name: "Аня", age: 12 };\nconsole.log(user.name); // Аня',
        uz: 'const fruits = ["olma", "banan"];\nfruits.push("nok");\nconsole.log(fruits[0], fruits.length); // olma 3\n\nconst user = { name: "Anvar", age: 12 };\nconsole.log(user.name); // Anvar'
      },
      kw: ['массив', 'объект', 'обьект', 'ключ', '=push', 'length', 'индекс',
           'massiv', 'obyekt', 'ob\'ekt', 'kalit', 'indeks',
           'array', 'object', 'index']
    },
    {
      id: 'js-localstorage', cat: 'js', see: 'js/5-project',
      q: { ru: 'Как сохранить данные в localStorage?', uz: "Ma'lumotni localStorage'ga qanday saqlayman?" },
      a: {
        ru: L('💾 `localStorage` хранит данные в браузере, и они не пропадают после перезагрузки страницы.',
              '`setItem("ключ", значение)` сохраняет, `getItem("ключ")` читает, `removeItem("ключ")` удаляет.',
              '⚠️ Хранятся только **строки**. Массив или объект сначала превращай в строку `JSON.stringify`, а обратно `JSON.parse`.'),
        uz: L("💾 `localStorage` ma'lumotni brauzerda saqlaydi, sahifa yangilangandan keyin ham u o'chmaydi.",
              "`setItem(\"kalit\", qiymat)` saqlaydi, `getItem(\"kalit\")` o'qiydi, `removeItem(\"kalit\")` o'chiradi.",
              "⚠️ Faqat **satrlar** saqlanadi. Massiv yoki obyektni avval `JSON.stringify` bilan satrga aylantir, orqaga esa `JSON.parse` bilan.")
      },
      code: {
        ru: 'localStorage.setItem("name", "Аня");\nconst name = localStorage.getItem("name"); // "Аня"\n\nconst tasks = ["Учить CSS", "Сделать сайт"];\nlocalStorage.setItem("tasks", JSON.stringify(tasks));\nconst saved = JSON.parse(localStorage.getItem("tasks"));',
        uz: 'localStorage.setItem("name", "Anvar");\nconst name = localStorage.getItem("name"); // "Anvar"\n\nconst tasks = ["CSS oʻrganish", "Sayt yasash"];\nlocalStorage.setItem("tasks", JSON.stringify(tasks));\nconst saved = JSON.parse(localStorage.getItem("tasks"));'
      },
      kw: ['localstorage', 'local storage', 'setitem', 'getitem', '=json', 'хранилищ', 'сохранить данн', 'запомнить', 'перезагруз',
           'saqlay', 'saqlash', 'ma\'lumotni saqla', 'xotira',
           'storage', '~сохран']
    },

    /* ─────────────── Bugs ─────────────── */
    {
      id: 'bug-console', cat: 'bugs', see: 'js/1-intro-vars',
      q: { ru: 'Код не работает. Как найти ошибку? (F12 → Console)', uz: 'Kod ishlamayapti. Xatoni qanday topaman? (F12 → Console)' },
      a: {
        ru: L('🔎 Нажми **F12** (на Mac: **Cmd + Option + J**) и открой вкладку **Console**.',
              'Ошибки там **красные**: в них написано, что сломалось, и номер строки.',
              'Пиши `console.log(x)`, чтобы увидеть, что лежит в переменной `x` в этот момент.',
              '💡 Частые причины: опечатка в имени, забытая скобка `)` или `}`, кавычка без пары.'),
        uz: L("🔎 **F12** ni bos (Mac'da: **Cmd + Option + J**) va **Console** bo'limini och.",
              "Xatolar u yerda **qizil** rangda: nima buzilgani va qator raqami yozilgan bo'ladi.",
              "`x` o'zgaruvchida ayni paytda nima borligini ko'rish uchun `console.log(x)` yoz.",
              "💡 Ko'p uchraydigan sabablar: nomda xato harf, unutilgan qavs `)` yoki `}`, juftsiz qo'shtirnoq.")
      },
      code: {
        ru: 'let total = 5 + 3;\nconsole.log("total =", total); // в Console появится: total = 8',
        uz: "let total = 5 + 3;\nconsole.log(\"total =\", total); // Console'da chiqadi: total = 8"
      },
      kw: ['ошибк', '=f12', 'консол', 'console', 'отлад', '=баг', 'баги', 'опечат', 'not defined', 'devtools', 'красн',
           'xato', 'konsol', 'qizil',
           'error', 'debug', '=bug', 'bugs',
           '~не работ', '~ishlamay', '~код', '~kod', '~=js', '~javascript', '~скрипт', '~skript']
    },
    {
      id: 'bug-css-not-applied', cat: 'bugs', see: 'css/1-intro',
      q: { ru: 'Почему не работает мой CSS?', uz: 'Nega CSS ishlamayapti?' },
      a: {
        ru: L('🎨 Проверь по порядку:',
              '1️⃣ Путь в `<link href="...">` верный, а файл точно называется `style.css`.',
              '2️⃣ Селектор совпадает с HTML: `.card` для `class="card"`, `#logo` для `id="logo"`.',
              '3️⃣ Нет опечаток: после каждого свойства стоит `;`, все `{ }` закрыты, пишется `color`, а не `colour`.',
              '4️⃣ Другое правило не перебивает твоё. И обнови страницу через **Ctrl + F5**.'),
        uz: L("🎨 Tartib bilan tekshir:",
              "1️⃣ `<link href=\"...\">` dagi yo'l to'g'ri va fayl aniq `style.css` deb nomlangan.",
              "2️⃣ Selektor HTML bilan mos: `class=\"card\"` uchun `.card`, `id=\"logo\"` uchun `#logo`.",
              "3️⃣ Xato harf yo'q: har bir xossadan keyin `;` bor, hamma `{ }` yopilgan, `colour` emas, `color` yozilgan.",
              "4️⃣ Boshqa qoida senikini bosib ketmayapti. Sahifani **Ctrl + F5** bilan yangila.")
      },
      kw: ['css', 'стил', 'stil', 'не примен', 'не действ', 'не меняет', 'не меняется',
           'не работ css', 'css не', 'стили не', 'css ishlamay', 'stil ishlamay', 'qo\'llanmay', 'ta\'sir qilmay',
           'not applied', '~не работ', '~ishlamay']
    },
    {
      id: 'bug-null', cat: 'bugs', see: 'js/4-dom',
      q: { ru: 'Что значит ошибка «Cannot read properties of null»?', uz: '«Cannot read properties of null» xatosi nimani bildiradi?' },
      a: {
        ru: L('🚫 Это значит: ты обращаешься к элементу, которого JavaScript **не нашёл**, и `getElementById` вернул `null`.',
              '1️⃣ Проверь `id`: в HTML и в JS он должен совпадать буква в букву (`Title` и `title` это разные id).',
              '2️⃣ Скрипт должен стоять **после** элемента, лучше в самом конце `<body>`.',
              '3️⃣ В `getElementById` id пишется без `#`: `getElementById("title")`. А в `querySelector` с ним: `querySelector("#title")`.'),
        uz: L("🚫 Bu degani: sen JavaScript **topa olmagan** elementga murojaat qilyapsan, `getElementById` esa `null` qaytardi.",
              "1️⃣ `id`ni tekshir: HTML va JS'da u harfma-harf bir xil bo'lsin (`Title` va `title` boshqa-boshqa id).",
              "2️⃣ Skript elementdan **keyin** tursin, eng yaxshisi `<body>`ning eng oxirida.",
              "3️⃣ `getElementById`da id `#`siz yoziladi: `getElementById(\"title\")`. `querySelector`da esa `#` bilan: `querySelector(\"#title\")`.")
      },
      code: {
        ru: '<!-- ✅ сначала элемент, потом скрипт -->\n<p id="msg">...</p>\n<script>\n  const msg = document.getElementById("msg");\n  msg.textContent = "Нашёл!";\n</script>',
        uz: '<!-- ✅ avval element, keyin skript -->\n<p id="msg">...</p>\n<script>\n  const msg = document.getElementById("msg");\n  msg.textContent = "Topdim!";\n</script>'
      },
      kw: ['null', 'cannot read', 'propert', 'undefined', 'reading', 'cannot set',
           '~не найден', '~не наход', '~topilmad', '~topa olma']
    },
    {
      id: 'bug-editor-empty', cat: 'bugs',
      q: { ru: 'Редактор в уроке ничего не показывает. Что делать?', uz: "Darsdagi muharrir hech narsa ko'rsatmayapti. Nima qilay?" },
      a: {
        ru: L('🖥️ Результат обновляется сам, пока ты печатаешь. Если окно пустое:',
              '1️⃣ Нажми **«▶ Запустить»** над редактором.',
              '2️⃣ Проверь, что теги закрыты (`<h1>…</h1>`) и нет лишней `<` или кавычки без пары.',
              '3️⃣ `console.log` пишет не в окно результата, а в консоль (**F12**). На странице показывай через `textContent`.',
              '4️⃣ Сломал пример? Обнови страницу, и код вернётся к исходному.'),
        uz: L("🖥️ Natija sen yozayotganingda o'zi yangilanadi. Oyna bo'sh bo'lsa:",
              "1️⃣ Muharrir ustidagi **«▶ Ishga tushirish»** tugmasini bos.",
              "2️⃣ Teglar yopilganini tekshir (`<h1>…</h1>`), ortiqcha `<` yoki juftsiz qo'shtirnoq bo'lmasin.",
              "3️⃣ `console.log` natija oynasiga emas, konsolga (**F12**) yozadi. Sahifada ko'rsatish uchun `textContent` ishlat.",
              "4️⃣ Misolni buzib qo'ydingmi? Sahifani yangila, kod asl holiga qaytadi.")
      },
      kw: ['редактор', 'превью', 'пустое окно', 'окно пуст', 'белый экран', 'пустой экран', 'ничего не показ', 'ничего не выход', 'ничего не видно', 'запустить',
           'muharrir', 'natija oynasi', 'oyna bo\'sh', 'bo\'sh oyna', 'oq ekran', 'hech narsa', 'ishga tushir', '~ko\'rsatmay',
           'editor', 'preview', 'blank', 'nothing',
           '~пуст', '~результат', '~chiqmay', '~ko\'rinmay']
    }
  ];

  window.WA_MENTOR_KB = { version: 1, categories: categories, lessons: lessons, entries: entries };
})();
