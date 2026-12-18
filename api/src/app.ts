import cors from "cors";
import express from "express";
import { env } from "./config/env.js";
import { errorHandler, notFoundHandler } from "./middlewares/error.middleware.js";
import { routes } from "./routes/index.js";

export const app = express();

// Necessário atrás do proxy do Render para o rate limit enxergar o IP real.
app.set("trust proxy", 1);
app.disable("x-powered-by");

app.use(cors({ origin: env.CORS_ORIGIN }));
app.use(express.json({ limit: "100kb" }));

app.use(routes);

app.use(notFoundHandler);
app.use(errorHandler);
