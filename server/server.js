
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const connectDB = require("./config/db");

const productRoutes = require("./routes/productRoutes");
const batchRoutes = require("./routes/batchRoutes");
const shipmentRoutes = require("./routes/shipmentRoutes");
const qrRoutes = require("./routes/qrRoutes");
const recallRoutes = require("./routes/recallRoutes");
const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");

const authMiddleware = require("./middleware/authMiddleware");

const app = express();

// CORS configuration

// CORS configuration
app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://trace-sure-4kyae9yi5-priya-a3c6.vercel.app"
  ]
}));


// Parse JSON request data
app.use(express.json());

// Public login route
app.use("/api/auth", authRoutes);

// JWT authentication required for routes below
app.use(authMiddleware);

// Protected API routes
app.use("/api/products", productRoutes);
app.use("/api/batches", batchRoutes);
app.use("/api/shipments", shipmentRoutes);
app.use("/api/qr", qrRoutes);
app.use("/api/recalls", recallRoutes);
app.use("/api/users", userRoutes);

// Test route
app.get("/api/batch-test", (req, res) => {
  res.send("Batch route is working!");
});

// Root route
app.get("/", (req, res) => {
  res.send("TraceSure Backend is Running!");
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`TraceSure server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
  }
};

startServer();
