const express = require("express");
const authRoutes = require("../modules/auth/auth.routes");
const adminRoutes = require("./admin.routes");
const authMiddleware = require("../middlewares/auth.middlewares");
const packageRoutes = require("../modules/packages/package.routes");

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/packages", packageRoutes);
// Protected admin routes
router.use("/admin", authMiddleware, adminRoutes);

module.exports = router