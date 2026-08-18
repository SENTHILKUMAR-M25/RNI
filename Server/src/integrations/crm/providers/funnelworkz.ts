import { CRMProvider, CRMLeadData, CRMLeadResponse, CRMConfig } from "./types";
import axios from "axios";
import { logger } from "../../../utils/logger";

export class FunnelWorkzProvider implements CRMProvider {
  readonly name = "funnelworkz";

  async syncLead(data: CRMLeadData, config: CRMConfig): Promise<CRMLeadResponse> {
    try {
      const response = await axios.post(
        `${config.baseUrl}/api/leads`,
        {
          name: data.name,
          email: data.email,
          phone: data.phone,
          source: data.source,
          message: data.message,
          custom_fields: {
            budget: data.budget,
            preferred_city: data.preferredCity,
            property_id: data.propertyId,
            project_id: data.projectId,
            ...data.metadata,
          },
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
        externalId: response.data.id,
      };
    } catch (error: any) {
      logger.error(`FunnelWorkz sync failed: ${error.message}`);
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
      await axios.put(
        `${config.baseUrl}/api/leads/${externalId}`,
        { ...data },
        {
          headers: {
            Authorization: `Bearer ${config.apiKey}`,
            "Content-Type": "application/json",
          },
          timeout: 10000,
        }
      );

      return {
        id: externalId,
        provider: this.name,
        status: "synced",
      };
    } catch (error: any) {
      logger.error(`FunnelWorkz update failed: ${error.message}`);
      return {
        id: externalId,
        provider: this.name,
        status: "failed",
        error: error.message,
      };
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
