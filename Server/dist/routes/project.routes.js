"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const project_controller_1 = require("../controllers/project.controller");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
router.get("/", auth_1.optionalAuth, project_controller_1.projectController.getAll);
router.get("/slug/:slug", project_controller_1.projectController.getBySlug);
router.get("/:id", project_controller_1.projectController.getById);
router.post("/", auth_1.authenticate, project_controller_1.projectController.create);
router.put("/:id", auth_1.authenticate, project_controller_1.projectController.update);
router.delete("/:id", auth_1.authenticate, project_controller_1.projectController.delete);
router.patch("/:id/approve", auth_1.authenticate, (0, auth_1.authorize)("SUPER_ADMIN", "TENANT_ADMIN"), project_controller_1.projectController.approve);
exports.default = router;
//# sourceMappingURL=project.routes.js.map