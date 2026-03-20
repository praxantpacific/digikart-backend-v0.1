const Order = require("../models/Order");

// CREATE ORDER
exports.createOrder = async (req, res) => {
  try {
    const { reference, products, total } = req.body;

    const paymentProof = req.file ? req.file.filename : null;

    const order = new Order({
      reference,
      products: JSON.parse(products),
      total,
      paymentProof
    });

    await order.save();

    res.status(201).json({
      success: true,
      message: "Order submitted successfully"
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// GET ALL ORDERS
exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch orders" });
  }
};


// DELETE ORDER
exports.deleteOrder = async (req, res) => {
  try {
    const deleted = await Order.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.json({ message: "Order deleted successfully" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error deleting order" });
  }
};