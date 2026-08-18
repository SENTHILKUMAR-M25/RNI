import { Router } from "express";
import { crmController } from "../controllers/crm.controller";
import { authenticate, authorize } from "../middleware/auth";

const router = Router();
router.use(authenticate);

router.get("/providers", crmController.getProviders);
router.get("/integrations", crmController.getIntegrations);
router.post("/connect", authorize("SUPER_ADMIN", "TENANT_ADMIN"), crmController.connect);
router.post("/disconnect/:id", authorize("SUPER_ADMIN", "TENANT_ADMIN"), crmController.disconnect);
router.post("/sync/:leadId", crmController.syncLead);

export default router;
