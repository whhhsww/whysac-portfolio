"use strict";
/* ============================================================
   whysac — портфолио. Тексты RU/UA — в объекте T.
   Работы — WORKS, услуги — SERVICES, этапы — STEPS.
   ============================================================ */
const TG = "whysac";
const tgLink = (msg) => "https://t.me/" + TG + (msg ? "?text=" + encodeURIComponent(msg) : "");
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------------- тексты ---------------- */
const T = {
  ru: {
    title: "whysac — сайты и лендинги",
    status: "открыт к проектам", write: "Написать", profile: "профиль", role: "веб-разработчик",
    h1a: "Из идеи —", h1b: "в",
    lead: "Один разработчик вместо студии. Пишете в Telegram — через пару дней открываете рабочую версию своего сайта.",
    cta1: "Рассказать идею", cta2: "Что уже работает",
    st1: "посредников", st2: "дней до запуска", st3: "адаптив под телефон",
    whyTag: "Почему я", whyH: "Без студии, без менеджеров, без воды", whySub: "Говорите с тем, кто пишет код.",
    orgYou: "Вы", orgMgr: "Менеджер", orgMgrT: "+1 день", orgLead: "Тимлид", orgLeadT: "+2 дня", orgDev: "Разработчик",
    orgCap: "0 посредников · ответ ~15 минут",
    b1q: "Можно кнопку «Позвонить» сделать больше?", b1a: "Готово, обновил — гляньте 👀",
    c1h: "Напрямую к коду", c1p: "Вопрос в Telegram — ответ от того, кто пишет код. Без испорченного телефона.",
    usual: "обычно", withMe: "со мной", start: "старт", finish: "сдача", fixed: "фикс",
    c2h: "Цена не ползёт", c2p: "Сумма называется заранее и не растёт по ходу работы.",
    l1: "Дизайн", l2: "Вёрстка и код", l3: "Хостинг", l4: "Домен · SSL",
    c3h: "Одни руки — весь проект", c3p: "Дизайн, вёрстка, админка, домен и хостинг — всё в одном месте.",
    t1: "Задача", t1s: "день 1", t2: "Макет", t2s: "день 2", t3: "Демо", t3s: "по ссылке",
    c4h: "Демо через пару дней", c4p: "Рабочая версия по ссылке, которую можно открыть на телефоне и потрогать.",
    nT: "Тестовая версия сайта", nS: "Новые правки уже на ссылке",
    c5h: "Без чёрного ящика", c5p: "Каждая версия — на тестовой ссылке. Видите прогресс, а не «почти готово».",
    heatL: "правки и обновления после запуска", less: "меньше", more: "больше",
    c6h: "После запуска — на связи", c6p: "Правки, новые разделы, цены в меню — пишете, и я обновляю.",
    worksTag: "Работы", worksH: "Уже работает", worksSub: "Живые сайты, а не картинки — листайте.", openSite: "Открыть сайт",
    srvTag: "Услуги", srvH: "Что могу собрать", srvSub: "Жмите «Обсудить» — сообщение уже набрано.",
    price: "Цена — в ЛС", discuss: "Обсудить",
    prTag: "Подход", prH: "От «привет» до запуска", prSub: "Шесть шагов. Потяните ползунок.",
    ctTag: "Связь", ctH: "Напишите — через 15 минут у идеи будет план", ctSub: "Выберите тему — сообщение уже набрано.",
    free: "Консультация бесплатная", footS: "сайты, лендинги, магазины",
    dHome: "Главная", dWhy: "Почему я", dWorks: "Работы", dSrv: "Услуги", dPr: "Подход", dCt: "Связь",
    typed: ["сайт", "лендинг", "магазин", "заявки"],
    days: ["воскресенье", "понедельник", "вторник", "среда", "четверг", "пятница", "суббота"],
    months: ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"],
    stepWord: "шаг",
    chips: [
      ["Нужен лендинг", "Привет! Нужен лендинг. Расскажу идею:", "rocket"],
      ["Сайт для бизнеса", "Привет! Нужен сайт для бизнеса. Вот что есть:", "store"],
      ["Магазин / каталог", "Привет! Хочу сайт-каталог или магазин. Подробнее:", "cart"],
      ["Доработать сайт", "Привет! Есть сайт, нужно его доработать:", "wrench"],
      ["Написать @whysac", "Привет! ", "send", true],
    ],
  },
  ua: {
    title: "whysac — сайти та лендинги",
    status: "відкритий до проєктів", write: "Написати", profile: "профіль", role: "веб-розробник",
    h1a: "Від ідеї —", h1b: "до",
    lead: "Один розробник замість студії. Пишете в Telegram — за кілька днів відкриваєте робочу версію свого сайту.",
    cta1: "Розповісти ідею", cta2: "Що вже працює",
    st1: "посередників", st2: "днів до запуску", st3: "адаптив під телефон",
    whyTag: "Чому я", whyH: "Без студії, без менеджерів, без води", whySub: "Говорите з тим, хто пише код.",
    orgYou: "Ви", orgMgr: "Менеджер", orgMgrT: "+1 день", orgLead: "Тімлід", orgLeadT: "+2 дні", orgDev: "Розробник",
    orgCap: "0 посередників · відповідь ~15 хвилин",
    b1q: "Можна кнопку «Зателефонувати» зробити більшою?", b1a: "Готово, оновив — гляньте 👀",
    c1h: "Напряму до коду", c1p: "Питання в Telegram — відповідь від того, хто пише код. Без зіпсованого телефону.",
    usual: "зазвичай", withMe: "зі мною", start: "старт", finish: "здача", fixed: "фікс",
    c2h: "Ціна не повзе", c2p: "Сума називається заздалегідь і не зростає під час роботи.",
    l1: "Дизайн", l2: "Верстка і код", l3: "Хостинг", l4: "Домен · SSL",
    c3h: "Одні руки — весь проєкт", c3p: "Дизайн, верстка, адмінка, домен і хостинг — усе в одному місці.",
    t1: "Задача", t1s: "день 1", t2: "Макет", t2s: "день 2", t3: "Демо", t3s: "за посиланням",
    c4h: "Демо за кілька днів", c4p: "Робоча версія за посиланням, яку можна відкрити на телефоні й помацати.",
    nT: "Тестова версія сайту", nS: "Нові правки вже за посиланням",
    c5h: "Без чорної скриньки", c5p: "Кожна версія — на тестовому посиланні. Бачите прогрес, а не «майже готово».",
    heatL: "правки й оновлення після запуску", less: "менше", more: "більше",
    c6h: "Після запуску — на зв'язку", c6p: "Правки, нові розділи, ціни в меню — пишете, і я оновлюю.",
    worksTag: "Роботи", worksH: "Вже працює", worksSub: "Живі сайти, а не картинки — гортайте.", openSite: "Відкрити сайт",
    srvTag: "Послуги", srvH: "Що можу зібрати", srvSub: "Тисніть «Обговорити» — повідомлення вже набране.",
    price: "Ціна — в ОП", discuss: "Обговорити",
    prTag: "Підхід", prH: "Від «привіт» до запуску", prSub: "Шість кроків. Потягніть повзунок.",
    ctTag: "Зв'язок", ctH: "Напишіть — за 15 хвилин в ідеї буде план", ctSub: "Оберіть тему — повідомлення вже набране.",
    free: "Консультація безкоштовна", footS: "сайти, лендинги, магазини",
    dHome: "Головна", dWhy: "Чому я", dWorks: "Роботи", dSrv: "Послуги", dPr: "Підхід", dCt: "Зв'язок",
    typed: ["сайту", "лендингу", "магазину", "заявок"],
    days: ["неділя", "понеділок", "вівторок", "середа", "четвер", "пʼятниця", "субота"],
    months: ["січня", "лютого", "березня", "квітня", "травня", "червня", "липня", "серпня", "вересня", "жовтня", "листопада", "грудня"],
    stepWord: "крок",
    chips: [
      ["Потрібен лендинг", "Привіт! Потрібен лендинг. Розповім ідею:", "rocket"],
      ["Сайт для бізнесу", "Привіт! Потрібен сайт для бізнесу. Ось що є:", "store"],
      ["Магазин / каталог", "Привіт! Хочу сайт-каталог або магазин. Детальніше:", "cart"],
      ["Доробити сайт", "Привіт! Є сайт, треба його доробити:", "wrench"],
      ["Написати @whysac", "Привіт! ", "send", true],
    ],
  },
};

/* ---------------- работы ---------------- */
const WORKS = [
  {
    url: "https://route66.in.ua/", host: "route66.in.ua", title: "Route 66 Coffee Diner",
    type: { ru: "Сайт кафе · админка", ua: "Сайт кафе · адмінка" },
    desc: { ru: "Ретро-дайнер: меню на видео-фоне, 3D-анимация на главной, свой домен и админка, где владелец сам меняет цены.",
            ua: "Ретро-дайнер: меню на відео-фоні, 3D-анімація на головній, свій домен і адмінка, де власник сам змінює ціни." },
    tags: ["Firebase", "Admin", "Video", "Domain"],
  },
  {
    url: "https://whhhsww.github.io/shaurma-arsen/", host: "shaurma-arsen", title: "Шаурма у Арсена",
    type: { ru: "Сайт заведения · меню", ua: "Сайт закладу · меню" },
    desc: { ru: "Меню шаурмы, соусов и напитков с ценами в гривнах, два языка и удобный заказ с телефона.",
            ua: "Меню шаурми, соусів і напоїв з цінами в гривнях, дві мови та зручне замовлення з телефона." },
    tags: ["Menu", "UA/RU", "Mobile"],
  },
  {
    url: "https://whhhsww.github.io/german-garage/", host: "german-garage", title: "German Garage",
    type: { ru: "Сайт СТО · услуги", ua: "Сайт СТО · послуги" },
    desc: { ru: "СТО для BMW, Mercedes и Audi: услуги с ценами, примеры работ, отзывы и запись на ремонт.",
            ua: "СТО для BMW, Mercedes та Audi: послуги з цінами, приклади робіт, відгуки й запис на ремонт." },
    tags: ["Services", "Prices", "Reviews"],
  },
  {
    url: "https://whhhsww.github.io/fento/", host: "fento", title: "Fento",
    type: { ru: "Сайт кофейни · десерты", ua: "Сайт кавʼярні · десерти" },
    desc: { ru: "Кофейня с десертами в форме фруктов: витрина десертов, меню напитков, отзывы гостей.",
            ua: "Кавʼярня з десертами у формі фруктів: вітрина десертів, меню напоїв, відгуки гостей." },
    tags: ["Menu", "Gallery", "Reviews"],
  },
];

/* ---------------- услуги ---------------- */
const ICONS = {
  rocket: '<path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2M14 4c3-1.5 6-1 6-1s.5 3-1 6l-6 6-5-5z"/><circle cx="15" cy="9" r="1.5"/><path d="M9 10H5l3-3h4M14 15v4l3-3v-4"/>',
  store: '<path d="M3 9l2-5h14l2 5M3 9h18v2a3 3 0 01-6 0 3 3 0 01-6 0 3 3 0 01-6 0zM5 13v7h14v-7M10 20v-4h4v4"/>',
  cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/><path d="M3 4h2l2.5 11h11L21 7H6"/>',
  wrench: '<path d="M14.7 6.3a4 4 0 005 5L13 18a2.8 2.8 0 01-4-4zM14.7 6.3L18 3l3 3-3.3 3.3"/><path d="M9 14l-5 5"/>',
  send: '<path d="M21.5 4.5L2.8 11.7c-.9.4-.9 1.5 0 1.8l4.7 1.5 1.8 5.6c.2.7 1.1.9 1.6.3l2.6-2.6 4.8 3.5c.6.4 1.4.1 1.6-.6l3.2-15.3c.2-.9-.7-1.7-1.6-1.4zM9.6 14.4l8.6-7.6"/>',
  card: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 14h4"/>',
  menu: '<path d="M4 3v8a3 3 0 003 3v7M7 3v6M10 3v8a3 3 0 01-3 3M17 21V3c-2 1-3 4-3 8h3"/>',
  admin: '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M7 9h4M7 13h7M15 9h2M8 21h8"/>',
  speed: '<path d="M12 14l4-4M3.5 15a9 9 0 1117 0"/><circle cx="12" cy="14" r="1.5"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',
};
const SERVICES = [
  { ic: "rocket", ru: ["Лендинг", "Одна страница под рекламу или запуск: оффер, кнопка, заявки в Telegram."], ua: ["Лендинг", "Одна сторінка під рекламу чи запуск: офер, кнопка, заявки в Telegram."], tags: ["Анимации", "Заявки", "Адаптив"], tagsUa: ["Анімації", "Заявки", "Адаптив"] },
  { ic: "card", ru: ["Сайт-визитка", "Сайт для мастера, эксперта или бизнеса: услуги, цены, контакты, карта."], ua: ["Сайт-візитка", "Сайт для майстра, експерта чи бізнесу: послуги, ціни, контакти, мапа."], tags: ["Услуги", "Контакты", "SEO"], tagsUa: ["Послуги", "Контакти", "SEO"] },
  { ic: "menu", ru: ["Сайт кафе / заведения", "Меню с ценами и фото, акции, отзывы, адрес и время работы."], ua: ["Сайт кафе / закладу", "Меню з цінами та фото, акції, відгуки, адреса й час роботи."], tags: ["Меню", "Отзывы", "RU/UA"], tagsUa: ["Меню", "Відгуки", "RU/UA"] },
  { ic: "cart", ru: ["Каталог / магазин", "Товары с фильтрами, корзина и оформление заказа в мессенджер."], ua: ["Каталог / магазин", "Товари з фільтрами, кошик і оформлення замовлення в месенджер."], tags: ["Товары", "Корзина", "Заказы"], tagsUa: ["Товари", "Кошик", "Замовлення"] },
  { ic: "admin", ru: ["Админ-панель", "Меняйте цены, меню и тексты сами — без программиста и без кода."], ua: ["Адмін-панель", "Змінюйте ціни, меню й тексти самі — без програміста і без коду."], tags: ["Firebase", "Вход", "Правки"], tagsUa: ["Firebase", "Вхід", "Правки"] },
  { ic: "wrench", ru: ["Доработка / редизайн", "Освежу старый сайт, починю вёрстку на телефоне, добавлю разделы."], ua: ["Доробка / редизайн", "Освіжу старий сайт, полагоджу верстку на телефоні, додам розділи."], tags: ["Редизайн", "Фиксы", "Mobile"], tagsUa: ["Редизайн", "Фікси", "Mobile"] },
  { ic: "globe", ru: ["Домен и хостинг", "Подключу домен, SSL и бесплатный хостинг — сайт откроется по вашему адресу."], ua: ["Домен і хостинг", "Підключу домен, SSL і безкоштовний хостинг — сайт відкриється за вашою адресою."], tags: ["Domain", "SSL", "Hosting"], tagsUa: ["Domain", "SSL", "Hosting"] },
  { ic: "speed", ru: ["Скорость и SEO", "Ускорю загрузку, настрою превью для соцсетей и поисковиков."], ua: ["Швидкість і SEO", "Пришвидшу завантаження, налаштую прев'ю для соцмереж і пошуковиків."], tags: ["PageSpeed", "SEO", "OG"], tagsUa: ["PageSpeed", "SEO", "OG"] },
];

/* ---------------- этапы ---------------- */
const STEPS = [
  { ru: ["разговор", "15 минут разговора", "Созвон или переписка — и задача записана текстом: что за сайт, какие разделы, что должно получиться."],
    ua: ["розмова", "15 хвилин розмови", "Дзвінок або листування — і задача записана текстом: що за сайт, які розділи, що має вийти."] },
  { ru: ["макет", "Структура и дизайн", "Собираю структуру страниц и стиль: цвета, шрифты, настроение. Согласуем до того, как писать код."],
    ua: ["макет", "Структура і дизайн", "Збираю структуру сторінок і стиль: кольори, шрифти, настрій. Погоджуємо до того, як писати код."] },
  { ru: ["код", "Вёрстка", "Пишу сайт руками — быстрый, лёгкий и аккуратный и на телефоне, и на компьютере."],
    ua: ["код", "Верстка", "Пишу сайт руками — швидкий, легкий і акуратний і на телефоні, і на компʼютері."] },
  { ru: ["тест", "Тестовая ссылка", "Вы открываете сайт по ссылке, пишете правки — я вношу их и обновляю версию."],
    ua: ["тест", "Тестове посилання", "Ви відкриваєте сайт за посиланням, пишете правки — я вношу їх і оновлюю версію."] },
  { ru: ["запуск", "Запуск на домене", "Подключаю домен и SSL, настраиваю превью для соцсетей. Сайт открыт для всех."],
    ua: ["запуск", "Запуск на домені", "Підключаю домен і SSL, налаштовую прев'ю для соцмереж. Сайт відкритий для всіх."] },
  { ru: ["поддержка", "Поддержка", "После запуска остаюсь на связи: цены, фото, новые разделы — пишете, обновляю."],
    ua: ["підтримка", "Підтримка", "Після запуску залишаюся на звʼязку: ціни, фото, нові розділи — пишете, оновлюю."] },
];
const stepViz = (i, L) => {
  const ru = L === "ru";
  switch (i) {
    case 0: return `<div class="pv pv-card"><div class="pv-call"><img src="ava.svg" alt=""><div><b>${ru ? "Созвон · 15 минут" : "Дзвінок · 15 хвилин"}</b><small>${ru ? "идёт разговор" : "триває розмова"} · 00:14:52</small></div><div class="wave">${[10,18,26,14,22,8,20,12].map((h, k) => `<i style="height:${h}px;animation-delay:${k * .1}s"></i>`).join("")}</div></div>
      <div class="pv-list"><small>${ru ? "задача — записано текстом" : "задача — записано текстом"}</small><div><b>✓</b>${ru ? "Какие разделы нужны" : "Які розділи потрібні"}</div><div><b>✓</b>${ru ? "Стиль и примеры" : "Стиль і приклади"}</div><div><b>✓</b>${ru ? "Сроки и цена" : "Терміни й ціна"}</div></div></div>`;
    case 1: return `<div class="pv pv-card"><div class="pv-wire"><i class="big"></i><i></i><i></i><i></i><i></i></div><div class="sw"><i style="background:#03130a;border:1px solid #1f3328"></i><i style="background:#0d6b3a"></i><i style="background:#1fd06f"></i><i style="background:#3dff8f"></i><i style="background:#ecfff3"></i></div></div>`;
    case 2: return `<div class="pv pv-card pv-code"><span class="t">&lt;section</span> <span class="a">class</span>=<span class="s">"hero"</span><span class="t">&gt;</span><br>&nbsp;&nbsp;<span class="t">&lt;h1&gt;</span>${ru ? "Ваш бренд" : "Ваш бренд"}<span class="t">&lt;/h1&gt;</span><br>&nbsp;&nbsp;<span class="t">&lt;a</span> <span class="a">href</span>=<span class="s">"#order"</span><span class="t">&gt;</span>${ru ? "Заказать" : "Замовити"}<span class="t">&lt;/a&gt;</span><br><span class="t">&lt;/section&gt;</span><div class="pbar"><i></i></div></div>`;
    case 3: return `<div class="pv pv-card"><div class="pv-url"><b>●</b> test.yourbrand.com</div><div class="pv-wire"><i class="big" style="border-style:solid;background:rgba(61,255,143,.06)"></i><i></i><i></i></div><div class="toast">✓ ${ru ? "Правка #3 внесена · 4 мин" : "Правку #3 внесено · 4 хв"}</div></div>`;
    case 4: return `<div class="pv pv-card pv-dom"><div class="rocket">🚀</div><div class="big">yourbrand.com</div><span class="ok">✓ SSL</span><span class="ok">✓ ${ru ? "Домен" : "Домен"}</span><span class="ok">✓ ${ru ? "Онлайн" : "Онлайн"}</span></div>`;
    case 5: return `<div class="pv viz-chat" style="display:flex;flex-direction:column;gap:12px"><div class="bub in">${ru ? "Поменяйте цену капучино на 65 ₴ 🙏" : "Змініть ціну капучино на 65 ₴ 🙏"}<small>09:41</small></div><div class="bub out">${ru ? "Готово ✓ уже на сайте" : "Готово ✓ вже на сайті"}<small>09:45 ✓✓</small></div></div>`;
  }
};

/* ============================================================ */
let lang = "ru";
try { lang = localStorage.getItem("lang") || (/^(uk|ua)/i.test(navigator.language) ? "ua" : "ru"); } catch (e) {}
if (!T[lang]) lang = "ru";

function applyLang(l) {
  lang = l;
  try { localStorage.setItem("lang", l); } catch (e) {}
  const D = T[l];
  document.documentElement.lang = l === "ua" ? "uk" : "ru";
  document.title = D.title;
  $$("[data-i18n]").forEach((el) => { const v = D[el.dataset.i18n]; if (typeof v === "string") el.textContent = v; });
  $$(".lang button").forEach((b) => b.classList.toggle("on", b.dataset.lang === l));
  moveLangPill();
  renderServices(); renderChips(); renderWorkInfo(); renderStep(); setLockTime();
  typer.reset();
}
function moveLangPill() {
  const on = $(".lang button.on"), pill = $(".lang-pill");
  if (!on) return;
  pill.style.width = on.offsetWidth + "px";
  pill.style.transform = `translateX(${on.offsetLeft - 3}px)`;
}
$$(".lang button").forEach((b) => b.addEventListener("click", () => applyLang(b.dataset.lang)));

/* ---------------- loader ---------------- */
document.body.classList.add("loading");
(function loader() {
  const n = $("#ldn"), bar = $("#ldb"), t0 = performance.now(), dur = reduce ? 200 : 1300;
  let loaded = false;
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => (loaded = true));
  (function tick(t) {
    let p = Math.min(1, (t - t0) / dur);
    if (!loaded && p > .9) p = .9 + Math.min(.08, (t - t0 - dur * .9) / 20000);
    if (t - t0 > 2500) loaded = true;
    const v = Math.round(p * 100);
    n.textContent = v; bar.style.width = v + "%";
    if (p < 1) return requestAnimationFrame(tick);
    setTimeout(() => { $("#loader").classList.add("done"); document.body.classList.remove("loading"); revealNow(); }, 150);
  })(t0);
})();

/* ---------------- фон: живые контурные линии ---------------- */
(function background() {
  const cv = $("#bg"), ctx = cv.getContext("2d");
  let W, H, dpr, cell, cols, rows, field;
  const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
  const hash = (x, y, z) => {
    let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(z, 1274126177);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
  };
  const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10);
  const lerp = (a, b, t) => a + (b - a) * t;
  function noise(x, y, z) {
    const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z);
    const u = fade(x - X), v = fade(y - Y), w = fade(z - Z);
    return lerp(
      lerp(lerp(hash(X, Y, Z), hash(X + 1, Y, Z), u), lerp(hash(X, Y + 1, Z), hash(X + 1, Y + 1, Z), u), v),
      lerp(lerp(hash(X, Y, Z + 1), hash(X + 1, Y, Z + 1), u), lerp(hash(X, Y + 1, Z + 1), hash(X + 1, Y + 1, Z + 1), u), v), w);
  }
  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cell = W < 700 ? 20 : 16;
    cols = Math.ceil(W / cell) + 1; rows = Math.ceil(H / cell) + 1;
    field = new Float32Array(cols * rows);
  }
  const LEVELS = [.3, .38, .46, .54, .62, .7];
  let t = 0, last = 0, scrollOff = 0;
  function draw(now) {
    if (!reduce) requestAnimationFrame(draw);
    if (document.hidden || now - last < 33) return;
    last = now; t += .0035;
    mouse.x += (mouse.tx - mouse.x) * .08; mouse.y += (mouse.ty - mouse.y) * .08;
    const sc = .0042, so = scrollOff * .0006;
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const x = i * cell * sc, y = j * cell * sc + so;
      field[j * cols + i] = noise(x, y, t) * .68 + noise(x * 2.1 + 9, y * 2.1, t * 1.4) * .32;
    }
    ctx.clearRect(0, 0, W, H);
    const g = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 420);
    g.addColorStop(0, "rgba(120,255,175,.55)");
    g.addColorStop(1, "rgba(61,255,143,.085)");
    ctx.strokeStyle = g; ctx.lineWidth = 1;
    for (const L of LEVELS) {
      ctx.beginPath();
      for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) {
        const a = field[j * cols + i], b = field[j * cols + i + 1], c = field[(j + 1) * cols + i + 1], d = field[(j + 1) * cols + i];
        const k = (a > L) | ((b > L) << 1) | ((c > L) << 2) | ((d > L) << 3);
        if (k === 0 || k === 15) continue;
        const x = i * cell, y = j * cell;
        const top = [x + cell * (L - a) / (b - a), y], right = [x + cell, y + cell * (L - b) / (c - b)];
        const bot = [x + cell * (L - d) / (c - d), y + cell], left = [x, y + cell * (L - a) / (d - a)];
        const seg = (p, q) => { ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); };
        switch (k) {
          case 1: case 14: seg(left, top); break;
          case 2: case 13: seg(top, right); break;
          case 3: case 12: seg(left, right); break;
          case 4: case 11: seg(right, bot); break;
          case 5: seg(left, top); seg(right, bot); break;
          case 6: case 9: seg(top, bot); break;
          case 7: case 8: seg(left, bot); break;
          case 10: seg(top, right); seg(left, bot); break;
        }
      }
      ctx.stroke();
    }
  }
  resize();
  addEventListener("resize", resize);
  addEventListener("scroll", () => (scrollOff = scrollY), { passive: true });
  addEventListener("pointermove", (e) => { mouse.tx = e.clientX; mouse.ty = e.clientY; if (mouse.x < -999) { mouse.x = e.clientX; mouse.y = e.clientY; } });
  requestAnimationFrame(draw);
  if (reduce) draw(100);
})();

/* ---------------- печатающийся заголовок ---------------- */
const typer = (function () {
  const el = $("#typed");
  let wi = 0, ci = 0, del = false, timer;
  function step() {
    const words = T[lang].typed, w = words[wi % words.length];
    if (!del) { ci++; if (ci >= w.length) { del = true; el.textContent = w; return (timer = setTimeout(step, 2200)); } }
    else { ci--; if (ci <= 0) { del = false; wi++; ci = 0; } }
    el.textContent = w.slice(0, Math.max(ci, 0)) || "​";
    timer = setTimeout(step, del ? 45 : 95);
  }
  return {
    reset() { clearTimeout(timer); wi = 0; const w = T[lang].typed[0]; ci = w.length; del = true; el.textContent = w; if (!reduce) timer = setTimeout(step, 2400); },
  };
})();

/* ---------------- код в иллюстрации ---------------- */
(function codeTyper() {
  const el = $("#codeTyped");
  const src = [
    ['<span class="t">&lt;section</span> <span class="a">class</span>=<span class="s">"hero"</span><span class="t">&gt;</span>', 18],
    ['  <span class="t">&lt;h1&gt;</span>Ваш сайт<span class="t">&lt;/h1&gt;</span>', 19],
    ['  <span class="t">&lt;a</span> <span class="a">href</span>=<span class="s">"#order"</span><span class="t">&gt;</span>', 18],
    ['    Оставить заявку', 19],
    ['  <span class="t">&lt;/a&gt;</span>', 6],
    ['<span class="t">&lt;/section&gt;</span>', 10],
    ['<span class="c">// deploy ✓ 0.8s</span>', 16],
  ];
  // печатаем построчно (html-теги вставляются целиком)
  let line = 0;
  function next() {
    if (line >= src.length) { setTimeout(() => { el.innerHTML = ""; line = 0; next(); }, 3500); return; }
    el.innerHTML += (line ? "\n" : "") + src[line][0];
    line++;
    setTimeout(next, reduce ? 0 : 380 + src[line - 1][1] * 18);
  }
  next();
})();

/* ---------------- параллакс сцены ---------------- */
(function parallax() {
  const scene = $("#scene"); if (!scene || reduce) return;
  const items = $$("[data-depth]", scene);
  addEventListener("pointermove", (e) => {
    const r = scene.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) / innerWidth, dy = (e.clientY - (r.top + r.height / 2)) / innerHeight;
    items.forEach((it) => { const d = +it.dataset.depth; it.style.transform = `translate(${dx * d * 22}px, ${dy * d * 22}px)`; });
  });
})();

/* ---------------- бегущая строка ---------------- */
(function marquee() {
  const a = ["HTML", "CSS", "JAVASCRIPT", "REACT", "NODE.JS", "FIREBASE", "GITHUB PAGES"];
  const b = ["ЛЕНДИНГИ", "САЙТЫ", "МАГАЗИНЫ", "АДМИНКИ", "SEO", "АДАПТИВ", "ДОМЕНЫ"];
  const build = (arr) => { const s = arr.map((w, i) => `<span class="${i % 2 ? "" : "o"}">${w}</span><span class="star">✦</span>`).join(""); return s + s; };
  $("#mq1").innerHTML = build(a) ;
  $("#mq2").innerHTML = build(b);
})();

/* ---------------- heatmap ---------------- */
(function heat() {
  let s = 7; const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  let html = "";
  for (let i = 0; i < 22 * 7; i++) {
    const col = Math.floor(i / 7), r = rnd() + col / 60;
    const l = r > 1.05 ? 4 : r > .85 ? 3 : r > .62 ? 2 : r > .4 ? 1 : 0;
    html += `<i class="${l ? "l" + l : ""}"></i>`;
  }
  $("#heat").innerHTML = html;
})();

/* ---------------- часы на «локскрине» ---------------- */
function setLockTime() {
  const d = new Date(), D = T[lang];
  $("#lockTime").textContent = String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  $("#lockDate").textContent = `${D.days[d.getDay()]}, ${d.getDate()} ${D.months[d.getMonth()]}`;
}
setInterval(setLockTime, 20000);

/* ---------------- карусель работ ---------------- */
let wi = 0;
const stage = $("#carStage");
const cards = WORKS.map((w, i) => {
  const c = document.createElement("div");
  c.className = "wcard";
  c.innerHTML = `<div class="wbar"><i></i><i></i><i></i><span>${w.host}</span></div><div class="wview"><div class="ph"><b>${w.title}</b></div></div>`;
  c.addEventListener("click", () => { if (i !== wi) go(i); });
  stage.appendChild(c);
  return c;
});
$("#dots").innerHTML = WORKS.map((_, i) => `<button aria-label="${i + 1}"></button>`).join("");
$$("#dots button").forEach((b, i) => b.addEventListener("click", () => go(i)));

function fitFrames() {
  cards.forEach((c) => { const f = $("iframe", c); if (f) f.style.transform = `scale(${c.clientWidth / 1280})`; });
}
function ensureFrame(i) {
  const c = cards[i], v = $(".wview", c);
  if ($("iframe", v)) return;
  const f = document.createElement("iframe");
  f.src = WORKS[i].url; f.loading = "lazy"; f.tabIndex = -1; f.title = WORKS[i].title;
  f.setAttribute("sandbox", "allow-scripts allow-same-origin");
  f.style.transform = `scale(${c.clientWidth / 1280})`;
  v.appendChild(f);
}
function layout() {
  const n = WORKS.length;
  cards.forEach((c, i) => {
    let o = i - wi;
    if (o > n / 2) o -= n; if (o < -n / 2) o += n;
    const a = Math.abs(o);
    c.style.transform = `translateX(${o * 64}%) translateZ(${-a * 160}px) rotateY(${-o * 14}deg) scale(${1 - a * .08})`;
    c.style.opacity = a > 1.5 ? 0 : a ? .45 : 1;
    c.style.zIndex = 10 - a;
    c.style.pointerEvents = a > 1.5 ? "none" : "auto";
    c.style.filter = a ? "saturate(.6) brightness(.7)" : "none";
    c.classList.toggle("act", a === 0);
    if (a <= 1 && framesOn) ensureFrame(i);
  });
  $$("#dots button").forEach((b, i) => b.classList.toggle("on", i === wi));
  renderWorkInfo();
}
function renderWorkInfo() {
  const w = WORKS[wi];
  $("#wType").textContent = `${w.type[lang]} · ${wi + 1}/${WORKS.length}`;
  $("#wTitle").textContent = w.title;
  $("#wDesc").textContent = w.desc[lang];
  $("#wLink").href = w.url;
}
function go(i) { wi = (i + WORKS.length) % WORKS.length; layout(); }
$("#prev").addEventListener("click", () => go(wi - 1));
$("#next").addEventListener("click", () => go(wi + 1));
(function swipe() {
  const car = $("#car"); let x0 = null;
  car.addEventListener("pointerdown", (e) => (x0 = e.clientX));
  addEventListener("pointerup", (e) => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 50) go(wi + (dx < 0 ? 1 : -1)); });
})();
addEventListener("resize", fitFrames);
// живые превью грузим, только когда до «Работ» осталось недалеко
let framesOn = false;
new IntersectionObserver((es, ob) => { if (es[0].isIntersecting) { framesOn = true; ob.disconnect(); layout(); } }, { rootMargin: "800px 0px" }).observe($("#car"));
layout();

/* ---------------- услуги ---------------- */
function renderServices() {
  const D = T[lang];
  $("#srv").innerHTML = SERVICES.map((s) => {
    const [h, p] = s[lang], tags = lang === "ua" ? s.tagsUa : s.tags;
    const msg = (lang === "ua" ? "Привіт! Цікавить: " : "Привет! Интересует: ") + h + ". ";
    return `<article class="scard rv in"><div class="s-ic"><svg viewBox="0 0 24 24">${ICONS[s.ic]}</svg></div><h3>${h}</h3><p>${p}</p>
      <div class="stags">${tags.map((t) => `<span>${t}</span>`).join("")}</div>
      <div class="s-foot"><small>${D.price}</small><a href="${tgLink(msg)}" target="_blank" rel="noopener">${D.discuss}</a></div></article>`;
  }).join("");
}

/* ---------------- подход (слайдер) ---------------- */
const range = $("#procRange");
$("#procTicks").innerHTML = STEPS.map((_, i) => `<button data-i="${i + 1}">0${i + 1}</button>`).join("");
$$("#procTicks button").forEach((b) => b.addEventListener("click", () => { range.value = b.dataset.i; renderStep(); }));
let lastStep = -1;
function renderStep() {
  const i = +range.value - 1, S = STEPS[i][lang];
  range.style.setProperty("--p", (i / (STEPS.length - 1)) * 100 + "%");
  $("#procNum").textContent = `0${i + 1} / 0${STEPS.length} · ${S[0]}`;
  $("#procH").textContent = S[1];
  $("#procP").textContent = S[2];
  $("#procViz").innerHTML = stepViz(i, lang);
  $$("#procTicks button").forEach((b, k) => b.classList.toggle("on", k === i));
  lastStep = i;
}
range.addEventListener("input", renderStep);

/* ---------------- связь ---------------- */
function renderChips() {
  $("#ctChips").innerHTML = T[lang].chips.map(([label, msg, ic, main]) =>
    `<a class="${main ? "main" : ""}" href="${tgLink(msg)}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24">${ICONS[ic]}</svg>${label}</a>`).join("");
}

/* ---------------- reveal ---------------- */
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .14, rootMargin: "0px 0px -40px 0px" });
function revealNow() { $$(".rv:not(.in)").forEach((el) => io.observe(el)); }

/* ---------------- док + прогресс + шапка ---------------- */
(function nav() {
  const links = $$(".dock a[data-sec]");
  const secs = links.map((a) => document.getElementById(a.dataset.sec));
  const top = $(".top"), prog = $("#progress");
  function onScroll() {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    prog.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    top.classList.toggle("scrolled", y > 20);
    let cur = 0;
    secs.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .45) cur = i; });
    if (y + innerHeight >= document.documentElement.scrollHeight - 4) cur = secs.length - 1;
    links.forEach((a, i) => a.classList.toggle("on", i === cur));
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();

/* ---------------- подсветка карточек и курсора ---------------- */
document.addEventListener("pointermove", (e) => {
  const g = $("#curGlow"); g.style.opacity = 1; g.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  const c = e.target.closest && e.target.closest(".card");
  if (c) { const r = c.getBoundingClientRect(); c.style.setProperty("--mx", e.clientX - r.left + "px"); c.style.setProperty("--my", e.clientY - r.top + "px"); }
});

$("#yr").textContent = new Date().getFullYear();
applyLang(lang);
addEventListener("resize", moveLangPill);
document.fonts && document.fonts.ready.then(moveLangPill);
