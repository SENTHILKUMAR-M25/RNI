export interface CRMLeadData {
    name: string;
    email?: string;
    phone: string;
    source?: string;
    message?: string;
    propertyId?: string;
    projectId?: string;
    budget?: number;
    preferredCity?: string;
    metadata?: Record<string, any>;
}
export interface CRMLeadResponse {
    id: string;
    provider: string;
    status: "synced" | "failed" | "pending";
    externalId?: string;
    error?: string;
}
export interface CRMProvider {
    readonly name: string;
    syncLead(data: CRMLeadData, config: CRMConfig): Promise<CRMLeadResponse>;
    updateLead(externalId: string, data: Partial<CRMLeadData>, config: CRMConfig): Promise<CRMLeadResponse>;
    testConnection(config: CRMConfig): Promise<boolean>;
}
export interface CRMConfig {
    apiKey: string;
    apiSecret?: string;
    baseUrl?: string;
    extra?: Record<string, any>;
}
//# sourceMappingURL=types.d.ts.map