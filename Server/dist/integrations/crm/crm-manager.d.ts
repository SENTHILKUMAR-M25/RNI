import { CRMProvider, CRMConfig, CRMLeadData, CRMLeadResponse } from "./types";
declare class CRMManager {
    private providers;
    private defaultProvider;
    constructor();
    registerProvider(provider: CRMProvider): void;
    getProvider(name?: string): CRMProvider;
    syncLead(data: CRMLeadData, config: CRMConfig, providerName?: string): Promise<CRMLeadResponse>;
    updateLead(externalId: string, data: Partial<CRMLeadData>, config: CRMConfig, providerName?: string): Promise<CRMLeadResponse>;
    testConnection(config: CRMConfig, providerName?: string): Promise<boolean>;
    getAvailableProviders(): string[];
}
export declare const crmManager: CRMManager;
export {};
//# sourceMappingURL=crm-manager.d.ts.map