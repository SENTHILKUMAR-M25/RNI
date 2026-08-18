import { Request, Response, NextFunction } from "express";
import { analyticsService } from "../services/analytics.service";
import { ApiResponse } from "../types";

export class AnalyticsController {
  async getDashboardStats(req: Request, res: Response, next: NextFunction) {
    try {
      const stats = await analyticsService.getDashboardStats(req.user?.tenantId || undefined);
      res.json({ success: true, data: stats });
    } catch (error) {
      next(error);
    }
  }

  async getLeadBySource(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await analyticsService.getLeadBySource(req.user?.tenantId || undefined);
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  async getLeadByStatus(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await analyticsService.getLeadByStatus(req.user?.tenantId || undefined);
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  async getMonthlyLeads(req: Request, res: Response, next: NextFunction) {
    try {
      const year = parseInt(req.query.year as string) || new Date().getFullYear();
      const data = await analyticsService.getMonthlyLeads(year, req.user?.tenantId || undefined);
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  async getPropertyViewsTop(req: Request, res: Response, next: NextFunction) {
    try {
      const limit = parseInt(req.query.limit as string) || 10;
      const data = await analyticsService.getPropertyViewsTop(limit);
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  async getRecentActivity(req: Request, res: Response, next: NextFunction) {
    try {
      const limit = parseInt(req.query.limit as string) || 20;
      const data = await analyticsService.getRecentActivity(limit);
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }
}

export const analyticsController = new AnalyticsController();
