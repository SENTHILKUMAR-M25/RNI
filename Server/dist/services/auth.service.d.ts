import { RegisterInput, LoginInput, OtpRequestInput, OtpVerifyInput } from "../validators/auth.validator";
export declare class AuthService {
    register(input: RegisterInput): Promise<{
        user: {
            id: string;
            email: string;
            phone: string | null;
            firstName: string;
            lastName: string;
            avatar: string | null;
            role: import(".prisma/client").$Enums.UserRole;
            status: import(".prisma/client").$Enums.UserStatus;
            isActive: boolean;
            isApproved: boolean;
            isEmailVerified: boolean;
            isPhoneVerified: boolean;
            tenantId: string | null;
            createdAt: Date;
        };
        accessToken: string;
        refreshToken: string;
        message: string;
    }>;
    login(input: LoginInput): Promise<{
        user: {
            id: string;
            email: string;
            phone: string | null;
            firstName: string;
            lastName: string;
            avatar: string | null;
            role: import(".prisma/client").$Enums.UserRole;
            status: import(".prisma/client").$Enums.UserStatus;
            isApproved: boolean;
        };
        accessToken: string;
        refreshToken: string;
    }>;
    requestOtp(input: OtpRequestInput): Promise<{
        message: string;
    }>;
    verifyOtp(input: OtpVerifyInput): Promise<{
        message: string;
    }>;
    refreshToken(token: string): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    logout(userId: string): Promise<{
        message: string;
    }>;
    getProfile(userId: string): Promise<{
        id: string;
        email: string;
        phone: string | null;
        firstName: string;
        lastName: string;
        avatar: string | null;
        role: import(".prisma/client").$Enums.UserRole;
        status: import(".prisma/client").$Enums.UserStatus;
        isActive: boolean;
        isApproved: boolean;
        isEmailVerified: boolean;
        isPhoneVerified: boolean;
        tenantId: string | null;
        createdAt: Date;
    }>;
    updateProfile(userId: string, data: {
        firstName?: string;
        lastName?: string;
        avatar?: string;
        phone?: string;
        gender?: string;
        dateOfBirth?: Date;
    }): Promise<{
        id: string;
        email: string;
        phone: string | null;
        firstName: string;
        lastName: string;
        avatar: string | null;
        role: import(".prisma/client").$Enums.UserRole;
        status: import(".prisma/client").$Enums.UserStatus;
        isActive: boolean;
        isApproved: boolean;
        isEmailVerified: boolean;
        isPhoneVerified: boolean;
        tenantId: string | null;
        createdAt: Date;
    }>;
    changePassword(userId: string, currentPassword: string, newPassword: string): Promise<{
        message: string;
    }>;
}
export declare const authService: AuthService;
//# sourceMappingURL=auth.service.d.ts.map