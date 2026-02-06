import { z } from 'zod';

/**
 * ENUMS
 */
export const LoanTypeEnum = z.enum(['I_BORROW', 'I_LEND']);
export const LoanStatusEnum = z.enum(['BORROWED', 'RETURNED', 'LOST']);

/**
 * CREATE LOAN
 */
export const CreateLoanDTO = z.object({
  item_name: z
    .string()
    .min(1, 'Item name is required'),

  person_name: z
    .string()
    .min(1, 'Person name is required'),

  loan_type: LoanTypeEnum,

  loan_date: z
    .string()
    .refine(val => !isNaN(Date.parse(val)), {
      message: 'loan_date must be a valid date',
    }),

  return_date: z
    .string()
    .optional()
    .refine(
      val => !val || !isNaN(Date.parse(val)),
      { message: 'return_date must be a valid date' }
    ),
});

/**
 * UPDATE LOAN (optional, future proof)
 */
export const UpdateLoanDTO = z.object({
  status: LoanStatusEnum.optional(),
  return_date: z
    .string()
    .optional()
    .refine(
      val => !val || !isNaN(Date.parse(val)),
      { message: 'return_date must be a valid date' }
    ),
});

/**
 * Types
 */
export type CreateLoanInput = z.infer<typeof CreateLoanDTO>;
export type UpdateLoanInput = z.infer<typeof UpdateLoanDTO>;
