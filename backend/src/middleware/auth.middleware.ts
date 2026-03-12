import type { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import type { JwtPayload } from 'jsonwebtoken';
import { ApiError } from '../utils';
import type { AuthPayload } from '../types';
import { env } from '../config/env';

export function authMiddleware(req: Request, _res: Response, next: NextFunction): void {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    next(new ApiError(401, 'Unauthorized'));
    return;
  }
  const token = header.slice(7);
  try {
    const decoded = jwt.verify(token, env.JWT_SECRET) as JwtPayload & AuthPayload;
    (req as Request & { user?: AuthPayload }).user = { userId: decoded.userId, clinicId: decoded.clinicId };
    next();
  } catch {
    next(new ApiError(401, 'Unauthorized'));
  }
}

export type { AuthPayload } from '../types';
