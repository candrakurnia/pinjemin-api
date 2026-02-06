"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_controller_1 = require("../controllers/auth.controller");
const validate_middleware_1 = require("../middlewares/validate.middleware");
const auth_dto_1 = require("../dtos/auth.dto");
const router = (0, express_1.Router)();
router.post('/register', (0, validate_middleware_1.validate)(auth_dto_1.RegisterDTO), auth_controller_1.register);
router.post('/login', (0, validate_middleware_1.validate)(auth_dto_1.LoginDTO), auth_controller_1.login);
exports.default = router;
//# sourceMappingURL=auth.routes.js.map