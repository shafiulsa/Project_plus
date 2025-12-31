
const express = require("express");
const cors = require("cors");

const authRoutes = require("./src/routes/authRoutes");
const userRoutes = require("./src/routes/userRoutes");
const checkInRoutes = require("./src/routes/checkInRoutes");
const feedbackRoutes = require("./src/routes/feedbackRoutes");
const projectRoutes = require("./src/routes/projectRoutes");
const riskRoutes = require("./src/routes/riskRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/checkins", checkInRoutes);
app.use("/api/feedbacks", feedbackRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/risks", riskRoutes);

module.exports = app;
