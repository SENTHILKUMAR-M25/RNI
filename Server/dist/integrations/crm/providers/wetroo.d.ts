import { CRMProvider, CRMLeadData, CRMLeadResponse, CRMConfig } from "./types";
export declare class WetrooProvider implements CRMProvider {
    readonly name = "wetroo";
    syncLead(data: CRMLeadData, config: CRMConfig): Promise<CRMLeadResponse>;
    updateLead(externalId: string, data: Partial<CRMLeadData>, config: CRMConfig): Promise<CRMLeadResponse>;
    testConnection(config: CRMConfig): Promise<boolean>;
}
//# sourceMappingURL=wetroo.d.ts.map