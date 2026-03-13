const express = require("express");
const router = express.Router();

// Example: Register
router.post("/register", (req, res) => {
  res.json({ message: "Register route working" });
});

// Example: Login
router.post("/login", (req, res) => {
  res.json({ message: "Login route working" });
});

module.exports = router;