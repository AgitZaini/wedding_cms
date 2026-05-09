const express = require("express");
const controller = require("./package.controller");

const router = express.Router();

/**
 * @swagger
 * /packages:
 *   get:
 *     summary: Get all wedding packages
 *     tags: [Packages]
 *     responses:
 *       200:
 *         description: List of packages
 */
router.get("/", controller.getAllPackages);

module.exports = router;