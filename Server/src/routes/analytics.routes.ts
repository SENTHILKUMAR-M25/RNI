import { Router } from "express";
import { analyticsController } from "../controllers/analytics.controller";
import { authenticate } from "../middleware/auth";

const router = Router();
router.use(authenticate);

router.get("/dashboard", analyticsController.getDashboardStats);
router.get("/leads/source", analyticsController.getLeadBySource);
router.get("/leads/status", analyticsController.getLeadByStatus);
router.get("/leads/monthly", analyticsController.getMonthlyLeads);
router.get("/properties/top", analyticsController.getPropertyViewsTop);
router.get("/activity", analyticsController.getRecentActivity);

export default router;
