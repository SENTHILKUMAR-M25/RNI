"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.analyticsService = void 0;
const prisma_1 = __importDefault(require("../config/prisma"));
class AnalyticsService {
    async getDashboardStats(tenantId) {
        const where = tenantId ? { tenantId } : {};
        const [totalProperties, approvedProperties, pendingProperties, totalProjects, totalLeads, newLeads, wonLeads, lostLeads, totalUsers, activeUsers,] = await Promise.all([
            prisma_1.default.property.count({ where }),
            prisma_1.default.property.count({ where: { ...where, status: "APPROVED" } }),
            prisma_1.default.property.count({ where: { ...where, status: "PENDING_APPROVAL" } }),
            prisma_1.default.project.count({ where }),
            prisma_1.default.lead.count({ where: tenantId ? { tenantId } : {} }),
            prisma_1.default.lead.count({ where: { ...where, status: "NEW" } }),
            prisma_1.default.lead.count({ where: { ...where, status: "WON" } }),
            prisma_1.default.lead.count({ where: { ...where, status: "LOST" } }),
            prisma_1.default.user.count(),
            prisma_1.default.user.count({ where: { isActive: true } }),
        ]);
        const conversionRate = totalLeads > 0 ? ((wonLeads / totalLeads) * 100).toFixed(1) : "0";
        return {
            properties: { total: totalProperties, approved: approvedProperties, pending: pendingProperties },
            projects: { total: totalProjects },
            leads: { total: totalLeads, new: newLeads, won: wonLeads, lost: lostLeads, conversionRate },
            users: { total: totalUsers, active: activeUsers },
        };
    }
    async getLeadBySource(tenantId) {
        const where = tenantId ? { tenantId } : {};
        const sources = await prisma_1.default.lead.groupBy({
            by: ["source"],
            _count: { id: true },
            where,
            orderBy: { _count: { id: "desc" } },
        });
        return sources.map((s) => ({ source: s.source, count: s._count.id }));
    }
    async getLeadByStatus(tenantId) {
        const where = tenantId ? { tenantId } : {};
        const statuses = await prisma_1.default.lead.groupBy({
            by: ["status"],
            _count: { id: true },
            where,
        });
        return statuses.map((s) => ({ status: s.status, count: s._count.id }));
    }
    async getMonthlyLeads(year, tenantId) {
        const where = tenantId ? { tenantId } : {};
        const leads = await prisma_1.default.$queryRawUnsafe(`SELECT TO_CHAR("createdAt", 'YYYY-MM') as month, COUNT(*) as count
       FROM leads
       WHERE EXTRACT(YEAR FROM "createdAt") = $1
       ${tenantId ? 'AND "tenantId" = $2' : ""}
       GROUP BY TO_CHAR("createdAt", 'YYYY-MM')
       ORDER BY month`, ...(tenantId ? [year, tenantId] : [year]));
        return leads.map((l) => ({ month: l.month, count: Number(l.count) }));
    }
    async getPropertyViewsTop(limit = 10) {
        return prisma_1.default.property.findMany({
            where: { status: "APPROVED" },
            orderBy: { viewCount: "desc" },
            take: limit,
            select: { id: true, title: true, slug: true, viewCount: true, enquiryCount: true, city: true, price: true },
        });
    }
    async getRecentActivity(limit = 20) {
        const [leads, properties] = await Promise.all([
            prisma_1.default.lead.findMany({
                orderBy: { createdAt: "desc" },
                take: limit,
                select: {
                    id: true, name: true, status: true, source: true, createdAt: true,
                    createdBy: { select: { firstName: true, lastName: true } },
                },
            }),
            prisma_1.default.property.findMany({
                orderBy: { createdAt: "desc" },
                take: limit,
                select: { id: true, title: true, status: true, createdAt: true, city: true },
            }),
        ]);
        const activities = [
            ...leads.map((l) => ({
                type: "lead",
                id: l.id,
                title: `New lead: ${l.name}`,
                detail: `Source: ${l.source} | Status: ${l.status}`,
                timestamp: l.createdAt,
            })),
            ...properties.map((p) => ({
                type: "property",
                id: p.id,
                title: `Property: ${p.title}`,
                detail: `${p.city} | Status: ${p.status}`,
                timestamp: p.createdAt,
            })),
        ].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
        return activities.slice(0, limit);
    }
}
exports.analyticsService = new AnalyticsService();
//# sourceMappingURL=analytics.service.js.map