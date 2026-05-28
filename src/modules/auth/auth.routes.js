const express = require("express");
const controller = require("./auth.controller");
const router = express.Router()
const validate = require("../../middlewares/validate.middleware");
const { loginSchema } = require("./auth.validation");

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Login admin user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: admin@mail.com
 *               password:
 *                 type: string
 *                 example: admin123
 *     responses:
 *       200:
 *         description: Login success
 */

router.post("/login", validate(loginSchema), controller.login);
router.post("/refresh", controller.refresh);
router.post("/logout", controller.logout);

module.exports = router;