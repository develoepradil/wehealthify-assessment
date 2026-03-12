import type { Request, Response, NextFunction } from 'express';
import { login } from './auth.service';
import { ApiError } from '../../utils';

export async function loginController(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { username, password } = req.body as { username: string; password: string };
    const result = await login(username, password);
    res.json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Login failed';
    if (message === 'Invalid credentials') {
      next(new ApiError(401, message));
      return;
    }
    next(new ApiError(500, 'Login failed'));
  }
}
