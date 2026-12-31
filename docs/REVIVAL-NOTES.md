# TapyMap (~tapymap) — исходники из архива

**Что это:** мобильное приложение **TapyMap** — гео-карта анонсов/сообщений.
Родственно проекту **Anonsus** (тот же автор): мобильное приложение Анонсуса было выпущено под брендом TapyMap.

- **Bundle id:** `io.tapyapp.tapymap` · название «Tapy Map» · сайт tapymap.com.
- **Стек:** Ionic 2 / Angular 2 + Cordova (TypeScript), сборка `ionic-app-scripts`.
- База — стоковый шаблон `driftyco/ionic-conference-app` (часть страниц — из него).
- **Свои страницы:** `src/pages/map`, `src/pages/message-feed`, `src/pages/user`, `src/pages/home`, `src/pages/tutorial`.
- **Собранный веб-бандл:** `www/` (есть `www/build/main.js`) — можно открыть как веб-превью:
  ```
  cd www && python3 -m http.server 8093
  # http://127.0.0.1:8093/index.html
  ```
- VCS в оригинале — Mercurial (`.hg`, в репозиторий не включён).

**Статус:** НЕ развёрнут как сервис (нужен Android SDK + старый Ionic CLI для APK;
для просмотра достаточно собранного `www`). Источник: `Documents/sites.zip` из архива `F:\Backup`.

Рядом существовало ещё приложение `anonsus-app` (Cordova + Ionic 1 + RequireJS), config.xml —
тоже «Tapy Map» (`info.tapymap`, «Geo messanges») — более ранняя версия.
