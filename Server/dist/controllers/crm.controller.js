"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.crmController = exports.CRMController = void 0;
const crm_service_1 = require("../services/crm.service");
class CRMController {
    async getIntegrations(req, res, next) {
        try {
            const data = await crm_service_1.crmService.getIntegrations(req.user.tenantId || "");
            res.json({ success: true, data });
        }
        catch (error) {
            next(error);
        }
    }
    async connect(req, res, next) {
        try {
            const result = await crm_service_1.crmService.connect(req.user.tenantId || "", req.body.provider, req.body.config);
            res.json({ success: true, message: result.message, data: { id: result.id } });
        }
        catch (error) {
            next(error);
        }
    }
    async disconnect(req, res, next) {
        try {
            const result = await crm_service_1.crmService.disconnect(req.params.id, req.user.tenantId || "");
            res.json({ success: true, message: result.message });
        }
        catch (error) {
            next(error);
        }
    }
    async syncLead(req, res, next) {
        try {
            const result = await crm_service_1.crmService.syncLead(req.params.leadId, req.user.tenantId || "", req.body.provider);
            res.json({ success: true, message: "Lead synced", data: result });
        }
        catch (error) {
            next(error);
        }
    }
    async getProviders(_req, res, next) {
        try {
            const providers = await crm_service_1.crmService.getAvailableProviders();
            res.json({ success: true, data: providers });
        }
        catch (error) {
            next(error);
        }
    }
}
exports.CRMController = CRMController;
exports.crmController = new CRMController();
//# sourceMappingURL=crm.controller.js.map