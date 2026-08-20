declare class AnalyticsService {
    getDashboardStats(tenantId?: string): Promise<{
        properties: {
            total: number;
            approved: number;
            pending: number;
        };
        projects: {
            total: number;
        };
        leads: {
            total: number;
            new: number;
            won: number;
            lost: number;
            conversionRate: string;
        };
        users: {
            total: number;
            active: number;
        };
    }>;
    getLeadBySource(tenantId?: string): Promise<{
        source: import(".prisma/client").$Enums.LeadSource;
        count: number;
    }[]>;
    getLeadByStatus(tenantId?: string): Promise<{
        status: import(".prisma/client").$Enums.LeadStatus;
        count: number;
    }[]>;
    getMonthlyLeads(year: number, tenantId?: string): Promise<{
        month: string;
        count: number;
    }[]>;
    getPropertyViewsTop(limit?: number): Promise<{
        id: string;
        title: string;
        slug: string;
        price: import("@prisma/client/runtime/library").Decimal;
        city: string;
        viewCount: number;
        enquiryCount: number;
    }[]>;
    getRecentActivity(limit?: number): Promise<({
        type: "lead";
        id: string;
        title: string;
        detail: string;
        timestamp: Date;
    } | {
        type: "property";
        id: string;
        title: string;
        detail: string;
        timestamp: Date;
    })[]>;
}
export declare const analyticsService: AnalyticsService;
export {};
//# sourceMappingURL=analytics.service.d.ts.map