import { Router } from "express";
import { authenticate, authorize } from "../middleware/auth";

const router = Router();

router.get("/blogs", async (req, res) => {
  res.json({ success: true, message: "Blogs endpoint" });
});

router.get("/news", async (req, res) => {
  res.json({ success: true, message: "News endpoint" });
});

export default router;
