import express, { Application } from 'express';
import cors from 'cors';

import authRoutes from './routes/auth.routes';
import loanRoutes from './routes/loan.routes';
import errorHandler from './middlewares/error.middleware';

const app: Application = express();

// middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// routes
app.use('/api/auth', authRoutes);
app.use('/api/loans', loanRoutes);

// error handler (HARUS PALING BAWAH)
app.use(errorHandler);

export default app;
