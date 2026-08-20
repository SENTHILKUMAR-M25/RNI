"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const lead_controller_1 = require("../controllers/lead.controller");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
router.use(auth_1.authenticate);
router.get("/", lead_controller_1.leadController.getAll);
router.get("/:id", lead_controller_1.leadController.getById);
router.post("/", lead_controller_1.leadController.create);
router.put("/:id", lead_controller_1.leadController.update);
router.post("/:id/activities", lead_controller_1.leadController.addActivity);
router.delete("/:id", (0, auth_1.authorize)("SUPER_ADMIN", "TENANT_ADMIN"), lead_controller_1.leadController.delete);
exports.default = router;
//# sourceMappingURL=lead.routes.js.map