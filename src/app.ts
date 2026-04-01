import express from "express";
import cors from "cors";
import * as dotenv from "dotenv";
import swaggerUi from "swagger-ui-express";
import openapiSpec from "./docs/openapi.js";

import clientsRouter from "./routes/clients.routes.js";
import adminRouter from "./routes/admin.routes.js";
import flowersRouter from "./routes/flowers.routes.js";
import containersRouter from "./routes/containers.routes.js";
import bouquetsRouter from "./routes/bouquets.routes.js";
import ordersRouter from "./routes/orders.routes.js";
import { SERVICE_URL } from "./config/serviceUrl.js";

dotenv.config();

const app = express();
const port = process.env.PORT ? Number(process.env.PORT) : 3000;

app.use(cors());
app.use(express.json());

// Swagger (в проде ограничить доступом)
app.use("/docs", swaggerUi.serve, swaggerUi.setup(openapiSpec, {
  swaggerOptions: { persistAuthorization: true },
}));
app.get("/docs.json", (_req, res) => res.json(openapiSpec));

app.get("/health", (_req, res) => res.json({ ok: true }));

app.use("/clients", clientsRouter);
app.use("/auth", adminRouter);               // POST /auth/login, GET /auth/me
app.use("/flowers", flowersRouter);          // GET открыт, изменения — только админ
app.use("/containers", containersRouter);    // GET открыт, изменения — только админ
app.use("/bouquets", bouquetsRouter);        // GET открыт, изменения — только админ
app.use("/orders", ordersRouter);            // только админ

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
  console.log("Supabase REST base:", SERVICE_URL.CLIENTS.replace(/clients$/, ""));
});

export default app;