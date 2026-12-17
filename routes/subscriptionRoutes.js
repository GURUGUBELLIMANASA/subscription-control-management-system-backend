
const express = require("express");
const router = express.Router();

const {
    subscribe,
    getMine,
    getAll
} = require("../controllers/subscriptionController");

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/roleMiddleware");

// User routes
router.post("/", protect, subscribe);
router.get("/my", protect, getMine);

// Admin route
router.get("/all", protect, adminOnly, getAll);

module.exports = router;

