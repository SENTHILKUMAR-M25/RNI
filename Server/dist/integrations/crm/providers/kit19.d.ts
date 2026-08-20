import { CRMProvider, CRMLeadData, CRMLeadResponse, CRMConfig } from "./types";
export declare class KIT19Provider implements CRMProvider {
    readonly name = "kit19";
    syncLead(data: CRMLeadData, config: CRMConfig): Promise<CRMLeadResponse>;
    updateLead(externalId: string, data: Partial<CRMLeadData>, config: CRMConfig): Promise<CRMLeadResponse>;
    testConnection(config: CRMConfig): Promise<boolean>;
}
//# sourceMappingURL=kit19.d.ts.map