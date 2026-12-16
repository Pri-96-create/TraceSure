
const mongoose = require("mongoose");

const shipmentSchema = new mongoose.Schema(
  {
    shipmentNumber: {
      type: String,
      required: true,
      unique: true
    },

    batch: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Batch",
      required: true
    },

    fromLocation: {
      type: String,
      required: true
    },

    toLocation: {
      type: String,
      required: true
    },

    transporter: {
      type: String,
      required: true
    },

    dispatchDate: {
      type: Date,
      required: true
    },

    expectedDelivery: {
      type: Date,
      required: true
    },

    status: {
      type: String,
      enum: ["Pending", "In Transit", "Delivered"],
      default: "Pending"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Shipment", shipmentSchema);
