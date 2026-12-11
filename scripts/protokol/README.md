# Раздел «Протокол» (/protokol/)

Страницы iOS-приложения «Протокол». Это статичные HTML-файлы в `public/protokol/`: Nuxt копирует их в сборку как есть, без маршрутов и общих стилей сайта.

| Адрес | Файл | Зачем |
| --- | --- | --- |
| https://andryushov.me/protokol/ | `public/protokol/index.html` | Лендинг, маркетинговый сайт в App Store Connect |
| https://andryushov.me/protokol/privacy/ | `public/protokol/privacy/index.html` | Политика конфиденциальности (Privacy Policy URL) |
| https://andryushov.me/protokol/support/ | `public/protokol/support/index.html` | Поддержка (Support URL) |

Общие стили — `public/protokol/protokol.css`, скрипт — `public/protokol/protokol.js`, картинки — `public/protokol/img/`. Внешних шрифтов, библиотек и счётчиков нет: страница о приложении «без аналитики» сама ничего не отслеживает.

## Политика конфиденциальности

Текст политики должен дословно совпадать с приложением, поэтому руками его не правят. Между маркерами `privacy:start` и `privacy:end` в `public/protokol/privacy/index.html` лежит содержимое `<body>` из `docs/privacy-policy.html` репозитория приложения — без изменений. Оформление задают стили `.policy` в `protokol.css`.

После изменения политики в приложении:

1. В репозитории приложения пересоберите страницу: `python3 scripts/app_store.py privacy` (обновит `docs/privacy-policy.html`).
2. В корне сайта перенесите текст:

   ```bash
   python3 scripts/protokol/sync_privacy.py
   ```

   По умолчанию скрипт читает `../protokol-ios/docs/privacy-policy.html`; другой путь можно передать первым аргументом.
3. Проверьте, что тексты совпадают, и закоммитьте:

   ```bash
   python3 scripts/protokol/sync_privacy.py --check
   ```

Если в политику добавят контакт, он должен появиться и в приложении (`legal.privacy.*`), иначе тексты разойдутся.

## Кнопка App Store

Пока приложение не опубликовано, кнопки показывают «Скоро в App Store» и никуда не ведут. После публикации впишите ссылку в константу `APP_STORE_URL` в `public/protokol/protokol.js` — кнопки на всех страницах станут ссылками с подписью «Загрузите в App Store».

Когда будет ссылка, стоит ещё:
- заменить самодельную кнопку на официальный значок «Download on the App Store» из Apple Marketing Tools (Apple требует его для ссылок на App Store);
- добавить в `<head>` лендинга `<meta name="apple-itunes-app" content="app-id=…">` — Safari на iPhone покажет баннер приложения.

## Скриншоты

`public/protokol/img/01-…07-*.webp` — уменьшенные до 640 px по ширине скриншоты из `build/screenshots/6.9/` репозитория приложения (WebP, качество 80). Если скриншоты переснимут, пересоберите их тем же способом (например, Pillow: `resize((640, h))`, `save(..., "WEBP", quality=80, method=6)`).

## Проверка локально

```bash
python3 -m http.server 4180 --directory public
```

и открыть http://localhost:4180/protokol/. После `pnpm run generate` те же страницы лежат в `dist/protokol/`.
