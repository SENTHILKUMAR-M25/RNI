"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DocumentType = exports.SubscriptionStatus = exports.LeadSource = exports.LeadStatus = exports.ProjectStatus = exports.PropertyStatus = exports.PropertyType = exports.UserRole = void 0;
var UserRole;
(function (UserRole) {
    UserRole["SUPER_ADMIN"] = "SUPER_ADMIN";
    UserRole["TENANT_ADMIN"] = "TENANT_ADMIN";
    UserRole["BUILDER"] = "BUILDER";
    UserRole["DEVELOPER"] = "DEVELOPER";
    UserRole["PROMOTER"] = "PROMOTER";
    UserRole["REAL_ESTATE_AGENT"] = "REAL_ESTATE_AGENT";
    UserRole["SALES_EXECUTIVE"] = "SALES_EXECUTIVE";
    UserRole["MARKETING_EXECUTIVE"] = "MARKETING_EXECUTIVE";
    UserRole["CUSTOMER_SUPPORT"] = "CUSTOMER_SUPPORT";
    UserRole["PUBLIC_VISITOR"] = "PUBLIC_VISITOR";
})(UserRole || (exports.UserRole = UserRole = {}));
var PropertyType;
(function (PropertyType) {
    PropertyType["APARTMENT"] = "APARTMENT";
    PropertyType["VILLA"] = "VILLA";
    PropertyType["INDEPENDENT_HOUSE"] = "INDEPENDENT_HOUSE";
    PropertyType["PLOT"] = "PLOT";
    PropertyType["LAND"] = "LAND";
    PropertyType["COMMERCIAL"] = "COMMERCIAL";
    PropertyType["OFFICE_SPACE"] = "OFFICE_SPACE";
    PropertyType["SHOP"] = "SHOP";
    PropertyType["WAREHOUSE"] = "WAREHOUSE";
    PropertyType["FARMHOUSE"] = "FARMHOUSE";
    PropertyType["PENTHOUSE"] = "PENTHOUSE";
    PropertyType["STUDIO"] = "STUDIO";
})(PropertyType || (exports.PropertyType = PropertyType = {}));
var PropertyStatus;
(function (PropertyStatus) {
    PropertyStatus["DRAFT"] = "DRAFT";
    PropertyStatus["PENDING_APPROVAL"] = "PENDING_APPROVAL";
    PropertyStatus["APPROVED"] = "APPROVED";
    PropertyStatus["REJECTED"] = "REJECTED";
    PropertyStatus["SOLD"] = "SOLD";
    PropertyStatus["RENTED"] = "RENTED";
    PropertyStatus["EXPIRED"] = "EXPIRED";
})(PropertyStatus || (exports.PropertyStatus = PropertyStatus = {}));
var ProjectStatus;
(function (ProjectStatus) {
    ProjectStatus["DRAFT"] = "DRAFT";
    ProjectStatus["UPCOMING"] = "UPCOMING";
    ProjectStatus["UNDER_CONSTRUCTION"] = "UNDER_CONSTRUCTION";
    ProjectStatus["COMPLETED"] = "COMPLETED";
    ProjectStatus["CANCELLED"] = "CANCELLED";
})(ProjectStatus || (exports.ProjectStatus = ProjectStatus = {}));
var LeadStatus;
(function (LeadStatus) {
    LeadStatus["NEW"] = "NEW";
    LeadStatus["CONTACTED"] = "CONTACTED";
    LeadStatus["QUALIFIED"] = "QUALIFIED";
    LeadStatus["SITE_VISIT_SCHEDULED"] = "SITE_VISIT_SCHEDULED";
    LeadStatus["SITE_VISIT_DONE"] = "SITE_VISIT_DONE";
    LeadStatus["NEGOTIATION"] = "NEGOTIATION";
    LeadStatus["WON"] = "WON";
    LeadStatus["LOST"] = "LOST";
    LeadStatus["FOLLOW_UP"] = "FOLLOW_UP";
})(LeadStatus || (exports.LeadStatus = LeadStatus = {}));
var LeadSource;
(function (LeadSource) {
    LeadSource["WEBSITE"] = "WEBSITE";
    LeadSource["WHATSAPP"] = "WHATSAPP";
    LeadSource["PHONE_CALL"] = "PHONE_CALL";
    LeadSource["REFERRAL"] = "REFERRAL";
    LeadSource["CRM"] = "CRM";
    LeadSource["WALK_IN"] = "WALK_IN";
    LeadSource["SOCIAL_MEDIA"] = "SOCIAL_MEDIA";
    LeadSource["PROPERTY_PORTAL"] = "PROPERTY_PORTAL";
    LeadSource["OTHER"] = "OTHER";
})(LeadSource || (exports.LeadSource = LeadSource = {}));
var SubscriptionStatus;
(function (SubscriptionStatus) {
    SubscriptionStatus["ACTIVE"] = "ACTIVE";
    SubscriptionStatus["EXPIRED"] = "EXPIRED";
    SubscriptionStatus["CANCELLED"] = "CANCELLED";
    SubscriptionStatus["SUSPENDED"] = "SUSPENDED";
    SubscriptionStatus["TRIAL"] = "TRIAL";
})(SubscriptionStatus || (exports.SubscriptionStatus = SubscriptionStatus = {}));
var DocumentType;
(function (DocumentType) {
    DocumentType["KYC"] = "KYC";
    DocumentType["RERA"] = "RERA";
    DocumentType["COMPANY_REGISTRATION"] = "COMPANY_REGISTRATION";
    DocumentType["BROCHURE"] = "BROCHURE";
    DocumentType["TITLE_DEED"] = "TITLE_DEED";
    DocumentType["APPROVAL_PLAN"] = "APPROVAL_PLAN";
    DocumentType["OTHER"] = "OTHER";
})(DocumentType || (exports.DocumentType = DocumentType = {}));
//# sourceMappingURL=index.js.map