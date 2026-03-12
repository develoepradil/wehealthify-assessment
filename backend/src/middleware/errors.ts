import type { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
import { ApiError } from '../utils';

const isProduction = process.env.NODE_ENV === "production";

const statusMessages: Record<number, string> = {
    400: "Bad Request",
    401: "Unauthorized",
    404: "Not Found",
    500: "Internal Server Error",
};

export function errorConverter(err: unknown, _req: Request, _res: Response, next: NextFunction): void {
    let error = err;
    if (!(error instanceof ApiError)) {
        const statusCode = error instanceof mongoose.Error ? 400 : ((error as { statusCode?: number }).statusCode ?? 500);
        const message = (error instanceof Error ? error.message : null) || statusMessages[statusCode] || "Internal Server Error";
        error = new ApiError(statusCode, message, statusCode < 500, (error as Error).stack);
    }
    next(error);
}

export function errorHandler(err: ApiError, _req: Request, res: Response, _next: NextFunction): void {
    let { statusCode, message } = err;
    if (isProduction && !err.isOperational) {
        statusCode = 500;
        message = statusMessages[500];
    }

    const response: { code: number; message: string; stack?: string } = {
        code: statusCode,
        message,
    };
    if (!isProduction && err.stack) {
        response.stack = err.stack;
    }

    if (!isProduction && statusCode >= 500) {
        console.error(err);
    }

    res.status(statusCode).json(response);
}
