import { prisma } from "./prisma.client";

export const checkDatabaseConnection = async (): Promise<boolean> => {
  await prisma.$queryRaw`SELECT 1`;
  return true;
};
