"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.KIT19Provider = void 0;
const axios_1 = __importDefault(require("axios"));
const logger_1 = require("../../../utils/logger");
class KIT19Provider {
    name = "kit19";
    async syncLead(data, config) {
        try {
            const response = await axios_1.default.post(`${config.baseUrl}/api/v1/leads`, {
                lead_name: data.name,
                lead_email: data.email,
                lead_phone: data.phone,
                lead_source: data.source,
                lead_notes: data.message,
            }, {
                headers: {
                    "X-API-Key": config.apiKey,
                    "Content-Type": "application/json",
                },
                timeout: 10000,
            });
            return {
                id: data.phone,
                provider: this.name,
                status: "synced",
                externalId: response.data.lead_id,
            };
        }
        catch (error) {
            logger_1.logger.error(`KIT19 sync failed: ${error.message}`);
            return {
                id: data.phone,
                provider: this.name,
                status: "failed",
                error: error.message,
            };
        }
    }
    async updateLead(externalId, data, config) {
        try {
            await axios_1.default.patch(`${config.baseUrl}/api/v1/leads/${externalId}`, { ...data }, {
                headers: {
                    "X-API-Key": config.apiKey,
                    "Content-Type": "application/json",
                },
                timeout: 10000,
            });
            return { id: externalId, provider: this.name, status: "synced" };
        }
        catch (error) {
            logger_1.logger.error(`KIT19 update failed: ${error.message}`);
            return { id: externalId, provider: this.name, status: "failed", error: error.message };
        }
    }
    async testConnection(config) {
        try {
            await axios_1.default.get(`${config.baseUrl}/api/v1/health`, {
                headers: { "X-API-Key": config.apiKey },
                timeout: 5000,
            });
            return true;
        }
        catch {
            return false;
        }
    }
}
exports.KIT19Provider = KIT19Provider;
//# sourceMappingURL=kit19.js.map