// const express = require("express");
// const connectDB = require("./src/config/dbConfig");
// const dotenv = require("dotenv").config();
// const authRoutes = require("./src/routes/authRoutes");
// const userRoutes = require("./src/routes/userRoutes");
// // Connect to MongoDB
// connectDB();

// const app = express();

// // Middleware
// app.use(express.json());

// //Routes
// app.use("/api/auth", authRoutes);
// app.use("/api/users",userRoutes );
// // Start server
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });


// const dotenv = require("dotenv");
// dotenv.config();

// const app = require("./app");
// const connectDB = require("./config/dbConfig");

// // Connect to MongoDB
// connectDB();

// // Start server
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });




require("dotenv").config();

const app = require("./app");
const connectDB = require("./src/config/dbConfig");

// Connect DB
connectDB();

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
