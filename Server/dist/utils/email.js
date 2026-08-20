"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.welcomeEmailTemplate = exports.otpEmailTemplate = exports.sendEmail = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
const constants_1 = require("../config/constants");
const logger_1 = require("./logger");
const transporter = nodemailer_1.default.createTransport({
    host: constants_1.SMTP_HOST,
    port: constants_1.SMTP_PORT,
    secure: constants_1.SMTP_PORT === 465,
    auth: {
        user: constants_1.SMTP_USER,
        pass: constants_1.SMTP_PASS,
    },
});
const sendEmail = async (options) => {
    try {
        await transporter.sendMail({
            from: constants_1.EMAIL_FROM,
            to: options.to,
            subject: options.subject,
            html: options.html,
            text: options.text,
        });
        logger_1.logger.info(`Email sent to ${options.to}`);
    }
    catch (error) {
        logger_1.logger.error("Failed to send email:", error);
    }
};
exports.sendEmail = sendEmail;
const otpEmailTemplate = (otp, purpose) => `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; border-radius: 10px; text-align: center;">
    <h1 style="color: white; margin: 0;">RNI Platform</h1>
  </div>
  <div style="padding: 30px; background: #f9f9f9; border-radius: 0 0 10px 10px;">
    <h2 style="color: #333;">Your OTP for ${purpose}</h2>
    <div style="background: white; padding: 20px; border-radius: 8px; text-align: center; margin: 20px 0;">
      <span style="font-size: 32px; font-weight: bold; color: #667eea; letter-spacing: 8px;">${otp}</span>
    </div>
    <p style="color: #666;">This OTP is valid for 10 minutes. Do not share this with anyone.</p>
    <p style="color: #999; font-size: 12px;">If you did not request this, please ignore this email.</p>
  </div>
</body>
</html>`;
exports.otpEmailTemplate = otpEmailTemplate;
const welcomeEmailTemplate = (name) => `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; border-radius: 10px; text-align: center;">
    <h1 style="color: white; margin: 0;">Welcome to RNI Platform</h1>
  </div>
  <div style="padding: 30px; background: #f9f9f9;">
    <h2 style="color: #333;">Hello ${name},</h2>
    <p style="color: #666;">Your account has been approved. You can now access your dashboard and start managing your properties.</p>
    <a href="${process.env.FRONTEND_URL}/login" style="display: inline-block; background: #667eea; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin-top: 16px;">Go to Dashboard</a>
  </div>
</body>
</html>`;
exports.welcomeEmailTemplate = welcomeEmailTemplate;
//# sourceMappingURL=email.js.map