
const express = require("express");
const router = express.Router();

const {
    create,
    getAll,
    getAllAdmin,
    update,
    deactivate,
    reactivate
} = require("../controllers/planController");

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/roleMiddleware");

// View active plans (Users)
router.get("/", getAll);

// View all plans (Admin)
router.get("/all", protect, adminOnly, getAllAdmin);

// Admin-only routes
router.post("/", protect, adminOnly, create);
router.put("/:id", protect, adminOnly, update);
router.patch("/:id/deactivate", protect, adminOnly, deactivate);
router.patch("/:id/reactivate", protect, adminOnly, reactivate);

module.exports = router;
