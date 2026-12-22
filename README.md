# Ясный шаг

Макет сайта частной практики детского нейропсихолога. **Один специалист, высшее немедицинское образование.** Не клиника: спокойный разговор, понятная оценка, честные границы.

> **Статус:** M1 — дизайн-прототип собран, опубликован на GitHub Pages и ждёт согласования. Приложения и сборки пока нет. Все имена, цены, контакты, отзывы и документы — **вымышленные демо-данные**.

**Демо:** https://gennadyzh.github.io/child-neuropsychologist/  
**GitHub:** https://github.com/GennadyZh/child-neuropsychologist (публичный, только демо-данные)

![Доска дизайн-прототипа M1](prototype/screenshots/m1-board.png)

## Открыть макет

Откройте [демо на GitHub Pages](https://gennadyzh.github.io/child-neuropsychologist/) или локальный [prototype/index.html](prototype/index.html) в браузере — сборка не нужна.

На доске прототипа переключаются экраны:

1. Главная
2. Диагностика
3. Обо мне
4. Цены
5. Вопросы
6. Запись
7. Стиль

Для каждого экрана — desktop- и mobile-превью, описание и ссылка «Открыть страницу». Страницы также открываются напрямую: [home.html](prototype/home.html), [diagnostics.html](prototype/diagnostics.html), [about.html](prototype/about.html), [prices.html](prototype/prices.html), [faq.html](prototype/faq.html), [contact.html](prototype/contact.html), [legal.html](prototype/legal.html).

## Что уже есть

- Визуальная гипотеза **«Тёплый редакционный»**: кремовый фон, тёмно-зелёный, терракота и шалфей, антиква в заголовках, собственные SVG-иконки.
- Рабочее название **«Ясный шаг»**, демо-специалист — Анна Лебедева, психолог, нейропсихолог (Москва, Хамовники; очно и онлайн).
- 7 страниц + доска прототипа. Адаптив под 390 px и desktop. Мобильное меню, аккордеоны `<details>`, демо-форма без отправки данных.
- 17 вопросов в FAQ, 8 направлений оценки, 6 этапов диагностики, прозрачные цены и правила, шаблоны политики ПД, согласия и дисклеймера.
- Честная немедицинская рамка: «Я не врач…» на первом экране и в футере; нигде нет «врач-нейропсихолог», «лечение», «пациенты».
- Демо-контент основан на исследовании: [docs/research/website-research.md](docs/research/website-research.md) и [docs/research/solo-blueprint.md](docs/research/solo-blueprint.md).

## Скриншоты

Все скриншоты лежат в [prototype/screenshots](prototype/screenshots/): главная, диагностика, обо мне, цены, вопросы, запись и правовая страница — desktop (1440×1000) и mobile (390×844), а также доска, мобильное меню и success-состояние формы.

- [Главная — desktop](prototype/screenshots/m1-home-desktop.png) · [mobile](prototype/screenshots/m1-home-mobile.png) · [полный скриншот главной](prototype/screenshots/m1-home-full-desktop.png)
- [Диагностика — desktop](prototype/screenshots/m1-diagnostics-desktop.png) · [mobile](prototype/screenshots/m1-diagnostics-mobile.png)
- [Обо мне — desktop](prototype/screenshots/m1-about-desktop.png) · [Цены — desktop](prototype/screenshots/m1-prices-desktop.png) · [Вопросы — desktop](prototype/screenshots/m1-faq-desktop.png) · [Запись — desktop](prototype/screenshots/m1-contact-desktop.png)
- [Мобильное меню](prototype/screenshots/m1-mobile-menu.png) · [Success-состояние формы](prototype/screenshots/m1-contact-success-mobile.png)

## Проверка

- **Playwright + локальный Chrome:** все 7 страниц и доска открываются без ошибок консоли; горизонтального скролла нет на 1440 и 390 px.
- **Интерактив:** мобильное меню открывается и закрывается по Escape; `details` раскрываются; демо-форма показывает success при валидных данных и не отправляется при пустых; на мобильном CTA появляется после прокрутки и скрыт на страницах записи и правовой информации.
- **Ссылки:** все локальные ссылки и якоря ведут на существующие файлы; 0 битых ссылок.
- **Доступность:** axe-core (WCAG 2.1/2.2 A/AA + best-practice) — 0 нарушений на всех страницах в desktop и mobile.
- **Доска:** 7 вкладок, 12 iframe-превью, переключение и hash-навигация работают.
- **Публикация:** GitHub Actions workflow [pages.yml](.github/workflows/pages.yml) собирает `prototype/` и публикует на GitHub Pages при push в `main`; HTTPS принудительный. Live-проверка 22.12.2026: все 8 адресов и ассеты отвечают 200, ошибок консоли нет, мобильное меню и демо-форма работают; страницы остаются с `noindex,nofollow` как демонстрационные.

Результаты проверки зафиксированы в [docs/STATE.md](docs/STATE.md). Скриншоты сняты локальным Chrome в headless-режиме; внешние сервисы не использовались.

## Документация

- [AGENTS.md](AGENTS.md) — правила для AI-агента.
- [docs/PRODUCT.md](docs/PRODUCT.md) — идея, аудитория, рамки MVP, демо-данные.
- [docs/DECISIONS.md](docs/DECISIONS.md) — журнал решений и открытые вопросы.
- [docs/ROADMAP.md](docs/ROADMAP.md) — этапы и задачи.
- [docs/STATE.md](docs/STATE.md) — текущее состояние и как проверить.
- [docs/WORKFLOW.md](docs/WORKFLOW.md) — как организована работа.

## Как запустить

Приложения и сборки нет. Откройте `prototype/index.html` двойным кликом. Для скриншотов и проверки использовался локальный Chrome в headless-режиме; внешние сервисы не нужны.
