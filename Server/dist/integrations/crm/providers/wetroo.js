"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WetrooProvider = void 0;
const axios_1 = __importDefault(require("axios"));
const logger_1 = require("../../../utils/logger");
class WetrooProvider {
    name = "wetroo";
    async syncLead(data, config) {
        try {
            const response = await axios_1.default.post(`${config.baseUrl}/api/v2/leads`, {
                full_name: data.name,
                email_address: data.email,
                phone_number: data.phone,
                lead_source: data.source,
                description: data.message,
            }, {
                headers: {
                    Authorization: `Token ${config.apiKey}`,
                    "Content-Type": "application/json",
                },
                timeout: 10000,
            });
            return {
                id: data.phone,
                provider: this.name,
                status: "synced",
                externalId: response.data.id,
            };
        }
        catch (error) {
            logger_1.logger.error(`Wetroo sync failed: ${error.message}`);
            return { id: data.phone, provider: this.name, status: "failed", error: error.message };
        }
    }
    async updateLead(externalId, data, config) {
        try {
            await axios_1.default.patch(`${config.baseUrl}/api/v2/leads/${externalId}`, { ...data }, {
                headers: {
                    Authorization: `Token ${config.apiKey}`,
                    "Content-Type": "application/json",
                },
                timeout: 10000,
            });
            return { id: externalId, provider: this.name, status: "synced" };
        }
        catch (error) {
            return { id: externalId, provider: this.name, status: "failed", error: error.message };
        }
    }
    async testConnection(config) {
        try {
            await axios_1.default.get(`${config.baseUrl}/api/v2/health`, {
                headers: { Authorization: `Token ${config.apiKey}` },
                timeout: 5000,
            });
            return true;
        }
        catch {
            return false;
        }
    }
}
exports.WetrooProvider = WetrooProvider;
//# sourceMappingURL=wetroo.js.map