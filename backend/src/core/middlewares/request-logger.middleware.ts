import morgan from "morgan";

import { logger } from "../../config/logger.config";

const stream = {
  write: (message: string): void => {
    logger.http(message.trim());
  }
};

export const requestLoggerMiddleware = morgan(
  ":method :url :status :res[content-length] - :response-time ms",
  { stream }
);
