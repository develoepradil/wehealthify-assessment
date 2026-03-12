export class ApiError extends Error {
  statusCode: number;
  isOperational: boolean;

  constructor(
    statusCode: number,
    message: string,
    isOperational = true,
    stack?: string
  ) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    this.name = 'ApiError';
    if (stack) this.stack = stack;
    else if (Error.captureStackTrace) Error.captureStackTrace(this, ApiError);
  }
}
