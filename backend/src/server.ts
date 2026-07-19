import http from "http";

import app from "./app";
import { env } from "./config/env.config";
import { logger } from "./config/logger.config";
import { connectPrisma, disconnectPrisma } from "./database/prisma.client";

const server = http.createServer(app);

const startServer = async (): Promise<void> => {
  await connectPrisma();

  server.listen(env.PORT, () => {
    logger.info("FleetBridge API server started", {
      environment: env.NODE_ENV,
      port: env.PORT,
      apiPrefix: env.API_PREFIX
    });
  });
};

void startServer().catch((error) => {
  logger.error("Failed to start server", { error });
  process.exit(1);
});

const shutdown = async (signal: string): Promise<void> => {
  logger.info("Shutdown signal received", { signal });

  server.close(async (error?: Error) => {
    if (error) {
      logger.error("Error while closing HTTP server", { error });
      process.exit(1);
    }

    await disconnectPrisma();
    logger.info("Server shutdown complete");
    process.exit(0);
  });
};

process.on("SIGTERM", () => {
  void shutdown("SIGTERM");
});

process.on("SIGINT", () => {
  void shutdown("SIGINT");
});

process.on("unhandledRejection", (reason) => {
  logger.error("Unhandled promise rejection", { reason });
});

process.on("uncaughtException", (error) => {
  logger.error("Uncaught exception", { error });
  process.exit(1);
});
