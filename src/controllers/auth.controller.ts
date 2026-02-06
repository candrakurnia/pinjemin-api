// const bcrypt = require('bcrypt');
// const { User } = require('../models');
// const { signToken } = require('../config/jwt');
// const { successResponse, errorResponse } = require('../utils/response');
// const { sanitizeUser } = require('../utils/sanitize');

// exports.register = async (req, res) => {
//   try {
//     const { name, email, password } = req.body;

//     if (!name || !email || !password) {
//       return errorResponse(res, {
//         message: 'Name, email, and password are required',
//         statusCode: 400,
//       });
//     }

//     const existingUser = await User.findOne({ where: { email } });
//     if (existingUser) {
//       return errorResponse(res, {
//         message: 'Email already registered',
//         statusCode: 409,
//       });
//     }

//     const hashedPassword = await bcrypt.hash(password, 10);

//     const user = await User.create({
//       name,
//       email,
//       password: hashedPassword,
//     });

//     const token = signToken({ id: user.id });

//     return successResponse(res, {
//       statusCode: 201,
//       message: 'Register successful',
//       data: {
//         user: sanitizeUser(user),
//         token,
//       },
//     });
//   } catch (error) {
//     return errorResponse(res, {
//       message: error.message,
//     });
//   }
// };

// exports.login = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     if (!email || !password) {
//       return errorResponse(res, {
//         message: 'Email and password are required',
//         statusCode: 400,
//       });
//     }

//     const user = await User.findOne({ where: { email } });
//     if (!user) {
//       return errorResponse(res, {
//         message: 'Invalid email or password',
//         statusCode: 401,
//       });
//     }

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) {
//       return errorResponse(res, {
//         message: 'Invalid email or password',
//         statusCode: 401,
//       });
//     }

//     const token = signToken({ id: user.id });

//     return successResponse(res, {
//       message: 'Login successful',
//       data: {
//         user: sanitizeUser(user),
//         token,
//       },
//     });
//   } catch (error) {
//     return errorResponse(res, {
//       message: error.message,
//     });
//   }
// };

import { Request, Response } from 'express';
import bcrypt from 'bcrypt';

import db from '../models';
import { signToken } from '../config/jwt';
import * as response from '../utils/response';

const { User } = db;

/**
 * REGISTER
 */
export const register = async (req: Request, res: Response) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return response.error(res, 'Name, email, and password are required', 400);
  }

  const existingUser = await User.findOne({ where: { email } });
  if (existingUser) {
    return response.error(res, 'Email already registered', 409);
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
  });


  // 🔥 hilangkan password
  const userResponse = {
    id: user.id,
    name: user.name,
    email: user.email,
    createdAt: user.createdAt,
  };

  return response.success(
    res,
    { user: userResponse },
    'Register success',
    201
  );
};

/**
 * LOGIN
 */
export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return response.error(res, 'Email and password are required', 400);
  }

  const user = await User.findOne({ where: { email } });
  if (!user) {
    return response.error(res, 'Invalid email or password', 401);
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return response.error(res, 'Invalid email or password', 401);
  }

  const token = signToken({ id: user.id });

  const userResponse = {
    id: user.id,
    name: user.name,
    email: user.email,
    createdAt: user.createdAt,
  };

  return response.success(
    res,
    { user: userResponse, token },
    'Login success'
  );
};
