import { z } from 'zod';
/**
 * ENUMS
 */
export declare const LoanTypeEnum: z.ZodEnum<{
    I_BORROW: "I_BORROW";
    I_LEND: "I_LEND";
}>;
export declare const LoanStatusEnum: z.ZodEnum<{
    BORROWED: "BORROWED";
    RETURNED: "RETURNED";
    LOST: "LOST";
}>;
/**
 * CREATE LOAN
 */
export declare const CreateLoanDTO: z.ZodObject<{
    item_name: z.ZodString;
    person_name: z.ZodString;
    loan_type: z.ZodEnum<{
        I_BORROW: "I_BORROW";
        I_LEND: "I_LEND";
    }>;
    loan_date: z.ZodString;
    return_date: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
/**
 * UPDATE LOAN (optional, future proof)
 */
export declare const UpdateLoanDTO: z.ZodObject<{
    status: z.ZodOptional<z.ZodEnum<{
        BORROWED: "BORROWED";
        RETURNED: "RETURNED";
        LOST: "LOST";
    }>>;
    return_date: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
/**
 * Types
 */
export type CreateLoanInput = z.infer<typeof CreateLoanDTO>;
export type UpdateLoanInput = z.infer<typeof UpdateLoanDTO>;
//# sourceMappingURL=loan.dto.d.ts.map