import { Request, Response, NextFunction } from 'express';
import { ZodSchema } from 'zod';
import * as response from '../utils/response';

export const validate =
  (schema: ZodSchema) =>
  (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const errors = result.error.issues.map(err => ({
        field: err.path.join('.'),
        message: err.message,
      }));

      return response.error(
        res,
        errors[0]?.message || 'Validation failed',
        400
      );
    }

    // 🔒 body sudah tervalidasi & ter-type
    req.body = result.data;
    next();
  };
