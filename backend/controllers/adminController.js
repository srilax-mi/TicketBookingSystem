const User = require("../models/User");
const Event = require("../models/Event");
const Booking = require("../models/Booking");
const Wallet = require("../models/Wallet");

const dashboard = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: "user" });
    const totalAdmins = await User.countDocuments({ role: "admin" });
    const totalEvents = await Event.countDocuments();
    const totalBookings = await Booking.countDocuments();

    const totalRevenue = await Booking.aggregate([
      {
        $match: {
          status: "Booked",
        },
      },
      {
        $group: {
          _id: null,
          total: {
            $sum: "$amount",
          },
        },
      },
    ]);

    const walletBalance = await Wallet.aggregate([
      {
        $group: {
          _id: null,
          total: {
            $sum: "$balance",
          },
        },
      },
    ]);

    res.json({
      success: true,
      dashboard: {
        totalUsers,
        totalAdmins,
        totalEvents,
        totalBookings,
        revenue:
          totalRevenue.length > 0 ? totalRevenue[0].total : 0,
        walletBalance:
          walletBalance.length > 0 ? walletBalance[0].total : 0,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");

    res.json({
      success: true,
      count: users.length,
      users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("user")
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

const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    await Event.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Event deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  dashboard,
  getUsers,
  getBookings,
  deleteEvent,
};