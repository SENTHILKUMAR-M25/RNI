import { Queue, Worker, Job } from "bullmq";
import { getRedisClient } from "../config/redis";
import { logger } from "../utils/logger";

const connection = () => ({
  host: process.env.REDIS_HOST || "localhost",
  port: parseInt(process.env.REDIS_PORT || "6379", 10),
  password: process.env.REDIS_PASSWORD || undefined,
});

export const notificationQueue = new Queue("notifications", { connection: connection() });
export const crmSyncQueue = new Queue("crm-sync", { connection: connection() });
export const emailQueue = new Queue("email", { connection: connection() });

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

export function setupWorkers() {
  const emailWorker = new Worker(
    "email",
    async (job: Job<EmailJobData>) => {
      const { sendEmail } = await import("../utils/email");
      await sendEmail({ to: job.data.to, subject: job.data.subject, html: job.data.html });
      logger.info(`Email sent to ${job.data.to}`);
    },
    { connection: connection(), concurrency: 5 }
  );

  emailWorker.on("completed", (job) => {
    logger.info(`Email job ${job.id} completed`);
  });

  emailWorker.on("failed", (job, err) => {
    logger.error(`Email job ${job?.id} failed: ${err.message}`);
  });

  const crmSyncWorker = new Worker(
    "crm-sync",
    async (job: Job<CRMSyncJobData>) => {
      const { crmManager } = await import("../integrations/crm/crm-manager");
      const { leadRepository } = await import("../repositories/lead.repository");

      const lead = await leadRepository.findById(job.data.leadId);
      if (!lead) {
        logger.error(`Lead ${job.data.leadId} not found for CRM sync`);
        return;
      }

      const result = await crmManager.syncLead(
        {
          name: lead.name,
          email: lead.email || undefined,
          phone: lead.phone,
          source: lead.source,
          message: lead.message || undefined,
        },
        { apiKey: process.env.FUNNELWORKZ_API_KEY || "" },
        job.data.provider
      );

      logger.info(`CRM sync result for lead ${job.data.leadId}: ${result.status}`);
    },
    { connection: connection(), concurrency: 3 }
  );

  crmSyncWorker.on("completed", (job) => {
    logger.info(`CRM sync job ${job.id} completed`);
  });

  crmSyncWorker.on("failed", (job, err) => {
    logger.error(`CRM sync job ${job?.id} failed: ${err.message}`);
  });

  const notificationWorker = new Worker(
    "notifications",
    async (job: Job<NotificationJobData>) => {
      logger.info(`Processing notification for user ${job.data.userId}: ${job.data.title}`);
      // In-app notifications are saved to DB by the service layer
      // Email/SMS/WhatsApp are dispatched via other queues
    },
    { connection: connection(), concurrency: 5 }
  );

  logger.info("Job workers initialized");
}
