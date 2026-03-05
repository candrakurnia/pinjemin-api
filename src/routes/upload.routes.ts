// src/routes/upload.routes.ts
import { Router, Request, Response, NextFunction } from 'express';
import { authMiddleware } from '../middlewares/auth.middleware';
import { upload } from '../middlewares/upload.middleware';
import { uploadImage } from '../controllers/upload.controller';
import * as response from '../utils/response';

const router = Router();

router.use(authMiddleware);

router.post(
  '/',
  (req: Request, res: Response, next: NextFunction) => {
    upload.single('image')(req, res, (err) => {
      if (err) {
        if (err.code === 'LIMIT_FILE_SIZE') {
          return response.error(res, 'File size exceeds 2MB limit', 400);
        }
        return response.error(res, err.message, 400);
      }
      next();
    });
  },
  uploadImage
);

export default router;
