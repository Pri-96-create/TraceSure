
const mongoose = require("mongoose");

const batchSchema = new mongoose.Schema(
  {
    batchNumber: {
      type: String,
      required: true,
      unique: true
    },

    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true
    },

    quantity: {
      type: Number,
      required: true
    },

    manufacturingDate: {
      type: Date,
      required: true
    },

    expiryDate: {
      type: Date,
      required: true
    },

    status: {
      type: String,
      enum: ["Manufactured", "In Transit", "Delivered", "Recalled"],
      default: "Manufactured"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Batch", batchSchema);
