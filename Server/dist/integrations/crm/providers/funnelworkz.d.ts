import { CRMProvider, CRMLeadData, CRMLeadResponse, CRMConfig } from "./types";
export declare class FunnelWorkzProvider implements CRMProvider {
    readonly name = "funnelworkz";
    syncLead(data: CRMLeadData, config: CRMConfig): Promise<CRMLeadResponse>;
    updateLead(externalId: string, data: Partial<CRMLeadData>, config: CRMConfig): Promise<CRMLeadResponse>;
    testConnection(config: CRMConfig): Promise<boolean>;
}
//# sourceMappingURL=funnelworkz.d.ts.map