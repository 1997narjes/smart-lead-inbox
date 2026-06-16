const express = require("express");
const router = express.Router();
const controller = require("../controllers/leadsController");
const authMiddleware = require("../middleware/auth");

// Toutes les routes leads nécessitent un token valide
router.use(authMiddleware);

router.post("/", controller.createLead);
router.get("/", controller.getLeads);
router.get("/:id", controller.getLeadById);
router.patch("/:id/status", controller.updateLeadStatus);

module.exports = router;