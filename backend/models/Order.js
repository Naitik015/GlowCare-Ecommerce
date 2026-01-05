const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  customer: {
    name: String,
    email: String,
    address: String,
  },

  items: [
    {
      productId: String,
      name: String,
      price: Number,
      quantity: Number,
    }
  ],

  totalAmount: Number,

  paymentMethod: {
    type: String,
    enum: ["COD", "UPI", "QR", "NETBANKING"],
    required: true,
  },

  paymentStatus: {
    type: String,
    enum: ["PENDING", "PAID"],
    default: "PENDING",
  },

  orderStatus: {
    type: String,
    default: "PLACED",
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Order", OrderSchema);
