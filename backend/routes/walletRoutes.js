const express = require("express");

const {
  addMoney,
  getWallet,
  transactionHistory,
} = require("../controllers/walletController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Add Money
router.post("/add", protect, addMoney);

// Wallet Balance
router.get("/balance", protect, getWallet);

// Wallet History
router.get("/history", protect, transactionHistory);

module.exports = router;