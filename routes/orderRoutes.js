const express = require("express");
const router = express.Router();
const multer = require("multer");

const {
  createOrder,
  getOrders,
  deleteOrder,
  deleteAllOrders
} = require("../controllers/orderController");


// MULTER STORAGE
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });


// CREATE ORDER
router.post("/create", upload.single("paymentProof"), createOrder);


// GET ALL ORDERS
router.get("/", getOrders);


// DELETE SINGLE ORDER
router.delete("/:id", deleteOrder);


// DELETE ALL ORDERS
router.delete("/", deleteAllOrders);


module.exports = router;