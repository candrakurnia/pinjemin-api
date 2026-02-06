"use strict";
// const bcrypt = require('bcrypt');
// const { User } = require('../models');
// const { signToken } = require('../config/jwt');
// const { successResponse, errorResponse } = require('../utils/response');
// const { sanitizeUser } = require('../utils/sanitize');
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
exports.login = exports.register = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const models_1 = __importDefault(require("../models"));
const jwt_1 = require("../config/jwt");
const response = __importStar(require("../utils/response"));
const { User } = models_1.default;
/**
 * REGISTER
 */
const register = async (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
        return response.error(res, 'Name, email, and password are required', 400);
    }
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
        return response.error(res, 'Email already registered', 409);
    }
    const hashedPassword = await bcrypt_1.default.hash(password, 10);
    const user = await User.create({
        name,
        email,
        password: hashedPassword,
    });
    // 🔥 hilangkan password
    const userResponse = {
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
    };
    return response.success(res, { user: userResponse }, 'Register success', 201);
};
exports.register = register;
/**
 * LOGIN
 */
const login = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return response.error(res, 'Email and password are required', 400);
    }
    const user = await User.findOne({ where: { email } });
    if (!user) {
        return response.error(res, 'Invalid email or password', 401);
    }
    const isMatch = await bcrypt_1.default.compare(password, user.password);
    if (!isMatch) {
        return response.error(res, 'Invalid email or password', 401);
    }
    const token = (0, jwt_1.signToken)({ id: user.id });
    const userResponse = {
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
    };
    return response.success(res, { user: userResponse, token }, 'Login success');
};
exports.login = login;
//# sourceMappingURL=auth.controller.js.map