import { CorsOptions } from "cors";
import { env } from "./env.config";

const allowedOrigins = env.CORS_ORIGIN.split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

console.log("CORS_ORIGIN from env:", env.CORS_ORIGIN);
console.log("Allowed Origins:", allowedOrigins);

export const corsOptions: CorsOptions = {
  origin(origin, callback) {
    console.log("Incoming Origin:", origin);

    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
      return;
    }

    callback(new Error("Not allowed by CORS"));
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "X-Request-Id"],
};