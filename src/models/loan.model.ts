// const { DataTypes } = require('sequelize');

// module.exports = (sequelize) =>
//   sequelize.define(
//     'Loan',
//     {
//       id: {
//         type: DataTypes.UUID,
//         defaultValue: DataTypes.UUIDV4,
//         primaryKey: true,
//       },
//       item_name: {
//         type: DataTypes.STRING,
//         allowNull: false,
//       },
//       person_name: {
//         type: DataTypes.STRING,
//         allowNull: false,
//       },
//       loan_type: {
//         type: DataTypes.ENUM('I_BORROW', 'I_LEND'),
//         allowNull: false,
//       },
//       status: {
//         type: DataTypes.ENUM('BORROWED', 'RETURNED', 'LOST'),
//         defaultValue: 'BORROWED',
//       },
//       loan_date: {
//         type: DataTypes.DATE,
//         allowNull: false,
//       },
//       return_date: {
//         type: DataTypes.DATE,
//       },
//     },
//     {
//       tableName: 'loans',
//       timestamps: true,
//       underscored: true,
//     }
//   );


import {
  DataTypes,
  Sequelize,
  Model,
  Optional,
} from 'sequelize';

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
export interface LoanCreationAttributes
  extends Optional<
    LoanAttributes,
    'id' | 'status' | 'return_date'
  > {}

/**
 * MODEL CLASS
 */
class Loan
  extends Model<LoanAttributes, LoanCreationAttributes>
  implements LoanAttributes
{
  declare id: string;
  declare item_name: string;
  declare person_name: string;
  declare loan_type: 'I_BORROW' | 'I_LEND';
  declare status: 'BORROWED' | 'RETURNED' | 'LOST';
  declare loan_date: Date;
  declare return_date: Date | null;
  declare user_id: string;

  declare readonly createdAt: Date;
  declare readonly updatedAt: Date;
}

/**
 * INIT FUNCTION
 */
export default (sequelize: Sequelize): typeof Loan => {
  Loan.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      item_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      person_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      loan_type: {
        type: DataTypes.ENUM('I_BORROW', 'I_LEND'),
        allowNull: false,
      },
      status: {
        type: DataTypes.ENUM('BORROWED', 'RETURNED', 'LOST'),
        defaultValue: 'BORROWED',
      },
      loan_date: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      return_date: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      user_id: {
        type: DataTypes.UUID,
        allowNull: false,
      },
    },
    {
      sequelize,
      tableName: 'loans',
      timestamps: true,
      underscored: true,
    }
  );

  return Loan;
};
