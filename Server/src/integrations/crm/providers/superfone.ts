import { CRMProvider, CRMLeadData, CRMLeadResponse, CRMConfig } from "./types";
import axios from "axios";
import { logger } from "../../../utils/logger";

export class SuperfoneProvider implements CRMProvider {
  readonly name = "superfone";

  async syncLead(data: CRMLeadData, config: CRMConfig): Promise<CRMLeadResponse> {
    try {
      const response = await axios.post(
        `${config.baseUrl}/api/contacts`,
        {
          name: data.name,
          email: data.email,
          phone: data.phone,
          tags: [data.source],
          notes: data.message,
          custom_data: data.metadata,
        },
        {
          headers: {
            Authorization: `Bearer ${config.apiKey}`,
            "Content-Type": "application/json",
          },
          timeout: 10000,
        }
      );

      return {
        id: data.phone,
        provider: this.name,
        status: "synced",
        externalId: response.data.contact_id,
      };
    } catch (error: any) {
      logger.error(`Superfone sync failed: ${error.message}`);
      return { id: data.phone, provider: this.name, status: "failed", error: error.message };
    }
  }

  async updateLead(externalId: string, data: Partial<CRMLeadData>, config: CRMConfig): Promise<CRMLeadResponse> {
    try {
      await axios.put(
        `${config.baseUrl}/api/contacts/${externalId}`,
        { ...data },
        {
          headers: {
            Authorization: `Bearer ${config.apiKey}`,
            "Content-Type": "application/json",
          },
          timeout: 10000,
        }
      );
      return { id: externalId, provider: this.name, status: "synced" };
    } catch (error: any) {
      return { id: externalId, provider: this.name, status: "failed", error: error.message };
    }
  }

  async testConnection(config: CRMConfig): Promise<boolean> {
    try {
      await axios.get(`${config.baseUrl}/api/health`, {
        headers: { Authorization: `Bearer ${config.apiKey}` },
        timeout: 5000,
      });
      return true;
    } catch {
      return false;
    }
  }
}
