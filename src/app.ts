import express, { Application } from 'express';
import cors from 'cors';
import path from 'path';

import authRoutes from './routes/auth.routes';
import loanRoutes from './routes/loan.routes';
import uploadRoutes from './routes/upload.routes';
import errorHandler from './middlewares/error.middleware';

const app: Application = express();

// middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// serve uploaded files statically
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// routes
app.use('/api/auth', authRoutes);
app.use('/api/loans', loanRoutes);
app.use('/api/upload', uploadRoutes);

// error handler (HARUS PALING BAWAH)
app.use(errorHandler);

export default app;
