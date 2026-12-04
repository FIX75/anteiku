(() => {
  "use strict";

  const STORAGE_KEY = "anteiku-lang";

  /* ---------------------------------------------------------
     1. СЛОВАРЬ ТЕКСТОВ СТРАНИЦЫ
     Слева: русский текст ТОЧНО как в index.html.
     Справа: английский перевод.
     --------------------------------------------------------- */
  const dict = {
    /* Заголовок и описание страницы */
    "ANTEIKU — японский ресторан премиального уровня": "ANTEIKU — premium Japanese restaurant",
    "ANTEIKU — демонстрационный сайт японского ресторана: сезонная кухня, суши, горячие блюда и онлайн-бронирование стола.":
      "ANTEIKU is a demo website of a Japanese restaurant: seasonal cuisine, sushi, hot dishes and online table booking.",

    /* Навигация */
    "Перейти к содержимому": "Skip to content",
    "ANTEIKU — на главную": "ANTEIKU — home",
    "ANTEIKU — наверх": "ANTEIKU — to the top",
    "Основная навигация": "Main navigation",
    "Открыть меню": "Open menu",
    "Концепция": "Concept",
    "Блюда": "Dishes",
    "Галерея": "Gallery",
    "Преимущества": "Advantages",
    "Контакты": "Contacts",
    "Забронировать": "Book a table",

    /* Главный экран */
    "Подача японских блюд на тёмном столе": "Japanese dishes served on a dark table",
    "Японская кухня · 安定郷": "Japanese cuisine · 安定郷",
    "Тишина, сезонные продукты и точность в каждой детали. Ужин, который хочется растянуть.":
      "Quiet, seasonal ingredients and precision in every detail. A dinner you will want to make last.",
    "Забронировать стол": "Book a table",
    "Смотреть блюда": "View dishes",
    "Прокрутить к следующему разделу": "Scroll to the next section",

    /* Концепция */
    "О концепции": "About the concept",
    "Минимум лишнего. Максимум вкуса.": "Nothing extra. Maximum flavour.",
    "ANTEIKU вдохновлён японским принципом «ма» — ценностью пространства и паузы. Мы убираем всё, что отвлекает, и оставляем главное: продукт, технику и атмосферу.":
      "ANTEIKU is inspired by the Japanese principle of “ma”, the value of space and pause. We remove everything that distracts and keep what matters: the ingredient, the technique and the atmosphere.",
    "Меню строится вокруг сезона. Рыба, овощи и специи меняются вместе с природой, поэтому каждый визит немного отличается от предыдущего.":
      "The menu is built around the season. Fish, vegetables and spices change with nature, so every visit is a little different from the last.",
    "Сезонное меню": "Seasonal menu",
    "обновляется вместе с продуктами": "changes with the ingredients",
    "Открытая кухня": "Open kitchen",
    "можно наблюдать за работой повара": "watch the chef at work",
    "Камерный зал": "Intimate dining room",
    "спокойная атмосфера без суеты": "a calm atmosphere without the rush",
    "Интерьер ресторана в тёмных тонах с тёплым светом": "Restaurant interior in dark tones with warm light",

    /* Блюда */
    "Меню": "Menu",
    "Популярные блюда": "Popular dishes",
    "Выберите категорию или сразу добавьте понравившееся блюдо в заявку на бронирование.":
      "Choose a category or add a dish you like straight to your booking request.",
    "Фильтр блюд по категориям": "Filter dishes by category",
    "Все": "All",
    "Суши и сашими": "Sushi & sashimi",
    "Горячее": "Hot dishes",
    "Десерты": "Desserts",
    "Суши": "Sushi",
    "Сашими": "Sashimi",
    "Десерт": "Dessert",
    "Добавить в бронь": "Add to booking",

    "Нигири-сет шефа": "Chef’s nigiri set",
    "Подборка нигири из свежей рыбы и морепродуктов дня. Состав зависит от поставки.":
      "A selection of nigiri made from the day’s fresh fish and seafood. The set depends on the delivery.",
    "Ассорти нигири на тёмной керамической тарелке": "Assorted nigiri on a dark ceramic plate",

    "Сашими сезона": "Seasonal sashimi",
    "Тонкие ломтики рыбы с дайконом, васаби и соевым соусом. Чистый вкус без маскировки.":
      "Thin slices of fish with daikon, wasabi and soy sauce. A clean flavour with nothing to mask it.",
    "Сашими из сезонной рыбы с редькой дайкон": "Seasonal fish sashimi with daikon radish",

    "Темпура из креветок": "Shrimp tempura",
    "Лёгкое хрустящее кляр-тесто, сочные креветки и соус для макания.":
      "Light, crisp batter, juicy shrimp and a dipping sauce.",
    "Хрустящая темпура из креветок": "Crispy shrimp tempura",

    "Рыба в мисо-глазури": "Miso-glazed fish",
    "Маринад из мисо, мирина и саке даёт мягкую сладость и глубокий аромат.":
      "A marinade of miso, mirin and sake gives gentle sweetness and a deep aroma.",
    "Запечённая рыба в мисо-глазури": "Baked fish in miso glaze",

    "Моти": "Mochi",
    "Нежное рисовое тесто с сезонной начинкой. Подаётся охлаждённым.":
      "Delicate rice dough with a seasonal filling. Served chilled.",
    "Моти с начинкой на тёмной тарелке": "Filled mochi on a dark plate",

    "Десерт с матча": "Matcha dessert",
    "Мягкая текстура и тонкая горчинка зелёного чая — спокойное завершение ужина.":
      "Soft texture and the subtle bitterness of green tea — a calm end to the evening.",
    "Десерт с чаем матча": "Dessert with matcha tea",

    /* Галерея (подписи к фото; aria-label кнопок создаются ниже автоматически) */
    "Атмосфера и подача": "Atmosphere and presentation",
    "Нажмите на фото, чтобы увеличить. Листать можно стрелками на клавиатуре.":
      "Click a photo to enlarge it. Use the arrow keys to browse.",
    "Просмотр фотографии": "Photo viewer",
    "Закрыть": "Close",
    "Предыдущее фото": "Previous photo",
    "Следующее фото": "Next photo",

    /* Преимущества */
    "Почему выбирают ANTEIKU": "Why choose ANTEIKU",
    "Сезонные продукты": "Seasonal ingredients",
    "Меню следует за временем года, а не за привычкой.": "The menu follows the seasons, not habit.",
    "Неспешный ритм": "An unhurried pace",
    "Подача выстроена так, чтобы вы не торопились.": "Service is paced so that you never feel rushed.",
    "Спокойная атмосфера": "Calm atmosphere",
    "Приглушённый свет, тишина и камерный зал.": "Soft lighting, quiet and an intimate dining room.",
    "Удобное бронирование": "Easy booking",
    "Оставьте заявку онлайн, и мы подтвердим её отдельно.": "Send a request online and we will confirm it separately.",

    /* Бронирование */
    "Бронирование": "Booking",
    "Заполните форму, и мы свяжемся с вами для подтверждения. Если вы выбрали блюда в меню, они появятся в поле пожеланий.":
      "Fill in the form and we will contact you to confirm. If you picked dishes from the menu, they will appear in the comments field.",
    "Это демонстрационная форма: данные никуда не отправляются.":
      "This is a demo form: your data is not sent anywhere.",
    "Имя": "Name",
    "Как к вам обращаться": "How should we address you",
    "Телефон": "Phone",
    "Дата": "Date",
    "Время": "Time",
    "Выберите": "Select",
    "Количество гостей": "Number of guests",
    "Уменьшить количество гостей": "Decrease number of guests",
    "Увеличить количество гостей": "Increase number of guests",
    "Пожелания": "Comments",
    "(необязательно)": "(optional)",
    "Аллергии, повод, выбранные блюда": "Allergies, occasion, chosen dishes",
    "Согласен(на) на обработку введённых данных для обработки заявки":
      "I agree to the processing of the entered data in order to handle my request",
    "Отправить заявку": "Send request",
    "Заявка принята": "Request received",
    "Это демо-версия: подтверждения от ресторана не будет.":
      "This is a demo: there will be no confirmation from the restaurant.",
    "Новая заявка": "New request",

    /* Контакты */
    "Как нас найти": "How to find us",
    "Реальные данные будут добавлены после запуска проекта.":
      "Real details will be added after the project launches.",
    "Адрес": "Address",
    "Будет указан после запуска": "To be announced after launch",
    "Часы работы": "Opening hours",
    "Будут указаны после запуска": "To be announced after launch",
    "Связь": "Contact",
    "Телефон и e-mail будут указаны после запуска": "Phone and e-mail to be announced after launch",
    "Перейти к бронированию": "Go to booking",
        /* ===== Новые страницы ===== */
    "Всё меню": "Full menu",
    "О ресторане": "About us",
    "Смотреть меню": "View the menu",

    /* Страница меню */
    "Меню — ANTEIKU": "Menu — ANTEIKU",
    "Меню японского ресторана ANTEIKU: суши, сашими, горячие блюда и десерты. Цены в демо-версии указаны условно.":
      "ANTEIKU Japanese restaurant menu: sushi, sashimi, hot dishes and desserts. Prices in this demo are placeholders.",
    "Меню ANTEIKU": "ANTEIKU menu",
    "Сезонные блюда японской кухни. Состав может меняться в зависимости от поставки.":
      "Seasonal Japanese dishes. The ingredients may change depending on the delivery.",
    "Цены в демо-версии указаны условно: 1500 ₽ за позицию.":
      "Prices in this demo are placeholders: 1500 ₽ per item.",
    "Хосомаки с огурцом": "Cucumber hosomaki",
    "Тонкий ролл с огурцом и кунжутом. Лёгкий и свежий вкус.":
      "A thin roll with cucumber and sesame. Light and fresh.",
    "Удон с овощами": "Udon with vegetables",
    "Пшеничная лапша в лёгком бульоне с сезонными овощами.":
      "Wheat noodles in a light broth with seasonal vegetables.",
    "Данго": "Dango",
    "Рисовые шарики на шпажке с мягкой сладкой глазурью.":
      "Rice dumplings on a skewer with a soft sweet glaze.",

    /* Страница «О ресторане» */
    "О ресторане — ANTEIKU": "About — ANTEIKU",
    "О ресторане ANTEIKU: философия, принципы и то, как проходит вечер в демонстрационном японском ресторане.":
      "About ANTEIKU: the philosophy, the principles and how an evening goes at this demo Japanese restaurant.",
    "Знакомство": "Introduction",
    "О ресторане ANTEIKU": "About ANTEIKU",
    "ANTEIKU — демонстрационный проект японского ресторана. Здесь показано, как может выглядеть кухня, построенная на сезонности и спокойствии.":
      "ANTEIKU is a demo project of a Japanese restaurant. It shows how a kitchen built on seasonality and calm could look.",
    "Философия": "Philosophy",
    "Пространство, в котором не спешат": "A space where nobody hurries",
    "В основе концепции лежит идея паузы. Мы хотим, чтобы вечер в ресторане был спокойным: без лишних деталей, суеты и спешки.":
      "The concept is built on the idea of a pause. We want an evening at the restaurant to be calm: no unnecessary details, fuss or rush.",
    "Кухня опирается на сезонные продукты и простые техники. Вместо сложных сочетаний — чистый вкус, аккуратная подача и внимание к температуре и текстуре.":
      "The kitchen relies on seasonal ingredients and simple techniques. Instead of complex combinations: clean flavour, careful presentation and attention to temperature and texture.",
    "Принципы": "Principles",
    "Наши принципы": "Our principles",
    "Сезонность": "Seasonality",
    "Выбираем продукты по времени года и меняем меню вместе с ним.":
      "We choose ingredients by the time of year and change the menu with it.",
    "Простота": "Simplicity",
    "Не перегружаем блюда: каждый ингредиент должен быть на своём месте.":
      "We do not overload dishes: every ingredient must have its place.",
    "Точность": "Precision",
    "Температура, нарезка и подача продуманы до мелочей.":
      "Temperature, cutting and presentation are thought through to the smallest detail.",
    "Покой": "Calm",
    "Негромкая атмосфера и достаточно места, чтобы поговорить.":
      "A quiet atmosphere and enough space to talk.",
    "Ужин": "Dinner",
    "Как проходит вечер": "How the evening goes",
    "Встреча": "Welcome",
    "Вас проводят к столу и предлагают чай.": "You are shown to your table and offered tea.",
    "Завершение": "Finale",
    "Блюда подаются постепенно, в удобном для вас темпе.":
      "Dishes are served gradually, at a pace that suits you.",
    "Десерт и чай — спокойный финал вечера.": "Dessert and tea: a calm end to the evening.",
    "Готовы выбрать блюда?": "Ready to choose your dishes?",

    /* Подвал */
    "Навигация в подвале": "Footer navigation",
    "Наверх ↑": "Back to top ↑",
    "ANTEIKU. Демонстрационный сайт.": "ANTEIKU. Demo website."
  };

  /* Подписи к фото галереи: и alt, и aria-label кнопки ("Открыть фото: ...") */
  [
    ["Блюдо на тёмной посуде", "Dish on dark tableware"],
    ["Работа повара у стойки", "Chef working at the counter"],
    ["Сервировка стола", "Table setting"],
    ["Свежие ингредиенты", "Fresh ingredients"],
    ["Чайная церемония", "Tea ceremony"],
    ["Интерьер зала", "Dining room interior"]
  ].forEach(([ru, en]) => {
    dict[ru] = en;
    dict["Открыть фото: " + ru] = "Open photo: " + en;
  });

  /* ---------------------------------------------------------
     2. СООБЩЕНИЯ, КОТОРЫЕ СОЗДАЁТ script.js
     --------------------------------------------------------- */
  const messages = {
    ru: {
      menuOpen: "Открыть меню",
      menuClose: "Закрыть меню",
            picked: (n) => `Выбрано блюд: ${n}`,
      shown: (n) => `Показано блюд: ${n}`,
      wantTry: "Хочу попробовать: ",
      nameEmpty: "Укажите имя",
      nameBad: "Имя: от 2 букв, без цифр и лишних символов",
      phoneEmpty: "Укажите номер телефона",
      phoneBad: "Номер должен содержать от 10 до 15 цифр",
      dateEmpty: "Выберите дату",
      datePast: "Дата не может быть в прошлом",
      dateFar: "Бронирование доступно не более чем на год вперёд",
      timeEmpty: "Выберите время",
      timePast: "Это время уже прошло",
      guestsEmpty: "Укажите число гостей",
      guestsRange: "От 1 до 12 гостей",
      consent: "Необходимо ваше согласие",
      dateLocale: "ru-RU",
      success: (name, date, time, guests) =>
        `${name}, ваша заявка на ${date} в ${time} (гостей: ${guests}) сохранена.`
    },
    en: {
      menuOpen: "Open menu",
      menuClose: "Close menu",
            picked: (n) => `Dishes selected: ${n}`,
      shown: (n) => `Dishes shown: ${n}`,
      wantTry: "I would like to try: ",
      nameEmpty: "Enter your name",
      nameBad: "Name: at least 2 letters, no digits or special characters",
      phoneEmpty: "Enter your phone number",
      phoneBad: "The number must contain 10 to 15 digits",
      dateEmpty: "Choose a date",
      datePast: "The date cannot be in the past",
      dateFar: "Booking is available up to one year ahead",
      timeEmpty: "Choose a time",
      timePast: "This time has already passed",
      guestsEmpty: "Enter the number of guests",
      guestsRange: "From 1 to 12 guests",
      consent: "Your consent is required",
      dateLocale: "en-GB",
      success: (name, date, time, guests) =>
        `${name}, your request for ${date} at ${time} (guests: ${guests}) has been saved.`
    }
  };

  /* ---------------------------------------------------------
     3. МЕХАНИКА ПЕРЕКЛЮЧЕНИЯ (обычно её трогать не нужно)
     --------------------------------------------------------- */
  const norm = (s) => s.replace(/\s+/g, " ").trim();
  const listeners = [];
  const textEntries = [];
  const attrEntries = [];
  let lang = "ru";

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "ru") lang = saved;
  } catch (e) { /* хранилище недоступно — не страшно */ }

  const metaDesc = document.querySelector('meta[name="description"]');
  const titleRu = document.title;
  const metaRu = metaDesc ? metaDesc.getAttribute("content") : "";

  function collect() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const parent = node.parentElement;
      if (!parent || parent.tagName === "SCRIPT" || parent.tagName === "STYLE") continue;
      const key = norm(node.nodeValue);
      if (key && dict[key]) {
        const lead = node.nodeValue.match(/^\s*/)[0];
        const tail = node.nodeValue.match(/\s*$/)[0];
        textEntries.push({ node, ru: node.nodeValue, en: lead + dict[key] + tail });
      }
    }

    document.querySelectorAll("[alt],[placeholder],[aria-label],[title]").forEach((el) => {
      ["alt", "placeholder", "aria-label", "title"].forEach((attr) => {
        const value = el.getAttribute(attr);
        if (value && dict[norm(value)]) {
          attrEntries.push({ el, attr, ru: value, en: dict[norm(value)] });
        }
      });
    });
  }

  function setLanguage(next, save) {
    lang = next;
    document.documentElement.lang = next;

    textEntries.forEach((e) => { e.node.nodeValue = next === "en" ? e.en : e.ru; });
    attrEntries.forEach((e) => e.el.setAttribute(e.attr, next === "en" ? e.en : e.ru));

    document.title = next === "en" ? (dict[norm(titleRu)] || titleRu) : titleRu;
    if (metaDesc) metaDesc.setAttribute("content", next === "en" ? (dict[norm(metaRu)] || metaRu) : metaRu);

    const btn = document.getElementById("lang-toggle");
    if (btn) {
      btn.textContent = next === "en" ? "RU" : "EN";
      btn.setAttribute("lang", next === "en" ? "ru" : "en");
      btn.setAttribute("aria-label", next === "en" ? "Переключить на русский язык" : "Switch to English");
    }

    if (save) {
      try { localStorage.setItem(STORAGE_KEY, next); } catch (e) { /* ignore */ }
    }
    listeners.forEach((fn) => fn(next));
  }

  window.I18N = {
    /* сообщение по ключу на текущем языке */
    t(key, ...args) {
      const m = messages[lang][key];
      return typeof m === "function" ? m(...args) : m;
    },
    /* перевод русского текста из словаря (например, названия блюда) */
    tr(text) {
      return lang === "en" ? (dict[norm(text)] || text) : text;
    },
    getLang: () => lang,
    onChange: (fn) => listeners.push(fn)
  };

  collect();
  setLanguage(lang, false);

  const toggle = document.getElementById("lang-toggle");
  if (toggle) toggle.addEventListener("click", () => setLanguage(lang === "ru" ? "en" : "ru", true));
})();
