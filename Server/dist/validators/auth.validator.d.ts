import { z } from "zod";
export declare const registerSchema: z.ZodObject<{
    body: z.ZodObject<{
        email: z.ZodString;
        phone: z.ZodOptional<z.ZodString>;
        password: z.ZodString;
        firstName: z.ZodString;
        lastName: z.ZodString;
        role: z.ZodEnum<["BUILDER", "DEVELOPER", "PROMOTER", "REAL_ESTATE_AGENT", "SALES_EXECUTIVE", "MARKETING_EXECUTIVE", "CUSTOMER_SUPPORT"]>;
    }, "strip", z.ZodTypeAny, {
        email: string;
        password: string;
        firstName: string;
        lastName: string;
        role: "BUILDER" | "DEVELOPER" | "PROMOTER" | "REAL_ESTATE_AGENT" | "SALES_EXECUTIVE" | "MARKETING_EXECUTIVE" | "CUSTOMER_SUPPORT";
        phone?: string | undefined;
    }, {
        email: string;
        password: string;
        firstName: string;
        lastName: string;
        role: "BUILDER" | "DEVELOPER" | "PROMOTER" | "REAL_ESTATE_AGENT" | "SALES_EXECUTIVE" | "MARKETING_EXECUTIVE" | "CUSTOMER_SUPPORT";
        phone?: string | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        email: string;
        password: string;
        firstName: string;
        lastName: string;
        role: "BUILDER" | "DEVELOPER" | "PROMOTER" | "REAL_ESTATE_AGENT" | "SALES_EXECUTIVE" | "MARKETING_EXECUTIVE" | "CUSTOMER_SUPPORT";
        phone?: string | undefined;
    };
}, {
    body: {
        email: string;
        password: string;
        firstName: string;
        lastName: string;
        role: "BUILDER" | "DEVELOPER" | "PROMOTER" | "REAL_ESTATE_AGENT" | "SALES_EXECUTIVE" | "MARKETING_EXECUTIVE" | "CUSTOMER_SUPPORT";
        phone?: string | undefined;
    };
}>;
export declare const loginSchema: z.ZodObject<{
    body: z.ZodObject<{
        email: z.ZodString;
        password: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        email: string;
        password: string;
    }, {
        email: string;
        password: string;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        email: string;
        password: string;
    };
}, {
    body: {
        email: string;
        password: string;
    };
}>;
export declare const otpRequestSchema: z.ZodObject<{
    body: z.ZodObject<{
        identifier: z.ZodString;
        type: z.ZodEnum<["email", "phone"]>;
    }, "strip", z.ZodTypeAny, {
        type: "email" | "phone";
        identifier: string;
    }, {
        type: "email" | "phone";
        identifier: string;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        type: "email" | "phone";
        identifier: string;
    };
}, {
    body: {
        type: "email" | "phone";
        identifier: string;
    };
}>;
export declare const otpVerifySchema: z.ZodObject<{
    body: z.ZodObject<{
        identifier: z.ZodString;
        code: z.ZodString;
        type: z.ZodEnum<["email", "phone"]>;
    }, "strip", z.ZodTypeAny, {
        type: "email" | "phone";
        code: string;
        identifier: string;
    }, {
        type: "email" | "phone";
        code: string;
        identifier: string;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        type: "email" | "phone";
        code: string;
        identifier: string;
    };
}, {
    body: {
        type: "email" | "phone";
        code: string;
        identifier: string;
    };
}>;
export declare const refreshTokenSchema: z.ZodObject<{
    body: z.ZodObject<{
        refreshToken: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        refreshToken: string;
    }, {
        refreshToken: string;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        refreshToken: string;
    };
}, {
    body: {
        refreshToken: string;
    };
}>;
export declare const changePasswordSchema: z.ZodObject<{
    body: z.ZodObject<{
        currentPassword: z.ZodString;
        newPassword: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        currentPassword: string;
        newPassword: string;
    }, {
        currentPassword: string;
        newPassword: string;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        currentPassword: string;
        newPassword: string;
    };
}, {
    body: {
        currentPassword: string;
        newPassword: string;
    };
}>;
export declare const forgotPasswordSchema: z.ZodObject<{
    body: z.ZodObject<{
        email: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        email: string;
    }, {
        email: string;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        email: string;
    };
}, {
    body: {
        email: string;
    };
}>;
export declare const resetPasswordSchema: z.ZodObject<{
    body: z.ZodObject<{
        token: z.ZodString;
        password: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        password: string;
        token: string;
    }, {
        password: string;
        token: string;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        password: string;
        token: string;
    };
}, {
    body: {
        password: string;
        token: string;
    };
}>;
export type RegisterInput = z.infer<typeof registerSchema>["body"];
export type LoginInput = z.infer<typeof loginSchema>["body"];
export type OtpRequestInput = z.infer<typeof otpRequestSchema>["body"];
export type OtpVerifyInput = z.infer<typeof otpVerifySchema>["body"];
export type RefreshTokenInput = z.infer<typeof refreshTokenSchema>["body"];
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>["body"];
//# sourceMappingURL=auth.validator.d.ts.map