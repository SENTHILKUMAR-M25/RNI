import { CRMProvider, CRMLeadData, CRMLeadResponse, CRMConfig } from "./types";
export declare class SuperfoneProvider implements CRMProvider {
    readonly name = "superfone";
    syncLead(data: CRMLeadData, config: CRMConfig): Promise<CRMLeadResponse>;
    updateLead(externalId: string, data: Partial<CRMLeadData>, config: CRMConfig): Promise<CRMLeadResponse>;
    testConnection(config: CRMConfig): Promise<boolean>;
}
//# sourceMappingURL=superfone.d.ts.map