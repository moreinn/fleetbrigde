import crypto from "crypto";

export const createRequestId = (): string => crypto.randomUUID();
