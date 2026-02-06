"use strict";
// const { Loan } = require('../models').default;
// const response = require('../utils/response');
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getLoans = exports.createLoan = exports.updateLoan = exports.deleteLoan = void 0;
const models_1 = __importDefault(require("../models"));
const response = __importStar(require("../utils/response"));
const { Loan } = models_1.default;
const deleteLoan = async (req, res) => {
    if (!req.user) {
        return response.error(res, 'Unauthorized', 401);
    }
    const { id } = req.params;
    const loan = await Loan.findOne({
        where: {
            id,
            user_id: req.user.id,
        }
    });
    if (!loan) {
        return response.error(res, 'Loan not found', 404);
    }
    await loan.destroy();
    return response.success(res, loan, 'Loan deleted', 200);
};
exports.deleteLoan = deleteLoan;
const updateLoan = async (req, res) => {
    if (!req.user) {
        return response.error(res, 'Unauthorized', 401);
    }
    const { id } = req.params;
    const { status, return_date } = req.body;
    const loan = await Loan.findOne({
        where: {
            id,
            user_id: req.user.id,
        },
    });
    if (!loan) {
        return response.error(res, 'Loan not found', 404);
    }
    if (status) {
        loan.status = status;
    }
    if (return_date) {
        loan.return_date = return_date;
    }
    if (status === 'RETURNED' || status === 'LOST') {
        return response.error(res, 'Loan already returned or lost', 400);
    }
    await loan.save();
    return response.success(res, loan, 'Loan updated', 200);
};
exports.updateLoan = updateLoan;
const createLoan = async (req, res) => {
    const { item_name, person_name, loan_type, loan_date, return_date, } = req.body;
    if (!item_name || !person_name || !loan_type || !loan_date) {
        return response.error(res, 'item_name, person_name, loan_type, and loan_date are required', 400);
    }
    // req.user sudah typed dari auth.middleware.ts
    if (!req.user) {
        return response.error(res, 'Unauthorized', 401);
    }
    const loan = await Loan.create({
        item_name,
        person_name,
        loan_type,
        loan_date,
        return_date,
        user_id: req.user.id,
    });
    return response.success(res, loan, 'Loan created', 201);
};
exports.createLoan = createLoan;
const getLoans = async (req, res) => {
    if (!req.user) {
        return response.error(res, 'Unauthorized', 401);
    }
    const loans = await Loan.findAll({
        where: { user_id: req.user.id },
        order: [['created_at', 'DESC']],
    });
    return response.success(res, loans, 'Loans retrieved');
};
exports.getLoans = getLoans;
//# sourceMappingURL=loan.controller.js.map