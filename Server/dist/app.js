"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const error_1 = require("./middleware/error");
const constants_1 = require("./config/constants");
const auth_routes_1 = __importDefault(require("./routes/auth.routes"));
const user_routes_1 = __importDefault(require("./routes/user.routes"));
const property_routes_1 = __importDefault(require("./routes/property.routes"));
const project_routes_1 = __importDefault(require("./routes/project.routes"));
const builder_routes_1 = __importDefault(require("./routes/builder.routes"));
const lead_routes_1 = __importDefault(require("./routes/lead.routes"));
const siteVisit_routes_1 = __importDefault(require("./routes/siteVisit.routes"));
const payment_routes_1 = __importDefault(require("./routes/payment.routes"));
const notification_routes_1 = __importDefault(require("./routes/notification.routes"));
const analytics_routes_1 = __importDefault(require("./routes/analytics.routes"));
const cms_routes_1 = __importDefault(require("./routes/cms.routes"));
const crm_routes_1 = __importDefault(require("./routes/crm.routes"));
const subscription_routes_1 = __importDefault(require("./routes/subscription.routes"));
const document_routes_1 = __importDefault(require("./routes/document.routes"));
const settings_routes_1 = __importDefault(require("./routes/settings.routes"));
const app = (0, express_1.default)();
app.use((0, helmet_1.default)());
app.use((0, cors_1.default)({
    origin: constants_1.CORS_ORIGINS,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
}));
app.use((0, express_rate_limit_1.default)({
    windowMs: constants_1.RATE_LIMIT_WINDOW_MS,
    max: constants_1.RATE_LIMIT_MAX_REQUESTS,
    message: { success: false, message: "Too many requests, please try again later" },
    standardHeaders: true,
    legacyHeaders: false,
}));
app.use(express_1.default.json({ limit: "10mb" }));
app.use(express_1.default.urlencoded({ extended: true, limit: "10mb" }));
app.use((0, cookie_parser_1.default)());
app.get("/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
});
app.use("/api/v1/auth", auth_routes_1.default);
app.use("/api/v1/users", user_routes_1.default);
app.use("/api/v1/properties", property_routes_1.default);
app.use("/api/v1/projects", project_routes_1.default);
app.use("/api/v1/builders", builder_routes_1.default);
app.use("/api/v1/leads", lead_routes_1.default);
app.use("/api/v1/site-visits", siteVisit_routes_1.default);
app.use("/api/v1/payments", payment_routes_1.default);
app.use("/api/v1/notifications", notification_routes_1.default);
app.use("/api/v1/analytics", analytics_routes_1.default);
app.use("/api/v1/cms", cms_routes_1.default);
app.use("/api/v1/crm", crm_routes_1.default);
app.use("/api/v1/subscriptions", subscription_routes_1.default);
app.use("/api/v1/documents", document_routes_1.default);
app.use("/api/v1/settings", settings_routes_1.default);
app.use(error_1.notFoundHandler);
app.use(error_1.errorHandler);
exports.default = app;
//# sourceMappingURL=app.js.map