const express = require("express");

const {
  bookTicket,
  myBookings,
  cancelBooking,
} = require("../controllers/bookingController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, bookTicket);

router.get("/my-bookings", protect, myBookings);

router.put("/cancel/:id", protect, cancelBooking);

module.exports = router;