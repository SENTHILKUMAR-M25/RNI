"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.revokeAllRefreshTokens = exports.revokeRefreshToken = exports.verifyRefreshToken = exports.generateTokens = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const constants_1 = require("../config/constants");
const redis_1 = require("../config/redis");
const REFRESH_TOKEN_PREFIX = "refresh_token:";
const generateTokens = async (payload) => {
    const accessToken = jsonwebtoken_1.default.sign(payload, constants_1.JWT_SECRET, { expiresIn: constants_1.JWT_EXPIRES_IN });
    const refreshToken = jsonwebtoken_1.default.sign(payload, constants_1.JWT_REFRESH_SECRET, { expiresIn: constants_1.JWT_REFRESH_EXPIRES_IN });
    await (0, redis_1.cacheSet)(`${REFRESH_TOKEN_PREFIX}${payload.userId}`, refreshToken, 7 * 24 * 60 * 60);
    return { accessToken, refreshToken };
};
exports.generateTokens = generateTokens;
const verifyRefreshToken = async (token) => {
    try {
        const decoded = jsonwebtoken_1.default.verify(token, constants_1.JWT_REFRESH_SECRET);
        const storedToken = await (0, redis_1.cacheGet)(`${REFRESH_TOKEN_PREFIX}${decoded.userId}`);
        if (storedToken !== token) {
            return null;
        }
        return decoded;
    }
    catch {
        return null;
    }
};
exports.verifyRefreshToken = verifyRefreshToken;
const revokeRefreshToken = async (userId) => {
    await (0, redis_1.cacheDel)(`${REFRESH_TOKEN_PREFIX}${userId}`);
};
exports.revokeRefreshToken = revokeRefreshToken;
const revokeAllRefreshTokens = async (userId) => {
    await (0, redis_1.cacheDel)(`${REFRESH_TOKEN_PREFIX}${userId}`);
};
exports.revokeAllRefreshTokens = revokeAllRefreshTokens;
//# sourceMappingURL=tokens.js.map