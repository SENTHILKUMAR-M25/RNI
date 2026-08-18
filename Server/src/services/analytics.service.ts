import prisma from "../config/prisma";

class AnalyticsService {
  async getDashboardStats(tenantId?: string) {
    const where = tenantId ? { tenantId } : {};

    const [
      totalProperties,
      approvedProperties,
      pendingProperties,
      totalProjects,
      totalLeads,
      newLeads,
      wonLeads,
      lostLeads,
      totalUsers,
      activeUsers,
    ] = await Promise.all([
      prisma.property.count({ where }),
      prisma.property.count({ where: { ...where, status: "APPROVED" } }),
      prisma.property.count({ where: { ...where, status: "PENDING_APPROVAL" } }),
      prisma.project.count({ where }),
      prisma.lead.count({ where: tenantId ? { tenantId } : {} }),
      prisma.lead.count({ where: { ...where, status: "NEW" } }),
      prisma.lead.count({ where: { ...where, status: "WON" } }),
      prisma.lead.count({ where: { ...where, status: "LOST" } }),
      prisma.user.count(),
      prisma.user.count({ where: { isActive: true } }),
    ]);

    const conversionRate = totalLeads > 0 ? ((wonLeads / totalLeads) * 100).toFixed(1) : "0";

    return {
      properties: { total: totalProperties, approved: approvedProperties, pending: pendingProperties },
      projects: { total: totalProjects },
      leads: { total: totalLeads, new: newLeads, won: wonLeads, lost: lostLeads, conversionRate },
      users: { total: totalUsers, active: activeUsers },
    };
  }

  async getLeadBySource(tenantId?: string) {
    const where = tenantId ? { tenantId } : {};
    const sources = await prisma.lead.groupBy({
      by: ["source"],
      _count: { id: true },
      where,
      orderBy: { _count: { id: "desc" } },
    });
    return sources.map((s) => ({ source: s.source, count: s._count.id }));
  }

  async getLeadByStatus(tenantId?: string) {
    const where = tenantId ? { tenantId } : {};
    const statuses = await prisma.lead.groupBy({
      by: ["status"],
      _count: { id: true },
      where,
    });
    return statuses.map((s) => ({ status: s.status, count: s._count.id }));
  }

  async getMonthlyLeads(year: number, tenantId?: string) {
    const where = tenantId ? { tenantId } : {};
    const leads = await prisma.$queryRawUnsafe<{ month: string; count: bigint }[]>(
      `SELECT TO_CHAR("createdAt", 'YYYY-MM') as month, COUNT(*) as count
       FROM leads
       WHERE EXTRACT(YEAR FROM "createdAt") = $1
       ${tenantId ? 'AND "tenantId" = $2' : ""}
       GROUP BY TO_CHAR("createdAt", 'YYYY-MM')
       ORDER BY month`,
      ...(tenantId ? [year, tenantId] : [year])
    );
    return leads.map((l) => ({ month: l.month, count: Number(l.count) }));
  }

  async getPropertyViewsTop(limit = 10) {
    return prisma.property.findMany({
      where: { status: "APPROVED" },
      orderBy: { viewCount: "desc" },
      take: limit,
      select: { id: true, title: true, slug: true, viewCount: true, enquiryCount: true, city: true, price: true },
    });
  }

  async getRecentActivity(limit = 20) {
    const [leads, properties] = await Promise.all([
      prisma.lead.findMany({
        orderBy: { createdAt: "desc" },
        take: limit,
        select: {
          id: true, name: true, status: true, source: true, createdAt: true,
          createdBy: { select: { firstName: true, lastName: true } },
        },
      }),
      prisma.property.findMany({
        orderBy: { createdAt: "desc" },
        take: limit,
        select: { id: true, title: true, status: true, createdAt: true, city: true },
      }),
    ]);

    const activities = [
      ...leads.map((l) => ({
        type: "lead" as const,
        id: l.id,
        title: `New lead: ${l.name}`,
        detail: `Source: ${l.source} | Status: ${l.status}`,
        timestamp: l.createdAt,
      })),
      ...properties.map((p) => ({
        type: "property" as const,
        id: p.id,
        title: `Property: ${p.title}`,
        detail: `${p.city} | Status: ${p.status}`,
        timestamp: p.createdAt,
      })),
    ].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

    return activities.slice(0, limit);
  }
}

export const analyticsService = new AnalyticsService();
