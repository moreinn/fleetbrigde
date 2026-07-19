import compression from "compression";
import cors from "cors";
import express, { Application } from "express";
import helmet from "helmet";

import { env } from "./config/env.config";
import { corsOptions } from "./config/cors.config";
import { apiLimiter } from "./config/rate-limit.config";
import { errorMiddleware } from "./core/middlewares/error.middleware";
import { notFoundMiddleware } from "./core/middlewares/not-found.middleware";
import { requestIdMiddleware } from "./core/middlewares/request-id.middleware";
import { requestLoggerMiddleware } from "./core/middlewares/request-logger.middleware";
import routes from "./routes";

const app: Application = express();

app.disable("x-powered-by");
app.set("trust proxy", 1);

app.use(helmet());
app.use(cors(corsOptions));
app.use(compression());
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));
app.use(requestIdMiddleware);
app.use(requestLoggerMiddleware);
app.use(apiLimiter);

app.use(env.API_PREFIX, routes);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;
