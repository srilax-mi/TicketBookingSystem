const Booking = require("../models/Booking");
const Seat = require("../models/Seat");
const Wallet = require("../models/Wallet");
const WalletTransaction = require("../models/WalletTransaction");
const Event = require("../models/Event");

// Book Ticket
const bookTicket = async (req, res) => {
  try {
    const { eventId, seatNumber } = req.body;

    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    const seat = await Seat.findOne({
      event: eventId,
      seatNumber,
    });

    if (!seat) {
      return res.status(404).json({
        success: false,
        message: "Seat not found",
      });
    }

    if (seat.isBooked) {
      return res.status(400).json({
        success: false,
        message: "Seat already booked",
      });
    }

    const wallet = await Wallet.findOne({
      user: req.user._id,
    });

    if (!wallet || wallet.balance < event.ticketPrice) {
      return res.status(400).json({
        success: false,
        message: "Insufficient Wallet Balance",
      });
    }

    wallet.balance -= event.ticketPrice;
    await wallet.save();

    await WalletTransaction.create({
      user: req.user._id,
      type: "debit",
      amount: event.ticketPrice,
      description: `Ticket booked for ${event.title}`,
    });

    seat.isBooked = true;
    seat.bookedBy = req.user._id;
    await seat.save();

    const booking = await Booking.create({
      user: req.user._id,
      event: eventId,
      seat: seat._id,
      amount: event.ticketPrice,
      status: "Booked",
    });

    res.status(201).json({
      success: true,
      message: "Ticket Booked Successfully",
      booking,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Booking History
const myBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      user: req.user._id,
    })
      .populate("event")
      .populate("seat");

    res.json({
      success: true,
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Cancel Ticket
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    if (booking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    if (booking.status === "Cancelled") {
      return res.status(400).json({
        success: false,
        message: "Booking already cancelled",
      });
    }

    booking.status = "Cancelled";
    await booking.save();

    const seat = await Seat.findById(booking.seat);

    if (seat) {
      seat.isBooked = false;
      seat.bookedBy = null;
      await seat.save();
    }

    const wallet = await Wallet.findOne({
      user: req.user._id,
    });

    wallet.balance += booking.amount;
    await wallet.save();

    await WalletTransaction.create({
      user: req.user._id,
      type: "credit",
      amount: booking.amount,
      description: "Ticket Refund",
    });

    res.json({
      success: true,
      message: "Booking Cancelled & Refund Added",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  bookTicket,
  myBookings,
  cancelBooking,
};