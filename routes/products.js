const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

// =========================
// GET all products
// =========================
router.get("/", async (req, res) => {
  try {
    const products = await Product.find(); // fetch all products
    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

// =========================
// POST a new product
// =========================
router.post("/", async (req, res) => {
  try {
    const newProduct = new Product(req.body);
    await newProduct.save();
    res.status(201).json(newProduct);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: "Failed to add product" });
  }
});

// =========================
// 🔎 SEARCH PRODUCTS
// =========================
router.get("/search", async (req, res) => {
  try {
    const query = req.query.q;

    // Return empty array if query is empty
    if (!query || query.trim() === "") return res.json([]);

    // Search by name OR description (partial, case-insensitive)
    const products = await Product.find({
      $or: [
        { name: { $regex: query, $options: "i" } },
        { description: { $regex: query, $options: "i" } },
      ],
    }).limit(20); // limit results for performance

    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Search failed" });
  }
});

module.exports = router;