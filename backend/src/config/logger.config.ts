import path from "path";
import winston from "winston";

import { env } from "./env.config";

const isProduction = env.NODE_ENV === "production";

export const logger = winston.createLogger({
  level: env.LOG_LEVEL,
  defaultMeta: {
    service: "fleetbridge-api",
    environment: env.NODE_ENV
  },
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.splat(),
    isProduction ? winston.format.json() : winston.format.prettyPrint()
  ),
  transports: [
    new winston.transports.Console(),
    ...(isProduction
      ? []
      : [
          new winston.transports.File({
            filename: path.join("logs", "error.log"),
            level: "error"
          }),
          new winston.transports.File({
            filename: path.join("logs", "combined.log")
          })
        ])
  ]
});
