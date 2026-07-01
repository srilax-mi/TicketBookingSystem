const Seat = require("../models/Seat");
const Event = require("../models/Event");

// Generate Seats for an Event
const generateSeats = async (req, res) => {
  try {
    const { eventId } = req.params;

    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    // Check if seats already exist
    const existingSeats = await Seat.find({ event: eventId });

    if (existingSeats.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Seats already generated",
      });
    }

    const seats = [];

    for (let i = 1; i <= event.totalSeats; i++) {
      seats.push({
        event: eventId,
        seatNumber: `S${i}`,
        price: event.ticketPrice,
      });
    }

    await Seat.insertMany(seats);

    res.status(201).json({
      success: true,
      message: "Seats generated successfully",
      totalSeats: seats.length,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// Get Seats of an Event
const getSeatsByEvent = async (req, res) => {
  try {
    const seats = await Seat.find({
      event: req.params.eventId,
    }).sort({
      seatNumber: 1,
    });

    res.status(200).json({
      success: true,
      count: seats.length,
      seats,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

module.exports = {
  generateSeats,
  getSeatsByEvent,
};