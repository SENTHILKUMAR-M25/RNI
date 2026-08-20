interface EmailOptions {
    to: string;
    subject: string;
    html: string;
    text?: string;
}
export declare const sendEmail: (options: EmailOptions) => Promise<void>;
export declare const otpEmailTemplate: (otp: string, purpose: string) => string;
export declare const welcomeEmailTemplate: (name: string) => string;
export {};
//# sourceMappingURL=email.d.ts.map