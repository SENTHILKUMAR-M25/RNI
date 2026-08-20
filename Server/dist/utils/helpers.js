"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sanitizeSearchQuery = exports.generateSlug = exports.parsePaginationQuery = exports.buildPaginationMeta = exports.getCurrentUser = void 0;
const errors_1 = require("./errors");
const getCurrentUser = (req) => {
    if (!req.user) {
        throw new errors_1.UnauthorizedError("Authentication required");
    }
    return req.user;
};
exports.getCurrentUser = getCurrentUser;
const buildPaginationMeta = (total, page, limit) => {
    const totalPages = Math.ceil(total / limit);
    return {
        total,
        page,
        limit,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1,
    };
};
exports.buildPaginationMeta = buildPaginationMeta;
const parsePaginationQuery = (query) => {
    const page = Math.max(1, parseInt(query.page) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(query.limit) || 20));
    const sortBy = query.sortBy || "createdAt";
    const sortOrder = query.sortOrder === "asc" ? "asc" : "desc";
    const skip = (page - 1) * limit;
    return { page, limit, sortBy, sortOrder, skip };
};
exports.parsePaginationQuery = parsePaginationQuery;
const generateSlug = (text) => {
    return text
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
};
exports.generateSlug = generateSlug;
const sanitizeSearchQuery = (query) => {
    return query.replace(/[^\w\s-]/g, "").trim();
};
exports.sanitizeSearchQuery = sanitizeSearchQuery;
//# sourceMappingURL=helpers.js.map