"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userRepository = void 0;
const prisma_1 = __importDefault(require("../config/prisma"));
const defaultSelect = {
    id: true,
    email: true,
    phone: true,
    firstName: true,
    lastName: true,
    avatar: true,
    role: true,
    status: true,
    isActive: true,
    isApproved: true,
    isEmailVerified: true,
    isPhoneVerified: true,
    createdAt: true,
    tenantId: true,
};
exports.userRepository = {
    async findById(id) {
        return prisma_1.default.user.findUnique({
            where: { id },
            select: defaultSelect,
        });
    },
    async findByEmail(email) {
        return prisma_1.default.user.findUnique({
            where: { email },
        });
    },
    async findByPhone(phone) {
        return prisma_1.default.user.findUnique({
            where: { phone },
        });
    },
    async create(data) {
        return prisma_1.default.user.create({
            data,
            select: defaultSelect,
        });
    },
    async update(id, data) {
        return prisma_1.default.user.update({
            where: { id },
            data,
            select: defaultSelect,
        });
    },
    async findMany(params) {
        const { where, skip, take, orderBy } = params;
        const [users, total] = await Promise.all([
            prisma_1.default.user.findMany({
                where,
                skip,
                take,
                orderBy,
                select: defaultSelect,
            }),
            prisma_1.default.user.count({ where }),
        ]);
        return { users, total };
    },
    async delete(id) {
        return prisma_1.default.user.delete({ where: { id } });
    },
    async count(where) {
        return prisma_1.default.user.count({ where });
    },
};
//# sourceMappingURL=user.repository.js.map