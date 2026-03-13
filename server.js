const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();
const app = express();

// ===== MIDDLEWARE =====
app.use(cors());
app.use(express.json()); // Parse JSON bodies

// ===== HEALTH CHECK ROUTE =====
app.get("/", (req, res) => {
  res.json({ status: "OK", message: "DIGIKART backend is running ✅" });
});

// ===== ROUTES =====
app.use("/api/auth", require("./routes/auth"));         // User signup/login
app.use("/api/products", require("./routes/products")); // Products fetch/add
app.use("/api/cart", require("./routes/cart"));         // User cart management
app.use("/api/wishlist", require("./routes/wishlist"));// Wishlist management
app.use("/api/payment", require("./routes/payment"));   // Payment integration




// ===== MONGODB CONNECTION & SERVER START =====
const PORT = process.env.PORT || 5000;



// ===== MONGODB CONNECTION & SERVER START =====
mongoose.connect(process.env.MONGO_URI) // no options needed in Mongoose 7+
  .then(() => {
    console.log(`✅ MongoDB connected`);
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch(err => console.error("❌ MongoDB connection error:", err));


// ===== OPTIONAL: GLOBAL ERROR HANDLER =====
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong!" });
});

