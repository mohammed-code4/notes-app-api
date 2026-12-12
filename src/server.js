const express = require("express");
const app = express();
const cors = require("cors");
const connectDB = require("./config/connectDB");
const authRouter = require("./routes/auth.route");
const noteRouter = require("./routes/note.route");
const verifyToken = require("./middlewares/verifyToken");
const errorHandler = require("./middlewares/errorHandler");

// bult-in middleware
app.use(express.urlencoded());
app.use(express.json());
// third-party middlware
app.use(cors());

// auth routers
app.use("/api", authRouter);

// note routers
app.use("/api/notes", verifyToken, noteRouter);

// Start server and connect to database
const startServer = async () => {
  try {
    await connectDB();

    app.listen(8000, () => {
      console.log("Server running at http://localhost:8000");
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
};
startServer();

// global express handler error
app.use(errorHandler);

// Handle uncaught exceptions
process.on("uncaughtException", (error) => {
  console.error("Uncaught Exception:", error);
  process.exit(1);
});

// Handle unhandled promise rejections
process.on("unhandledRejection", (reason) => {
  console.error("Unhandled Rejection:", reason);
  process.exit(1);
});
