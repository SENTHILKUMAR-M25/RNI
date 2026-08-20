import { Request } from "express";
import { JwtPayload } from "../types";
export declare const getCurrentUser: (req: Request) => JwtPayload;
export declare const buildPaginationMeta: (total: number, page: number, limit: number) => {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
};
export declare const parsePaginationQuery: (query: any) => {
    page: number;
    limit: number;
    sortBy: any;
    sortOrder: string;
    skip: number;
};
export declare const generateSlug: (text: string) => string;
export declare const sanitizeSearchQuery: (query: string) => string;
//# sourceMappingURL=helpers.d.ts.map