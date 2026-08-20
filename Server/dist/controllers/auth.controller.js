"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authController = exports.AuthController = void 0;
const auth_service_1 = require("../services/auth.service");
class AuthController {
    async register(req, res, next) {
        try {
            const result = await auth_service_1.authService.register(req.body);
            const response = {
                success: true,
                message: result.message,
                data: {
                    user: result.user,
                    accessToken: result.accessToken,
                    refreshToken: result.refreshToken,
                },
            };
            res.status(201).json(response);
        }
        catch (error) {
            next(error);
        }
    }
    async login(req, res, next) {
        try {
            const result = await auth_service_1.authService.login(req.body);
            res.cookie("refreshToken", result.refreshToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "strict",
                maxAge: 7 * 24 * 60 * 60 * 1000,
            });
            const response = {
                success: true,
                message: "Login successful",
                data: {
                    user: result.user,
                    accessToken: result.accessToken,
                    refreshToken: result.refreshToken,
                },
            };
            res.json(response);
        }
        catch (error) {
            next(error);
        }
    }
    async requestOtp(req, res, next) {
        try {
            const result = await auth_service_1.authService.requestOtp(req.body);
            res.json({ success: true, message: result.message });
        }
        catch (error) {
            next(error);
        }
    }
    async verifyOtp(req, res, next) {
        try {
            const result = await auth_service_1.authService.verifyOtp(req.body);
            res.json({ success: true, message: result.message });
        }
        catch (error) {
            next(error);
        }
    }
    async refreshToken(req, res, next) {
        try {
            const { refreshToken } = req.body;
            const tokens = await auth_service_1.authService.refreshToken(refreshToken);
            const response = {
                success: true,
                message: "Token refreshed",
                data: tokens,
            };
            res.json(response);
        }
        catch (error) {
            next(error);
        }
    }
    async logout(req, res, next) {
        try {
            const result = await auth_service_1.authService.logout(req.user.userId);
            res.clearCookie("refreshToken");
            res.json({ success: true, message: result.message });
        }
        catch (error) {
            next(error);
        }
    }
    async getProfile(req, res, next) {
        try {
            const user = await auth_service_1.authService.getProfile(req.user.userId);
            res.json({ success: true, data: user });
        }
        catch (error) {
            next(error);
        }
    }
    async updateProfile(req, res, next) {
        try {
            const user = await auth_service_1.authService.updateProfile(req.user.userId, req.body);
            res.json({ success: true, message: "Profile updated", data: user });
        }
        catch (error) {
            next(error);
        }
    }
    async changePassword(req, res, next) {
        try {
            const result = await auth_service_1.authService.changePassword(req.user.userId, req.body.currentPassword, req.body.newPassword);
            res.json({ success: true, message: result.message });
        }
        catch (error) {
            next(error);
        }
    }
}
exports.AuthController = AuthController;
exports.authController = new AuthController();
//# sourceMappingURL=auth.controller.js.map