"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.error = exports.success = void 0;
const success = (res, data, message = 'Success', statusCode = 200) => {
    return res.status(statusCode).json({
        success: true,
        message,
        data,
    });
};
exports.success = success;
const error = (res, message = 'Error', statusCode = 500) => {
    return res.status(statusCode).json({
        success: false,
        message,
    });
};
exports.error = error;
//# sourceMappingURL=response.js.map