
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const connectDB = require("./config/db");
const productRoutes = require("./routes/productRoutes");
const batchRoutes = require("./routes/batchRoutes");
const shipmentRoutes = require("./routes/shipmentRoutes");
const app = express();
const qrRoutes = require("./routes/qrRoutes");
const recallRoutes = require("./routes/recallRoutes");
const userRoutes = require("./routes/userRoutes");

app.use(cors());
app.use(express.json());
app.use("/api/products", productRoutes);
app.use("/api/batches", batchRoutes);
app.use("/api/shipments", shipmentRoutes);
app.use("/api/qr", qrRoutes);
app.use("/api/recalls", recallRoutes);
app.use("/api/users", userRoutes);

app.get("/api/batch-test", (req, res) => {
  res.send("Batch route is working!");
});


app.get("/", (req, res) => {
  res.send("TraceSure Backend is Running!");
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`TraceSure server running on port ${PORT}`);
  });
};

startServer();
