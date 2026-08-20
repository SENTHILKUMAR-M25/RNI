"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.analyticsController = exports.AnalyticsController = void 0;
const analytics_service_1 = require("../services/analytics.service");
class AnalyticsController {
    async getDashboardStats(req, res, next) {
        try {
            const stats = await analytics_service_1.analyticsService.getDashboardStats(req.user?.tenantId || undefined);
            res.json({ success: true, data: stats });
        }
        catch (error) {
            next(error);
        }
    }
    async getLeadBySource(req, res, next) {
        try {
            const data = await analytics_service_1.analyticsService.getLeadBySource(req.user?.tenantId || undefined);
            res.json({ success: true, data });
        }
        catch (error) {
            next(error);
        }
    }
    async getLeadByStatus(req, res, next) {
        try {
            const data = await analytics_service_1.analyticsService.getLeadByStatus(req.user?.tenantId || undefined);
            res.json({ success: true, data });
        }
        catch (error) {
            next(error);
        }
    }
    async getMonthlyLeads(req, res, next) {
        try {
            const year = parseInt(req.query.year) || new Date().getFullYear();
            const data = await analytics_service_1.analyticsService.getMonthlyLeads(year, req.user?.tenantId || undefined);
            res.json({ success: true, data });
        }
        catch (error) {
            next(error);
        }
    }
    async getPropertyViewsTop(req, res, next) {
        try {
            const limit = parseInt(req.query.limit) || 10;
            const data = await analytics_service_1.analyticsService.getPropertyViewsTop(limit);
            res.json({ success: true, data });
        }
        catch (error) {
            next(error);
        }
    }
    async getRecentActivity(req, res, next) {
        try {
            const limit = parseInt(req.query.limit) || 20;
            const data = await analytics_service_1.analyticsService.getRecentActivity(limit);
            res.json({ success: true, data });
        }
        catch (error) {
            next(error);
        }
    }
}
exports.AnalyticsController = AnalyticsController;
exports.analyticsController = new AnalyticsController();
//# sourceMappingURL=analytics.controller.js.map