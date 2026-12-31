# TapyMap (Tapy Map)

<div align="center">

**Гео-карта анонсов и сообщений — мобильное приложение 2016 года (Ionic 2 / Angular 2 / Cordova), родственное проекту Anonsus.**

![Ionic](https://img.shields.io/badge/Ionic-2-3880FF?logo=ionic&logoColor=white)
![Angular](https://img.shields.io/badge/Angular-2-DD0031?logo=angular&logoColor=white)
![Cordova](https://img.shields.io/badge/Cordova-Android-E8E8E8?logo=apachecordova&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-2.0-3178C6?logo=typescript&logoColor=white)
![License](https://img.shields.io/badge/license-Apache--2.0-blue)
![Status](https://img.shields.io/badge/status-%D1%8D%D0%BA%D1%81%D0%BF%D0%BE%D0%BD%D0%B0%D1%82%20%C2%B7%20%D0%BD%D0%B5%20%D1%80%D0%B0%D0%B7%D0%B2%D1%91%D1%80%D0%BD%D1%83%D1%82-lightgrey)

</div>

---

## 🏛 Экспонат: какая была веб-разработка в 2016 году

Этот репозиторий сохранён как **исторический экспонат** эпохи, а не как действующий продукт.

В 2016-м веб-разработка выглядела так:
- **Angular 2 только что вышел** (финальный релиз — сентябрь 2016). Ещё в ходу `@angular/http` и RxJS 5, `NgModule` и `ionic-app-scripts`, а не Angular CLI/webpack, как сегодня.
- **Ionic 2** был ещё в бете: мобильные приложения писали на **TypeScript** поверх **Apache Cordova** (WebView + нативные плагины), а не на React Native/Flutter/Swift/Kotlin.
- **«Страницы» и «провайдеры»**: `@Injectable()`, `NavController`, `NavParams`, `@Input()`, `ionViewDidLoad`; ввод зависимостей руками в `app.module.ts`, а не signals/hooks.
- **Cordova** собирал APK через Android SDK и Gradle из шаблона; `www/` — статический собранный бандл, его можно открыть даже в браузере.
- **JWT-авторизация** через `angular2-jwt`, `@ionic/storage`; **Auth0** тогда только начинал входить в моду (в коде — закомментированный `Auth0Lock`).
- Состояние — в сервисах-синглтонах, переписка между компонентами — через самописный `EmitterService` (`EventEmitter`), без Redux/NgRx.
- Сборка — `ionic serve` / `ionic build android` из старого Ionic CLI 2.x, а не Capacitor.

**Почему это важно как экспонат:** здесь виден срез того, как «гибридное» мобильное приложение 2016 года делалось на обычном вебе: один TypeScript-код на браузер и Android-приложение, REST-запросы через `Http` (ещё не `HttpClient`), встроенная карта через Cordova-плагин Google Maps и Canvas-оверлей для сообщений.

> Код лежит как есть, намеренно без модернизации — чтобы сохранить аутентичный срез технологий.

---

## 📑 Оглавление

- [Что это](#-что-это)
- [Функциональность](#-функциональность)
- [Как устроено](#-как-устроено)
- [Стек и версии](#-стек-и-версии)
- [Структура репозитория](#-структура-репозитория)
- [Статус и что нужно для запуска](#-статус-и-что-нужно-для-запуска)
- [Известные проблемы и заметки](#-известные-проблемы-и-заметки)
- [Документация](#-документация)
- [Лицензия](#-лицензия)

---

## 🧾 Что это

**TapyMap** — Android-приложение гео-карты анонсов/сообщений. Сообщения пользователей привязаны к координатам; лента и карта показывают, что происходит поблизости (запрос с `lat/lng/radius`). Приложение — мобильная версия сервиса **Anonsus**: bundle `io.tapyapp.tapymap`, название «Tapy Map», сайт tapymap.com.

В репозитории — исходники (**TypeScript, Ionic 2 / Angular 2 / Cordova**), конфиг Cordova, плагины и собранный веб-бандл `www/` (можно открыть как превью). Ранее проект лежал в Mercurial (`.hg` в репозиторий не перенесён).

---

## ⚙️ Функциональность

### Свои страницы (добавлены поверх шаблона)

| Страница | Что делает |
|----------|------------|
| `map` | Карта Google Maps (`#map_canvas`) + скрытый `<canvas id="message_canvas">` для отрисовки сообщений поверх карты; геопозиция (`UserLocationService`) |
| `message-feed` | Лента сообщений: загрузка (`GET /message/list?radius=…&lat=…&lng=…`), создание, редактирование, удаление (`POST/PUT/DELETE /message`) |
| `user` | Профиль: вход/регистрация через `AuthService` + `UserService`, хранение профиля в `@ionic/storage`, JWT-токен |
| `home` | Стартовый экран |
| `tutorial` | Обучение при первом запуске |
| `support` | Поддержка |

### Страницы, унаследованные от `ionic-conference-app`

`about`, `about-popover`, `contact`, `schedule`, `schedule-filter`, `session-detail`, `speaker-list`, `speaker-detail` — остатки базового шаблона Ionic Conference App; часть данных и логики в `conference-data.ts`. **Это не относится к продукту** и должно считаться техническим долгом/наследием.

### Сервисы (`src/providers/`)

- **`message-service`** — REST к `/message`: `getMessages()`, `addMessage()`, `updateMessage()`, `removeMessage()`; возвращает `Observable<Message[]>`.
- **`message-comment-service`** — комментарии к сообщениям.
- **`user-service`** — пользователь: регистрация/логин/профиль; тоже обращается к API с токеном.
- **`auth-service`** — JWT-логин: `AuthHttp`/`JwtHelper`/`tokenNotExpired` из `angular2-jwt`, профиль в `@ionic/storage`; блок Auth0 закомментирован.
- **`user-location-service`** — geolocation (геопозиция устройства).
- **`user-data`**, **`emitter-service`** — состояние пользователя и внутренняя шина событий (`EventEmitter`).
- **`conference-data`** — демо-данные стокового шаблона.

### Второй набор «модулей» (в исходниках также лежит)

`src/modules/messages/services/message.service.ts` и копии в `.tmp/` — промежуточный/альтернативный вариант тех же сервисов. `.tmp/` — рабочий кэш сборки, в git попал целиком.

### Типы данных (`src/models/`)

`message.ts`, `user.ts`, `comment.ts` — интерфейсы `Message` (id, текст, автор, координаты, время), `User`, `Comment`.

### Платформа

- **Android** (только): `platforms/android` собирался Cordova; `config.xml` — `io.tapyapp.tapymap`, версия 0.0.1.
- **Браузер**: собранный `www/` — для превью: `cd www && python3 -m http.server 8093` → `http://127.0.0.1:8093/index.html` (API-запросы будут падать без бэкенда).

---

## 🏗️ Как устроено

```mermaid
flowchart LR
    P[Страницы Ionic 2<br/>map, message-feed, user, tutorial…] --> S[Провайдеры/сервисы<br/>MessageService, UserService, AuthService, UserLocation]
    S -->|HTTP REST + token| A["API (Anonsus)<br/>/message · /user"]
    L[UserLocationService<br/>geolocation] --> P
    P -->|Google Maps + Canvas-оверлей| M[Карта]
    P --> E[EmitterService<br/>внутренние события]
```

**Поток:** приложение запрашивает координаты устройства → `MessageService` тянет сообщения в радиусе (`radius`, `lat`, `lng`) → `map` рисует карту и сообщения, `message-feed` показывает список → пользователь добавляет/комментирует сообщение через REST с JWT-токеном.

---

## 🧱 Стек и версии

| Компонент | Версия / детали |
|-----------|-----------------|
| Фреймворк | Ionic **2**, Angular **2** (TypeScript ~2.0), RxJS 5 |
| Сборка | `ionic-app-scripts`, старый Ionic CLI 2.x |
| Платформа | Apache Cordova (Android), WebView |
| Авторизация | `angular2-jwt`, `@ionic/storage`; Auth0 (закомментирован) |
| Гео | `cordova-plugin-geolocation`, `cordova-plugin-googlemaps` |
| Карта | Google Maps API (ключ — см. «Известные проблемы») |
| Плагины Cordova | geolocation, googlemaps, inappbrowser, wkwebview, keyboard, splashscreen, whitelist, console, statusbar, device |
| Пакеты npm | см. `package.json` (`@ionic-native/*`, `@angular/*`, `ionic-angular`, `rxjs`, `angular2-jwt`, …) |
| Бандл | `www/` (собранный JS/CSS/HTML, ~10 МБ) |
| Лицензия | Apache-2.0 (база — `driftyco/ionic-conference-app`), см. `LICENSE` |

---

## 📁 Структура репозитория

```
tapymap/
├── src/
│   ├── app/                app.module.ts (провайдеры, AppSettings.API_URL), app.component.ts, app.scss
│   ├── pages/              map, message-feed, user, home, tutorial, support, tabs, about, contact,
│   │                       schedule, speaker-list, … (последние — наследие ionic-conference-app)
│   ├── providers/          auth-service, message-service, message-comment-service, user-service,
│   │                       user-location-service, user-data, emitter-service, conference-data
│   ├── models/             message.ts, user.ts, comment.ts
│   ├── modules/messages/   альтернативная копия message.service.ts
│   ├── theme/              variable.scss, app.variables.scss
│   └── declarations.d.ts
├── .tmp/                   кэш сборки (копии TS/JS) — попал в git целиком
├── www/                    собранный веб-бандл: index.html, build/main.js, assets, fonts
├── config.xml              Cordova-конфиг: io.tapyapp.tapymap «Tapy Map» 0.0.1
├── plugins/                cordova-plugins (android.json, ios.json, fetch.json) + исходники
├── ionic.config.json       конфиг Ionic (name, app_id)
├── package.json, tsconfig.json
├── docs/REVIVAL-NOTES.md   происхождение из архива 2016 и связь с Anonsus
├── LICENSE (Apache-2.0)    лицензия базы ionic-conference-app
└── .gitignore
```

---

## 🚦 Статус и что нужно для запуска

| Аспект | Состояние |
|--------|-----------|
| Исходники | ✅ Полные (TypeScript, страницы, сервисы, модели) |
| Собранный бандл | ✅ `www/` — можно открыть в браузере как превью |
| Android-сборка (APK) | ❌ Не собиралась: нужен Android SDK, Gradle, старый Ionic CLI 2.x (сейчас несовместимы с новыми Node/Java) |
| API-бэкенд | ❌ В репозитории не содержится. Base URL относительный (`AppSettings.API_URL` — `api`), т. е. приложение ожидает бэкенд рядом (Anonsus API); без него данные не загрузятся |
| Ключи Google Maps / токены | ⚠️ Исключены из публичной копии (см. ниже); нужно вписать свои |
| Тесты / CI | ❌ Отсутствуют |
| Публикация в Google Play | ❌ Нет; пакет `io.tapyapp.tapymap` — 2016 год |

**Превью в браузере:**
```bash
cd www && python3 -m http.server 8093
# http://127.0.0.1:8093/index.html
```

---

## ⚠️ Известные проблемы и заметки

- **Секреты в исходниках (перед публикацией обезличены):**
  - Google Maps API key `AIza…` в `config.xml` и `plugins/{android,ios,fetch}.json`;
  - тестовый `auth_token` в `message-service.ts` / `user-service.ts` / `www/build/main.js`.
  В публичной копии вместо значений стоят плейсхолдеры `YOUR_GOOGLE_MAPS_KEY` / `YOUR_API_TOKEN`. Исходный ключ, если он ещё жив, **надо отозвать в Google Cloud Console**.
- **Наследие шаблона**: 8 страниц и `conference-data` от `ionic-conference-app` не относятся к TapyMap (расписание, спикеры и т. п.).
- **`.tmp/`** с кэшем сборки закоммичен — дубликаты исходников.
- **API_URL** относительный — без reverse-proxy/бэкенда запросы к `/api/...` падают (404/CORS).
- **`www/build/.ion-diagnostic-typescript.html`** — страница диагностики ошибок TypeScript, тоже попала в сборку.
- **JWT-токен** в коде — тестовый; Auth0 не настроен.
- **Карта и Canvas-оверлей** сообщений — прототипная реализация (Canvas поверх Google Maps).

---

## 📚 Документация

| Файл | Содержание |
|------|-----------|
| [`docs/REVIVAL-NOTES.md`](docs/REVIVAL-NOTES.md) | Происхождение из архива `F:\Backup\Backup.zip` (`Documents/sites.zip`), описание проекта, связь с Anonsus, превью `www/` |
| `README.md` | этот файл |

---

## 📄 Лицензия

- **Apache License 2.0** — от шаблона `driftyco/ionic-conference-app` (см. `LICENSE`).
- Логотипы и материалы брендов TapyMap и Anonsus правами лицензии не передаются.