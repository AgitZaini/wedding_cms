const express = require("express");
const authRoutes = require("../modules/auth/auth.routes");
const adminRoutes = require("./admin.routes");
const authMiddleware = require("../middlewares/auth.middlewares");

const router = express.Router();

router.use("/auth", authRoutes);

// Protected admin routes
router.use("/admin", authMiddleware, adminRoutes);

module.exports = router