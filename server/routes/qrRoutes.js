const express = require("express");
const router = express.Router();
const QRCode = require("qrcode");
const Batch = require("../models/Batch");

// Generate QR Code for a batch
router.get("/:id", async (req, res) => {
  try {
    const batch = await Batch.findById(req.params.id)
      .populate("product", "productName productCode");

    if (!batch) {
      return res.status(404).json({
        message: "Batch not found"
      });
    }

    const qrData = JSON.stringify({
      batchNumber: batch.batchNumber,
      product: batch.product.productName,
      productCode: batch.product.productCode,
      quantity: batch.quantity,
      status: batch.status
    });

    const qrCode = await QRCode.toDataURL(qrData);

    res.status(200).json({
      batchNumber: batch.batchNumber,
      qrCode
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;