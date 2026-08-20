"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resetPasswordSchema = exports.forgotPasswordSchema = exports.changePasswordSchema = exports.refreshTokenSchema = exports.otpVerifySchema = exports.otpRequestSchema = exports.loginSchema = exports.registerSchema = void 0;
const zod_1 = require("zod");
exports.registerSchema = zod_1.z.object({
    body: zod_1.z.object({
        email: zod_1.z.string().email("Invalid email address"),
        phone: zod_1.z.string().min(10, "Phone number must be at least 10 digits").optional(),
        password: zod_1.z.string().min(8, "Password must be at least 8 characters")
            .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, "Password must contain uppercase, lowercase, and number"),
        firstName: zod_1.z.string().min(1, "First name is required").max(50),
        lastName: zod_1.z.string().min(1, "Last name is required").max(50),
        role: zod_1.z.enum([
            "BUILDER", "DEVELOPER", "PROMOTER", "REAL_ESTATE_AGENT",
            "SALES_EXECUTIVE", "MARKETING_EXECUTIVE", "CUSTOMER_SUPPORT",
        ]),
    }),
});
exports.loginSchema = zod_1.z.object({
    body: zod_1.z.object({
        email: zod_1.z.string().email("Invalid email address"),
        password: zod_1.z.string().min(1, "Password is required"),
    }),
});
exports.otpRequestSchema = zod_1.z.object({
    body: zod_1.z.object({
        identifier: zod_1.z.string().min(1, "Email or phone is required"),
        type: zod_1.z.enum(["email", "phone"]),
    }),
});
exports.otpVerifySchema = zod_1.z.object({
    body: zod_1.z.object({
        identifier: zod_1.z.string().min(1, "Email or phone is required"),
        code: zod_1.z.string().length(6, "OTP must be 6 digits"),
        type: zod_1.z.enum(["email", "phone"]),
    }),
});
exports.refreshTokenSchema = zod_1.z.object({
    body: zod_1.z.object({
        refreshToken: zod_1.z.string().min(1, "Refresh token is required"),
    }),
});
exports.changePasswordSchema = zod_1.z.object({
    body: zod_1.z.object({
        currentPassword: zod_1.z.string().min(1, "Current password is required"),
        newPassword: zod_1.z.string().min(8, "Password must be at least 8 characters")
            .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, "Password must contain uppercase, lowercase, and number"),
    }),
});
exports.forgotPasswordSchema = zod_1.z.object({
    body: zod_1.z.object({
        email: zod_1.z.string().email("Invalid email address"),
    }),
});
exports.resetPasswordSchema = zod_1.z.object({
    body: zod_1.z.object({
        token: zod_1.z.string().min(1, "Token is required"),
        password: zod_1.z.string().min(8, "Password must be at least 8 characters")
            .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, "Password must contain uppercase, lowercase, and number"),
    }),
});
//# sourceMappingURL=auth.validator.js.map