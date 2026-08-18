import { CRMProvider, CRMLeadData, CRMLeadResponse, CRMConfig } from "./types";
import axios from "axios";
import { logger } from "../../../utils/logger";

export class WetrooProvider implements CRMProvider {
  readonly name = "wetroo";

  async syncLead(data: CRMLeadData, config: CRMConfig): Promise<CRMLeadResponse> {
    try {
      const response = await axios.post(
        `${config.baseUrl}/api/v2/leads`,
        {
          full_name: data.name,
          email_address: data.email,
          phone_number: data.phone,
          lead_source: data.source,
          description: data.message,
        },
        {
          headers: {
            Authorization: `Token ${config.apiKey}`,
            "Content-Type": "application/json",
          },
          timeout: 10000,
        }
      );

      return {
        id: data.phone,
        provider: this.name,
        status: "synced",
        externalId: response.data.id,
      };
    } catch (error: any) {
      logger.error(`Wetroo sync failed: ${error.message}`);
      return { id: data.phone, provider: this.name, status: "failed", error: error.message };
    }
  }

  async updateLead(externalId: string, data: Partial<CRMLeadData>, config: CRMConfig): Promise<CRMLeadResponse> {
    try {
      await axios.patch(
        `${config.baseUrl}/api/v2/leads/${externalId}`,
        { ...data },
        {
          headers: {
            Authorization: `Token ${config.apiKey}`,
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
      await axios.get(`${config.baseUrl}/api/v2/health`, {
        headers: { Authorization: `Token ${config.apiKey}` },
        timeout: 5000,
      });
      return true;
    } catch {
      return false;
    }
  }
}
