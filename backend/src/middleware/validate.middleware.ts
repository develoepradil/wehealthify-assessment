import type { Request, Response, NextFunction } from 'express';
import { validationResult, type ValidationChain } from 'express-validator';
import { ApiError } from '../utils';

export function validate(validations: ValidationChain[]) {
  return async (req: Request, _res: Response, next: NextFunction): Promise<void> => {
    await Promise.all(validations.map((v) => v.run(req)));
    const result = validationResult(req);
    if (result.isEmpty()) {
      next();
      return;
    }
    const first = result.array({ onlyFirstError: true })[0];
    const message = first && 'msg' in first ? String(first.msg) : 'Validation failed';
    next(new ApiError(400, message));
  };
}
