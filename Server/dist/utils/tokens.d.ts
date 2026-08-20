import { JwtPayload } from "../types";
export declare const generateTokens: (payload: JwtPayload) => Promise<{
    accessToken: string;
    refreshToken: string;
}>;
export declare const verifyRefreshToken: (token: string) => Promise<JwtPayload | null>;
export declare const revokeRefreshToken: (userId: string) => Promise<void>;
export declare const revokeAllRefreshTokens: (userId: string) => Promise<void>;
//# sourceMappingURL=tokens.d.ts.map