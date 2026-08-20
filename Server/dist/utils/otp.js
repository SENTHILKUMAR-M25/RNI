"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyOtp = exports.generateOtp = void 0;
const otp_generator_1 = __importDefault(require("otp-generator"));
const redis_1 = require("../config/redis");
const constants_1 = require("../config/constants");
const OTP_PREFIX = "otp:";
const generateOtp = async (identifier) => {
    const otp = otp_generator_1.default.generate(6, {
        upperCaseAlphabets: false,
        lowerCaseAlphabets: false,
        specialChars: false,
    });
    await (0, redis_1.cacheSet)(`${OTP_PREFIX}${identifier}`, otp, constants_1.OTP_EXPIRY_MINUTES * 60);
    return otp;
};
exports.generateOtp = generateOtp;
const verifyOtp = async (identifier, otp) => {
    const storedOtp = await (0, redis_1.cacheGet)(`${OTP_PREFIX}${identifier}`);
    if (!storedOtp) {
        return false;
    }
    if (storedOtp !== otp) {
        return false;
    }
    await (0, redis_1.cacheDel)(`${OTP_PREFIX}${identifier}`);
    return true;
};
exports.verifyOtp = verifyOtp;
//# sourceMappingURL=otp.js.map