import { Request, Response, NextFunction } from "express";
import { leadService } from "../services/lead.service";
import { ApiResponse } from "../types";

export class LeadController {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const lead = await leadService.create(req.body, req.user!.userId);
      res.status(201).json({ success: true, message: "Lead created", data: lead });
    } catch (error) {
      next(error);
    }
  }

  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await leadService.getLeads(req.query as Record<string, any>, {
        companyId: req.user!.tenantId || undefined,
      });
      const response: ApiResponse = {
        success: true,
        message: "Leads fetched",
        data: result.leads,
        meta: result.meta,
      };
      res.json(response);
    } catch (error) {
      next(error);
    }
  }

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const lead = await leadService.getById(req.params.id);
      res.json({ success: true, data: lead });
    } catch (error) {
      next(error);
    }
  }

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const lead = await leadService.update(req.params.id, req.body, req.user!.userId);
      res.json({ success: true, message: "Lead updated", data: lead });
    } catch (error) {
      next(error);
    }
  }

  async addActivity(req: Request, res: Response, next: NextFunction) {
    try {
      const activity = await leadService.addActivity(req.params.id, req.user!.userId, req.body);
      res.status(201).json({ success: true, message: "Activity added", data: activity });
    } catch (error) {
      next(error);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await leadService.delete(req.params.id);
      res.json({ success: true, message: result.message });
    } catch (error) {
      next(error);
    }
  }
}

export const leadController = new LeadController();
