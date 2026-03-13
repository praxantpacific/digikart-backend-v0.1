const express = require("express");
const router = express.Router();

// Create a payment session (example)
router.post("/create", (req, res) => {
  res.json({ message: "Payment create route working" });
});

// Verify payment (example)
router.post("/verify", (req, res) => {
  res.json({ message: "Payment verify route working" });
});

module.exports = router;