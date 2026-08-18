import prisma from "../config/prisma";
import { crmManager } from "../integrations/crm/crm-manager";
import { CRMLeadData, CRMConfig } from "../integrations/crm/types";
import { NotFoundError, BadRequestError } from "../utils/errors";
import { logger } from "../utils/logger";

class CRMService {
  async getIntegrations(companyId: string) {
    return prisma.cRMIntegration.findMany({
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

  async connect(companyId: string, provider: string, config: CRMConfig) {
    const exists = await prisma.cRMIntegration.findUnique({
      where: { provider_companyId: { provider, companyId } },
    });

    if (exists) {
      const connected = await crmManager.testConnection(config, provider);
      if (!connected) {
        throw new BadRequestError(`Failed to connect to ${provider}. Check your credentials.`);
      }

      await prisma.cRMIntegration.update({
        where: { id: exists.id },
        data: { apiKey: config.apiKey, apiSecret: config.apiSecret, baseUrl: config.baseUrl, isActive: true },
      });

      return { message: `${provider} reconnected successfully`, id: exists.id };
    }

    const connected = await crmManager.testConnection(config, provider);
    if (!connected) {
      throw new BadRequestError(`Failed to connect to ${provider}. Check your credentials.`);
    }

    const integration = await prisma.cRMIntegration.create({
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

  async disconnect(id: string, companyId: string) {
    const integration = await prisma.cRMIntegration.findFirst({
      where: { id, companyId },
    });
    if (!integration) throw new NotFoundError("Integration not found");

    await prisma.cRMIntegration.update({
      where: { id },
      data: { isActive: false },
    });

    return { message: "Integration disconnected" };
  }

  async syncLead(leadId: string, companyId: string, provider?: string) {
    const integration = await prisma.cRMIntegration.findFirst({
      where: { companyId, isActive: true, ...(provider ? { provider } : {}) },
    });

    if (!integration) {
      throw new NotFoundError("No active CRM integration found");
    }

    const lead = await prisma.lead.findUnique({ where: { id: leadId } });
    if (!lead) throw new NotFoundError("Lead not found");

    const config: CRMConfig = {
      apiKey: integration.apiKey,
      apiSecret: integration.apiSecret || undefined,
      baseUrl: integration.baseUrl || undefined,
    };

    const result = await crmManager.syncLead(
      {
        name: lead.name,
        email: lead.email || undefined,
        phone: lead.phone,
        source: lead.source,
        message: lead.message || undefined,
      },
      config,
      integration.provider
    );

    await prisma.cRMIntegration.update({
      where: { id: integration.id },
      data: { lastSyncAt: new Date() },
    });

    logger.info(`Lead ${leadId} synced to ${integration.provider}: ${result.status}`);
    return result;
  }

  async getAvailableProviders() {
    return crmManager.getAvailableProviders();
  }
}

export const crmService = new CRMService();
