"use strict";
// const { DataTypes } = require('sequelize');
Object.defineProperty(exports, "__esModule", { value: true });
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
const sequelize_1 = require("sequelize");
/**
 * MODEL CLASS
 */
class Loan extends sequelize_1.Model {
}
/**
 * INIT FUNCTION
 */
exports.default = (sequelize) => {
    Loan.init({
        id: {
            type: sequelize_1.DataTypes.UUID,
            defaultValue: sequelize_1.DataTypes.UUIDV4,
            primaryKey: true,
        },
        item_name: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
        },
        person_name: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
        },
        loan_type: {
            type: sequelize_1.DataTypes.ENUM('I_BORROW', 'I_LEND'),
            allowNull: false,
        },
        status: {
            type: sequelize_1.DataTypes.ENUM('BORROWED', 'RETURNED', 'LOST'),
            defaultValue: 'BORROWED',
        },
        loan_date: {
            type: sequelize_1.DataTypes.DATE,
            allowNull: false,
        },
        return_date: {
            type: sequelize_1.DataTypes.DATE,
            allowNull: true,
        },
        user_id: {
            type: sequelize_1.DataTypes.UUID,
            allowNull: false,
        },
    }, {
        sequelize,
        tableName: 'loans',
        timestamps: true,
        underscored: true,
    });
    return Loan;
};
//# sourceMappingURL=loan.model.js.map