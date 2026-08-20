"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.leadActivitySchema = exports.leadUpdateSchema = exports.leadSchema = void 0;
const zod_1 = require("zod");
exports.leadSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(1, "Name is required").max(100),
        email: zod_1.z.string().email().optional(),
        phone: zod_1.z.string().min(10, "Phone must be at least 10 digits"),
        alternatePhone: zod_1.z.string().optional(),
        message: zod_1.z.string().optional(),
        source: zod_1.z.enum([
            "WEBSITE", "WHATSAPP", "PHONE_CALL", "REFERRAL", "CRM",
            "WALK_IN", "SOCIAL_MEDIA", "PROPERTY_PORTAL", "OTHER",
        ]).default("WEBSITE"),
        budget: zod_1.z.number().positive().optional(),
        preferredCity: zod_1.z.string().optional(),
        preferredArea: zod_1.z.string().optional(),
        propertyType: zod_1.z.string().optional(),
        bedrooms: zod_1.z.number().int().min(0).optional(),
        propertyId: zod_1.z.string().optional(),
        projectId: zod_1.z.string().optional(),
        assignedToId: zod_1.z.string().optional(),
    }),
});
exports.leadUpdateSchema = zod_1.z.object({
    params: zod_1.z.object({ id: zod_1.z.string().min(1) }),
    body: zod_1.z.object({
        status: zod_1.z.enum([
            "NEW", "CONTACTED", "QUALIFIED", "SITE_VISIT_SCHEDULED",
            "SITE_VISIT_DONE", "NEGOTIATION", "WON", "LOST", "FOLLOW_UP",
        ]).optional(),
        priority: zod_1.z.number().int().min(0).max(5).optional(),
        notes: zod_1.z.string().optional(),
        assignedToId: zod_1.z.string().optional(),
        nextFollowUpAt: zod_1.z.string().optional().transform((v) => v ? new Date(v) : undefined),
    }),
});
exports.leadActivitySchema = zod_1.z.object({
    body: zod_1.z.object({
        type: zod_1.z.string().min(1, "Activity type is required"),
        title: zod_1.z.string().min(1, "Title is required"),
        notes: zod_1.z.string().optional(),
    }),
});
//# sourceMappingURL=lead.validator.js.map