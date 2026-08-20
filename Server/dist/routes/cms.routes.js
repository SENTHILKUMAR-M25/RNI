"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const router = (0, express_1.Router)();
router.get("/blogs", async (req, res) => {
    res.json({ success: true, message: "Blogs endpoint" });
});
router.get("/news", async (req, res) => {
    res.json({ success: true, message: "News endpoint" });
});
exports.default = router;
//# sourceMappingURL=cms.routes.js.map