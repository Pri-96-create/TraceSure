
const express = require("express");
const router = express.Router();

const Product = require("../models/Product");

// GET - Fetch all products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST - Create a new product
router.post("/", async (req, res) => {
  try {
    const { productName, productCode, category, manufacturer, description } = req.body;

    const product = await Product.create({
      productName,
      productCode,
      category,
      manufacturer,
      description
    });

    res.status(201).json({
      message: "Product created successfully",
      product
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
