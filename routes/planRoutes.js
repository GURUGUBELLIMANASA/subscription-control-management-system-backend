
const express = require("express");
const router = express.Router();
console.log("Plan routes loaded");

const {
    create,
    getAll,
    update,
    deactivate
} = require("../controllers/planController");

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/roleMiddleware");

// View all active plans
router.get("/", getAll);

// Admin-only routes
router.post("/", protect, adminOnly, create);
router.put("/:id", protect, adminOnly, update);
router.patch("/:id/deactivate", protect, adminOnly, deactivate);

module.exports = router;
