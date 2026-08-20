export interface ApiResponse<T = any> {
    success: boolean;
    message: string;
    data?: T;
    meta?: PaginationMeta;
}
export interface PaginationMeta {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
}
export interface PaginationQuery {
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
    search?: string;
}
export interface JwtPayload {
    userId: string;
    email: string;
    role: string;
    tenantId: string | null;
}
export declare enum UserRole {
    SUPER_ADMIN = "SUPER_ADMIN",
    TENANT_ADMIN = "TENANT_ADMIN",
    BUILDER = "BUILDER",
    DEVELOPER = "DEVELOPER",
    PROMOTER = "PROMOTER",
    REAL_ESTATE_AGENT = "REAL_ESTATE_AGENT",
    SALES_EXECUTIVE = "SALES_EXECUTIVE",
    MARKETING_EXECUTIVE = "MARKETING_EXECUTIVE",
    CUSTOMER_SUPPORT = "CUSTOMER_SUPPORT",
    PUBLIC_VISITOR = "PUBLIC_VISITOR"
}
export declare enum PropertyType {
    APARTMENT = "APARTMENT",
    VILLA = "VILLA",
    INDEPENDENT_HOUSE = "INDEPENDENT_HOUSE",
    PLOT = "PLOT",
    LAND = "LAND",
    COMMERCIAL = "COMMERCIAL",
    OFFICE_SPACE = "OFFICE_SPACE",
    SHOP = "SHOP",
    WAREHOUSE = "WAREHOUSE",
    FARMHOUSE = "FARMHOUSE",
    PENTHOUSE = "PENTHOUSE",
    STUDIO = "STUDIO"
}
export declare enum PropertyStatus {
    DRAFT = "DRAFT",
    PENDING_APPROVAL = "PENDING_APPROVAL",
    APPROVED = "APPROVED",
    REJECTED = "REJECTED",
    SOLD = "SOLD",
    RENTED = "RENTED",
    EXPIRED = "EXPIRED"
}
export declare enum ProjectStatus {
    DRAFT = "DRAFT",
    UPCOMING = "UPCOMING",
    UNDER_CONSTRUCTION = "UNDER_CONSTRUCTION",
    COMPLETED = "COMPLETED",
    CANCELLED = "CANCELLED"
}
export declare enum LeadStatus {
    NEW = "NEW",
    CONTACTED = "CONTACTED",
    QUALIFIED = "QUALIFIED",
    SITE_VISIT_SCHEDULED = "SITE_VISIT_SCHEDULED",
    SITE_VISIT_DONE = "SITE_VISIT_DONE",
    NEGOTIATION = "NEGOTIATION",
    WON = "WON",
    LOST = "LOST",
    FOLLOW_UP = "FOLLOW_UP"
}
export declare enum LeadSource {
    WEBSITE = "WEBSITE",
    WHATSAPP = "WHATSAPP",
    PHONE_CALL = "PHONE_CALL",
    REFERRAL = "REFERRAL",
    CRM = "CRM",
    WALK_IN = "WALK_IN",
    SOCIAL_MEDIA = "SOCIAL_MEDIA",
    PROPERTY_PORTAL = "PROPERTY_PORTAL",
    OTHER = "OTHER"
}
export declare enum SubscriptionStatus {
    ACTIVE = "ACTIVE",
    EXPIRED = "EXPIRED",
    CANCELLED = "CANCELLED",
    SUSPENDED = "SUSPENDED",
    TRIAL = "TRIAL"
}
export declare enum DocumentType {
    KYC = "KYC",
    RERA = "RERA",
    COMPANY_REGISTRATION = "COMPANY_REGISTRATION",
    BROCHURE = "BROCHURE",
    TITLE_DEED = "TITLE_DEED",
    APPROVAL_PLAN = "APPROVAL_PLAN",
    OTHER = "OTHER"
}
//# sourceMappingURL=index.d.ts.map