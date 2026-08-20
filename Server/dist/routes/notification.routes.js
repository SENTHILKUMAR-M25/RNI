"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
router.use(auth_1.authenticate);
router.get("/", async (req, res) => {
    res.json({ success: true, message: "Notifications endpoint" });
});
exports.default = router;
//# sourceMappingURL=notification.routes.js.map