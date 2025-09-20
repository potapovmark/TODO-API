# TODO API

Простой API для задач на Express.js

## Запуск

```bash
npm install
npm run dev
```

## Endpoints

- `GET /api/todos` - все задачи
- `POST /api/todos` - создать задачу
- `PUT /api/todos/:id` - обновить
- `DELETE /api/todos/:id` - удалить

## Пример

```bash
curl -X POST http://localhost:3000/api/todos -H "Content-Type: application/json" -d '{"title":"test"}'
```

Всё.
