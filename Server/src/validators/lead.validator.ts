import { z } from "zod";

export const leadSchema = z.object({
  body: z.object({
    name: z.string().min(1, "Name is required").max(100),
    email: z.string().email().optional(),
    phone: z.string().min(10, "Phone must be at least 10 digits"),
    alternatePhone: z.string().optional(),
    message: z.string().optional(),
    source: z.enum([
      "WEBSITE", "WHATSAPP", "PHONE_CALL", "REFERRAL", "CRM",
      "WALK_IN", "SOCIAL_MEDIA", "PROPERTY_PORTAL", "OTHER",
    ]).default("WEBSITE"),
    budget: z.number().positive().optional(),
    preferredCity: z.string().optional(),
    preferredArea: z.string().optional(),
    propertyType: z.string().optional(),
    bedrooms: z.number().int().min(0).optional(),
    propertyId: z.string().optional(),
    projectId: z.string().optional(),
    assignedToId: z.string().optional(),
  }),
});

export const leadUpdateSchema = z.object({
  params: z.object({ id: z.string().min(1) }),
  body: z.object({
    status: z.enum([
      "NEW", "CONTACTED", "QUALIFIED", "SITE_VISIT_SCHEDULED",
      "SITE_VISIT_DONE", "NEGOTIATION", "WON", "LOST", "FOLLOW_UP",
    ]).optional(),
    priority: z.number().int().min(0).max(5).optional(),
    notes: z.string().optional(),
    assignedToId: z.string().optional(),
    nextFollowUpAt: z.string().optional().transform((v) => v ? new Date(v) : undefined),
  }),
});

export const leadActivitySchema = z.object({
  body: z.object({
    type: z.string().min(1, "Activity type is required"),
    title: z.string().min(1, "Title is required"),
    notes: z.string().optional(),
  }),
});

export type LeadInput = z.infer<typeof leadSchema>["body"];
export type LeadUpdateInput = z.infer<typeof leadUpdateSchema>["body"];
