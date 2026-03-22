const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const auth = require("../middleware/auth");

// Place order
router.post("/", auth, async (req, res) => {
  try {
    const {
      items,
      notes,
      customerName,
      customerPhone,
      customerAddress,
      deliveryType,
      paymentMethod,
    } = req.body;
    const total = items.reduce((sum, i) => sum + i.price, 0);
    const order = await Order.create({
      customer: req.user.id,
      customerName,
      customerPhone,
      customerAddress,
      deliveryType,
      paymentMethod,
      items,
      total,
      notes,
    });
    res.json(order);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Customer: own orders
router.get("/my-orders", auth, async (req, res) => {
  try {
    const orders = await Order.find({ customer: req.user.id }).sort({
      createdAt: -1,
    });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Admin: all orders
router.get("/all", auth, async (req, res) => {
  try {
    if (req.user.role !== "admin")
      return res.status(403).json({ msg: "Admin only!" });
    const orders = await Order.find()
      .sort({ createdAt: -1 })
      .populate("customer", "name email phone address");
    res.json(orders);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Admin: update order status
router.patch("/:id/status", auth, async (req, res) => {
  try {
    if (req.user.role !== "admin")
      return res.status(403).json({ msg: "Admin only!" });
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true },
    );
    res.json(order);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Admin: update payment status
router.patch("/:id/payment", auth, async (req, res) => {
  try {
    if (req.user.role !== "admin")
      return res.status(403).json({ msg: "Admin only!" });
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { paymentStatus: req.body.paymentStatus },
      { new: true },
    );
    res.json(order);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;
