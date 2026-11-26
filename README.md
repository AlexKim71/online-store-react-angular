# Online Store — вариант 02

Учебный проект онлайн-магазина с общим локальным API и двумя отдельными SPA-клиентами: React и Angular. Клиенты работают с одним набором демонстрационных данных через API, запущенный на `127.0.0.1:4000`.

## Требования

- Node.js `>=22.12.0` для Starter API.
- npm, устанавливаемый вместе с Node.js.

## Установка

Выполните `npm ci` по очереди в каждом каталоге приложения:

```bash
cd Starter_API && npm ci
cd ../react-client && npm ci
cd ../angular-client && npm ci
```

## Запуск

Запустите каждый процесс в отдельном терминале:

```bash
# Терминал 1: API, вариант 02
cd Starter_API
node server.mjs --variant 2 --port 4000
```

```bash
# Терминал 2: React, http://localhost:5173
cd react-client
npm run dev
```

```bash
# Терминал 3: Angular, http://localhost:4200
cd angular-client
npm start
```

API доступно по адресу `http://127.0.0.1:4000/api`; метаданные активного варианта — `http://127.0.0.1:4000/api/meta`. Seed содержит три категории, 24 товара и восемь заявок. Состояние хранится в памяти и возвращается к seed после перезапуска API.

## Проверки

Запускать из каталога соответствующего проекта:

```bash
cd Starter_API && npm test
cd react-client && npm test -- --run && npm run build
cd angular-client && npm test -- --watch=false && npm run build
```

Проверенные результаты: API — 12 тестов; React — 7 файлов / 10 тестов и production build; Angular — 7 файлов / 11 тестов и production build. Автоматические проверки не заменяют полный ручной проход сценариев задания. Состояние проверки и карту проекта см. в [`docs/PROJECT_HANDOFF.md`](./docs/PROJECT_HANDOFF.md).

## Ограничения безопасности

Это локальное учебное API, не production-система. `X-Demo-Role: editor` — демонстрационный заголовок, который можно подделать; он не является настоящей аутентификацией или авторизацией. Используйте только вымышленные учебные данные, не публикуйте сервер и не вводите реальные персональные данные.