import { Request } from "express";
import { JwtPayload } from "../types";
import { UnauthorizedError } from "./errors";

export const getCurrentUser = (req: Request): JwtPayload => {
  if (!req.user) {
    throw new UnauthorizedError("Authentication required");
  }
  return req.user;
};

export const buildPaginationMeta = (total: number, page: number, limit: number) => {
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

export const parsePaginationQuery = (query: any) => {
  const page = Math.max(1, parseInt(query.page) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(query.limit) || 20));
  const sortBy = query.sortBy || "createdAt";
  const sortOrder = query.sortOrder === "asc" ? "asc" : "desc";
  const skip = (page - 1) * limit;

  return { page, limit, sortBy, sortOrder, skip };
};

export const generateSlug = (text: string): string => {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
};

export const sanitizeSearchQuery = (query: string): string => {
  return query.replace(/[^\w\s-]/g, "").trim();
};
