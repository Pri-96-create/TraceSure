
const mongoose = require("mongoose");

const recallSchema = new mongoose.Schema(
  {
    recallNumber: {
      type: String,
      required: true,
      unique: true
    },

    batch: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Batch",
      required: true
    },

    reason: {
      type: String,
      required: true
    },

    severity: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Medium"
    },

    status: {
      type: String,
      enum: ["Initiated", "In Progress", "Completed"],
      default: "Initiated"
    },

    recallDate: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Recall", recallSchema);
