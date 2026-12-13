/* ==============================
   WebAcademy — i18n Engine
   Музаффар Хаётов
   Supports: RU, UZ
   ============================== */

const TRANSLATIONS = {
  ru: {
    // NAV
    'nav.courses':   'Курсы',
    'nav.features':  'О платформе',
    'nav.author':    'Автор',
    'nav.login':     'Войти',
    'nav.cabinet':   'Личный кабинет',
    'nav.register':  'Начать бесплатно',

    // HERO
    'hero.badge':    '🎓 Платформа от Музаффара Хаётова',
    'hero.title':    'Стань веб-разработчиком',
    'hero.title2':   'уже сегодня!',
    'hero.subtitle': 'Интерактивные онлайн-уроки по HTML, CSS и JavaScript для школьников 1–11 класса. С нуля до первого сайта!',
    'hero.start':    '🚀 Начать бесплатно',
    'hero.courses':  '📚 Посмотреть курсы',
    'hero.scroll':   'Листай вниз',

    // STATS
    'stats.students':  '👧 Студентов',
    'stats.lessons':   '📚 Уроков',
    'stats.courses':   '🎯 Курса',
    'stats.certs':     '🏆 Сертификатов',

    // COURSES SECTION
    'courses.label':    '📖 Программа обучения',
    'courses.title':    'Три курса для полного старта',
    'courses.subtitle': 'Каждый урок — минимум 30 минут практики с живым редактором кода и тестами',
    'courses.html.title':   'HTML — Основы',
    'courses.css.title':    'CSS — Дизайн',
    'courses.js.title':     'JavaScript — Логика',
    'courses.start':    'Начать курс →',
    'courses.hours':    'ч',
    'courses.lessons.label': 'уроков',

    // FEATURES
    'features.label':     '✨ Преимущества',
    'features.title':     'Почему дети выбирают нас?',
    'features.subtitle':  'Мы создали платформу специально для школьников — понятно, интересно и эффективно',
    'features.editor.title':    'Живой редактор кода',
    'features.editor.text':     'Пиши код прямо в браузере и сразу видишь результат. Никаких лишних программ!',
    'features.quiz.title':      'Тесты после каждого урока',
    'features.quiz.text':       '10 вопросов в конце урока помогают закрепить знания и проверить понимание.',
    'features.progress.title':  'Отслеживание прогресса',
    'features.progress.text':   'Личный кабинет показывает, сколько уроков пройдено и что осталось изучить.',
    'features.cert.title':      'Сертификат об окончании',
    'features.cert.text':       'Пройди все уроки курса и получи именной сертификат за HTML, CSS или JavaScript. А после итогового проекта — сертификат «Frontend-разработчик».',
    'features.tasks.title':     'Практические задания',
    'features.tasks.text':      'В каждом уроке — реальные задачи, которые нужно выполнить самостоятельно.',
    'features.zero.title':      'С нуля до результата',
    'features.zero.text':       'Курс рассчитан на полных новичков. Уже после 5 уроков ты сделаешь свой первый сайт!',

    // CTA
    'cta.label':   '🎯 Начни прямо сейчас',
    'cta.title':   'Готов стать разработчиком?',
    'cta.text':    'Регистрация бесплатная. Никаких скачиваний — всё в браузере!',
    'cta.btn':     '🚀 Создать аккаунт бесплатно',

    // AUTHOR
    'author.label': '👨‍💻 Об авторе',
    'author.title': 'Кто создал эту платформу?',
    'author.name':  'Музаффар Хаётов',
    'author.role':  '🎓 Преподаватель веб-разработки',
    'author.bio':   'Опытный разработчик и педагог, который создал WebAcademy специально для того, чтобы школьники могли освоить программирование в интересном и понятном формате. Более 1200 учеников прошли обучение под его руководством.',

    // FOOTER
    'footer.tagline': 'Платформа веб-разработки для детей от',
    'footer.home':    'Главная',
    'footer.reg':     'Регистрация',
    'footer.login':   'Войти',
    'footer.cabinet': 'Кабинет',
    'footer.cert':    'Сертификат',
    'footer.copy':    '© 2025 WebAcademy by Музаффар Хаётов. Все права защищены.',

    // AUTH
    'auth.register.title':  'Создать аккаунт',
    'auth.register.sub':    'Начни учиться бесплатно уже сегодня',
    'auth.login.title':     'Добро пожаловать',
    'auth.login.sub':       'Войди в свой аккаунт',
    'auth.name':            'Имя',
    'auth.surname':         'Фамилия',
    'auth.email':           'Email',
    'auth.password':        'Пароль',
    'auth.grade':           'Класс',
    'auth.city':            'Город',
    'auth.btn.register':    'Зарегистрироваться',
    'auth.btn.login':       'Войти',
    'auth.switch.login':    'Уже есть аккаунт?',
    'auth.switch.register': 'Нет аккаунта?',

    // DASHBOARD
    'dash.welcome':     'Добро пожаловать,',
    'dash.lessons':     'уроков пройдено',
    'dash.streak':      'дней подряд',
    'dash.progress':    'прогресс',
    'dash.continue':    'Продолжить',

    // AI MENTOR
    'ai.title':         '🤖 AI Ментор',
    'ai.subtitle':      'Спроси что угодно о программировании',
    'ai.placeholder':   'Задай вопрос...',
    'ai.send':          'Отправить',
    'ai.greeting':      'Привет! Я AI Ментор WebAcademy. Я помогу тебе разобраться с HTML, CSS и JavaScript. О чём хочешь спросить?',
    'ai.thinking':      'Думаю...',

    // LESSON PAGE
    'lesson.back':       '← Кабинет',
    'lesson.complete':   '✅ Завершить урок',
    'lesson.completed':  '✅ Урок пройден',
    'lesson.next':       'Следующий урок →',
    'lesson.quiz.check': '✅ Проверить ответы',
    'lesson.quiz.great': '🎉 Отлично! Ты хорошо усвоил материал!',
    'lesson.quiz.ok':    '👍 Хорошо! Рекомендуем перечитать пропущенные темы.',
    'lesson.quiz.retry': '📖 Не расстраивайся! Прочитай урок ещё раз.',
    'lesson.run':        '▶ Запустить',
    'lesson.copy':       '📋 Копировать',
    'lesson.copied':     '✅ Скопировано!',
  },

  uz: {
    // NAV
    'nav.courses':   'Kurslar',
    'nav.features':  'Platforma haqida',
    'nav.author':    'Muallif',
    'nav.login':     'Kirish',
    'nav.cabinet':   'Shaxsiy kabinet',
    'nav.register':  'Bepul boshlash',

    // HERO
    'hero.badge':    '🎓 Muzaffar Xayotov platformasi',
    'hero.title':    'Veb-dasturchi bo\'ling',
    'hero.title2':   'buguniyoq!',
    'hero.subtitle': '1–11-sinf o\'quvchilari uchun HTML, CSS va JavaScript bo\'yicha interaktiv onlayn-darslar. Noldan birinchi saytgacha!',
    'hero.start':    '🚀 Bepul boshlash',
    'hero.courses':  '📚 Kurslarni ko\'rish',
    'hero.scroll':   'Pastga aylantiring',

    // STATS
    'stats.students':  '👧 O\'quvchilar',
    'stats.lessons':   '📚 Darslar',
    'stats.courses':   '🎯 Kurslar',
    'stats.certs':     '🏆 Sertifikatlar',

    // COURSES SECTION
    'courses.label':    '📖 O\'quv dasturi',
    'courses.title':    'To\'liq boshlash uchun uch kurs',
    'courses.subtitle': 'Har bir dars — jonli kod muharriri va testlar bilan kamida 30 daqiqa amaliyot',
    'courses.html.title':   'HTML — Asoslar',
    'courses.css.title':    'CSS — Dizayn',
    'courses.js.title':     'JavaScript — Mantiq',
    'courses.start':    'Kursni boshlash →',
    'courses.hours':    'soat',
    'courses.lessons.label': 'dars',

    // FEATURES
    'features.label':     '✨ Afzalliklar',
    'features.title':     'Nega bolalar bizni tanlaydi?',
    'features.subtitle':  'Biz platformani o\'quvchilar uchun maxsus yaratdik — tushunarli, qiziqarli va samarali',
    'features.editor.title':    'Jonli kod muharriri',
    'features.editor.text':     'To\'g\'ridan-to\'g\'ri brauzerda kod yozing va natijani darhol ko\'ring. Hech qanday qo\'shimcha dastur kerak emas!',
    'features.quiz.title':      'Har darsdan keyin test',
    'features.quiz.text':       'Dars oxiridagi 10 savol bilimni mustahkamlashga va tushunishni tekshirishga yordam beradi.',
    'features.progress.title':  'Jarayonni kuzatish',
    'features.progress.text':   'Shaxsiy kabinet nechta dars o\'tilganini va nima qolganini ko\'rsatadi.',
    'features.cert.title':      'Tugatish sertifikati',
    'features.cert.text':       "Kursning barcha darslarini o'tib, HTML, CSS yoki JavaScript bo'yicha shaxsiy sertifikat ol. Yakuniy loyihadan keyin esa — «Frontend-dasturchi» sertifikati.",
    'features.tasks.title':     'Amaliy topshiriqlar',
    'features.tasks.text':      'Har bir darsda — mustaqil bajarish kerak bo\'lgan haqiqiy vazifalar.',
    'features.zero.title':      'Noldan natijaga',
    'features.zero.text':       'Kurs mutlaq yangi boshlovchilar uchun mo\'ljallangan. Allaqachon 5 ta darsdan keyin birinchi saytingizni yaratasiz!',

    // CTA
    'cta.label':   '🎯 Hoziroq boshlang',
    'cta.title':   'Dasturchi bo\'lishga tayyormisiz?',
    'cta.text':    'Ro\'yxatdan o\'tish bepul. Hech narsa yuklab olishning hojati yo\'q — hammasi brauzerda!',
    'cta.btn':     '🚀 Bepul hisob yaratish',

    // AUTHOR
    'author.label': '👨‍💻 Muallif haqida',
    'author.title': 'Bu platformani kim yaratdi?',
    'author.name':  'Muzaffar Xayotov',
    'author.role':  '🎓 Veb-dasturlash o\'qituvchisi',
    'author.bio':   'Tajribali dasturchi va pedagog, o\'quvchilar dasturlashni qiziqarli va tushunarli tarzda o\'rganishi uchun WebAcademy\'ni maxsus yaratgan. 1200 dan ortiq o\'quvchi uning rahbarligida ta\'lim olgan.',

    // FOOTER
    'footer.tagline': 'Muzaffar Xayotovdan bolalar uchun veb-dasturlash platformasi',
    'footer.home':    'Bosh sahifa',
    'footer.reg':     'Ro\'yxatdan o\'tish',
    'footer.login':   'Kirish',
    'footer.cabinet': 'Kabinet',
    'footer.cert':    'Sertifikat',
    'footer.copy':    '© 2025 WebAcademy by Muzaffar Xayotov. Barcha huquqlar himoyalangan.',

    // AUTH
    'auth.register.title':  'Hisob yaratish',
    'auth.register.sub':    'Bugun bepul o\'qishni boshlang',
    'auth.login.title':     'Xush kelibsiz',
    'auth.login.sub':       'Hisobingizga kiring',
    'auth.name':            'Ism',
    'auth.surname':         'Familiya',
    'auth.email':           'Email',
    'auth.password':        'Parol',
    'auth.grade':           'Sinf',
    'auth.city':            'Shahar',
    'auth.btn.register':    'Ro\'yxatdan o\'tish',
    'auth.btn.login':       'Kirish',
    'auth.switch.login':    'Hisobingiz bormi?',
    'auth.switch.register': 'Hisobingiz yo\'qmi?',

    // DASHBOARD
    'dash.welcome':     'Xush kelibsiz,',
    'dash.lessons':     'dars o\'tildi',
    'dash.streak':      'kun ketma-ket',
    'dash.progress':    'progress',
    'dash.continue':    'Davom etish',

    // AI MENTOR
    'ai.title':         '🤖 AI Mentor',
    'ai.subtitle':      'Dasturlash haqida istalgan savol bering',
    'ai.placeholder':   'Savol bering...',
    'ai.send':          'Yuborish',
    'ai.greeting':      'Salom! Men WebAcademy AI Mentoriman. HTML, CSS va JavaScript\'ni tushunishga yordam beraman. Nima so\'ramoqchisiz?',
    'ai.thinking':      'O\'ylamoqda...',

    // LESSON PAGE
    'lesson.back':       '← Kabinet',
    'lesson.complete':   '✅ Darsni tugatish',
    'lesson.completed':  '✅ Dars o\'tildi',
    'lesson.next':       'Keyingi dars →',
    'lesson.quiz.check': '✅ Javoblarni tekshirish',
    'lesson.quiz.great': '🎉 Ajoyib! Materialni yaxshi o\'zlashtirgansiz!',
    'lesson.quiz.ok':    '👍 Yaxshi! O\'tkazib yuborilgan mavzularni qayta o\'qishni tavsiya qilamiz.',
    'lesson.quiz.retry': '📖 Xafa bo\'lmang! Darsni yana o\'qib chiqing.',
    'lesson.run':        '▶ Ishga tushirish',
    'lesson.copy':       '📋 Nusxa olish',
    'lesson.copied':     '✅ Nusxa olindi!',
  }
};

/* Phrases that span inline tags; ids inside are filled in by page scripts. */
Object.assign(TRANSLATIONS.ru, {
  'login.sub':  'Войди в свой аккаунт <strong>WebAcademy</strong>',
  'reg.sub':    'Присоединяйся к <strong>WebAcademy</strong> от Музаффара Хаётова',
  'footer.tagline.html': 'Платформа веб-разработки для детей от <strong>Музаффара Хаётова</strong>',
  'kids.hero':  '👶 Программирование<br>для <span class="gradient-text">малышей 1–2 класса</span>',
});
Object.assign(TRANSLATIONS.uz, {
  'login.sub':  '<strong>WebAcademy</strong> akkauntingga kir',
  'reg.sub':    "Muzaffar Xayotovning <strong>WebAcademy</strong> platformasiga qo'shil",
  'footer.tagline.html': '<strong>Muzaffar Xayotov</strong> yaratgan bolalar uchun veb-dasturlash platformasi',
  'kids.hero':  '👶 <span class="gradient-text">1–2-sinf kichkintoylari</span><br>uchun dasturlash',
});

/* ─── Phrase dictionary ───
   Exact Russian text of a page element (spaces collapsed) → Uzbek.
   Covers static pages and text that scripts add later (dashboard cards,
   form errors), without a data-i18n key on every element. */
const PHRASES_UZ = {
  // page titles
  'WebAcademy — Веб-разработка для детей | Музаффар Хаётов': 'WebAcademy — bolalar uchun veb-dasturlash | Muzaffar Xayotov',
  'Войти — WebAcademy | Музаффар Хаётов': 'Kirish — WebAcademy | Muzaffar Xayotov',
  'Регистрация — WebAcademy | Музаффар Хаётов': "Ro'yxatdan o'tish — WebAcademy | Muzaffar Xayotov",
  'Личный кабинет — WebAcademy': 'Shaxsiy kabinet — WebAcademy',
  'Сертификат — WebAcademy | Музаффар Хаётов': 'Sertifikat — WebAcademy | Muzaffar Xayotov',
  'Для малышей (1-2 класс) — WebAcademy Kids': 'Kichkintoylar uchun (1–2-sinf) — WebAcademy Kids',

  // navigation, menus, footer
  'Меню': 'Menyu',
  'Переключить язык': 'Tilni almashtirish',
  '👶 Малышам': '👶 Kichkintoylarga',
  'Малышам': 'Kichkintoylarga',
  '📚 Курсы': '📚 Kurslar',
  '🔑 Войти': '🔑 Kirish',
  '🚀 Начать бесплатно': '🚀 Bepul boshlash',
  'Главная': 'Bosh sahifa',
  '🏠 Главная': '🏠 Bosh sahifa',
  'Регистрация': "Ro'yxatdan o'tish",
  'Войти': 'Kirish',
  'Кабинет': 'Kabinet',
  '👤 Кабинет': '👤 Kabinet',
  '← Кабинет': '← Kabinet',
  'Сертификат': 'Sertifikat',
  '🏆 Сертификат': '🏆 Sertifikat',
  'Выйти': 'Chiqish',
  '🚪 Выйти': '🚪 Chiqish',
  '← На главную': '← Bosh sahifaga',
  '← Вернуться': '← Orqaga',
  '© 2025 WebAcademy by Музаффар Хаётов. Все права защищены.': '© 2025 WebAcademy by Muzaffar Xayotov. Barcha huquqlar himoyalangan.',

  // home: courses
  'HTML — Основы': 'HTML — Asoslar',
  'CSS — Дизайн': 'CSS — Dizayn',
  'JavaScript — Логика': 'JavaScript — Mantiq',
  '📚 9 уроков': '📚 9 ta dars',
  '📚 7 уроков': '📚 7 ta dars',
  '⏱ ~6 часов': '⏱ ~6 soat',
  '⏱ ~6.5 часа': '⏱ ~6,5 soat',
  '⏱ ~5.5 часа': '⏱ ~5,5 soat',
  'Начало': 'Boshlanish',
  'Стиль': 'Uslub',
  'Код': 'Kod',
  'Начать курс →': 'Kursni boshlash →',

  // lesson titles (home page lists and dashboard cards)
  'Введение в HTML': 'HTML bilan tanishuv',
  'Теги и элементы': 'Teglar va elementlar',
  'Текст и заголовки': 'Matn va sarlavhalar',
  'Ссылки и изображения': 'Havolalar va rasmlar',
  'Списки и таблицы': "Ro'yxatlar va jadvallar",
  'Формы': 'Formalar',
  'Семантический HTML': 'Semantik HTML',
  'HTML5 Медиа': 'HTML5 media',
  'Финальный проект': 'Yakuniy loyiha',
  'Введение в CSS': 'CSS bilan tanishuv',
  'Цвета и фоны': 'Ranglar va fonlar',
  'Текст и шрифты': 'Matn va shriftlar',
  'Блочная модель': 'Blok modeli',
  'Позиционирование': 'Pozitsiyalash',
  'Анимации': 'Animatsiyalar',
  'Переменные и типы данных': "O'zgaruvchilar va ma'lumot turlari",
  'Переменные и типы': "O'zgaruvchilar va turlar",
  'Условия и циклы': 'Shartlar va sikllar',
  'Функции': 'Funksiyalar',
  'DOM — управление страницей': 'DOM — sahifani boshqarish',
  'Проект: мини-сайт': 'Loyiha: mini-sayt',
  'Массивы и объекты': 'Massivlar va obyektlar',
  '35 мин': '35 daqiqa', '40 мин': '40 daqiqa', '45 мин': '45 daqiqa', '50 мин': '50 daqiqa', '60 мин': '60 daqiqa',

  // home: features, author, footer
  'Живой редактор кода': 'Jonli kod muharriri',
  'Пиши код прямо в браузере и сразу видишь результат. Никаких лишних программ!': "Kodni to'g'ridan-to'g'ri brauzerda yoz va natijani darhol ko'r. Ortiqcha dasturlar kerak emas!",
  'Тесты после каждого урока': 'Har bir darsdan keyin test',
  '10 вопросов в конце урока помогают закрепить знания и проверить понимание.': "Dars oxiridagi 10 ta savol bilimni mustahkamlash va qanchalik tushunganingni tekshirishga yordam beradi.",
  'Отслеживание прогресса': 'Natijani kuzatish',
  'Личный кабинет показывает, сколько уроков пройдено и что осталось изучить.': "Shaxsiy kabinet nechta dars o'tilganini va yana nimani o'rganish qolganini ko'rsatadi.",
  'Сертификат об окончании': 'Tugatganlik sertifikati',
  'Пройди все уроки курса и получи именной сертификат за HTML, CSS или JavaScript. А после итогового проекта — сертификат «Frontend-разработчик».': "Kursning barcha darslarini o'tib, HTML, CSS yoki JavaScript bo'yicha shaxsiy sertifikat ol. Yakuniy loyihadan keyin esa — «Frontend-dasturchi» sertifikati.",
  'Практические задания': 'Amaliy topshiriqlar',
  'В каждом уроке — реальные задачи, которые нужно выполнить самостоятельно.': "Har bir darsda mustaqil bajarish kerak bo'lgan haqiqiy topshiriqlar bor.",
  'С нуля до результата': 'Noldan natijagacha',
  'Курс рассчитан на полных новичков. Уже после 5 уроков ты сделаешь свой первый сайт!': "Kurs mutlaqo yangi boshlovchilar uchun. 5 ta darsdan keyinoq birinchi saytingni yaratasan!",
  '👨‍💻 Об авторе': '👨‍💻 Muallif haqida',
  'Кто создал эту платформу?': 'Bu platformani kim yaratgan?',
  'МХ': 'MX',
  'Музаффар Хаётов': 'Muzaffar Xayotov',
  '🎓 Преподаватель веб-разработки': "🎓 Veb-dasturlash o'qituvchisi",
  'Опытный разработчик и педагог, который создал WebAcademy специально для того, чтобы школьники могли освоить программирование в интересном и понятном формате. Более 1200 учеников прошли обучение под его руководством.': "Tajribali dasturchi va pedagog. U WebAcademy'ni maktab o'quvchilari dasturlashni qiziqarli va tushunarli tarzda o'rganishlari uchun yaratgan. Uning rahbarligida 1200 dan ortiq o'quvchi ta'lim olgan.",

  // login / register
  'Добро пожаловать!': 'Xush kelibsan!',
  'Войди в свой аккаунт': 'Akkauntingga kir:',
  'Email или логин': 'Email yoki login',
  'твой@email.com': 'email yoki login',
  'Пароль': 'Parol',
  '⚙️ Аккаунт': '⚙️ Akkaunt',
  'Можно удалить аккаунт вместе с прогрессом, итоговым проектом и сертификатами.': "Akkauntni natijalar, yakuniy loyiha va sertifikatlar bilan birga o'chirish mumkin.",
  '🗑 Удалить аккаунт': "🗑 Akkauntni o'chirish",
  '⚠️ Это нельзя отменить: пропадут все пройденные уроки, итоговый проект и сертификаты.': "⚠️ Buni ortga qaytarib bo'lmaydi: barcha o'tilgan darslar, yakuniy loyiha va sertifikatlar o'chib ketadi.",
  'Введи пароль, чтобы подтвердить': 'Tasdiqlash uchun parolingni kirit',
  'Удалить навсегда': "Butunlay o'chirish",
  'Отмена': 'Bekor qilish',
  'Твой пароль': 'Parolingni kirit',
  '🚀 Войти': '🚀 Kirish',
  'Нет аккаунта?': "Akkaunting yo'qmi?",
  'Зарегистрироваться бесплатно': "Bepul ro'yxatdan o'tish",
  'Создай аккаунт': 'Akkaunt yarat',
  'Как тебя зовут? *': 'Isming nima? *',
  'Например, Алишер': 'Masalan, Alisher',
  'Email или логин *': 'Email yoki login *',
  'Какой у тебя класс?': "Nechanchi sinfda o'qiysan?",
  '— Выбери класс —': '— Sinfni tanla —',
  '1 класс': '1-sinf', '2 класс': '2-sinf', '3 класс': '3-sinf', '4 класс': '4-sinf', '5 класс': '5-sinf', '6 класс': '6-sinf',
  '7 класс': '7-sinf', '8 класс': '8-sinf', '9 класс': '9-sinf', '10 класс': '10-sinf', '11 класс': '11-sinf',
  'Придумай пароль *': "Parol o'ylab top *",
  'Минимум 6 символов': 'Kamida 6 ta belgi',
  '🚀 Начать учиться!': "🚀 O'qishni boshlash!",
  'Уже есть аккаунт?': 'Akkaunting bormi?',
  'Этот email уже используется': 'Bu email yoki login allaqachon band',
  'Неверный email или пароль': "Email yoki parol noto'g'ri",
  'Введи своё имя': 'Ismingni kirit',
  'Пароль должен быть минимум 6 символов': "Parol kamida 6 ta belgidan iborat bo'lishi kerak",

  // dashboard
  'Добро пожаловать в твой кабинет 👋': 'Kabinetingga xush kelibsan 👋',
  'Загрузка...': 'Yuklanmoqda...',
  'Всего уроков': 'Jami darslar',
  'Пройдено': "O'tildi",
  'Прогресс': 'Natija',
  'Твои курсы': 'Kurslaring',
  'Проходи уроки по порядку, чтобы лучше усвоить материал': "Mavzuni yaxshiroq o'zlashtirish uchun darslarni tartib bilan o'ta",
  'Сертификаты': 'Sertifikatlar',
  '🏆 Сертификаты': '🏆 Sertifikatlar',
  '🎯 Итоговый проект': '🎯 Yakuniy loyiha',
  'Твой личный сайт на HTML, CSS и JavaScript — последний шаг к главному сертификату.': "HTML, CSS va JavaScript'dagi shaxsiy sayting — asosiy sertifikat sari so'nggi qadam.",
  'Личный сайт': 'Shaxsiy sayt',
  'Открыть проект →': 'Loyihani ochish →',
  'Пройди все уроки курса — и получишь его сертификат. Все 25 уроков и итоговый проект — главный сертификат «Frontend-разработчик».': "Kursning barcha darslarini o'ta — uning sertifikatini olasan. Barcha 25 ta dars va yakuniy loyiha — «Frontend-dasturchi» asosiy sertifikati.",

  // certificate
  'Твои сертификаты': 'Sening sertifikatlaring',
  'За каждый курс (HTML, CSS, JavaScript) — свой сертификат: пройди все его уроки. Главный сертификат «Frontend-разработчик» — за все 25 уроков и сданный итоговый проект.': "Har bir kurs (HTML, CSS, JavaScript) uchun alohida sertifikat bor: uning barcha darslarini o'ta. «Frontend-dasturchi» asosiy sertifikati — barcha 25 ta dars va topshirilgan yakuniy loyiha uchun.",
  'Выбор сертификата': 'Sertifikatni tanlash',
  'Курс': 'Kurs',
  'Знания.': 'Bilim.',
  'Опыт.': 'Tajriba.',
  'Результат.': 'Natija.',
  'Образовательный центр Newton · WebAcademy': "Newton ta'lim markazi · WebAcademy",
  'Номер сертификата': 'Sertifikat raqami',
  'СЕРТИФИКАТ': 'SERTIFIKAT',
  'подтверждает, что': 'shuni tasdiqlaydiki,',
  'Изученные темы': "O'rganilgan mavzular",
  'Дата выдачи': 'Berilgan sana',
  'Директор': 'Direktor',
  'Солихова Камила': 'Solihova Kamila',
  'Преподаватель': "O'qituvchi",
  'WebAcademy by Музаффар Хаётов': 'WebAcademy by Muzaffar Xayotov',
  '🖨️ Скачать PDF / Печать': '🖨️ PDF yuklab olish / Chop etish',
  'В окне печати выбери «Сохранить как PDF» и альбомную ориентацию.': "Chop etish oynasida «PDF sifatida saqlash» va «Albom» yo'nalishini tanla.",

  // final project
  'Итоговый проект — WebAcademy': 'Yakuniy loyiha — WebAcademy',
  'Твой личный сайт': 'Sening shaxsiy sayting',
  'Собери всё, чему научился, в одном проекте: сделай свой личный сайт на HTML, CSS и JavaScript. Пиши код слева — справа сразу видно результат, а внизу список требований проверяется сам.': "O'rganganlaringning hammasini bitta loyihada jamla: HTML, CSS va JavaScript'da o'zingning shaxsiy saytingni yarat. Kodni chap tomonda yoz — o'ngda natija darhol ko'rinadi, pastdagi talablar ro'yxati esa o'zi tekshiriladi.",
  '👋 Обо мне': '👋 Men haqimda',
  'Расскажи, кто ты, где учишься и о чём мечтаешь.': "Kimligingni, qayerda o'qishingni va nimani orzu qilishingni aytib ber.",
  '🎨 Хобби и навыки': "🎨 Qiziqishlar va ko'nikmalar",
  'Список или таблица того, что ты любишь и умеешь.': "Nimani yaxshi ko'rishing va nima qila olishing haqida ro'yxat yoki jadval.",
  '✉️ Форма связи': '✉️ Aloqa formasi',
  'Форма, через которую тебе можно написать.': "Senga xabar yozish mumkin bo'lgan forma.",
  '⚡ Интерактив': '⚡ Interaktiv',
  'Кнопка или эффект на JavaScript, который оживляет страницу.': 'Sahifani jonlantiradigan JavaScript tugmasi yoki effekti.',
  '📝 Код: HTML + CSS + JS': '📝 Kod: HTML + CSS + JS',
  '↺ Сбросить к шаблону': '↺ Shablonga qaytarish',
  'Код твоего сайта': 'Saytingning kodi',
  '👀 Результат': '👀 Natija',
  '⟳ Обновить': '⟳ Yangilash',
  'Предпросмотр твоего сайта': "Saytingni oldindan ko'rish",
  '✅ Требования': '✅ Talablar',
  '🚀 Сдать проект': '🚀 Loyihani topshirish',
  '⭐ Бонусные задания': '⭐ Bonus topshiriqlar',
  'Не обязательно для сдачи, но сделает сайт ещё круче.': "Topshirish uchun shart emas, lekin sayting yanada zo'r bo'ladi.",

  // kids page
  '🌈 Специально для маленьких гениев': '🌈 Kichkina dahiylar uchun maxsus',
  '🎒 1–2 класс': '🎒 1–2-sinf',
  '🖱️ Без набора текста': '🖱️ Matn terish shart emas',
  '🎮 Игровой формат': "🎮 O'yin shaklida",
  '🆓 Бесплатно': '🆓 Bepul',
  '🌟 Лучшие платформы': '🌟 Eng yaxshi platformalar',
  'Выбери свою первую платформу': "Birinchi platformangni tanla",
  'Все платформы проверены, бесплатны и подходят для детей 6–8 лет': "Barcha platformalar tekshirilgan, bepul va 6–8 yoshli bolalar uchun mos",
  '⭐ Лучший выбор': '⭐ Eng yaxshi tanlov',
  '👶 1–4 класс': '👶 1–4-sinf',
  '👶 1–3 класс': '👶 1–3-sinf',
  '👶 1–2 класс': '👶 1–2-sinf',
  '🧒 2–5 класс': '🧒 2–5-sinf',
  '🎮 Все возрасты': '🎮 Barcha yoshlar',
  'Блочное программирование (drag & drop)': 'Bloklar bilan dasturlash (drag & drop)',
  'Создание игр и анимаций': "O'yin va animatsiyalar yaratish",
  'На русском и узбекском языке': "Rus va o'zbek tillarida",
  'Более 100 млн проектов для вдохновения': "Ilhom uchun 100 milliondan ortiq loyiha",
  'Сообщество детей со всего мира': "Butun dunyo bolalari hamjamiyati",
  '🚀 Открыть Scratch': '🚀 Scratchni ochish',
  '▶ Попробовать': "▶ Sinab ko'rish",
  'Визуальное программирование': 'Vizual dasturlash',
  'Персонажи из любимых мультфильмов': 'Sevimli multfilmlar qahramonlari',
  'Бесплатные видеоуроки': 'Bepul videodarslar',
  'Поддержка учителей': "O'qituvchilar uchun yordam",
  'Сертификаты за прохождение': 'Tugatganlik uchun sertifikatlar',
  '🌐 Открыть Code.org': "🌐 Code.org'ni ochish",
  '▶ Час кода': '▶ Kod soati',
  'Без чтения — только иконки': "O'qish shart emas — faqat belgilar",
  'Планшет и телефон': 'Planshet va telefon',
  'Персонажи и истории': 'Qahramonlar va hikoyalar',
  'Простейшее управление': 'Juda oddiy boshqaruv',
  'Родительский контроль': 'Ota-ona nazorati',
  'Алгоритмическое мышление': 'Algoritmik fikrlash',
  '60+ уровней': '60+ bosqich',
  'Циклы и процедуры': 'Sikllar va protseduralar',
  'Без интернета (оффлайн)': 'Internetsiz (oflayn)',
  'iOS и Android': 'iOS va Android',
  '▶ Бесплатно': '▶ Bepul',
  'Блочный и текстовый код': 'Blokli va matnli kod',
  'Minecraft-программирование': 'Minecraft dasturlash',
  'Создание собственных игр': "O'z o'yiningni yaratish",
  'Более 3000 курсов': "3000 dan ortiq kurs",
  'Управление дронами и роботами': 'Dron va robotlarni boshqarish',
  'От Google — надёжно и безопасно': "Google'dan — ishonchli va xavfsiz",
  '7 разных мини-игр': "7 xil mini-o'yin",
  'Переход к текстовому коду': "Matnli kodga o'tish",
  'Бесплатно навсегда': 'Doim bepul',
  'Работает в браузере': 'Brauzerda ishlaydi',
  '▶ Лабиринт': '▶ Labirint',
  '👨‍👩‍👧 Советы родителям': '👨‍👩‍👧 Ota-onalarga maslahatlar',
  'Как помочь ребёнку начать?': 'Farzandingizga boshlashda qanday yordam berish mumkin?',
  'Начните с 15–20 минут': '15–20 daqiqadan boshlang',
  'Малышам 1–2 класса достаточно 15–20 минут в день. Главное — регулярность, а не длительность.': "1–2-sinf bolalari uchun kuniga 15–20 daqiqa yetarli. Eng muhimi — davomiylik emas, muntazamlik.",
  'Пусть играет, а не учится': "U o'qimasin, o'ynasin",
  'Scratch и Lightbot выглядят как игры. Не говорите "учись программированию" — скажите "поиграем в игру про роботов"!': 'Scratch va Lightbot o\'yinga o\'xshaydi. "Dasturlashni o\'rgan" demang — "robotlar haqidagi o\'yinni o\'ynaymiz" deng!',
  'Хвалите каждый шаг': 'Har bir qadamni maqtang',
  'Первый созданный персонаж в Scratch — это достижение! Фотографируйте экран и делитесь с родственниками.': "Scratch'da yaratilgan birinchi qahramon — bu yutuq! Ekranni suratga oling va yaqinlaringiz bilan ulashing.",
  'Занимайтесь вместе': 'Birga shug\'ullaning',
  'Первые несколько занятий — вместе. Потом ребёнок сам начнёт экспериментировать и удивлять вас!': "Dastlabki bir necha mashg'ulotni birga o'tkazing. Keyin farzandingiz o'zi tajriba qilib, sizni hayratda qoldira boshlaydi!",
  '🚀 Следующий шаг': '🚀 Keyingi qadam',
  'Готов к HTML и CSS?': 'HTML va CSS ga tayyormisan?',
  'Когда освоишь Scratch — переходи к настоящему веб-программированию!': "Scratch'ni o'zlashtirgach — haqiqiy veb-dasturlashga o't!",
  '🚀 Зарегистрироваться': "🚀 Ro'yxatdan o'tish",
  '📚 Посмотреть курсы': "📚 Kurslarni ko'rish",
};

/* ─── Core i18n ─── */
const PH_ORIG = new WeakMap();   // text node → its Russian text
const PH_ATTR = new WeakMap();   // element → { attribute: Russian value }
const PH_SKIP = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'CODE', 'PRE', 'NOSCRIPT']);
const PH_ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];
const phNorm = s => s.replace(/\s+/g, ' ').trim();

function phText(node, uz) {
  let ru = PH_ORIG.get(node);
  if (ru === undefined) {
    if (!PHRASES_UZ[phNorm(node.nodeValue)]) return;
    ru = node.nodeValue;
    PH_ORIG.set(node, ru);
  }
  const uzText = PHRASES_UZ[phNorm(ru)];
  // keep the spaces around the phrase, swap only the phrase itself
  const value = uz ? ru.replace(/\S(?:[\s\S]*\S)?/, () => uzText) : ru;
  if (node.nodeValue !== value) node.nodeValue = value;
}

function phAttrs(el, uz) {
  for (const a of PH_ATTRS) {
    const saved = PH_ATTR.get(el) || {};
    let ru = saved[a];
    if (ru === undefined) {
      const v = el.getAttribute(a);
      if (!v || !PHRASES_UZ[phNorm(v)]) continue;
      ru = saved[a] = v;
      PH_ATTR.set(el, saved);
    }
    const value = uz ? PHRASES_UZ[phNorm(ru)] : ru;
    if (el.getAttribute(a) !== value) el.setAttribute(a, value);
  }
}

function phWalk(node, uz) {
  if (node.nodeType === 3) return phText(node, uz);
  if (node.nodeType !== 1 || PH_SKIP.has(node.tagName)) return;
  // keyed elements are handled by applyAll; the AI mentor manages its own language
  if (node.hasAttribute('data-i18n') || node.hasAttribute('data-i18n-html') || node.id === 'ai-mentor-widget') return;
  phAttrs(node, uz);
  for (const child of Array.from(node.childNodes)) phWalk(child, uz);
}

const i18n = {
  lang: localStorage.getItem('wa_lang') === 'uz' ? 'uz' : 'ru',

  t(key) {
    return TRANSLATIONS[this.lang]?.[key] || TRANSLATIONS['ru']?.[key] || key;
  },

  // Pick between two strings for text built in scripts.
  pick(ru, uz) {
    return this.lang === 'uz' ? uz : ru;
  },

  setLang(lang) {
    localStorage.setItem('wa_lang', lang === 'uz' ? 'uz' : 'ru');
    // Pages build part of their content in scripts (dashboard, certificate,
    // AI mentor); a reload redraws all of it in the new language.
    location.reload();
  },

  applyAll() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      const attr = el.dataset.i18nAttr;
      if (attr) {
        el.setAttribute(attr, this.t(key));
      } else {
        el.textContent = this.t(key);
      }
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      el.innerHTML = this.t(el.dataset.i18nHtml);
    });
    const uz = this.lang === 'uz';
    const title = document.querySelector('title');
    if (title && title.firstChild) phWalk(title.firstChild, uz);
    if (document.body) phWalk(document.body, uz);
    document.documentElement.lang = uz ? 'uz' : 'ru';
  },

  updateLangButton() {
    const btn = document.getElementById('lang-toggle');
    const drawerBtn = document.getElementById('drawer-lang');

    if (this.lang === 'uz') {
      // Currently UZ → clicking will switch to RU
      if (btn) btn.innerHTML = '<span class="lang-flag">🇷🇺</span> RU';
      if (drawerBtn) drawerBtn.innerHTML = '<span class="lang-flag">🇷🇺</span>&nbsp;Русский язык';
    } else {
      // Currently RU → clicking will switch to UZ
      if (btn) btn.innerHTML = '<span class="lang-flag">🇺🇿</span> UZ';
      if (drawerBtn) drawerBtn.innerHTML = '<span class="lang-flag">🇺🇿</span>&nbsp;O\'zbek tiliga o\'tish';
    }
  },

  init() {
    this.applyAll();
    this.updateLangButton();
    // text that scripts add later (dashboard cards, form errors) gets translated too
    if (this.lang === 'uz' && document.body) {
      new MutationObserver(muts => {
        for (const m of muts) for (const n of m.addedNodes) phWalk(n, true);
      }).observe(document.body, { childList: true, subtree: true });
    }
  }
};

// Auto-init
document.addEventListener('DOMContentLoaded', () => i18n.init());
