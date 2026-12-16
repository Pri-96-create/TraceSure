
const express = require("express");
const router = express.Router();

const Recall = require("../models/Recall");
const Batch = require("../models/Batch");

// GET - Fetch all recalls
router.get("/", async (req, res) => {
  try {
    const recalls = await Recall.find()
      .populate({
        path: "batch",
        populate: {
          path: "product",
          select: "productName productCode"
        }
      })
      .sort({ createdAt: -1 });

    res.status(200).json(recalls);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST - Create recall
router.post("/", async (req, res) => {
  try {
    const { recallNumber, batch, reason, severity, status } = req.body;

    const existingBatch = await Batch.findById(batch);

    if (!existingBatch) {
      return res.status(404).json({
        message: "Batch not found"
      });
    }

    const recall = await Recall.create({
      recallNumber,
      batch,
      reason,
      severity,
      status
    });

    // Update batch status to Recalled
    existingBatch.status = "Recalled";
    await existingBatch.save();

    const populatedRecall = await recall.populate({
      path: "batch",
      populate: {
        path: "product",
        select: "productName productCode"
      }
    });

    res.status(201).json({
      message: "Recall created successfully",
      recall: populatedRecall
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
