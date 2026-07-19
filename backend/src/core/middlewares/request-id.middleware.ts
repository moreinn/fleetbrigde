import { NextFunction, Request, Response } from "express";

import { REQUEST_ID_HEADER } from "../constants/http.constant";
import { createRequestId } from "../utils/request-id.util";

export const requestIdMiddleware = (req: Request, res: Response, next: NextFunction): void => {
  const incomingRequestId = req.header(REQUEST_ID_HEADER);
  const requestId = incomingRequestId?.trim() || createRequestId();

  res.setHeader(REQUEST_ID_HEADER, requestId);
  res.locals.requestId = requestId;

  next();
};
