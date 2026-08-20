"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_controller_1 = require("../controllers/auth.controller");
const auth_1 = require("../middleware/auth");
const error_1 = require("../middleware/error");
const auth_validator_1 = require("../validators/auth.validator");
const router = (0, express_1.Router)();
router.post("/register", (0, error_1.validate)(auth_validator_1.registerSchema), auth_controller_1.authController.register);
router.post("/login", (0, error_1.validate)(auth_validator_1.loginSchema), auth_controller_1.authController.login);
router.post("/request-otp", (0, error_1.validate)(auth_validator_1.otpRequestSchema), auth_controller_1.authController.requestOtp);
router.post("/verify-otp", (0, error_1.validate)(auth_validator_1.otpVerifySchema), auth_controller_1.authController.verifyOtp);
router.post("/refresh-token", (0, error_1.validate)(auth_validator_1.refreshTokenSchema), auth_controller_1.authController.refreshToken);
router.post("/logout", auth_1.authenticate, auth_controller_1.authController.logout);
router.get("/profile", auth_1.authenticate, auth_controller_1.authController.getProfile);
router.put("/profile", auth_1.authenticate, auth_controller_1.authController.updateProfile);
router.put("/change-password", auth_1.authenticate, (0, error_1.validate)(auth_validator_1.changePasswordSchema), auth_controller_1.authController.changePassword);
exports.default = router;
//# sourceMappingURL=auth.routes.js.map