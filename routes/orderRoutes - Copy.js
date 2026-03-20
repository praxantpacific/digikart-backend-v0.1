const express = require("express");
const router = express.Router();
const multer = require("multer");
const { createOrder, getOrders, deleteOrder } = require("../controllers/orderController");


const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

router.post("/create", upload.single("paymentProof"), createOrder);
router.delete("/orders/:id", deleteOrder);
router.get("/", getOrders);
router.delete("/orders/:id", deleteOrder);

module.exports = router;