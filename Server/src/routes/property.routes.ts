import { Router } from "express";
import { propertyController } from "../controllers/property.controller";
import { authenticate, authorize, optionalAuth } from "../middleware/auth";

const router = Router();

router.get("/", optionalAuth, propertyController.getAll);
router.get("/slug/:slug", propertyController.getBySlug);
router.get("/:id", propertyController.getById);

router.post("/", authenticate, propertyController.create);
router.put("/:id", authenticate, propertyController.update);
router.delete("/:id", authenticate, propertyController.delete);

router.patch("/:id/approve", authenticate, authorize("SUPER_ADMIN", "TENANT_ADMIN"), propertyController.approve);
router.patch("/:id/reject", authenticate, authorize("SUPER_ADMIN", "TENANT_ADMIN"), propertyController.reject);

export default router;
