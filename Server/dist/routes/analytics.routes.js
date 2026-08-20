"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const analytics_controller_1 = require("../controllers/analytics.controller");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
router.use(auth_1.authenticate);
router.get("/dashboard", analytics_controller_1.analyticsController.getDashboardStats);
router.get("/leads/source", analytics_controller_1.analyticsController.getLeadBySource);
router.get("/leads/status", analytics_controller_1.analyticsController.getLeadByStatus);
router.get("/leads/monthly", analytics_controller_1.analyticsController.getMonthlyLeads);
router.get("/properties/top", analytics_controller_1.analyticsController.getPropertyViewsTop);
router.get("/activity", analytics_controller_1.analyticsController.getRecentActivity);
exports.default = router;
//# sourceMappingURL=analytics.routes.js.map