const express = require("express");
const router = express.Router();

// Get user's wishlist
router.get("/", (req, res) => {
  res.json({ message: "Get wishlist route working" });
});

// Add item to wishlist
router.post("/add", (req, res) => {
  res.json({ message: "Add to wishlist route working" });
});

// Remove item from wishlist
router.delete("/remove/:id", (req, res) => {
  res.json({ message: `Remove item ${req.params.id} from wishlist` });
});

module.exports = router;