import bcrypt from "bcryptjs";
import { userRepository } from "../repositories/user.repository";
import { generateTokens, verifyRefreshToken, revokeRefreshToken } from "../utils/tokens";
import { generateOtp, verifyOtp } from "../utils/otp";
import { sendEmail, otpEmailTemplate, welcomeEmailTemplate } from "../utils/email";
import { AppError, BadRequestError, ConflictError, NotFoundError, UnauthorizedError } from "../utils/errors";
import { RegisterInput, LoginInput, OtpRequestInput, OtpVerifyInput } from "../validators/auth.validator";
import { JwtPayload } from "../types";

export class AuthService {
  async register(input: RegisterInput) {
    const existingUser = await userRepository.findByEmail(input.email);
    if (existingUser) {
      throw new ConflictError("Email already registered");
    }

    if (input.phone) {
      const existingPhone = await userRepository.findByPhone(input.phone);
      if (existingPhone) {
        throw new ConflictError("Phone number already registered");
      }
    }

    const hashedPassword = await bcrypt.hash(input.password, 12);

    const user = await userRepository.create({
      email: input.email,
      phone: input.phone || null,
      password: hashedPassword,
      firstName: input.firstName,
      lastName: input.lastName,
      role: input.role as any,
      status: "PENDING",
    });

    const { accessToken, refreshToken } = await generateTokens({
      userId: user.id,
      email: user.email,
      role: user.role,
      tenantId: user.tenantId,
    });

    await sendEmail({
      to: user.email,
      subject: "OTP for Email Verification",
      html: otpEmailTemplate("123456", "email verification"),
    });

    return {
      user,
      accessToken,
      refreshToken,
      message: "Registration successful. Please verify your email. Account pending admin approval.",
    };
  }

  async login(input: LoginInput) {
    const user = await userRepository.findByEmail(input.email);
    if (!user) {
      throw new UnauthorizedError("Invalid email or password");
    }

    if (!user.isActive) {
      throw new UnauthorizedError("Account has been deactivated");
    }

    const isValidPassword = await bcrypt.compare(input.password, user.password);
    if (!isValidPassword) {
      throw new UnauthorizedError("Invalid email or password");
    }

    await userRepository.update(user.id, { lastLoginAt: new Date() });

    const { accessToken, refreshToken } = await generateTokens({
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

  async requestOtp(input: OtpRequestInput) {
    const user = input.type === "email"
      ? await userRepository.findByEmail(input.identifier)
      : await userRepository.findByPhone(input.identifier);

    if (!user) {
      throw new NotFoundError("User not found");
    }

    const otp = await generateOtp(input.identifier);

    if (input.type === "email") {
      await sendEmail({
        to: input.identifier,
        subject: "Your OTP Code",
        html: otpEmailTemplate(otp, "verification"),
      });
    }

    return { message: `OTP sent to your ${input.type}` };
  }

  async verifyOtp(input: OtpVerifyInput) {
    const isValid = await verifyOtp(input.identifier, input.code);
    if (!isValid) {
      throw new BadRequestError("Invalid or expired OTP");
    }

    if (input.type === "email") {
      const user = await userRepository.findByEmail(input.identifier);
      if (user) {
        await userRepository.update(user.id, { isEmailVerified: true });
      }
    } else {
      const user = await userRepository.findByPhone(input.identifier);
      if (user) {
        await userRepository.update(user.id, { isPhoneVerified: true });
      }
    }

    return { message: "OTP verified successfully" };
  }

  async refreshToken(token: string) {
    const decoded = await verifyRefreshToken(token);
    if (!decoded) {
      throw new UnauthorizedError("Invalid or expired refresh token");
    }

    const user = await userRepository.findById(decoded.userId);
    if (!user || !user.isActive) {
      throw new UnauthorizedError("User not found or inactive");
    }

    const tokens = await generateTokens({
      userId: user.id,
      email: user.email,
      role: user.role,
      tenantId: user.tenantId,
    });

    return tokens;
  }

  async logout(userId: string) {
    await revokeRefreshToken(userId);
    return { message: "Logged out successfully" };
  }

  async getProfile(userId: string) {
    const user = await userRepository.findById(userId);
    if (!user) {
      throw new NotFoundError("User not found");
    }
    return user;
  }

  async updateProfile(userId: string, data: { firstName?: string; lastName?: string; avatar?: string; phone?: string; gender?: string; dateOfBirth?: Date }) {
    const user = await userRepository.update(userId, data as any);
    return user;
  }

  async changePassword(userId: string, currentPassword: string, newPassword: string) {
    const fullUser = await userRepository.findById(userId);
    if (!fullUser) {
      throw new NotFoundError("User not found");
    }

    const userWithPassword = await userRepository.findByEmail(fullUser.email);
    if (!userWithPassword) {
      throw new NotFoundError("User not found");
    }

    const isValid = await bcrypt.compare(currentPassword, userWithPassword.password);
    if (!isValid) {
      throw new BadRequestError("Current password is incorrect");
    }

    const hashedPassword = await bcrypt.hash(newPassword, 12);
    await userRepository.update(userId, { password: hashedPassword });

    return { message: "Password changed successfully" };
  }
}

export const authService = new AuthService();
