import { Request, Response, NextFunction } from "express";
import { crmService } from "../services/crm.service";

export class CRMController {
  async getIntegrations(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await crmService.getIntegrations(req.user!.tenantId || "");
      res.json({ success: true, data });
    } catch (error) {
      next(error);
    }
  }

  async connect(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await crmService.connect(
        req.user!.tenantId || "",
        req.body.provider,
        req.body.config
      );
      res.json({ success: true, message: result.message, data: { id: result.id } });
    } catch (error) {
      next(error);
    }
  }

  async disconnect(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await crmService.disconnect(req.params.id, req.user!.tenantId || "");
      res.json({ success: true, message: result.message });
    } catch (error) {
      next(error);
    }
  }

  async syncLead(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await crmService.syncLead(
        req.params.leadId,
        req.user!.tenantId || "",
        req.body.provider
      );
      res.json({ success: true, message: "Lead synced", data: result });
    } catch (error) {
      next(error);
    }
  }

  async getProviders(_req: Request, res: Response, next: NextFunction) {
    try {
      const providers = await crmService.getAvailableProviders();
      res.json({ success: true, data: providers });
    } catch (error) {
      next(error);
    }
  }
}

export const crmController = new CRMController();
