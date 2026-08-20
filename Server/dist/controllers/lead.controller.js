"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.leadController = exports.LeadController = void 0;
const lead_service_1 = require("../services/lead.service");
class LeadController {
    async create(req, res, next) {
        try {
            const lead = await lead_service_1.leadService.create(req.body, req.user.userId);
            res.status(201).json({ success: true, message: "Lead created", data: lead });
        }
        catch (error) {
            next(error);
        }
    }
    async getAll(req, res, next) {
        try {
            const result = await lead_service_1.leadService.getLeads(req.query, {
                companyId: req.user.tenantId || undefined,
            });
            const response = {
                success: true,
                message: "Leads fetched",
                data: result.leads,
                meta: result.meta,
            };
            res.json(response);
        }
        catch (error) {
            next(error);
        }
    }
    async getById(req, res, next) {
        try {
            const lead = await lead_service_1.leadService.getById(req.params.id);
            res.json({ success: true, data: lead });
        }
        catch (error) {
            next(error);
        }
    }
    async update(req, res, next) {
        try {
            const lead = await lead_service_1.leadService.update(req.params.id, req.body, req.user.userId);
            res.json({ success: true, message: "Lead updated", data: lead });
        }
        catch (error) {
            next(error);
        }
    }
    async addActivity(req, res, next) {
        try {
            const activity = await lead_service_1.leadService.addActivity(req.params.id, req.user.userId, req.body);
            res.status(201).json({ success: true, message: "Activity added", data: activity });
        }
        catch (error) {
            next(error);
        }
    }
    async delete(req, res, next) {
        try {
            const result = await lead_service_1.leadService.delete(req.params.id);
            res.json({ success: true, message: result.message });
        }
        catch (error) {
            next(error);
        }
    }
}
exports.LeadController = LeadController;
exports.leadController = new LeadController();
//# sourceMappingURL=lead.controller.js.map