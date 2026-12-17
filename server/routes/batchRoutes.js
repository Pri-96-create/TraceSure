
const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");

const Batch = require("../models/Batch");
const Product = require("../models/Product");
router.get("/test", (req, res) => {
  res.send("Batch API is working!");
});
// GET - Fetch all batches
router.get("/", async (req, res) => {
  try {
    const batches = await Batch.find()
      .populate("product", "productName productCode")
      .sort({ createdAt: -1 });

    res.status(200).json(batches);
  } catch (error) {
    console.error("Batch Fetch Error:", error);
    res.status(500).json({ message: error.message });
  }
});

// POST - Create a new batch
router.post("/", async (req, res) => {
  try {
    const {
      batchNumber,
      product,
      quantity,
      manufacturingDate,
      expiryDate,
      status
    } = req.body;

    if (
      typeof quantity !== "number" ||
      !Number.isFinite(quantity) ||
      !Number.isInteger(quantity) ||
      quantity <= 0
    ) {
      return res.status(400).json({
        message: "Quantity must be a positive integer"
      });
    }

    const manufacturing = new Date(manufacturingDate);
    const expiry = new Date(expiryDate);

    if (
      Number.isNaN(manufacturing.getTime()) ||
      Number.isNaN(expiry.getTime())
    ) {
      return res.status(400).json({
        message: "Invalid manufacturing or expiry date"
      });
    }

    if (expiry <= manufacturing) {
      return res.status(400).json({
        message: "Expiry date must be after manufacturing date"
      });
    }

    if (!mongoose.isValidObjectId(product)) {
      return res.status(400).json({
        message: "Invalid product ID"
      });
    }

    const existingProduct = await Product.findById(product);

    if (!existingProduct) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    const batch = await Batch.create({
      batchNumber,
      product,
      quantity,
      manufacturingDate,
      expiryDate,
      status
    });

    const populatedBatch = await batch.populate(
      "product",
      "productName productCode"
    );

    res.status(201).json({
      message: "Batch created successfully",
      batch: populatedBatch
    });

  } catch (error) {
    if (error && error.code === 11000) {
      return res.status(409).json({
        message: "Batch number already exists"
      });
    }
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;

