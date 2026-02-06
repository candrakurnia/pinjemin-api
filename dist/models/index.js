"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const database_1 = __importDefault(require("../config/database"));
const sequelize_1 = require("sequelize");
const user_model_1 = __importDefault(require("./user.model"));
const loan_model_1 = __importDefault(require("./loan.model"));
const User = (0, user_model_1.default)(database_1.default);
const Loan = (0, loan_model_1.default)(database_1.default);
// associations
User.hasMany(Loan, { foreignKey: 'user_id' });
Loan.belongsTo(User, { foreignKey: 'user_id' });
const db = {
    sequelize: database_1.default,
    Sequelize: sequelize_1.Sequelize,
    User,
    Loan,
};
exports.default = db;
//# sourceMappingURL=index.js.map