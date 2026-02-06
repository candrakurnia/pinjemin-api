// const { Loan } = require('../models').default;
// const response = require('../utils/response');

// exports.createLoan = async (req, res) => {
//   try {
//     const { item_name, person_name, loan_type, loan_date, return_date } = req.body;

//     if (!item_name || !person_name || !loan_type || !loan_date) {
//       return response.error(res, 'item_name, person_name, loan_type, and loan_date are required', 400);
//     }

//     const loan = await Loan.create({
//       item_name,
//       person_name,
//       loan_type,
//       loan_date,
//       return_date,
//       user_id: req.user.id,
//     });

//     return response.success(res, loan, 'Loan created', 201);
//   } catch (err) {
//     return response.error(res, err.message);
//   }
// };

// exports.getLoans = async (req, res) => {
//   try {
//     const loans = await Loan.findAll({
//       where: { user_id: req.user.id },
//       order: [['created_at', 'DESC']],
//     });

//     return response.success(res, loans, 'Loans retrieved');
//   } catch (err) {
//     return response.error(res, err.message);
//   }
// };


// src/controllers/loan.controller.ts
import { Request, Response } from 'express';
import db from '../models';
import * as response from '../utils/response';

const { Loan } = db;

export const deleteLoan = async (req: Request, res: Response) => {
  if (!req.user) {
    return response.error(res, 'Unauthorized', 401);
  }

  const { id } = req.params;
  const loan = await Loan.findOne({
    where: {
      id,
      user_id: req.user.id,
    }
  });

  if (!loan) {
    return response.error(res, 'Loan not found', 404);

  }

  await loan!.destroy();

  return response.success(res, loan, 'Loan deleted', 200);
}

export const updateLoan = async (req: Request, res: Response) => {
  if (!req.user) {
    return response.error(res, 'Unauthorized', 401);
  }

  const { id } = req.params;
  const { status, return_date } = req.body;

  const loan = await Loan.findOne({
    where: {
      id,
      user_id: req.user.id,
    },
  });

  if (!loan) {
    return response.error(res, 'Loan not found', 404);
  }

  if (status) {
    loan!.status = status;
  }

  if (return_date) {
    loan!.return_date = return_date;
  }

  if (status === 'RETURNED' || status === 'LOST') {
    return response.error(res, 'Loan already returned or lost', 400);
  }

  await loan!.save();

  return response.success(res, loan, 'Loan updated', 200);

};


export const createLoan = async (req: Request, res: Response) => {
  const {
    item_name,
    person_name,
    loan_type,
    loan_date,
    return_date,
  } = req.body;

  if (!item_name || !person_name || !loan_type || !loan_date) {
    return response.error(
      res,
      'item_name, person_name, loan_type, and loan_date are required',
      400
    );
  }

  // req.user sudah typed dari auth.middleware.ts
  if (!req.user) {
    return response.error(res, 'Unauthorized', 401);
  }

  const loan = await Loan.create({
    item_name,
    person_name,
    loan_type,
    loan_date,
    return_date,
    user_id: req.user.id,
  });

  return response.success(res, loan, 'Loan created', 201);
};

export const getLoans = async (req: Request, res: Response) => {
  if (!req.user) {
    return response.error(res, 'Unauthorized', 401);
  }

  const loans = await Loan.findAll({
    where: { user_id: req.user.id },
    order: [['created_at', 'DESC']],
  });

  return response.success(res, loans, 'Loans retrieved');
};
