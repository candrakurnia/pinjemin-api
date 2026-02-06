"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateLoanDTO = exports.CreateLoanDTO = exports.LoanStatusEnum = exports.LoanTypeEnum = void 0;
const zod_1 = require("zod");
/**
 * ENUMS
 */
exports.LoanTypeEnum = zod_1.z.enum(['I_BORROW', 'I_LEND']);
exports.LoanStatusEnum = zod_1.z.enum(['BORROWED', 'RETURNED', 'LOST']);
/**
 * CREATE LOAN
 */
exports.CreateLoanDTO = zod_1.z.object({
    item_name: zod_1.z
        .string()
        .min(1, 'Item name is required'),
    person_name: zod_1.z
        .string()
        .min(1, 'Person name is required'),
    loan_type: exports.LoanTypeEnum,
    loan_date: zod_1.z
        .string()
        .refine(val => !isNaN(Date.parse(val)), {
        message: 'loan_date must be a valid date',
    }),
    return_date: zod_1.z
        .string()
        .optional()
        .refine(val => !val || !isNaN(Date.parse(val)), { message: 'return_date must be a valid date' }),
});
/**
 * UPDATE LOAN (optional, future proof)
 */
exports.UpdateLoanDTO = zod_1.z.object({
    status: exports.LoanStatusEnum.optional(),
    return_date: zod_1.z
        .string()
        .optional()
        .refine(val => !val || !isNaN(Date.parse(val)), { message: 'return_date must be a valid date' }),
});
//# sourceMappingURL=loan.dto.js.map