import type { Request } from 'express';
import type { AuthPayload } from './auth.types';

/**
 * Express Request extended with optional user from auth middleware.
 */
export type ReqWithUser = Request & { user?: AuthPayload };
