# Отчет о проекте: Online Store (вариант 02)

Этот документ передает контекст следующему разработчику или AI-ассистенту. Состояние и результаты проверок актуализированы **26 ноября 2026 года**. Реализованные функции не следует считать подтверждением полного прохождения всех критериев или ручных сценариев: непроверенные пункты перечислены отдельно.

## Кратко о проекте

Учебный интернет-магазин варианта 02 состоит из локального учебного API и двух независимых SPA-клиентов — React и Angular. Оба клиента используют один API и общий контракт; API не менялся в рамках клиентской реализации.

**Статус:** функциональность обоих клиентов реализована, автоматические тесты и production-сборки проходят. Реализацию кода можно считать завершенной в текущем объеме, но проект еще не подтвержден полным ручным проходом критериев C01–C18 и сквозными проверками в браузере; перед сдачей это остается сделать.

Вариант задает категории «Побут», «Навчання», «Дозвілля» и поля товара `details.sku` (3–30 символов, уникален без учета регистра, в том числе у архивных товаров) и `details.brand` (1–60 символов). Индивидуальный запрос: объединить категорию, ценовой диапазон и минимальный остаток и отсортировать товары по цене.

## Структура и источники требований

- [`Starter_API/`](../Starter_API/) — локальный Node HTTP API, контракт, seed и тесты.
- [`react-client/`](../react-client/) — React, TypeScript, Vite, Router, Redux Toolkit/RTK Query.
- [`angular-client/`](../angular-client/) — Angular standalone SPA, Router, RxJS, signals и Reactive Forms.
- [`docs/Student/`](./Student/) — учебные материалы, карточки вариантов и шаблоны сдачи.
- [`PROJECT_PROTOCOL_UA.docx`](./PROJECT_PROTOCOL_UA.docx) — протокол практической части с проверками, скриншот-слотами и полями для фактических результатов.
- [`README.md`](../README.md) — установка и запуск.

Перед доработкой сверьте код с [`Starter_API/CONTRACT.md`](../Starter_API/CONTRACT.md), [`docs/Student/START_HERE_UA.txt`](./Student/START_HERE_UA.txt), рубрикой [`docs/Student/Templates/RUBRIC_UA.txt`](./Student/Templates/RUBRIC_UA.txt) и карточкой варианта 02 в `docs/Student/`.

## Запуск и проверенные команды

Требуется Node.js `>=22.12.0` для API. В трех отдельных терминалах:

```bash
cd Starter_API && node server.mjs --variant 2 --port 4000
cd react-client && npm run dev
cd angular-client && npm start
```

Адрес API — `http://127.0.0.1:4000/api`, метаданные — `/api/meta`; Vite по умолчанию открывает React на `http://localhost:5173`, Angular — на `http://localhost:4200`. В каждом проекте зависимости устанавливаются через `npm ci`. API использует демонстрационные данные в памяти; перезапуск возвращает seed (3 категории, 24 товара, 8 заявок).

Если терминал сейчас открыт в `react-client`, API можно запустить так:

```bash
node ../Starter_API/server.mjs --variant 2 --port 4000
```

Для React и Angular запустите dev-серверы в отдельных терминалах и не останавливайте терминал API, пока проверяете приложения.

Последние выполненные проверки:

| Команда | Результат |
|---|---|
| `cd react-client && npm test -- --run` | Успешно: 7 файлов, 10 тестов |
| `cd react-client && npm run build` | Успешно: TypeScript и production build Vite |
| `cd react-client && npm run lint` | Успешно, oxlint вывел 2 предупреждения: Fast Refresh export в `ThemeContext.tsx` и синхронизация состояния из эффекта в `Catalog.tsx` |
| `cd angular-client && npm test -- --watch=false` | Успешно: 7 файлов, 11 тестов |
| `cd angular-client && npm run build` | Успешно: production build Angular |
| `cd Starter_API && npm test` | Успешно: 12 API-тестов |

Это автоматические проверки компонентов/API и сборки. Полный ручной проход C01–C18, проверка визуальных требований и сквозное взаимодействие браузера с работающим API в рамках этой проверки **не выполнялись**.

## Реализованные возможности

### React

- Основные маршруты: дашборд, каталог, детали товара, список/детали заявок, создание заявки и администрирование товаров.
- Каталог поддерживает поиск, категорию, диапазон цен, минимальный остаток, сортировку и пагинацию; состояние фильтров отражается в query-параметрах URL.
- RTK Query содержит типизированные запросы и мутации, обработку серверных ошибок, теги инвалидирования кэша и архивирование.
- Мастер заявки проверяет доступный остаток и использует idempotency key для создания заявки.
- Форма товара поддерживает создание/редактирование, клиентскую валидацию и соответствующую серверную обработку ошибок, версионный конфликт и предупреждение о несохраненных изменениях.
- Добавлены lazy-маршруты, состояния загрузки/ошибки/пустого результата, избранное, адаптивность и доступные подписи/фокус.

Ориентиры: [`router.tsx`](../react-client/src/app/router.tsx), [`Catalog.tsx`](../react-client/src/features/catalog/Catalog.tsx), [`RequestWizard.tsx`](../react-client/src/features/requests/RequestWizard.tsx), [`ResourceForm.tsx`](../react-client/src/features/admin/ResourceForm.tsx), [`apiSlice.ts`](../react-client/src/shared/api/apiSlice.ts).

### Angular

- Реализован SPA с дашбордом, каталогом, деталями товара, заявками и административным управлением.
- Типизированный API-сервис использует `HttpClient`; состояние строится на signals, асинхронные потоки — на RxJS.
- Каталог синхронизирует фильтры с URL, применяет debounce и переключает запросы при изменении фильтров.
- Добавлены lazy routes, resolver-ы, guard роли, `CanDeactivate` для dirty-форм, typed Reactive Forms и `FormArray` для тегов.
- Формы поддерживают проверку полей, серверные ошибки и конфликты версии; реализованы переиспользуемые UI-элементы, pure pipe и директивы.
- Роль `editor` добавляется interceptor-ом для демонстрации сценариев, но это не настоящая авторизация.

Ориентиры: [`app.routes.ts`](../angular-client/src/app/app.routes.ts), [`api.service.ts`](../angular-client/src/app/core/api/api.service.ts), [`catalog.component.ts`](../angular-client/src/app/features/catalog/catalog.component.ts), [`resource-editor.component.ts`](../angular-client/src/app/features/admin/resource-editor.component.ts), [`resource-editor.validators.ts`](../angular-client/src/app/features/admin/resource-editor.validators.ts).

## Архитектура целиком

### Общая схема

```text
Браузер React ── HTTP/JSON ──┐
                             ├── Starter_API (127.0.0.1:4000, один общий процесс)
Браузер Angular ─ HTTP/JSON ─┘        │
                                      └── in-memory seed + бизнес-правила API
```

Это три отдельных процесса: API, React dev server и Angular dev server. React и Angular не обмениваются состоянием напрямую: источником истины для `Resource`, `Request`, `Category` и `Summary` является один API. Оба клиента используют один вариант 02 и один контракт. Данные API живут в памяти; перезапуск или явный reset возвращает seed. Не сравнивайте клиенты на разных состояниях API: перед парной проверкой reset-ните один и тот же процесс.

### React: слои и владение состоянием

1. `src/main.tsx` монтирует приложение в React DOM, включает `StrictMode` и подключает Redux `Provider`.
2. `src/App.tsx` подключает `ThemeProvider` и `RouterProvider`. `src/app/router.tsx` задает вложенный layout, маршруты, route params, 404 и lazy imports.
3. `src/app/store.ts` объединяет RTK Query reducer/middleware с небольшим UI slice. `src/app/hooks.ts` предоставляет типизированные `useAppDispatch` и `useAppSelector`.
4. `src/features/catalog/selectionSlice.ts` хранит только ID выбранных товаров; серверные DTO не копируются в Redux. Сводные selection selectors используются layout/dashboard/catalog.
5. `src/shared/api/apiSlice.ts` — владелец серверного кэша: типизированные queries, mutations, providesTags и invalidatesTags. Аргумент списка включает query string, поэтому разные фильтры имеют отдельные cache keys. `config.ts`, `types.ts` и `errors.ts` централизуют адрес, DTO и нормализацию ошибок.
6. Feature-компоненты реализуют каталог, мастер заявки и форму товара. Страницы используют feature/shared-компоненты; `Layout`, `ResourceCard`, `StatusPanel` и `FieldError` переиспользуются между маршрутами.
7. Каталожные фильтры синхронизируются с URL через React Router. Поиск проходит через `useDebouncedValue`; URL задает аргумент RTK Query. Мастер заявки держит переходы в `useReducer`, а форма товара — локальные контролируемые значения и refs для focus.

### Сквозные потоки и границы системы

**Чтение каталога:** пользователь меняет фильтры → клиент записывает query parameters в URL → React передает строку аргументом RTK Query / Angular преобразует `queryParamMap` в `ResourceFilters` и RxJS поток → `GET /resources` → API проверяет параметры и фильтрует общий набор до пагинации → typed JSON response обновляет список и состояния загрузки/ошибки/пустого результата.

**Создание заявки:** мастер получает актуальный Resource → проверяет введенную quantity относительно доступности и показывает предварительную сумму → отправляет `POST /requests` с `resourceId`, `quantity`, `customerCode` и `Idempotency-Key` → API атомарно проверяет остаток, фиксирует `unitPriceMinor`/`totalMinor`, создает Request и уменьшает available → клиент обновляет данные Resource, Requests и Summary. Для одного и того же намерения при неопределенном исходе повторяются те же ключ и payload.

**Редактирование товара:** контролируемая React форма / typed Angular Reactive Form собирает данные и два поля варианта → `PATCH /resources/:id` отправляется с `expectedVersion` и demo role → API возвращает новую версию или `409 VERSION_CONFLICT` → клиент показывает конфликт и сохраняет введенные значения; после успеха перечитываются затронутые представления.

**Отмена:** `POST /requests/:id/cancel` меняет статус Active на Cancelled и возвращает остаток только один раз. Повторный cancel не должен повторно увеличивать available. API использует память процесса, а не постоянную БД; настоящей аутентификации, платежного провайдера и production authorization в учебном проекте нет.

### Angular: слои и владение состоянием

1. `src/main.ts` вызывает `bootstrapApplication`; `src/app/app.config.ts` регистрирует Router, HttpClient и functional interceptor.
2. `src/app/app.routes.ts` использует lazy `loadComponent`, route params, resolvers, demo role guard, dirty-form guard и wildcard route.
3. `core/api/` отделяет типизированные DTO и конфигурацию URL от `ApiService`, который строит `HttpParams` и выполняет HTTP-операции. `demo-role.interceptor.ts` добавляет открытый учебный заголовок к мутациям; он не является механизмом безопасности.
4. `core/state/` содержит три назначения: `SelectionService` хранит ID выбранных товаров в signal и вычисляет count через `computed`; `ResourceStateService` запускает перечитывание зависимых представлений после успешной мутации; `DemoRoleService` хранит учебную UI-роль.
5. Каталог связывает `queryParamMap` с RxJS `debounceTime`/`distinctUntilChanged`/`switchMap`, преобразует Observable в signal и показывает loading/data/error. `switchMap` отменяет подписку на устаревший запрос.
6. Редактор использует typed Reactive Forms, вложенный details group и `FormArray` тегов; валидаторы выделены отдельно. Компоненты отвечают за действия пользователя, сервис — за HTTP, а template — за представление.
7. `shared/` содержит повторно используемые standalone-компоненты, директивы и pure pipe. Inputs передают данные, Outputs сообщают действие, `ng-content` размещает контент контейнера.

## Полная карта исходного кода

Инвентарь проверен по текущему дереву `Starter_API/`, `react-client/` и `angular-client/`. Перечислены исходники, тесты, конфигурации и сопровождающие скрипты; `node_modules/`, `dist/` и кэш сборки не включены, поскольку это генерируемые файлы, а не исходный код.

### API и общие материалы

| Файл | Назначение |
|---|---|
| [`Starter_API/server.mjs`](../Starter_API/server.mjs) | Учебный HTTP API: маршруты, seed, фильтры, валидация, мутации, роли, версии и idempotency. |
| [`Starter_API/test_api.mjs`](../Starter_API/test_api.mjs) | 12 автоматизированных проверок самого API; не засчитываются вместо тестов двух клиентов. |
| [`Starter_API/variant_descriptors.json`](../Starter_API/variant_descriptors.json) | Метаданные вариантов и предметных полей; вариант 02 задает `sku` и `brand`. |
| [`Starter_API/package.json`](../Starter_API/package.json), [`Starter_API/package-lock.json`](../Starter_API/package-lock.json) | API-команды и зафиксированная конфигурация Node/npm; сервер не требует сторонних runtime-пакетов. |
| [`Starter_API/CONTRACT.md`](../Starter_API/CONTRACT.md) | Полный HTTP/JSON-контракт, ограничения, ошибки, заголовки и правила API. |
| [`Starter_API/README_UA.md`](../Starter_API/README_UA.md) | Запуск API и пояснения к учебной роли, данным и проверкам. |
| [`README.md`](../README.md) | Общие команды установки, запуска, проверок и ограничения проекта. |
| [`docs/PROJECT_PROTOCOL_UA.docx`](./PROJECT_PROTOCOL_UA.docx) | Рабочий протокол ручных/автоматических проверок, вопросы варианта и места для реальных доказательств. |
| [`docs/Student/`](./Student/) | Исходные задания, рубрика, карточки вариантов и шаблоны сдачи. |

### React (`react-client/src/`)

#### Старт приложения, router и store

| Файл | Назначение |
|---|---|
| [`main.tsx`](../react-client/src/main.tsx) | Входная точка; React root, StrictMode, Redux Provider, базовые стили. |
| [`App.tsx`](../react-client/src/App.tsx) | Корневые providers: ThemeProvider и RouterProvider. |
| [`app/router.tsx`](../react-client/src/app/router.tsx) | Data Router, nested routes, lazy screens, route params, error/404 fallbacks. |
| [`app/store.ts`](../react-client/src/app/store.ts) | Redux configureStore, RTK Query reducer/middleware, selection slice и типы RootState/AppDispatch. |
| [`app/hooks.ts`](../react-client/src/app/hooks.ts) | Типизированные Redux hooks. |
| [`App.css`](../react-client/src/App.css) | Компонентные стили, layout, формы, состояния и адаптивные правила. |
| [`index.css`](../react-client/src/index.css) | Глобальный reset и базовая типографика/стили. |
| [`setupTests.ts`](../react-client/src/setupTests.ts) | Регистрация jest-dom assertions в Vitest. |
| [`vite-env.d.ts`](../react-client/src/vite-env.d.ts) | TypeScript-типы Vite/import.meta. |

#### Features, страницы и повторно используемый UI

| Файл | Назначение |
|---|---|
| [`features/catalog/Catalog.tsx`](../react-client/src/features/catalog/Catalog.tsx) | Поиск, категория, цены, minAvailable, sort, URL, debounce, пагинация и состояния результата. |
| [`features/catalog/Catalog.test.tsx`](../react-client/src/features/catalog/Catalog.test.tsx) | Рендер каталога и сериализация фильтров/сброс страницы в URL. |
| [`features/catalog/selectionSlice.ts`](../react-client/src/features/catalog/selectionSlice.ts) | UI state выбранных товаров как массива ID и selectors. |
| [`features/catalog/selectionSlice.test.ts`](../react-client/src/features/catalog/selectionSlice.test.ts) | Добавление/удаление выбранного ID. |
| [`features/requests/RequestWizard.tsx`](../react-client/src/features/requests/RequestWizard.tsx) | Шаги заявки, `useReducer`, проверка остатка, сумма и создание с Idempotency-Key. |
| [`features/requests/RequestWizard.test.tsx`](../react-client/src/features/requests/RequestWizard.test.tsx) | Ограничение количества и повтор того же intent после ошибки. |
| [`features/admin/ResourceForm.tsx`](../react-client/src/features/admin/ResourceForm.tsx) | Создание/редактирование товара, локальные и серверные ошибки, `expectedVersion`, focus refs, предупреждение dirty form. |
| [`features/admin/ResourceForm.test.tsx`](../react-client/src/features/admin/ResourceForm.test.tsx) | Короткий SKU и сохранение ввода при серверной field error. |
| [`pages/Dashboard.tsx`](../react-client/src/pages/Dashboard.tsx) | Summary API и отображение выбранных товаров. |
| [`pages/ResourceDetail.tsx`](../react-client/src/pages/ResourceDetail.tsx) | Детали товара, состояния запроса и переход к заявке. |
| [`pages/Requests.tsx`](../react-client/src/pages/Requests.tsx) | Перечень заявок и отмена активной заявки. |
| [`pages/RequestDetail.tsx`](../react-client/src/pages/RequestDetail.tsx) | Деталь заявки, закрепленная цена/сумма и связанный товар. |
| [`pages/Admin.tsx`](../react-client/src/pages/Admin.tsx) | Таблица ресурсов для администрирования и действия создания/редактирования/архивирования. |
| [`pages/AdminCreate.tsx`](../react-client/src/pages/AdminCreate.tsx) | Маршрут-обертка создания, повторно использует ResourceForm. |
| [`pages/AdminEdit.tsx`](../react-client/src/pages/AdminEdit.tsx) | Загружает товар по id и передает ResourceForm callbacks/данные для редактирования. |
| [`pages/NotFound.tsx`](../react-client/src/pages/NotFound.tsx) | Экран неизвестного маршрута с возвратом в приложение. |
| [`shared/ui/Layout.tsx`](../react-client/src/shared/ui/Layout.tsx) | Навигация, outlet, счетчик выбранного и переключатель темы. |
| [`shared/ui/ResourceCard.tsx`](../react-client/src/shared/ui/ResourceCard.tsx) | Карточка ресурса с ценой, SKU, brand, доступностью и действием selection. |
| [`shared/ui/ResourceCard.test.tsx`](../react-client/src/shared/ui/ResourceCard.test.tsx) | Проверка отображения денег в гривнах/копейках. |
| [`shared/ui/StatusPanel.tsx`](../react-client/src/shared/ui/StatusPanel.tsx) | Единый UI для loading/empty/error и повторного действия. |
| [`shared/ui/FieldError.tsx`](../react-client/src/shared/ui/FieldError.tsx) | Сообщение ошибки, связанное с полем формы. |

#### API, context и hooks

| Файл | Назначение |
|---|---|
| [`shared/api/apiSlice.ts`](../react-client/src/shared/api/apiSlice.ts) | RTK Query endpoints, headers, tags и cache invalidation для ресурсов, заявок и summary. |
| [`shared/api/config.ts`](../react-client/src/shared/api/config.ts) | API base URL из `VITE_API_BASE_URL` с локальным fallback. |
| [`shared/api/types.ts`](../react-client/src/shared/api/types.ts) | TypeScript DTO: Category, Resource, Request, Summary и variant details. |
| [`shared/api/errors.ts`](../react-client/src/shared/api/errors.ts) | Нормализация сетевых/контрактных ошибок и field errors. |
| [`shared/context/ThemeContext.tsx`](../react-client/src/shared/context/ThemeContext.tsx) | React Context темы и hook доступа к нему. |
| [`shared/hooks/useDebouncedValue.ts`](../react-client/src/shared/hooks/useDebouncedValue.ts) | Переиспользуемый debounce hook с очисткой timeout. |
| [`shared/hooks/useDebouncedValue.test.ts`](../react-client/src/shared/hooks/useDebouncedValue.test.ts) | Проверяет последнее значение и очистку таймера при unmount. |
| [`shared/hooks/useDocumentTitle.ts`](../react-client/src/shared/hooks/useDocumentTitle.ts) | Hook синхронизации document title и cleanup. |
| [`shared/hooks/useDocumentTitle.test.ts`](../react-client/src/shared/hooks/useDocumentTitle.test.ts) | Проверяет установку и восстановление заголовка страницы. |

#### React project configuration

[`react-client/package.json`](../react-client/package.json) и [`package-lock.json`](../react-client/package-lock.json) задают зависимости/команды и lock; [`vite.config.ts`](../react-client/vite.config.ts) — Vite/Vitest; [`tsconfig.json`](../react-client/tsconfig.json), [`tsconfig.app.json`](../react-client/tsconfig.app.json), [`tsconfig.node.json`](../react-client/tsconfig.node.json) — TypeScript; [`.oxlintrc.json`](../react-client/.oxlintrc.json) — Oxlint; [`index.html`](../react-client/index.html) — Vite HTML entry.

### Angular (`angular-client/src/`)

#### Bootstrap, routes и core

| Файл | Назначение |
|---|---|
| [`main.ts`](../angular-client/src/main.ts) | Bootstrap standalone Angular application. |
| [`app/app.ts`](../angular-client/src/app/app.ts) | Корневой компонент shell/navigation/role toggle. |
| [`app/app.html`](../angular-client/src/app/app.html) | Шаблон корневой оболочки и RouterOutlet. |
| [`app/app.css`](../angular-client/src/app/app.css) | Стили корневого компонента/навигации. |
| [`app/app.config.ts`](../angular-client/src/app/app.config.ts) | App providers: Router, HttpClient, interceptor и общая конфигурация. |
| [`app/app.routes.ts`](../angular-client/src/app/app.routes.ts) | Lazy routes, resolver, editor guard, pending-changes guard и wildcard route. |
| [`app/app.spec.ts`](../angular-client/src/app/app.spec.ts) | Интеграционные проверки навигации и переключения demo-role. |
| [`app/core/api/api.config.ts`](../angular-client/src/app/core/api/api.config.ts) | Angular InjectionToken/configuration для API base URL. |
| [`app/core/api/models.ts`](../angular-client/src/app/core/api/models.ts) | Типизированные DTO, query фильтры и parser API errors. |
| [`app/core/api/api.service.ts`](../angular-client/src/app/core/api/api.service.ts) | Централизованный HttpClient: categories/resources/requests/summary и mutations. |
| [`app/core/api/api.service.spec.ts`](../angular-client/src/app/core/api/api.service.spec.ts) | HttpTestingController: query params, mutation headers, invalidation и error propagation. |
| [`app/core/api/demo-role.interceptor.ts`](../angular-client/src/app/core/api/demo-role.interceptor.ts) | Functional interceptor для демонстрационного X-Demo-Role на мутациях. |
| [`app/core/routing/guards.ts`](../angular-client/src/app/core/routing/guards.ts) | Guard редактора и CanDeactivate для несохраненных форм. |
| [`app/core/routing/resolvers.ts`](../angular-client/src/app/core/routing/resolvers.ts) | Загрузка категорий/ресурса перед отображением route и управляемые resolver errors. |
| [`app/core/state/demo-role.service.ts`](../angular-client/src/app/core/state/demo-role.service.ts) | Состояние учебной роли viewer/editor. |
| [`app/core/state/resource-state.service.ts`](../angular-client/src/app/core/state/resource-state.service.ts) | Signal invalidation token для повторного чтения после мутаций. |
| [`app/core/state/selection.service.ts`](../angular-client/src/app/core/state/selection.service.ts) | Selection IDs и derived count через signal/computed. |
| [`app/core/state/selection.service.spec.ts`](../angular-client/src/app/core/state/selection.service.spec.ts) | Проверка selection ID и вычисляемого количества. |

#### Angular feature-компоненты и валидаторы

| Файл | Назначение |
|---|---|
| [`app/features/dashboard/dashboard.component.ts`](../angular-client/src/app/features/dashboard/dashboard.component.ts) | Summary и избранные товары; обновление при invalidation. |
| [`app/features/catalog/catalog.component.ts`](../angular-client/src/app/features/catalog/catalog.component.ts) | Каталог, URL-фильтры, debounce/switchMap, paging, loading/empty/error. |
| [`app/features/catalog/catalog.validators.ts`](../angular-client/src/app/features/catalog/catalog.validators.ts) | Межпольная проверка min/max цены каталога. |
| [`app/features/catalog/catalog.validators.spec.ts`](../angular-client/src/app/features/catalog/catalog.validators.spec.ts) | Валидный равный диапазон и ошибка min > max. |
| [`app/features/resources/resource-detail.component.ts`](../angular-client/src/app/features/resources/resource-detail.component.ts) | Деталь товара и маршрут к созданию заявки. |
| [`app/features/requests/request-wizard.component.ts`](../angular-client/src/app/features/requests/request-wizard.component.ts) | Typed form заявки, signal/computed, проверка stock, idempotency key и submit. |
| [`app/features/requests/requests.component.ts`](../angular-client/src/app/features/requests/requests.component.ts) | Список заявок, отмена и перечитывание после invalidation. |
| [`app/features/requests/request-detail.component.ts`](../angular-client/src/app/features/requests/request-detail.component.ts) | Деталь заявки и связанные данные ресурса; повторное чтение при invalidation. |
| [`app/features/admin/admin.component.ts`](../angular-client/src/app/features/admin/admin.component.ts) | Админ-список ресурсов и archive/create/edit actions. |
| [`app/features/admin/resource-editor.component.ts`](../angular-client/src/app/features/admin/resource-editor.component.ts) | Typed Reactive Form, SKU/brand, price/available, FormArray tags, server errors/version conflicts. |
| [`app/features/admin/resource-editor.validators.ts`](../angular-client/src/app/features/admin/resource-editor.validators.ts) | Custom validators для trimmed lengths, integer и tags. |
| [`app/features/admin/resource-editor.validators.spec.ts`](../angular-client/src/app/features/admin/resource-editor.validators.spec.ts) | SKU boundaries и tags пустые/дубли/лимит. |
| [`app/features/access-denied.component.ts`](../angular-client/src/app/features/access-denied.component.ts) | Доступный UI redirect для роли без разрешения. |
| [`app/features/not-found.component.ts`](../angular-client/src/app/features/not-found.component.ts) | Контролируемый экран неизвестного маршрута/данных. |

#### Angular shared UI

| Файл | Назначение |
|---|---|
| [`app/shared/components/content-panel.component.ts`](../angular-client/src/app/shared/components/content-panel.component.ts) | Повторно используемая панель с `ng-content` для body/actions. |
| [`app/shared/components/resource-card.component.ts`](../angular-client/src/app/shared/components/resource-card.component.ts) | Компонент карточки, Input DTO/selection и Output действия; использует pipe/directive/panel. |
| [`app/shared/components/resource-card.component.spec.ts`](../angular-client/src/app/shared/components/resource-card.component.spec.ts) | Проверка output event и отсутствия мутации input. |
| [`app/shared/components/status-badge.component.ts`](../angular-client/src/app/shared/components/status-badge.component.ts) | Переиспользуемая метка статуса заявки/ресурса. |
| [`app/shared/directives/focus-first-invalid.directive.ts`](../angular-client/src/app/shared/directives/focus-first-invalid.directive.ts) | Фокус на первом invalid control формы после submit. |
| [`app/shared/directives/low-stock.directive.ts`](../angular-client/src/app/shared/directives/low-stock.directive.ts) | Attribute directive low-stock styling по наличию. |
| [`app/shared/pipes/money.pipe.ts`](../angular-client/src/app/shared/pipes/money.pipe.ts) | Pure pipe из minor units в гривны/копейки. |
| [`app/shared/pipes/money.pipe.spec.ts`](../angular-client/src/app/shared/pipes/money.pipe.spec.ts) | Проверка нулевой цены и копеек. |
| [`src/styles.css`](../angular-client/src/styles.css) | Глобальные стили, focus-visible и адаптивные правила Angular клиента. |
| [`src/index.html`](../angular-client/src/index.html) | HTML shell приложения. |

#### Angular project configuration

[`angular-client/package.json`](../angular-client/package.json), [`package-lock.json`](../angular-client/package-lock.json), [`angular.json`](../angular-client/angular.json) описывают зависимости, scripts и CLI; [`tsconfig.json`](../angular-client/tsconfig.json), [`tsconfig.app.json`](../angular-client/tsconfig.app.json), [`tsconfig.spec.json`](../angular-client/tsconfig.spec.json) — TypeScript. `.vscode/extensions.json`, `.vscode/launch.json`, `.vscode/tasks.json` содержат настройки редактора/запуска, а не runtime-логику.

### Вспомогательные shell-скрипты

| Файл | Назначение / предупреждение |
|---|---|
| [`setup_react.sh`](../setup_react.sh) | Историческая генерация React-структуры и файлов; внутри использует heredoc и перезаписывает код. Не запускать повторно на готовом клиенте. |
| [`setup_angular.sh`](../setup_angular.sh) | Исторически создает новый Angular CLI проект; не нужен для запуска готового приложения. |
| [`react-client/setup_tests.sh`](../react-client/setup_tests.sh) | Генерирует/перезаписывает тестовые файлы. Не запускать без просмотра diff и резервной копии. |
| [`react-client/setup_ui.sh`](../react-client/setup_ui.sh) | Генерирует UI-файлы, включая страницы/хуки; может перезаписать текущую реализацию. |
| [`react-client/setup_admin.sh`](../react-client/setup_admin.sh) | Генерирует API/admin/forms/router и страницы; destructive для существующих файлов. |
| [`react-client/setup_wizard.sh`](../react-client/setup_wizard.sh) | Генерирует wizard/API/list screens; может заменить текущие файлы. |
| [`react-client/fix_tests.sh`](../react-client/fix_tests.sh) | Исторический скрипт правок/генерации тестов; не часть runtime проекта. |
| [`react-client/fix_last_test.sh`](../react-client/fix_last_test.sh) | Удаляет прежний API slice test и создает UI test; не запускать без необходимости. |

## Контрактные детали и тонкие места

- API работает с ценой в целых копейках (`priceMinor`); UI показывает гривны.
- Для варианта 02 передавать только `details.sku` и `details.brand`. SKU должен быть уникален без учета регистра, включая архивные записи.
- Создание заявки передает `Idempotency-Key`. При повторе той же попытки с неопределенным результатом ключ и payload должны оставаться прежними.
- PATCH товара использует `expectedVersion`; `409 VERSION_CONFLICT` должен сообщаться пользователю без потери введенных данных.
- Резервирование атомарно уменьшает остаток; повторная отмена не должна повторно возвращать товар.
- Цена в существующей заявке фиксируется сервером при создании.
- Архивирование не должно обходить активные заявки. Ошибки 4xx/5xx должны быть видимы, а не превращаться в успех.
- `X-Demo-Role` и доступность кнопок на клиенте — демонстрация, не механизм защиты. Не использовать реальные персональные данные и не публиковать учебный API.

## Рекомендуемое продолжение

1. Запустить API и оба клиента и вручную пройти C01–C18, сверяясь с учебной рубрикой и индивидуальными требованиями варианта.
2. Проверить back/forward браузера для фильтров, комбинации фильтров с пустыми результатами, сетевую ошибку GET с повтором, создание/редактирование товара, `409` версии без потери ввода, создание/повтор заявки с тем же ключом, конфликт остатка, повтор отмены, архивацию и обновление кэша.
3. Составить таблицу покрытия критериев C01–C18 по обоим клиентам; не заявлять прохождение критерия только на основании компиляции или теста изолированного компонента.
4. Проверить формат и требования к ответам карточки варианта и итоговому отчету, перечисленные в учебных материалах.
5. При изменениях снова выполнить тесты и production builds, указанные в [`README.md`](../README.md).

## Аудит по заданию и рубрике (26 ноября 2026 года)

Сверено с [`01_Module2_Assignment_UA.pdf`](./Student/01_Module2_Assignment_UA.pdf), [`02_Module2_Variants_UA.pdf`](./Student/02_Module2_Variants_UA.pdf), карточкой [`Variant_02.pdf`](./Student/Variant_Cards/Variant_02.pdf), [`RUBRIC_UA.txt`](./Student/Templates/RUBRIC_UA.txt), [`CHECKLIST_UA.txt`](./Student/Templates/CHECKLIST_UA.txt) и шаблонами отчета, решений и декларации AI. В репозитории эти материалы находятся в `docs/Student/`, а не в отдельном каталоге `docx`; для проверки использованы задания PDF и связанные с ними текстовые шаблоны.

### Краткий вывод

**Подтвердить максимальный балл 30/30 по текущим артефактам нельзя.** Код обоих клиентов реализует значительную часть требований; тесты и сборки проходят. Однако полный ручной протокол C01–C18, итоговый PDF-отчет и требуемые материалы карточки варианта не представлены, защита D1–D3 еще не проведена. Обнаружены также два поведения, которые следует исправить или явно проверить, прежде чем претендовать на максимум.

Это инженерная оценка готовности, а не официальная оценка преподавателя. Защита оценивается по самостоятельной демонстрации; заранее присвоить баллы D1–D3 по коду невозможно.

### Риски, влияющие на баллы

| Приоритет | Требование | Факт и доказательство | Что нужно сделать |
|---|---|---|---|
| Блокирующий для заявления о максимуме | C01–C18, `R6`, `A6` | Фактические записи PASS/FAIL по 18 сценариям для обоих клиентов в репозитории не найдены. Ручные проверки клавиатуры и ширин 360/1280 px также не зафиксированы. | Запустить API и оба SPA, выполнить сценарии из методички на согласованном seed, записать результаты и доказательства в CHECKLIST. Не подменять ручную проверку прохождением unit-тестов. |
| Блокирующий для полного комплекта сдачи | Отчет и материалы варианта 02 | В `docs/Student/` находятся пустые шаблоны, но не заполненный отчет на 8–12 страниц, не ответы на 10 вопросов V02-R1…R5 и V02-A1…A5, не два проверенных технических решения и не заполненная декларация AI. `PROJECT_HANDOFF.md` не заменяет PDF-отчет. | Подготовить документы из шаблонов; привязать каждый ответ к файлу/функции и примеру; указать фактические команды, результаты тестов, таблицу C01–C18 и известные ограничения. |
| Высокий | C17, React Router / `R3` | В [`router.tsx`](../react-client/src/app/router.tsx) маршруты `/admin` и редактирования не защищены ролью; поиск по React-коду обнаруживает заголовок `X-Demo-Role` только в мутациях API. В Angular есть demo-role guard и переключатель роли, но соответствующего React UI/guard нет. | Добавить в React демонстрационную роль viewer/editor и UI-защиту маршрутов админки; оставить серверную проверку авторитетной. Затем проверить viewer и editor в обоих клиентах. |
| Высокий | C12, `R5`, `A5` | В [`RequestWizard.tsx`](../react-client/src/features/requests/RequestWizard.tsx) и [`request-wizard.component.ts`](../angular-client/src/app/features/requests/request-wizard.component.ts) ключ сохраняется при возврате назад и редактировании payload. Если предыдущий запрос фактически был принят, повтор с измененным payload и прежним ключом вернет `409 IDEMPOTENCY_CONFLICT`. | Связать ключ с неизменяемым намерением: при повторе того же payload использовать прежний ключ; после изменения payload явно начать новое намерение с новым ключом. Добавить тест на неизменный retry и на изменение количества после неопределенного результата. |
| Средний | Воспроизводимость, `R6`, `A6` | README содержит запуск, `npm ci`, тесты и сборки, но не перечисляет фактические версии Node/npm/React/Router/Redux Toolkit/Angular/TypeScript/браузера и не описывает явный reset API. Lock-файлы присутствуют. | Зафиксировать реальные версии проверенной среды и команду reset из контракта API. Не выдумывать версию браузера — записать ее при ручной проверке. |
| Средний | Доказательства асинхронности и согласования кэша, `R2`, `R4`, `A3`, `A5` | Код React использует ключ RTK Query по фильтрам и invalidation tags; Angular применяет `switchMap` и общий invalidation signal. Имеющиеся тесты проверяют debounce cleanup, фильтры, API/ошибку и отдельные validators, но не фиксируют искусственно замедленный первый запрос, изменение двух экранов после мутации или полный сценарий повторной отмены. | Добавить или выполнить управляемые проверки C05/C13/C15; записать их фактические результаты. |

### Сопоставление критериев 12 + 12

Оценки ниже — **не выставленные баллы**, а консервативный диапазон риска по доступному коду и доказательствам. Верхняя граница предполагает успешную ручную демонстрацию; без нее критерии, прямо требующие доказательств, могут быть оценены ниже.

| Критерий | Текущее подтверждение | Риск доработки/доказательства |
|---|---|---|
| R1 Архитектура и компоненты | TypeScript, разбиение по функциям, UI-компоненты и отдельный API slice/state | Подготовить схему потока данных и показать один сквозной сценарий |
| R2 Hooks и жизненный цикл | `useReducer`, custom hooks, cleanup debounce; есть соответствующие тесты | Нет проверки старого медленного ответа против нового; показать актуальность результата |
| R3 React Router | Data Router, nested layout, параметры, lazy chunks, URL-фильтры и Not Found | Нет React demo-role guard; нет зафиксированных direct URL, Back/Forward, unknown ID |
| R4 Redux Toolkit / RTK Query | Selection slice хранит ID; queries/mutations и invalidation tags реализованы | Нет теста сквозной актуализации списка/detail/summary после mutation |
| R5 Формы и сценарии | Проверки полей, серверные ошибки, сохранение ввода, expectedVersion и idempotency | Не обработана смена payload как новое намерение с новым ключом; нет записанных C08–C14 |
| R6 Качество и воспроизводимость | React: 10 тестовых сценариев; build проходит; labels, focus styles и responsive CSS есть | Нет 18-сценарного протокола, ручной проверки размеров/клавиатуры и отдельного итогового отчета |
| A1 Компоненты и DI | Standalone, сервисы, переиспользуемые компоненты, output-события, pipe/directives и `ng-content` | Показать в отчете примеры контрактов и жизненного цикла |
| A2 Angular Router | Lazy routes, resolver, demo-role guard, dirty-form guard, wildcard route | Нет зафиксированного прохода прямых URL и Back/Forward |
| A3 Signals и RxJS | Signals/computed и query flow с `debounceTime`, `distinctUntilChanged`, `switchMap` | Нужен управляемый тест задержанных ответов и доказательство отмены устаревшего результата |
| A4 Reactive Forms | Typed формы, `FormArray`, проверки тегов, SKU, цены и диапазона | Нужны компонентные сценарии ошибочного ввода, исправления и сохранения данных после серверной ошибки |
| A5 HttpClient и сервис | Типизированный API, interceptor роли, expectedVersion, idempotency header; HTTP errors не маскируются | Общая проблема нового payload/старого idempotency key; нет полного ручного 409/500/retry протокола |
| A6 Качество и воспроизводимость | Angular: 11 тестовых сценариев; build проходит; responsive CSS и focus styles есть | Нет ручного протокола, зафиксированной браузерной проверки, PDF-отчета и записанных версий в README |

Подтверждено численное требование «не менее шести» автоматизированных проверок на клиент: React — 10, Angular — 11 по последним успешным запускам. Это само по себе **не означает** максимальный R6/A6: важны содержательность сценариев, связанные с ними требования и результаты ручной проверки.

### Перед заявлением о готовности на максимум

1. Закрыть React C17: demo viewer/editor guard и проверка поведения обоих клиентов.
2. Исправить жизненный цикл idempotency key после изменения payload; покрыть безопасный retry и новое намерение тестами.
3. Пройти C01–C18 для React и Angular и заполнить фактический CHECKLIST, включая клавиатуру и 360/1280 px.
4. Создать предусмотренный методичкой PDF на 8–12 страниц, все 10 ответов Variant 02, два решения и правдивую AI-декларацию.
5. Дополнить README фактическими версиями и reset-инструкцией; выполнить чистую установку по lock, тесты и сборки.
6. Подготовить защиту отдельно: D1 объяснение кода, D2 диагностика, D3 малая изменение с позитивной и граничной проверкой. Максимум за защиту зависит от демонстрации, а не от наличия текста в handoff.

## Состояние Git

На момент проверки Git показывал измененный `.gitignore` и неотслеживаемые проектные каталоги (`Starter_API/`, `angular-client/`, `docs/`, `react-client/` и setup-скрипты). Эти изменения не были очищены или откатаны. Перед staging/commit обязательно проверьте актуальный `git status`; не удаляйте чужие незакоммиченные данные.
