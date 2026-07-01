const express = require("express");

const {
  generateSeats,
  getSeatsByEvent,
} = require("../controllers/seatController");

const {
  protect,
  adminOnly,
} = require("../middleware/authMiddleware");

const router = express.Router();

// Generate Seats (Admin Only)
router.post(
  "/generate/:eventId",
  protect,
  adminOnly,
  generateSeats
);

// View Seats of an Event
router.get(
  "/:eventId",
  getSeatsByEvent
);

module.exports = router;