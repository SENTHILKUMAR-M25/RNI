"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const crm_controller_1 = require("../controllers/crm.controller");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
router.use(auth_1.authenticate);
router.get("/providers", crm_controller_1.crmController.getProviders);
router.get("/integrations", crm_controller_1.crmController.getIntegrations);
router.post("/connect", (0, auth_1.authorize)("SUPER_ADMIN", "TENANT_ADMIN"), crm_controller_1.crmController.connect);
router.post("/disconnect/:id", (0, auth_1.authorize)("SUPER_ADMIN", "TENANT_ADMIN"), crm_controller_1.crmController.disconnect);
router.post("/sync/:leadId", crm_controller_1.crmController.syncLead);
exports.default = router;
//# sourceMappingURL=crm.routes.js.map