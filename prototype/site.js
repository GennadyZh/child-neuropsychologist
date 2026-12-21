/* «Ясный шаг» — общий интерактив прототипа: шапка/подвал, меню, демо-форма. */
(function () {
  var PAGES = [
    { id: 'about', href: 'about.html', label: 'Обо мне' },
    { id: 'diagnostics', href: 'diagnostics.html', label: 'Диагностика' },
    { id: 'prices', href: 'prices.html', label: 'Цены' },
    { id: 'faq', href: 'faq.html', label: 'Вопросы' },
    { id: 'contact', href: 'contact.html', label: 'Контакты' }
  ];

  var MARK = '<svg viewBox="0 0 42 42" aria-hidden="true" focusable="false">' +
    '<rect x="2" y="23" width="22" height="13" rx="6.5" fill="#214A40"/>' +
    '<rect x="15" y="7" width="25" height="13" rx="6.5" fill="#DE7E5D"/>' +
    '<circle cx="35" cy="32" r="4.5" fill="#E2B45E"/>' +
    '</svg>';

  var page = (document.body && document.body.dataset.page) || 'home';

  function navLinks(className) {
    return PAGES.map(function (p) {
      var active = p.id === page ? ' aria-current="page"' : '';
      var activeClass = p.id === page ? ' class="is-active"' : '';
      return '<a href="' + p.href + '"' + activeClass + active + '>' + p.label + '</a>';
    }).join('');
  }

  function renderHeader() {
    var host = document.getElementById('site-header');
    if (!host) return;
    host.innerHTML =
      '<header class="site-header" data-header>' +
        '<div class="container header-inner">' +
          '<a class="brand" href="home.html" aria-label="Ясный шаг — на главную">' +
            '<span class="brand-mark">' + MARK + '</span>' +
            '<span class="brand-name">ясный шаг<small>психолог · нейропсихолог Анна Лебедева</small></span>' +
          '</a>' +
          '<nav class="main-nav" aria-label="Основная навигация">' + navLinks('main') + '</nav>' +
          '<div class="header-actions">' +
            '<a class="btn btn-primary btn-sm header-cta" href="contact.html">Записаться</a>' +
            '<button class="nav-toggle" type="button" aria-label="Открыть меню" aria-expanded="false" aria-controls="mobile-menu">' +
              '<span data-icon="menu"></span>' +
            '</button>' +
          '</div>' +
        '</div>' +
        '<div class="mobile-menu" id="mobile-menu" hidden>' +
          '<nav class="mobile-nav" aria-label="Мобильная навигация">' +
            '<a href="home.html"' + (page === 'home' ? ' aria-current="page"' : '') + '>Главная</a>' +
            navLinks('mobile') +
          '</nav>' +
          '<div class="mobile-menu-foot">' +
            '<a class="btn btn-primary btn-block" href="contact.html">Записаться на знакомство</a>' +
            '<p>15 минут · бесплатно · без обязательств</p>' +
            '<a class="mobile-menu-phone" href="tel:+79990000000"><span data-icon="phone"></span>+7 999 000-00-00</a>' +
          '</div>' +
        '</div>' +
      '</header>';

    var toggle = host.querySelector('.nav-toggle');
    var menu = host.querySelector('#mobile-menu');
    var header = host.querySelector('.site-header');

    function closeMenu() {
      menu.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Открыть меню');
      toggle.querySelector('.icon').innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + window.ICONS.menu + '</svg>';
      document.body.classList.remove('menu-open');
    }

    function openMenu() {
      menu.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Закрыть меню');
      toggle.querySelector('.icon').innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + window.ICONS.close + '</svg>';
      document.body.classList.add('menu-open');
    }

    toggle.addEventListener('click', function () {
      if (menu.hidden) openMenu(); else closeMenu();
    });

    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !menu.hidden) {
        closeMenu();
        toggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 980 && !menu.hidden) closeMenu();
    });

    if (header) {
      var onScroll = function () {
        header.classList.toggle('is-scrolled', window.scrollY > 12);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }
  }

  function renderFooter() {
    var host = document.getElementById('site-footer');
    if (!host) return;
    host.innerHTML =
      '<footer class="site-footer">' +
        '<div class="container footer-top">' +
          '<div class="footer-brand">' +
            '<a class="brand brand--footer" href="home.html" aria-label="Ясный шаг — на главную">' +
              '<span class="brand-mark">' + MARK + '</span>' +
              '<span class="brand-name">ясный шаг<small>психолог · нейропсихолог Анна Лебедева</small></span>' +
            '</a>' +
            '<p>Частная практика для детей 4–12 лет. Помогаю понять, что стоит за учебными трудностями и поведением, и наметить следующий шаг.</p>' +
            '<p class="footer-boundary"><strong>Я не врач.</strong> Не ставлю медицинские диагнозы и не назначаю лечение.</p>' +
          '</div>' +
          '<div class="footer-col"><h3>Навигация</h3><a href="home.html">Главная</a>' + navLinks('footer') + '</div>' +
          '<div class="footer-col"><h3>Полезное</h3>' +
            '<a href="faq.html">Частые вопросы</a>' +
            '<a href="legal.html#privacy">Политика обработки данных</a>' +
            '<a href="legal.html#consent">Согласие на обработку данных</a>' +
            '<a href="legal.html#rules">Правила записи и оплаты</a>' +
          '</div>' +
          '<div class="footer-col footer-contacts"><h3>Контакты</h3>' +
            '<a href="tel:+79990000000"><span data-icon="phone"></span>+7 999 000-00-00</a>' +
            '<a href="mailto:hello@yasny-shag.example"><span data-icon="mail"></span>hello@yasny-shag.example</a>' +
            '<p><span data-icon="pin"></span>Москва, Хамовники<br><span class="muted">точный адрес — после подтверждения записи</span></p>' +
            '<p><span data-icon="clock"></span>Пн–пт, 10:00–19:00<br><span class="muted">онлайн — по договорённости</span></p>' +
          '</div>' +
        '</div>' +
        '<div class="container footer-bottom">' +
          '<p>© ' + new Date().getFullYear() + ' «Ясный шаг» · Анна Лебедева (демо-персона)</p>' +
          '<p>Демонстрационный макет. Имя, цены, контакты, отзывы и документы вымышлены.</p>' +
        '</div>' +
        '<a class="mobile-cta" href="contact.html#booking">' +
          '<span class="mobile-cta-text"><strong>Записаться на знакомство</strong><small>15 минут · бесплатно</small></span>' +
          '<span class="mobile-cta-arrow" data-icon="arrow-up-right"></span>' +
        '</a>' +
      '</footer>';
  }

  function setupDemoForm() {
    var form = document.getElementById('booking-form');
    if (!form) return;
    var success = document.getElementById('booking-success');
    var nameField = document.getElementById('name');
    var successName = document.getElementById('success-name');

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var name = (nameField && nameField.value.trim()) || 'друг';
      if (successName) successName.textContent = name;
      form.hidden = true;
      if (success) {
        success.hidden = false;
        success.setAttribute('tabindex', '-1');
        success.focus({ preventScroll: false });
        success.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }

  function init() {
    renderHeader();
    renderFooter();
    if (window.hydrateIcons) window.hydrateIcons(document);
    setupDemoForm();

    var mobileCta = document.querySelector('.mobile-cta');
    if (mobileCta) {
      var updateMobileCta = function () {
        var threshold = Math.min(560, window.innerHeight * 0.72);
        mobileCta.classList.toggle('is-visible', window.scrollY > threshold);
      };
      window.addEventListener('scroll', updateMobileCta, { passive: true });
      window.addEventListener('resize', updateMobileCta);
      updateMobileCta();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
