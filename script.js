(() => {
  'use strict';

  const { t, tr, onChange } = window.I18N || { t: (k) => k, tr: (s) => s, onChange: () => {} };

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  const refreshers = [];            // что обновлять при смене языка
  const STORE_KEY = 'anteiku-dishes';

  function readDishes() {
    try { return JSON.parse(sessionStorage.getItem(STORE_KEY)) || []; } catch (e) { return []; }
  }
  function saveDishes(list) {
    try { sessionStorage.setItem(STORE_KEY, JSON.stringify(list)); } catch (e) { /* ignore */ }
  }

  /* ---------- Если картинка не загрузилась, показываем градиент ---------- */
  $$('img').forEach((img) => {
    const markMissing = () => img.classList.add('img-missing');
    img.addEventListener('error', markMissing);
    if (img.complete && img.naturalWidth === 0) markMissing();
  });

  /* ---------- Год в подвале ---------- */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Шапка: фон при прокрутке ---------- */
  const header = $('.site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Мобильное меню ---------- */
  const burger = $('#burger');
  const nav = $('#site-nav');

  if (burger && nav) {
    const setMenu = (open) => {
      nav.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', t(open ? 'menuClose' : 'menuOpen'));
      document.body.classList.toggle('no-scroll', open);
    };

    burger.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
    $$('a', nav).forEach((link) => link.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setMenu(false);
        burger.focus();
      }
    });
    window.matchMedia('(min-width: 1100px)').addEventListener('change', (e) => {
      if (e.matches) setMenu(false);
    });
    refreshers.push(() => setMenu(nav.classList.contains('is-open')));
  }

  /* ---------- Активный пункт меню ---------- */
  const navLinks = $$('.site-nav li a');
  const currentPage = location.pathname.split('/').pop().replace(/\.html$/, '') || 'index';

  // Ссылки на отдельные страницы (menu.html, about.html)
  navLinks.forEach((link) => {
    const href = link.getAttribute('href') || '';
    if (href.includes('#')) return;
    if (href.replace(/\.html$/, '') === currentPage) {
      link.classList.add('is-active');
      link.setAttribute('aria-current', 'page');
    }
  });

  // Ссылки на разделы главной страницы (#concept, #gallery ...)
  const hashLinks = navLinks.filter((link) => (link.getAttribute('href') || '').startsWith('#'));
  const spySections = hashLinks.map((link) => $(link.getAttribute('href'))).filter(Boolean);

  if (spySections.length && 'IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        hashLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    spySections.forEach((section) => spy.observe(section));
  }

  /* ---------- Плавное появление блоков ---------- */
  const revealItems = $$('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  /* ---------- Фильтр блюд (главная страница) ---------- */
  const filterButtons = $$('.filter');
  const dishCards = $$('.dish');
  const filterStatus = $('#filter-status');

  if (filterButtons.length && filterStatus) {
    filterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const category = button.dataset.filter;

        filterButtons.forEach((b) => {
          const active = b === button;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });

        let shown = 0;
        dishCards.forEach((dish) => {
          const match = category === 'all' || dish.dataset.category === category;
          dish.hidden = !match;
          dish.classList.remove('is-filtered-in');
          if (match) {
            shown += 1;
            dish.classList.add('is-visible');
            void dish.offsetWidth;
            dish.classList.add('is-filtered-in');
          }
        });

        filterStatus.textContent = t('shown', shown);
      });
    });
    refreshers.push(() => { filterStatus.textContent = ''; });
  }

  /* ---------- Галерея: окно просмотра (главная страница) ---------- */
  const galleryItems = $$('.gallery__item');
  const lightbox = $('#lightbox');

  if (lightbox && galleryItems.length) {
    const lbImg = $('#lb-img');
    const lbCaption = $('#lb-caption');
    let currentIndex = 0;

    const showPhoto = (index) => {
      currentIndex = (index + galleryItems.length) % galleryItems.length;
      const img = $('img', galleryItems[currentIndex]);
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt;
      lbCaption.textContent = img.alt;
    };

    const openLightbox = (index) => {
      if (typeof lightbox.showModal !== 'function') return;
      showPhoto(index);
      lightbox.showModal();
      document.body.classList.add('no-scroll');
    };

    galleryItems.forEach((item, index) => item.addEventListener('click', () => openLightbox(index)));
    $('#lb-close').addEventListener('click', () => lightbox.close());
    $('#lb-prev').addEventListener('click', () => showPhoto(currentIndex - 1));
    $('#lb-next').addEventListener('click', () => showPhoto(currentIndex + 1));

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) lightbox.close();
    });
    lightbox.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') showPhoto(currentIndex - 1);
      if (e.key === 'ArrowRight') showPhoto(currentIndex + 1);
    });
    lightbox.addEventListener('close', () => document.body.classList.remove('no-scroll'));
    lightbox.addEventListener('cancel', () => document.body.classList.remove('no-scroll'));

    refreshers.push(() => { if (lightbox.open) showPhoto(currentIndex); });
  }

  /* ---------- Форма бронирования (главная страница) ---------- */
  const form = $('#booking-form');
  let addDishToComment = null;   // заполняется ниже, если форма есть на странице

  if (form) {
    const successBox = $('#form-success');
    const successText = $('#success-text');
    let renderSuccess = null;

    const fields = {
      name: $('#name'),
      phone: $('#phone'),
      date: $('#date'),
      time: $('#time'),
      guests: $('#guests'),
      comment: $('#comment'),
      consent: $('#consent')
    };

    // Время: каждые 30 минут с 12:00 до 22:00 (условно, замените на реальное)
    for (let h = 12; h <= 22; h++) {
      ['00', '30'].forEach((m) => {
        if (h === 22 && m === '30') return;
        const value = `${String(h).padStart(2, '0')}:${m}`;
        fields.time.add(new Option(value, value));
      });
    }

    // Дата: от сегодняшнего дня до года вперёд
    const pad = (n) => String(n).padStart(2, '0');
    const toISO = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    const today = new Date();
    const maxDate = new Date(today);
    maxDate.setFullYear(maxDate.getFullYear() + 1);
    fields.date.min = toISO(today);
    fields.date.max = toISO(maxDate);

    // Телефон: оставляем только допустимые символы
    fields.phone.addEventListener('input', () => {
      fields.phone.value = fields.phone.value.replace(/[^\d+\-()\s]/g, '');
    });

    // Правила проверки: возвращают текст ошибки или пустую строку
    const validators = {
      name(value) {
        const v = value.trim();
        if (!v) return t('nameEmpty');
        if (!/^[\p{L}][\p{L}\s'’-]{1,49}$/u.test(v)) return t('nameBad');
        return '';
      },
      phone(value) {
        const digits = value.replace(/\D/g, '');
        if (!digits) return t('phoneEmpty');
        if (digits.length < 7 || digits.length > 15) return t('phoneBad');
        return '';
      },
      date(value) {
        if (!value) return t('dateEmpty');
        if (value < toISO(new Date())) return t('datePast');
        if (value > fields.date.max) return t('dateFar');
        return '';
      },
      time(value) {
        if (!value) return t('timeEmpty');
        if (fields.date.value === toISO(new Date())) {
          const now = new Date();
          const [h, m] = value.split(':').map(Number);
          if (h * 60 + m <= now.getHours() * 60 + now.getMinutes()) return t('timePast');
        }
        return '';
      },
      guests(value) {
        const n = Number(value);
        if (value === '' || !Number.isInteger(n)) return t('guestsEmpty');
        if (n < 1 || n > 12) return t('guestsRange');
        return '';
      },
      consent() {
        return fields.consent.checked ? '' : t('consent');
      }
    };

    const validateField = (key) => {
      const field = fields[key];
      const message = validators[key](field.value);
      const errorEl = $(`#${key}-error`);
      errorEl.textContent = message;
      field.setAttribute('aria-invalid', message ? 'true' : 'false');
      return !message;
    };

    Object.keys(validators).forEach((key) => {
      const field = fields[key];
      field.addEventListener('blur', () => validateField(key));
      const clearEvent = key === 'consent' || key === 'time' || key === 'date' ? 'change' : 'input';
      field.addEventListener(clearEvent, () => {
        if (field.getAttribute('aria-invalid') === 'true') validateField(key);
      });
    });

    // Повторная проверка времени при смене даты (на случай «сегодня»)
    fields.date.addEventListener('change', () => {
      if (fields.time.value) validateField('time');
    });

    // Кнопки «−» и «+» для гостей
    const changeGuests = (delta) => {
      const current = parseInt(fields.guests.value, 10) || 1;
      fields.guests.value = Math.min(12, Math.max(1, current + delta));
      validateField('guests');
    };
    $('#guests-minus').addEventListener('click', () => changeGuests(-1));
    $('#guests-plus').addEventListener('click', () => changeGuests(1));

    // Добавление блюда в поле пожеланий
    addDishToComment = (ruName) => {
      const dish = tr(ruName);
      const marker = t('wantTry');
      const lines = fields.comment.value.split('\n');
      const idx = lines.findIndex((l) => l.startsWith(marker));
      if (idx === -1) {
        fields.comment.value = (fields.comment.value ? fields.comment.value + '\n' : '') + marker + dish;
      } else if (!lines[idx].includes(dish)) {
        lines[idx] += ', ' + dish;
        fields.comment.value = lines.join('\n');
      }
    };

    // Блюда, выбранные на странице меню, попадают в пожелания
    const stored = readDishes();
    if (stored.length) {
      stored.forEach(addDishToComment);
      saveDishes([]);
    }

    // Отправка формы (демо: данные никуда не уходят)
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const results = Object.keys(validators).map((key) => ({ key, ok: validateField(key) }));
      const firstInvalid = results.find((r) => !r.ok);
      if (firstInvalid) {
        fields[firstInvalid.key].focus();
        return;
      }

      renderSuccess = () => {
        const [y, mo, d] = fields.date.value.split('-').map(Number);
        const dateText = new Date(y, mo - 1, d).toLocaleDateString(t('dateLocale'), {
          day: 'numeric', month: 'long', year: 'numeric'
        });
        successText.textContent = t(
          'success', fields.name.value.trim(), dateText, fields.time.value, fields.guests.value
        );
      };
      renderSuccess();

      form.hidden = true;
      successBox.hidden = false;
      successBox.focus();
    });

    $('#new-booking').addEventListener('click', () => {
      form.reset();
      fields.guests.value = 2;
      renderSuccess = null;
      Object.keys(validators).forEach((key) => {
        fields[key].setAttribute('aria-invalid', 'false');
        $(`#${key}-error`).textContent = '';
      });
      successBox.hidden = true;
      form.hidden = false;
      fields.name.focus();
    });

    refreshers.push(() => {
      Object.keys(validators).forEach((key) => {
        if (fields[key].getAttribute('aria-invalid') === 'true') validateField(key);
      });
      if (!successBox.hidden && renderSuccess) renderSuccess();
    });
  }

  /* ---------- Кнопки «Добавить в бронь» ---------- */
  const picked = $('#picked');
  const pickedText = $('#picked-text');

  function refreshPicked() {
    const list = readDishes();
    $$('[data-dish]').forEach((button) => {
      const on = list.includes(button.dataset.dish);
      button.classList.toggle('is-added', on);
      if (button.hasAttribute('aria-pressed')) button.setAttribute('aria-pressed', String(on));
    });
    if (picked && pickedText) {
      picked.hidden = list.length === 0;
      pickedText.textContent = list.length ? t('picked', list.length) : '';
    }
  }

  $$('[data-dish]').forEach((button) => {
    button.addEventListener('click', () => {
      const name = button.dataset.dish;

      // Главная страница: сразу добавляем в поле пожеланий и прокручиваем к форме
      if (addDishToComment) {
        addDishToComment(name);
        $('#booking').scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => $('#name').focus({ preventScroll: true }), 500);
        return;
      }

      // Страница меню: добавляем или убираем блюдо из списка
      const list = readDishes();
      const i = list.indexOf(name);
      if (i === -1) list.push(name); else list.splice(i, 1);
      saveDishes(list);
      refreshPicked();
    });
  });

  if (!form && picked) {
    refreshPicked();
    refreshers.push(refreshPicked);
  }

  /* ---------- Кнопка «Наверх» ---------- */
  const toTop = $('#to-top');
  if (toTop) {
    toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ---------- Смена языка: обновляем то, что создаётся скриптом ---------- */
  onChange(() => refreshers.forEach((fn) => fn()));
})();
