// server.js
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path");

// Load environment variables
dotenv.config();

const app = express();

// ===== MIDDLEWARE =====
app.use(cors());
app.use(express.json()); // Parse JSON bodies

// Serve uploaded payment screenshots
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ===== HEALTH CHECK ROUTE =====
app.get("/", (req, res) => {
  res.json({ status: "OK", message: "DIGIKART backend is running ✅" });
});

// ===== CONTROLLERS =====
const { registerUser, loginUser } = require("./controllers/userController");

// ===== ROUTES =====
const authRoutes = express.Router();

// Auth routes (signup & login)
authRoutes.post("/register", registerUser);
authRoutes.post("/login", loginUser);

const productRoutes = require("./routes/products");
const cartRoutes = require("./routes/cart");
const wishlistRoutes = require("./routes/wishlist");
const paymentRoutes = require("./routes/payment");
const userRoutes = require("./routes/userRoutes");
const orderRoutes = require("./routes/orderRoutes");

// Mount routes
app.use("/api/auth", authRoutes);   // login & register
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/users", userRoutes);
app.use("/api/orders", orderRoutes);

// ===== 404 HANDLER =====
app.use((req, res, next) => {
  res.status(404).json({ error: "Route not found" });
});

// ===== GLOBAL ERROR HANDLER =====
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({ error: err.message || "Something went wrong!" });
});

// ===== MONGODB CONNECTION & SERVER START =====
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch(err => console.error("❌ MongoDB connection error:", err));
