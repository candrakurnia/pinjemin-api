// /**
//  * Success response
//  */
// const successResponse = (res, {
//   message = 'Success',
//   data = null,
//   meta = null,
//   statusCode = 200,
// }) => {
//   const response = {
//     success: true,
//     message,
//     data,
//   };

//   if (meta) response.meta = meta;

//   return res.status(statusCode).json(response);
// };

// /**
//  * Error response
//  */
// const errorResponse = (res, {
//   message = 'Something went wrong',
//   errors = null,
//   statusCode = 500,
// }) => {
//   const response = {
//     success: false,
//     message,
//   };

//   if (errors) response.errors = errors;

//   return res.status(statusCode).json(response);
// };

// module.exports = {
//   successResponse,
//   errorResponse,
// };

// src/utils/response.ts
import { Response } from 'express';

export const success = (
  res: Response,
  data: any,
  message = 'Success',
  statusCode = 200
) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

export const error = (
  res: Response,
  message = 'Error',
  statusCode = 500
) => {
  return res.status(statusCode).json({
    success: false,
    message,
  });
};
