const express = require("express");
const serviceController = require("../controllers/serviceController");

const { protect, adminOnly } = require("../middleware/auth");

const router = express.Router();

// GET /api/services — list all active services
router.get("/", serviceController.listServices);

// GET /api/services/:id
router.get("/:id", serviceController.getService);

// POST /api/services — admin only
router.post("/", protect, adminOnly, serviceController.createService);

// PUT /api/services/:id — admin only
router.put("/:id", protect, adminOnly);

// DELETE /api/services/:id — admin only (soft delete)
router.delete("/:id", protect, adminOnly, serviceController.deleteService);

module.exports = router;
