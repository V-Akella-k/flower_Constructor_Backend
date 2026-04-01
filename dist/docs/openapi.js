const openapiSpec = {
    openapi: "3.0.3",
    info: {
        title: "Flower Constructor API",
        version: "1.0.0",
        description: "JWT-авторизация админа, публичная заявка клиента, и защищённый CRUD по таблицам Supabase.",
    },
    servers: [{ url: "http://localhost:3000" }],
    components: {
        securitySchemes: {
            bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" },
        },
        schemas: {
            AdminLoginRequest: {
                type: "object",
                required: ["login", "password"],
                properties: {
                    login: { type: "string", example: "admin" },
                    password: { type: "string", example: "secret" },
                },
            },
            AdminLoginResponse: {
                type: "object",
                properties: {
                    token: { type: "string" },
                    admin: {
                        type: "object",
                        properties: {
                            admin_id: { type: "integer" },
                            name: { type: "string" },
                            login: { type: "string" },
                        },
                    },
                },
            },
            ClientApplicationRequest: {
                type: "object",
                required: ["name", "email", "phone"],
                properties: {
                    name: { type: "string", example: "Иван" },
                    company: { type: "string", nullable: true, example: "ООО Ромашка" },
                    email: { type: "string", format: "email", example: "ivan@mail.com" },
                    phone: { type: "string", example: "+79991234567" },
                },
            },
            ClientApplicationResponse: {
                type: "object",
                properties: {
                    ok: { type: "boolean" },
                    message: { type: "string" },
                    client: { type: "object", nullable: true, additionalProperties: true },
                },
            },
            Client: {
                type: "object",
                properties: {
                    name: { type: "string" },
                    company: { type: "string", nullable: true },
                    email: { type: "string" },
                    phone: { type: "string" },
                },
            },
            Flower: {
                type: "object",
                properties: {
                    flower_id: { type: "integer", readOnly: true },
                    name: { type: "string" },
                    img: { type: "string", nullable: true },
                    model_link: { type: "string", nullable: true },
                    color: { type: "string", nullable: true },
                },
            },
            Container: {
                type: "object",
                properties: {
                    container_id: { type: "integer", readOnly: true },
                    name: { type: "string" },
                    img: { type: "string", nullable: true },
                    model_link: { type: "string", nullable: true },
                },
            },
            Bouquet: {
                type: "object",
                properties: {
                    bouquet_id: { type: "integer", readOnly: true },
                    flower_id: { type: "integer" },
                    container_id: { type: "integer" },
                },
            },
            Order: {
                type: "object",
                properties: {
                    order_id: { type: "integer", readOnly: true },
                    client_id: { type: "integer" },
                    date: { type: "string", format: "date-time", nullable: true },
                    confirmed: { type: "boolean", nullable: true },
                },
            },
            ErrorResponse: {
                type: "object",
                properties: {
                    message: { type: "string" },
                },
            },
        },
    },
    paths: {
        "/health": {
            get: {
                summary: "Проверка здоровья",
                responses: {
                    200: {
                        description: "OK",
                        content: { "application/json": { schema: { type: "object", properties: { ok: { type: "boolean" } } } } },
                    },
                },
            },
        },
        // Auth
        "/auth/login": {
            post: {
                summary: "Логин админа (получить JWT)",
                requestBody: {
                    required: true,
                    content: { "application/json": { schema: { $ref: "#/components/schemas/AdminLoginRequest" } } },
                },
                responses: {
                    200: {
                        description: "Успех",
                        content: { "application/json": { schema: { $ref: "#/components/schemas/AdminLoginResponse" } } },
                    },
                    400: { description: "Ошибка запроса", content: { "application/json": { schema: { $ref: "#/components/schemas/ErrorResponse" } } } },
                    401: { description: "Неверные креды", content: { "application/json": { schema: { $ref: "#/components/schemas/ErrorResponse" } } } },
                },
            },
        },
        "/auth/me": {
            get: {
                summary: "Текущий админ из токена",
                security: [{ bearerAuth: [] }],
                responses: {
                    200: { description: "OK" },
                    401: { description: "Нет/битый токен" },
                },
            },
        },
        // Clients (заявка)
        "/clients": {
            get: {
                summary: "Список клиентов (только админ)",
                security: [{ bearerAuth: [] }],
                responses: {
                    200: { description: "OK", content: { "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/Client" } } } } },
                },
            },
            post: {
                summary: "Публичная заявка клиента",
                requestBody: {
                    required: true,
                    content: { "application/json": { schema: { $ref: "#/components/schemas/ClientApplicationRequest" } } },
                },
                responses: {
                    201: { description: "Создано", content: { "application/json": { schema: { $ref: "#/components/schemas/ClientApplicationResponse" } } } },
                    400: { description: "Ошибка валидации", content: { "application/json": { schema: { $ref: "#/components/schemas/ClientApplicationResponse" } } } },
                    500: { description: "Серверная ошибка", content: { "application/json": { schema: { $ref: "#/components/schemas/ClientApplicationResponse" } } } },
                },
            },
        },
        // Flowers
        "/flowers": {
            get: {
                summary: "Список цветов (публично)",
                responses: {
                    200: { description: "OK", content: { "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/Flower" } } } } },
                },
            },
            post: {
                summary: "Создать цветок (только админ)",
                security: [{ bearerAuth: [] }],
                requestBody: { required: true, content: { "application/json": { schema: { $ref: "#/components/schemas/Flower" } } } },
                responses: { 201: { description: "Создано" }, 401: { description: "Нет токена" } },
            },
        },
        "/flowers/{id}": {
            patch: {
                summary: "Обновить цветок (только админ)",
                security: [{ bearerAuth: [] }],
                parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
                requestBody: { required: true, content: { "application/json": { schema: { type: "object", additionalProperties: true } } } },
                responses: { 200: { description: "OK" }, 401: { description: "Нет токена" } },
            },
            delete: {
                summary: "Удалить цветок (только админ)",
                security: [{ bearerAuth: [] }],
                parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
                responses: { 200: { description: "OK" }, 401: { description: "Нет токена" } },
            },
        },
        // Containers
        "/containers": {
            get: {
                summary: "Список контейнеров (публично)",
                responses: {
                    200: { description: "OK", content: { "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/Container" } } } } },
                },
            },
            post: {
                summary: "Создать контейнер (только админ)",
                security: [{ bearerAuth: [] }],
                requestBody: { required: true, content: { "application/json": { schema: { $ref: "#/components/schemas/Container" } } } },
                responses: { 201: { description: "Создано" }, 401: { description: "Нет токена" } },
            },
        },
        "/containers/{id}": {
            patch: {
                summary: "Обновить контейнер (только админ)",
                security: [{ bearerAuth: [] }],
                parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
                requestBody: { required: true, content: { "application/json": { schema: { type: "object", additionalProperties: true } } } },
                responses: { 200: { description: "OK" }, 401: { description: "Нет токена" } },
            },
            delete: {
                summary: "Удалить контейнер (только админ)",
                security: [{ bearerAuth: [] }],
                parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
                responses: { 200: { description: "OK" }, 401: { description: "Нет токена" } },
            },
        },
        // Bouquets
        "/bouquets": {
            get: {
                summary: "Список букетов (публично)",
                responses: {
                    200: { description: "OK", content: { "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/Bouquet" } } } } },
                },
            },
            post: {
                summary: "Создать букет (только админ)",
                security: [{ bearerAuth: [] }],
                requestBody: { required: true, content: { "application/json": { schema: { $ref: "#/components/schemas/Bouquet" } } } },
                responses: { 201: { description: "Создано" }, 401: { description: "Нет токена" } },
            },
        },
        "/bouquets/{id}": {
            patch: {
                summary: "Обновить букет (только админ)",
                security: [{ bearerAuth: [] }],
                parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
                requestBody: { required: true, content: { "application/json": { schema: { type: "object", additionalProperties: true } } } },
                responses: { 200: { description: "OK" }, 401: { description: "Нет токена" } },
            },
            delete: {
                summary: "Удалить букет (только админ)",
                security: [{ bearerAuth: [] }],
                parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
                responses: { 200: { description: "OK" }, 401: { description: "Нет токена" } },
            },
        },
        // Orders (все — только админ)
        "/orders": {
            get: {
                summary: "Список заказов (только админ)",
                security: [{ bearerAuth: [] }],
                responses: { 200: { description: "OK" }, 401: { description: "Нет токена" } },
            },
            post: {
                summary: "Создать заказ (только админ)",
                security: [{ bearerAuth: [] }],
                requestBody: { required: true, content: { "application/json": { schema: { $ref: "#/components/schemas/Order" } } } },
                responses: { 201: { description: "Создано" }, 401: { description: "Нет токена" } },
            },
        },
        "/orders/{id}": {
            patch: {
                summary: "Обновить заказ (только админ)",
                security: [{ bearerAuth: [] }],
                parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
                requestBody: { required: true, content: { "application/json": { schema: { type: "object", additionalProperties: true } } } },
                responses: { 200: { description: "OK" }, 401: { description: "Нет токена" } },
            },
            delete: {
                summary: "Удалить заказ (только админ)",
                security: [{ bearerAuth: [] }],
                parameters: [{ name: "id", in: "path", required: true, schema: { type: "integer" } }],
                responses: { 200: { description: "OK" }, 401: { description: "Нет токена" } },
            },
        },
    },
};
export default openapiSpec;
