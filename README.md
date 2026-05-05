# Fastify Pug Users

Контрольная точка по Fastify.

## Что реализовано

- `GET /` — Pug-страница с кнопкой `сделать запрос на АПИ`.
- `GET /api` — возвращает строку `Запрос прошел успешно`.
- Клиентский JS находится в `public/js/main.js`.
- Статика раздаётся через `fastify-static`.
- HTML не инлайновый, страницы находятся в `views`.
- Используется шаблонизатор Pug.
- `GET /users` — Pug-шаблон со списком пользователей.
- `GET /users/create` — Pug-шаблон с формой создания пользователя.
- `POST /users` — принимает данные формы и добавляет пользователя в массив.

## Запуск

```bash
npm install
npm start
```

После запуска открыть:

```text
http://localhost:3000
http://localhost:3000/users
http://localhost:3000/users/create
```

## Ссылка на репозиторий

После публикации на GitHub:

```text
https://github.com/<ваш-login>/fastify-pug-users
```
