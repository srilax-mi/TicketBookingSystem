const Wallet = require("../models/Wallet");
const WalletTransaction = require("../models/WalletTransaction");

// ==========================
// Add Money
// ==========================
const addMoney = async (req, res) => {
  try {
    const { amount } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid amount",
      });
    }

    let wallet = await Wallet.findOne({ user: req.user._id });

    // Create wallet if it doesn't exist
    if (!wallet) {
      wallet = await Wallet.create({
        user: req.user._id,
        balance: 0,
      });
    }

    wallet.balance += Number(amount);
    await wallet.save();

    // Store transaction
    await WalletTransaction.create({
      user: req.user._id,
      type: "credit",
      amount,
      description: "Money Added",
    });

    res.status(200).json({
      success: true,
      message: "Money Added Successfully",
      balance: wallet.balance,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ==========================
// Wallet Balance
// ==========================
const getWallet = async (req, res) => {
  try {

    let wallet = await Wallet.findOne({
      user: req.user._id,
    });

    if (!wallet) {
      wallet = await Wallet.create({
        user: req.user._id,
        balance: 0,
      });
    }

    res.status(200).json({
      success: true,
      wallet,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};

// ==========================
// Transaction History
// ==========================
const transactionHistory = async (req, res) => {

  try {

    const history = await WalletTransaction.find({
      user: req.user._id,
    }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      history,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }

};

module.exports = {
  addMoney,
  getWallet,
  transactionHistory,
};