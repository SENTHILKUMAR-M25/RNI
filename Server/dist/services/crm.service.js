"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.crmService = void 0;
const prisma_1 = __importDefault(require("../config/prisma"));
const crm_manager_1 = require("../integrations/crm/crm-manager");
const errors_1 = require("../utils/errors");
const logger_1 = require("../utils/logger");
class CRMService {
    async getIntegrations(companyId) {
        return prisma_1.default.cRMIntegration.findMany({
            where: { companyId },
            select: {
                id: true,
                provider: true,
                isActive: true,
                lastSyncAt: true,
                createdAt: true,
            },
        });
    }
    async connect(companyId, provider, config) {
        const exists = await prisma_1.default.cRMIntegration.findUnique({
            where: { provider_companyId: { provider, companyId } },
        });
        if (exists) {
            const connected = await crm_manager_1.crmManager.testConnection(config, provider);
            if (!connected) {
                throw new errors_1.BadRequestError(`Failed to connect to ${provider}. Check your credentials.`);
            }
            await prisma_1.default.cRMIntegration.update({
                where: { id: exists.id },
                data: { apiKey: config.apiKey, apiSecret: config.apiSecret, baseUrl: config.baseUrl, isActive: true },
            });
            return { message: `${provider} reconnected successfully`, id: exists.id };
        }
        const connected = await crm_manager_1.crmManager.testConnection(config, provider);
        if (!connected) {
            throw new errors_1.BadRequestError(`Failed to connect to ${provider}. Check your credentials.`);
        }
        const integration = await prisma_1.default.cRMIntegration.create({
            data: {
                provider,
                apiKey: config.apiKey,
                apiSecret: config.apiSecret,
                baseUrl: config.baseUrl,
                companyId,
                isActive: true,
            },
        });
        return { message: `${provider} connected successfully`, id: integration.id };
    }
    async disconnect(id, companyId) {
        const integration = await prisma_1.default.cRMIntegration.findFirst({
            where: { id, companyId },
        });
        if (!integration)
            throw new errors_1.NotFoundError("Integration not found");
        await prisma_1.default.cRMIntegration.update({
            where: { id },
            data: { isActive: false },
        });
        return { message: "Integration disconnected" };
    }
    async syncLead(leadId, companyId, provider) {
        const integration = await prisma_1.default.cRMIntegration.findFirst({
            where: { companyId, isActive: true, ...(provider ? { provider } : {}) },
        });
        if (!integration) {
            throw new errors_1.NotFoundError("No active CRM integration found");
        }
        const lead = await prisma_1.default.lead.findUnique({ where: { id: leadId } });
        if (!lead)
            throw new errors_1.NotFoundError("Lead not found");
        const config = {
            apiKey: integration.apiKey,
            apiSecret: integration.apiSecret || undefined,
            baseUrl: integration.baseUrl || undefined,
        };
        const result = await crm_manager_1.crmManager.syncLead({
            name: lead.name,
            email: lead.email || undefined,
            phone: lead.phone,
            source: lead.source,
            message: lead.message || undefined,
        }, config, integration.provider);
        await prisma_1.default.cRMIntegration.update({
            where: { id: integration.id },
            data: { lastSyncAt: new Date() },
        });
        logger_1.logger.info(`Lead ${leadId} synced to ${integration.provider}: ${result.status}`);
        return result;
    }
    async getAvailableProviders() {
        return crm_manager_1.crmManager.getAvailableProviders();
    }
}
exports.crmService = new CRMService();
//# sourceMappingURL=crm.service.js.map