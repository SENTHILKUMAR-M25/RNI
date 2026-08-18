import { Router } from "express";
import { leadController } from "../controllers/lead.controller";
import { authenticate, authorize } from "../middleware/auth";

const router = Router();

router.use(authenticate);

router.get("/", leadController.getAll);
router.get("/:id", leadController.getById);
router.post("/", leadController.create);
router.put("/:id", leadController.update);
router.post("/:id/activities", leadController.addActivity);
router.delete("/:id", authorize("SUPER_ADMIN", "TENANT_ADMIN"), leadController.delete);

export default router;
