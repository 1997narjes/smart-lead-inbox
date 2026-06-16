const express = require("express");
const router = express.Router();
const controller = require("../controllers/authController");
const authMiddleware = require("../middleware/auth");

router.post("/register", controller.register);   // POST /api/auth/register
router.post("/login", controller.login);          // POST /api/auth/login
router.get("/profile", authMiddleware, controller.getProfile); // GET /api/auth/profile

module.exports = router;