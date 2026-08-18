import { CRMProvider, CRMLeadData, CRMLeadResponse, CRMConfig } from "./types";
import axios from "axios";
import { logger } from "../../../utils/logger";

export class KIT19Provider implements CRMProvider {
  readonly name = "kit19";

  async syncLead(data: CRMLeadData, config: CRMConfig): Promise<CRMLeadResponse> {
    try {
      const response = await axios.post(
        `${config.baseUrl}/api/v1/leads`,
        {
          lead_name: data.name,
          lead_email: data.email,
          lead_phone: data.phone,
          lead_source: data.source,
          lead_notes: data.message,
        },
        {
          headers: {
            "X-API-Key": config.apiKey,
            "Content-Type": "application/json",
          },
          timeout: 10000,
        }
      );

      return {
        id: data.phone,
        provider: this.name,
        status: "synced",
        externalId: response.data.lead_id,
      };
    } catch (error: any) {
      logger.error(`KIT19 sync failed: ${error.message}`);
      return {
        id: data.phone,
        provider: this.name,
        status: "failed",
        error: error.message,
      };
    }
  }

  async updateLead(externalId: string, data: Partial<CRMLeadData>, config: CRMConfig): Promise<CRMLeadResponse> {
    try {
      await axios.patch(
        `${config.baseUrl}/api/v1/leads/${externalId}`,
        { ...data },
        {
          headers: {
            "X-API-Key": config.apiKey,
            "Content-Type": "application/json",
          },
          timeout: 10000,
        }
      );
      return { id: externalId, provider: this.name, status: "synced" };
    } catch (error: any) {
      logger.error(`KIT19 update failed: ${error.message}`);
      return { id: externalId, provider: this.name, status: "failed", error: error.message };
    }
  }

  async testConnection(config: CRMConfig): Promise<boolean> {
    try {
      await axios.get(`${config.baseUrl}/api/v1/health`, {
        headers: { "X-API-Key": config.apiKey },
        timeout: 5000,
      });
      return true;
    } catch {
      return false;
    }
  }
}
