"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.leadRepository = void 0;
const prisma_1 = __importDefault(require("../config/prisma"));
const defaultSelect = {
    id: true,
    name: true,
    email: true,
    phone: true,
    status: true,
    source: true,
    priority: true,
    budget: true,
    preferredCity: true,
    preferredArea: true,
    propertyType: true,
    bedrooms: true,
    notes: true,
    assignedToId: true,
    createdById: true,
    companyId: true,
    propertyId: true,
    projectId: true,
    nextFollowUpAt: true,
    lastContactedAt: true,
    createdAt: true,
    updatedAt: true,
    assignedTo: { select: { id: true, firstName: true, lastName: true, email: true } },
    createdBy: { select: { id: true, firstName: true, lastName: true, email: true } },
    property: { select: { id: true, title: true, slug: true, city: true, price: true, coverImage: true } },
    project: { select: { id: true, name: true, slug: true, city: true } },
    activities: {
        select: { id: true, type: true, title: true, notes: true, createdAt: true, user: { select: { firstName: true, lastName: true } } },
        orderBy: { createdAt: "desc" },
        take: 10,
    },
    _count: { select: { activities: true, siteVisits: true } },
};
exports.leadRepository = {
    async create(data) {
        return prisma_1.default.lead.create({ data, select: defaultSelect });
    },
    async findById(id) {
        return prisma_1.default.lead.findUnique({ where: { id }, select: defaultSelect });
    },
    async update(id, data) {
        return prisma_1.default.lead.update({ where: { id }, data, select: defaultSelect });
    },
    async delete(id) {
        return prisma_1.default.lead.delete({ where: { id } });
    },
    async findMany(params) {
        const { where, skip, take, orderBy } = params;
        const [leads, total] = await Promise.all([
            prisma_1.default.lead.findMany({ where, skip, take, orderBy, select: defaultSelect }),
            prisma_1.default.lead.count({ where }),
        ]);
        return { leads, total };
    },
    async addActivity(data) {
        return prisma_1.default.leadActivity.create({
            data,
            select: {
                id: true,
                type: true,
                title: true,
                notes: true,
                createdAt: true,
                user: { select: { firstName: true, lastName: true } },
            },
        });
    },
    async getActivities(leadId) {
        return prisma_1.default.leadActivity.findMany({
            where: { leadId },
            select: { id: true, type: true, title: true, notes: true, createdAt: true, user: { select: { firstName: true, lastName: true } } },
            orderBy: { createdAt: "desc" },
        });
    },
};
//# sourceMappingURL=lead.repository.js.map