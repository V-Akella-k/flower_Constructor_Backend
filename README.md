# 3D Flower Constructor - Backend

**Описание проекта**
Бэкенд для веб приложения 3D конструктора цветов
Отвечает за:

- Получение 3D моделей цветов, ваз и корзин
- Добавление/удаление моделей (для админов)
- Сохранение и получение прогресса конструктора

---

## Технологии

- Node.js + TS
- Express.js
- PostgreSQL + Prisma ORM
- Cors, dotenv
- Nodemon
- Swagger / OpenAPI для документации и тестирования API
- (Для хранения 3D моделей пока локальная папка `/uploads`, в будущем S3/MinIO)

## Быстрый старт

```console
git clone https://github.com/Sponk1/flower-constructor-backend.git
cd flower-constructor-backend
npm install
npm run dev
```

_Когда появится БД_

```
DATABASE_URL=postgresql://username:password@host:port/dbname
PORT=3000
```

## Стандарт кода

- Принципы [SOLID](https://habr.com/ru/companies/ruvds/articles/426413)
- Принципы [DRY](https://habr.com/ru/companies/itelma/articles/546372)
- Принципы [ООП](https://habr.com/ru/companies/otus/articles/764266)
- Для каждой отдельной задачи создается ветка формата:

  `fix/...`

  `feat(или feature)/...`

  `refactor/...`

  `hotfix/...`

- Коммиты создаются вида:

  `fix: ...`

  `feat: ...`

  `refactor: ...`

  ## Схема БД
  ![alt text](image.png)
