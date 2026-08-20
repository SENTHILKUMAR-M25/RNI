import { Request, Response, NextFunction } from "express";
export declare class AnalyticsController {
    getDashboardStats(req: Request, res: Response, next: NextFunction): Promise<void>;
    getLeadBySource(req: Request, res: Response, next: NextFunction): Promise<void>;
    getLeadByStatus(req: Request, res: Response, next: NextFunction): Promise<void>;
    getMonthlyLeads(req: Request, res: Response, next: NextFunction): Promise<void>;
    getPropertyViewsTop(req: Request, res: Response, next: NextFunction): Promise<void>;
    getRecentActivity(req: Request, res: Response, next: NextFunction): Promise<void>;
}
export declare const analyticsController: AnalyticsController;
//# sourceMappingURL=analytics.controller.d.ts.map