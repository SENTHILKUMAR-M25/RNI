import { Request, Response, NextFunction } from "express";
export declare class CRMController {
    getIntegrations(req: Request, res: Response, next: NextFunction): Promise<void>;
    connect(req: Request, res: Response, next: NextFunction): Promise<void>;
    disconnect(req: Request, res: Response, next: NextFunction): Promise<void>;
    syncLead(req: Request, res: Response, next: NextFunction): Promise<void>;
    getProviders(_req: Request, res: Response, next: NextFunction): Promise<void>;
}
export declare const crmController: CRMController;
//# sourceMappingURL=crm.controller.d.ts.map