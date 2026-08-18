import { Router } from "express";
import { authenticate, authorize } from "../middleware/auth";

const router = Router();
router.use(authenticate);

router.get("/", async (req, res) => {
  res.json({ success: true, message: "Payments endpoint" });
});

export default router;
