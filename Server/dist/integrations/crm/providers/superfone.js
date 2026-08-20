"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SuperfoneProvider = void 0;
const axios_1 = __importDefault(require("axios"));
const logger_1 = require("../../../utils/logger");
class SuperfoneProvider {
    name = "superfone";
    async syncLead(data, config) {
        try {
            const response = await axios_1.default.post(`${config.baseUrl}/api/contacts`, {
                name: data.name,
                email: data.email,
                phone: data.phone,
                tags: [data.source],
                notes: data.message,
                custom_data: data.metadata,
            }, {
                headers: {
                    Authorization: `Bearer ${config.apiKey}`,
                    "Content-Type": "application/json",
                },
                timeout: 10000,
            });
            return {
                id: data.phone,
                provider: this.name,
                status: "synced",
                externalId: response.data.contact_id,
            };
        }
        catch (error) {
            logger_1.logger.error(`Superfone sync failed: ${error.message}`);
            return { id: data.phone, provider: this.name, status: "failed", error: error.message };
        }
    }
    async updateLead(externalId, data, config) {
        try {
            await axios_1.default.put(`${config.baseUrl}/api/contacts/${externalId}`, { ...data }, {
                headers: {
                    Authorization: `Bearer ${config.apiKey}`,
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
            await axios_1.default.get(`${config.baseUrl}/api/health`, {
                headers: { Authorization: `Bearer ${config.apiKey}` },
                timeout: 5000,
            });
            return true;
        }
        catch {
            return false;
        }
    }
}
exports.SuperfoneProvider = SuperfoneProvider;
//# sourceMappingURL=superfone.js.map