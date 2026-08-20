"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authService = exports.AuthService = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const user_repository_1 = require("../repositories/user.repository");
const tokens_1 = require("../utils/tokens");
const otp_1 = require("../utils/otp");
const email_1 = require("../utils/email");
const errors_1 = require("../utils/errors");
class AuthService {
    async register(input) {
        const existingUser = await user_repository_1.userRepository.findByEmail(input.email);
        if (existingUser) {
            throw new errors_1.ConflictError("Email already registered");
        }
        if (input.phone) {
            const existingPhone = await user_repository_1.userRepository.findByPhone(input.phone);
            if (existingPhone) {
                throw new errors_1.ConflictError("Phone number already registered");
            }
        }
        const hashedPassword = await bcryptjs_1.default.hash(input.password, 12);
        const user = await user_repository_1.userRepository.create({
            email: input.email,
            phone: input.phone || null,
            password: hashedPassword,
            firstName: input.firstName,
            lastName: input.lastName,
            role: input.role,
            status: "PENDING",
        });
        const { accessToken, refreshToken } = await (0, tokens_1.generateTokens)({
            userId: user.id,
            email: user.email,
            role: user.role,
            tenantId: user.tenantId,
        });
        await (0, email_1.sendEmail)({
            to: user.email,
            subject: "OTP for Email Verification",
            html: (0, email_1.otpEmailTemplate)("123456", "email verification"),
        });
        return {
            user,
            accessToken,
            refreshToken,
            message: "Registration successful. Please verify your email. Account pending admin approval.",
        };
    }
    async login(input) {
        const user = await user_repository_1.userRepository.findByEmail(input.email);
        if (!user) {
            throw new errors_1.UnauthorizedError("Invalid email or password");
        }
        if (!user.isActive) {
            throw new errors_1.UnauthorizedError("Account has been deactivated");
        }
        const isValidPassword = await bcryptjs_1.default.compare(input.password, user.password);
        if (!isValidPassword) {
            throw new errors_1.UnauthorizedError("Invalid email or password");
        }
        await user_repository_1.userRepository.update(user.id, { lastLoginAt: new Date() });
        const { accessToken, refreshToken } = await (0, tokens_1.generateTokens)({
            userId: user.id,
            email: user.email,
            role: user.role,
            tenantId: user.tenantId,
        });
        return {
            user: {
                id: user.id,
                email: user.email,
                phone: user.phone,
                firstName: user.firstName,
                lastName: user.lastName,
                avatar: user.avatar,
                role: user.role,
                status: user.status,
                isApproved: user.isApproved,
            },
            accessToken,
            refreshToken,
        };
    }
    async requestOtp(input) {
        const user = input.type === "email"
            ? await user_repository_1.userRepository.findByEmail(input.identifier)
            : await user_repository_1.userRepository.findByPhone(input.identifier);
        if (!user) {
            throw new errors_1.NotFoundError("User not found");
        }
        const otp = await (0, otp_1.generateOtp)(input.identifier);
        if (input.type === "email") {
            await (0, email_1.sendEmail)({
                to: input.identifier,
                subject: "Your OTP Code",
                html: (0, email_1.otpEmailTemplate)(otp, "verification"),
            });
        }
        return { message: `OTP sent to your ${input.type}` };
    }
    async verifyOtp(input) {
        const isValid = await (0, otp_1.verifyOtp)(input.identifier, input.code);
        if (!isValid) {
            throw new errors_1.BadRequestError("Invalid or expired OTP");
        }
        if (input.type === "email") {
            const user = await user_repository_1.userRepository.findByEmail(input.identifier);
            if (user) {
                await user_repository_1.userRepository.update(user.id, { isEmailVerified: true });
            }
        }
        else {
            const user = await user_repository_1.userRepository.findByPhone(input.identifier);
            if (user) {
                await user_repository_1.userRepository.update(user.id, { isPhoneVerified: true });
            }
        }
        return { message: "OTP verified successfully" };
    }
    async refreshToken(token) {
        const decoded = await (0, tokens_1.verifyRefreshToken)(token);
        if (!decoded) {
            throw new errors_1.UnauthorizedError("Invalid or expired refresh token");
        }
        const user = await user_repository_1.userRepository.findById(decoded.userId);
        if (!user || !user.isActive) {
            throw new errors_1.UnauthorizedError("User not found or inactive");
        }
        const tokens = await (0, tokens_1.generateTokens)({
            userId: user.id,
            email: user.email,
            role: user.role,
            tenantId: user.tenantId,
        });
        return tokens;
    }
    async logout(userId) {
        await (0, tokens_1.revokeRefreshToken)(userId);
        return { message: "Logged out successfully" };
    }
    async getProfile(userId) {
        const user = await user_repository_1.userRepository.findById(userId);
        if (!user) {
            throw new errors_1.NotFoundError("User not found");
        }
        return user;
    }
    async updateProfile(userId, data) {
        const user = await user_repository_1.userRepository.update(userId, data);
        return user;
    }
    async changePassword(userId, currentPassword, newPassword) {
        const fullUser = await user_repository_1.userRepository.findById(userId);
        if (!fullUser) {
            throw new errors_1.NotFoundError("User not found");
        }
        const userWithPassword = await user_repository_1.userRepository.findByEmail(fullUser.email);
        if (!userWithPassword) {
            throw new errors_1.NotFoundError("User not found");
        }
        const isValid = await bcryptjs_1.default.compare(currentPassword, userWithPassword.password);
        if (!isValid) {
            throw new errors_1.BadRequestError("Current password is incorrect");
        }
        const hashedPassword = await bcryptjs_1.default.hash(newPassword, 12);
        await user_repository_1.userRepository.update(userId, { password: hashedPassword });
        return { message: "Password changed successfully" };
    }
}
exports.AuthService = AuthService;
exports.authService = new AuthService();
//# sourceMappingURL=auth.service.js.map