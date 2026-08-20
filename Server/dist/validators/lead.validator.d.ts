import { z } from "zod";
export declare const leadSchema: z.ZodObject<{
    body: z.ZodObject<{
        name: z.ZodString;
        email: z.ZodOptional<z.ZodString>;
        phone: z.ZodString;
        alternatePhone: z.ZodOptional<z.ZodString>;
        message: z.ZodOptional<z.ZodString>;
        source: z.ZodDefault<z.ZodEnum<["WEBSITE", "WHATSAPP", "PHONE_CALL", "REFERRAL", "CRM", "WALK_IN", "SOCIAL_MEDIA", "PROPERTY_PORTAL", "OTHER"]>>;
        budget: z.ZodOptional<z.ZodNumber>;
        preferredCity: z.ZodOptional<z.ZodString>;
        preferredArea: z.ZodOptional<z.ZodString>;
        propertyType: z.ZodOptional<z.ZodString>;
        bedrooms: z.ZodOptional<z.ZodNumber>;
        propertyId: z.ZodOptional<z.ZodString>;
        projectId: z.ZodOptional<z.ZodString>;
        assignedToId: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        phone: string;
        name: string;
        source: "OTHER" | "WEBSITE" | "WHATSAPP" | "PHONE_CALL" | "REFERRAL" | "CRM" | "WALK_IN" | "SOCIAL_MEDIA" | "PROPERTY_PORTAL";
        message?: string | undefined;
        email?: string | undefined;
        bedrooms?: number | undefined;
        projectId?: string | undefined;
        propertyId?: string | undefined;
        alternatePhone?: string | undefined;
        budget?: number | undefined;
        preferredCity?: string | undefined;
        preferredArea?: string | undefined;
        propertyType?: string | undefined;
        assignedToId?: string | undefined;
    }, {
        phone: string;
        name: string;
        message?: string | undefined;
        email?: string | undefined;
        bedrooms?: number | undefined;
        projectId?: string | undefined;
        propertyId?: string | undefined;
        alternatePhone?: string | undefined;
        source?: "OTHER" | "WEBSITE" | "WHATSAPP" | "PHONE_CALL" | "REFERRAL" | "CRM" | "WALK_IN" | "SOCIAL_MEDIA" | "PROPERTY_PORTAL" | undefined;
        budget?: number | undefined;
        preferredCity?: string | undefined;
        preferredArea?: string | undefined;
        propertyType?: string | undefined;
        assignedToId?: string | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        phone: string;
        name: string;
        source: "OTHER" | "WEBSITE" | "WHATSAPP" | "PHONE_CALL" | "REFERRAL" | "CRM" | "WALK_IN" | "SOCIAL_MEDIA" | "PROPERTY_PORTAL";
        message?: string | undefined;
        email?: string | undefined;
        bedrooms?: number | undefined;
        projectId?: string | undefined;
        propertyId?: string | undefined;
        alternatePhone?: string | undefined;
        budget?: number | undefined;
        preferredCity?: string | undefined;
        preferredArea?: string | undefined;
        propertyType?: string | undefined;
        assignedToId?: string | undefined;
    };
}, {
    body: {
        phone: string;
        name: string;
        message?: string | undefined;
        email?: string | undefined;
        bedrooms?: number | undefined;
        projectId?: string | undefined;
        propertyId?: string | undefined;
        alternatePhone?: string | undefined;
        source?: "OTHER" | "WEBSITE" | "WHATSAPP" | "PHONE_CALL" | "REFERRAL" | "CRM" | "WALK_IN" | "SOCIAL_MEDIA" | "PROPERTY_PORTAL" | undefined;
        budget?: number | undefined;
        preferredCity?: string | undefined;
        preferredArea?: string | undefined;
        propertyType?: string | undefined;
        assignedToId?: string | undefined;
    };
}>;
export declare const leadUpdateSchema: z.ZodObject<{
    params: z.ZodObject<{
        id: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
    }, {
        id: string;
    }>;
    body: z.ZodObject<{
        status: z.ZodOptional<z.ZodEnum<["NEW", "CONTACTED", "QUALIFIED", "SITE_VISIT_SCHEDULED", "SITE_VISIT_DONE", "NEGOTIATION", "WON", "LOST", "FOLLOW_UP"]>>;
        priority: z.ZodOptional<z.ZodNumber>;
        notes: z.ZodOptional<z.ZodString>;
        assignedToId: z.ZodOptional<z.ZodString>;
        nextFollowUpAt: z.ZodEffects<z.ZodOptional<z.ZodString>, Date | undefined, string | undefined>;
    }, "strip", z.ZodTypeAny, {
        status?: "NEW" | "CONTACTED" | "QUALIFIED" | "SITE_VISIT_SCHEDULED" | "SITE_VISIT_DONE" | "NEGOTIATION" | "WON" | "LOST" | "FOLLOW_UP" | undefined;
        priority?: number | undefined;
        notes?: string | undefined;
        nextFollowUpAt?: Date | undefined;
        assignedToId?: string | undefined;
    }, {
        status?: "NEW" | "CONTACTED" | "QUALIFIED" | "SITE_VISIT_SCHEDULED" | "SITE_VISIT_DONE" | "NEGOTIATION" | "WON" | "LOST" | "FOLLOW_UP" | undefined;
        priority?: number | undefined;
        notes?: string | undefined;
        nextFollowUpAt?: string | undefined;
        assignedToId?: string | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    params: {
        id: string;
    };
    body: {
        status?: "NEW" | "CONTACTED" | "QUALIFIED" | "SITE_VISIT_SCHEDULED" | "SITE_VISIT_DONE" | "NEGOTIATION" | "WON" | "LOST" | "FOLLOW_UP" | undefined;
        priority?: number | undefined;
        notes?: string | undefined;
        nextFollowUpAt?: Date | undefined;
        assignedToId?: string | undefined;
    };
}, {
    params: {
        id: string;
    };
    body: {
        status?: "NEW" | "CONTACTED" | "QUALIFIED" | "SITE_VISIT_SCHEDULED" | "SITE_VISIT_DONE" | "NEGOTIATION" | "WON" | "LOST" | "FOLLOW_UP" | undefined;
        priority?: number | undefined;
        notes?: string | undefined;
        nextFollowUpAt?: string | undefined;
        assignedToId?: string | undefined;
    };
}>;
export declare const leadActivitySchema: z.ZodObject<{
    body: z.ZodObject<{
        type: z.ZodString;
        title: z.ZodString;
        notes: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        type: string;
        title: string;
        notes?: string | undefined;
    }, {
        type: string;
        title: string;
        notes?: string | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        type: string;
        title: string;
        notes?: string | undefined;
    };
}, {
    body: {
        type: string;
        title: string;
        notes?: string | undefined;
    };
}>;
export type LeadInput = z.infer<typeof leadSchema>["body"];
export type LeadUpdateInput = z.infer<typeof leadUpdateSchema>["body"];
//# sourceMappingURL=lead.validator.d.ts.map