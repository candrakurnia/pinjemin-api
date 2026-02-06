"use strict";
// const router = require('express').Router();
// const { authMiddleware } = require('../middlewares/auth.middleware');
// const controller = require('../controllers/loan.controller');
Object.defineProperty(exports, "__esModule", { value: true });
// router.use(authMiddleware);
// router.post('/', controller.createLoan);
// router.get('/', controller.getLoans);
// module.exports = router;
// src/routes/loan.routes.ts
const express_1 = require("express");
const auth_middleware_1 = require("../middlewares/auth.middleware");
const validate_middleware_1 = require("../middlewares/validate.middleware");
const loan_dto_1 = require("../dtos/loan.dto");
const loan_controller_1 = require("../controllers/loan.controller");
const router = (0, express_1.Router)();
router.use(auth_middleware_1.authMiddleware);
router.post('/', (0, validate_middleware_1.validate)(loan_dto_1.CreateLoanDTO), loan_controller_1.createLoan);
router.get('/', loan_controller_1.getLoans);
router.patch('/:id', (0, validate_middleware_1.validate)(loan_dto_1.UpdateLoanDTO), loan_controller_1.updateLoan);
router.delete('/:id', loan_controller_1.deleteLoan);
exports.default = router;
//# sourceMappingURL=loan.routes.js.map