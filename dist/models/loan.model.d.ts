import { Sequelize, Model, Optional } from 'sequelize';
/**
 * ATTRIBUTES
 */
export interface LoanAttributes {
    id: string;
    item_name: string;
    person_name: string;
    loan_type: 'I_BORROW' | 'I_LEND';
    status: 'BORROWED' | 'RETURNED' | 'LOST';
    loan_date: Date;
    return_date?: Date | null;
    user_id: string;
    createdAt?: Date;
    updatedAt?: Date;
}
/**
 * CREATION ATTRIBUTES
 */
export interface LoanCreationAttributes extends Optional<LoanAttributes, 'id' | 'status' | 'return_date'> {
}
/**
 * MODEL CLASS
 */
declare class Loan extends Model<LoanAttributes, LoanCreationAttributes> implements LoanAttributes {
    id: string;
    item_name: string;
    person_name: string;
    loan_type: 'I_BORROW' | 'I_LEND';
    status: 'BORROWED' | 'RETURNED' | 'LOST';
    loan_date: Date;
    return_date: Date | null;
    user_id: string;
    readonly createdAt: Date;
    readonly updatedAt: Date;
}
/**
 * INIT FUNCTION
 */
declare const _default: (sequelize: Sequelize) => typeof Loan;
export default _default;
//# sourceMappingURL=loan.model.d.ts.map