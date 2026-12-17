
const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");

const Shipment = require("../models/Shipment");
const Batch = require("../models/Batch");

// GET - Fetch all shipments
router.get("/", async (req, res) => {
  try {
    const shipments = await Shipment.find()
      .populate({
        path: "batch",
        populate: {
          path: "product",
          select: "productName productCode"
        }
      })
      .sort({ createdAt: -1 });

    res.status(200).json(shipments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST - Create shipment
router.post("/", async (req, res) => {
  try {
    const {
      shipmentNumber,
      batch,
      fromLocation,
      toLocation,
      transporter,
      dispatchDate,
      expectedDelivery,
      status
    } = req.body;

    const dispatch = new Date(dispatchDate);
    const delivery = new Date(expectedDelivery);

    if (
      Number.isNaN(dispatch.getTime()) ||
      Number.isNaN(delivery.getTime())
    ) {
      return res.status(400).json({
        message: "Invalid dispatch or expected delivery date"
      });
    }

    if (delivery < dispatch) {
      return res.status(400).json({
        message: "Expected delivery must not be before dispatch date"
      });
    }

    if (!mongoose.isValidObjectId(batch)) {
      return res.status(400).json({
        message: "Invalid batch ID"
      });
    }

    const existingBatch = await Batch.findById(batch);

    if (!existingBatch) {
      return res.status(404).json({
        message: "Batch not found"
      });
    }

    const shipment = await Shipment.create({
      shipmentNumber,
      batch,
      fromLocation,
      toLocation,
      transporter,
      dispatchDate,
      expectedDelivery,
      status
    });

    const populatedShipment = await shipment.populate({
      path: "batch",
      populate: {
        path: "product",
        select: "productName productCode"
      }
    });

    res.status(201).json({
      message: "Shipment created successfully",
      shipment: populatedShipment
    });
  } catch (error) {
    if (error && error.code === 11000) {
      return res.status(409).json({
        message: "Shipment number already exists"
      });
    }
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
