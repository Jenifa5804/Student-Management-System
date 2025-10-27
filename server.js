const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const connectDB = require("./config/db");
const studentRoutes = require("./routes/studentRoutes");

const app = express();
app.get("/", (req, res) => {
  res.send("🎉 Student Management System Backend is Running Successfully!");
});

connectDB();

app.use(cors());
app.use(bodyParser.json());

app.use("/api/students", studentRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
