// const router = require('express').Router();
// const { authMiddleware } = require('../middlewares/auth.middleware');
// const controller = require('../controllers/loan.controller');

// router.use(authMiddleware);

// router.post('/', controller.createLoan);
// router.get('/', controller.getLoans);

// module.exports = router;


// src/routes/loan.routes.ts
import { Router } from 'express';
import { authMiddleware } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';
import { CreateLoanDTO, UpdateLoanDTO } from '../dtos/loan.dto';
import { createLoan, getLoans, updateLoan, deleteLoan } from '../controllers/loan.controller';

const router = Router();

router.use(authMiddleware);

router.post('/', validate(CreateLoanDTO), createLoan);
router.get('/', getLoans);
router.patch('/:id', validate(UpdateLoanDTO), updateLoan);
router.delete('/:id', deleteLoan);

export default router;
