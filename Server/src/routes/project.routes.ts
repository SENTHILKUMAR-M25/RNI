import { Router } from "express";
import { projectController } from "../controllers/project.controller";
import { authenticate, authorize, optionalAuth } from "../middleware/auth";

const router = Router();

router.get("/", optionalAuth, projectController.getAll);
router.get("/slug/:slug", projectController.getBySlug);
router.get("/:id", projectController.getById);

router.post("/", authenticate, projectController.create);
router.put("/:id", authenticate, projectController.update);
router.delete("/:id", authenticate, projectController.delete);

router.patch("/:id/approve", authenticate, authorize("SUPER_ADMIN", "TENANT_ADMIN"), projectController.approve);

export default router;
