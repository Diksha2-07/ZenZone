const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const mongoose = require("mongoose");
const chatRoute = require("./routes/chat");
const authRoute = require("./routes/auth");


const app = express();

// middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
connectDB();

// routes
app.use("/api/chat", chatRoute);
app.use("/api/auth", authRoute);


// home route
app.get("/", (req, res) => {
  res.send("ZenZone Backend Running");
});

// start server
app.listen(5555, () => {
  console.log("ZenZone backend running on port 5555");
});