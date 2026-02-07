import express from "express";
import dotenv from "dotenv";
import connectDB from "./src/config/db.js";
import authRoutes from "./src/routes/authRoutes.js";
import postRoutes from "./src/routes/postRoutes.js";
import errorHandler from "./src/middleware/errorHandler.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(errorHandler);

connectDB();

app.get("/", (req, res) => {
  console.log("Health check route hit");
  res.send("API running...");
});

// auth route
app.use("/api/auth", authRoutes);

// post routes
app.use("/api/posts", postRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
