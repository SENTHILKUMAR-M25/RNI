"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.crmManager = void 0;
const funnelworkz_1 = require("./providers/funnelworkz");
const kit19_1 = require("./providers/kit19");
const superfone_1 = require("./providers/superfone");
const wetroo_1 = require("./providers/wetroo");
const constants_1 = require("../../config/constants");
const logger_1 = require("../../utils/logger");
class CRMManager {
    providers = new Map();
    defaultProvider;
    constructor() {
        this.defaultProvider = constants_1.CRM_DEFAULT_PROVIDER;
        this.registerProvider(new funnelworkz_1.FunnelWorkzProvider());
        this.registerProvider(new kit19_1.KIT19Provider());
        this.registerProvider(new superfone_1.SuperfoneProvider());
        this.registerProvider(new wetroo_1.WetrooProvider());
    }
    registerProvider(provider) {
        this.providers.set(provider.name, provider);
        logger_1.logger.info(`CRM provider registered: ${provider.name}`);
    }
    getProvider(name) {
        const providerName = name || this.defaultProvider;
        const provider = this.providers.get(providerName);
        if (!provider) {
            throw new Error(`CRM provider '${providerName}' not found. Available: ${Array.from(this.providers.keys()).join(", ")}`);
        }
        return provider;
    }
    async syncLead(data, config, providerName) {
        const provider = this.getProvider(providerName);
        logger_1.logger.info(`Syncing lead to ${provider.name} for ${data.phone}`);
        return provider.syncLead(data, config);
    }
    async updateLead(externalId, data, config, providerName) {
        const provider = this.getProvider(providerName);
        return provider.updateLead(externalId, data, config);
    }
    async testConnection(config, providerName) {
        const provider = this.getProvider(providerName);
        return provider.testConnection(config);
    }
    getAvailableProviders() {
        return Array.from(this.providers.keys());
    }
}
exports.crmManager = new CRMManager();
//# sourceMappingURL=crm-manager.js.map