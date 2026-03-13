const express = require("express");
const router = express.Router();

// Get user's cart
router.get("/", (req, res) => {
  res.json({ message: "Get cart route working" });
});

// Add item to cart
router.post("/add", (req, res) => {
  res.json({ message: "Add to cart route working" });
});

// Remove item from cart
router.delete("/remove/:id", (req, res) => {
  res.json({ message: `Remove item ${req.params.id} from cart` });
});

module.exports = router;