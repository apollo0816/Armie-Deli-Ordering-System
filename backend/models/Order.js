const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    customerName: String,
    customerPhone: String,
    customerAddress: String,
    deliveryType: {
      type: String,
      enum: ["delivery", "pickup"],
      default: "pickup",
    },
    paymentMethod: {
      type: String,
      enum: ["cash", "cod", "gcash", "bank"],
      default: "cash",
    },
    paymentStatus: {
      type: String,
      enum: ["pending", "paid"],
      default: "pending",
    },
    items: [{ name: String, size: String, price: Number }],
    total: Number,
    status: {
      type: String,
      enum: ["pending", "accepted", "rejected", "completed"],
      default: "pending",
    },
    notes: String,
  },
  { timestamps: true },
);

module.exports = mongoose.model("Order", OrderSchema);
