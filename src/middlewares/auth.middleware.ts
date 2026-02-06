// src/middlewares/auth.middleware.ts
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import * as response from '../utils/response';

interface JwtPayload {
  id: string;
  iat: number;
  exp: number;
}

// augment Request supaya ada req.user
declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return response.error(res, 'Unauthorized', 401);
  }

  const token = authHeader.split(' ')[1]!;

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    return response.error(res, 'Server configuration error', 500);
  }

  try {
    const decoded = jwt.verify(token, secret) as unknown as JwtPayload;

    req.user = decoded;
    next();
  } catch (err) {
    return response.error(res, 'Invalid token', 401);
  }
};
