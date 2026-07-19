import { PrismaClient } from "@prisma/client";

import { logger } from "../config/logger.config";

export const prisma = new PrismaClient({
  log: [
    { emit: "event", level: "error" },
    { emit: "event", level: "warn" }
  ]
});

prisma.$on("error", (event: unknown) => {
  logger.error("Prisma error", event);
});

prisma.$on("warn", (event: unknown) => {
  logger.warn("Prisma warning", event);
});

export const connectPrisma = async (): Promise<void> => {
  await prisma.$connect();
  logger.info("Database connection established");
};

export const disconnectPrisma = async (): Promise<void> => {
  await prisma.$disconnect();
  logger.info("Database connection closed");
};
