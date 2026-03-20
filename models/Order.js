const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  reference: {
    type: String,
    required: true
  },

  products: [
    {
      name: String,
      price: Number,
      quantity: Number
    }
  ],

  total: {
    type: Number,
    required: true
  },

  paymentProof: {
    type: String
  },

  status: {
    type: String,
    default: "Pending"
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Order", orderSchema);