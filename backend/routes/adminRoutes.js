const express = require("express");

const {
  dashboard,
  getUsers,
  getBookings,
  deleteEvent,
} = require("../controllers/adminController");

const {
  protect,
  adminOnly,
} = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/dashboard", protect, adminOnly, dashboard);

router.get("/users", protect, adminOnly, getUsers);

router.get("/bookings", protect, adminOnly, getBookings);

router.delete("/event/:id", protect, adminOnly, deleteEvent);

module.exports = router;