// src/controllers/upload.controller.ts
import { Request, Response } from 'express';
import * as response from '../utils/response';

export const uploadImage = (req: Request, res: Response) => {
  if (!req.file) {
    return response.error(res, 'No image file uploaded', 400);
  }

  const fileData = {
    filename: req.file.filename,
    originalname: req.file.originalname,
    mimetype: req.file.mimetype,
    size: req.file.size,
    path: `/uploads/${req.file.filename}`,
  };

  return response.success(res, fileData, 'Image uploaded successfully', 201);
};
