"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.emailQueue = exports.crmSyncQueue = exports.notificationQueue = void 0;
exports.setupWorkers = setupWorkers;
const bullmq_1 = require("bullmq");
const logger_1 = require("../utils/logger");
const connection = () => ({
    host: process.env.REDIS_HOST || "localhost",
    port: parseInt(process.env.REDIS_PORT || "6379", 10),
    password: process.env.REDIS_PASSWORD || undefined,
});
exports.notificationQueue = new bullmq_1.Queue("notifications", { connection: connection() });
exports.crmSyncQueue = new bullmq_1.Queue("crm-sync", { connection: connection() });
exports.emailQueue = new bullmq_1.Queue("email", { connection: connection() });
function setupWorkers() {
    const emailWorker = new bullmq_1.Worker("email", async (job) => {
        const { sendEmail } = await Promise.resolve().then(() => __importStar(require("../utils/email")));
        await sendEmail({ to: job.data.to, subject: job.data.subject, html: job.data.html });
        logger_1.logger.info(`Email sent to ${job.data.to}`);
    }, { connection: connection(), concurrency: 5 });
    emailWorker.on("completed", (job) => {
        logger_1.logger.info(`Email job ${job.id} completed`);
    });
    emailWorker.on("failed", (job, err) => {
        logger_1.logger.error(`Email job ${job?.id} failed: ${err.message}`);
    });
    const crmSyncWorker = new bullmq_1.Worker("crm-sync", async (job) => {
        const { crmManager } = await Promise.resolve().then(() => __importStar(require("../integrations/crm/crm-manager")));
        const { leadRepository } = await Promise.resolve().then(() => __importStar(require("../repositories/lead.repository")));
        const lead = await leadRepository.findById(job.data.leadId);
        if (!lead) {
            logger_1.logger.error(`Lead ${job.data.leadId} not found for CRM sync`);
            return;
        }
        const result = await crmManager.syncLead({
            name: lead.name,
            email: lead.email || undefined,
            phone: lead.phone,
            source: lead.source,
            message: lead.message || undefined,
        }, { apiKey: process.env.FUNNELWORKZ_API_KEY || "" }, job.data.provider);
        logger_1.logger.info(`CRM sync result for lead ${job.data.leadId}: ${result.status}`);
    }, { connection: connection(), concurrency: 3 });
    crmSyncWorker.on("completed", (job) => {
        logger_1.logger.info(`CRM sync job ${job.id} completed`);
    });
    crmSyncWorker.on("failed", (job, err) => {
        logger_1.logger.error(`CRM sync job ${job?.id} failed: ${err.message}`);
    });
    const notificationWorker = new bullmq_1.Worker("notifications", async (job) => {
        logger_1.logger.info(`Processing notification for user ${job.data.userId}: ${job.data.title}`);
        // In-app notifications are saved to DB by the service layer
        // Email/SMS/WhatsApp are dispatched via other queues
    }, { connection: connection(), concurrency: 5 });
    logger_1.logger.info("Job workers initialized");
}
//# sourceMappingURL=queue.js.map