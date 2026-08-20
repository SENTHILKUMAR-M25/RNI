"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const property_controller_1 = require("../controllers/property.controller");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
router.get("/", auth_1.optionalAuth, property_controller_1.propertyController.getAll);
router.get("/slug/:slug", property_controller_1.propertyController.getBySlug);
router.get("/:id", property_controller_1.propertyController.getById);
router.post("/", auth_1.authenticate, property_controller_1.propertyController.create);
router.put("/:id", auth_1.authenticate, property_controller_1.propertyController.update);
router.delete("/:id", auth_1.authenticate, property_controller_1.propertyController.delete);
router.patch("/:id/approve", auth_1.authenticate, (0, auth_1.authorize)("SUPER_ADMIN", "TENANT_ADMIN"), property_controller_1.propertyController.approve);
router.patch("/:id/reject", auth_1.authenticate, (0, auth_1.authorize)("SUPER_ADMIN", "TENANT_ADMIN"), property_controller_1.propertyController.reject);
exports.default = router;
//# sourceMappingURL=property.routes.js.map