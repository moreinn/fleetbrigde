export type ApiMeta = Record<string, unknown>;

export type SuccessResponse<T> = {
  success: true;
  message: string;
  data: T;
  meta?: ApiMeta;
};

export type ErrorResponse = {
  success: false;
  message: string;
  error: {
    code: string;
    details: unknown;
  };
  meta?: ApiMeta;
};

export const successResponse = <T>(
  message: string,
  data: T,
  meta?: ApiMeta
): SuccessResponse<T> => ({
  success: true,
  message,
  data,
  ...(meta ? { meta } : {})
});

export const errorResponse = (
  message: string,
  code: string,
  details: unknown = null,
  meta?: ApiMeta
): ErrorResponse => ({
  success: false,
  message,
  error: {
    code,
    details
  },
  ...(meta ? { meta } : {})
});
