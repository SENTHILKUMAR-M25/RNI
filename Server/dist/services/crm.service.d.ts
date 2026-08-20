import { CRMConfig } from "../integrations/crm/types";
declare class CRMService {
    getIntegrations(companyId: string): Promise<{
        id: string;
        isActive: boolean;
        createdAt: Date;
        provider: string;
        lastSyncAt: Date | null;
    }[]>;
    connect(companyId: string, provider: string, config: CRMConfig): Promise<{
        message: string;
        id: string;
    }>;
    disconnect(id: string, companyId: string): Promise<{
        message: string;
    }>;
    syncLead(leadId: string, companyId: string, provider?: string): Promise<import("../integrations/crm/types").CRMLeadResponse>;
    getAvailableProviders(): Promise<string[]>;
}
export declare const crmService: CRMService;
export {};
//# sourceMappingURL=crm.service.d.ts.map