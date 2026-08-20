import { Queue } from "bullmq";
export declare const notificationQueue: Queue<any, any, string, any, any, string>;
export declare const crmSyncQueue: Queue<any, any, string, any, any, string>;
export declare const emailQueue: Queue<any, any, string, any, any, string>;
export interface NotificationJobData {
    userId: string;
    title: string;
    message: string;
    type: "EMAIL" | "SMS" | "WHATSAPP" | "IN_APP";
    metadata?: Record<string, any>;
}
export interface CRMSyncJobData {
    leadId: string;
    action: "sync" | "update";
    provider?: string;
}
export interface EmailJobData {
    to: string;
    subject: string;
    html: string;
}
export declare function setupWorkers(): void;
//# sourceMappingURL=queue.d.ts.map