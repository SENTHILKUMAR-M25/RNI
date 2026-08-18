import { CRMProvider, CRMConfig, CRMLeadData, CRMLeadResponse } from "./types";
import { FunnelWorkzProvider } from "./providers/funnelworkz";
import { KIT19Provider } from "./providers/kit19";
import { SuperfoneProvider } from "./providers/superfone";
import { WetrooProvider } from "./providers/wetroo";
import { CRM_DEFAULT_PROVIDER } from "../../config/constants";
import { logger } from "../../utils/logger";

class CRMManager {
  private providers: Map<string, CRMProvider> = new Map();
  private defaultProvider: string;

  constructor() {
    this.defaultProvider = CRM_DEFAULT_PROVIDER;
    this.registerProvider(new FunnelWorkzProvider());
    this.registerProvider(new KIT19Provider());
    this.registerProvider(new SuperfoneProvider());
    this.registerProvider(new WetrooProvider());
  }

  registerProvider(provider: CRMProvider): void {
    this.providers.set(provider.name, provider);
    logger.info(`CRM provider registered: ${provider.name}`);
  }

  getProvider(name?: string): CRMProvider {
    const providerName = name || this.defaultProvider;
    const provider = this.providers.get(providerName);
    if (!provider) {
      throw new Error(`CRM provider '${providerName}' not found. Available: ${Array.from(this.providers.keys()).join(", ")}`);
    }
    return provider;
  }

  async syncLead(data: CRMLeadData, config: CRMConfig, providerName?: string): Promise<CRMLeadResponse> {
    const provider = this.getProvider(providerName);
    logger.info(`Syncing lead to ${provider.name} for ${data.phone}`);
    return provider.syncLead(data, config);
  }

  async updateLead(externalId: string, data: Partial<CRMLeadData>, config: CRMConfig, providerName?: string): Promise<CRMLeadResponse> {
    const provider = this.getProvider(providerName);
    return provider.updateLead(externalId, data, config);
  }

  async testConnection(config: CRMConfig, providerName?: string): Promise<boolean> {
    const provider = this.getProvider(providerName);
    return provider.testConnection(config);
  }

  getAvailableProviders(): string[] {
    return Array.from(this.providers.keys());
  }
}

export const crmManager = new CRMManager();
