require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const path = require("path");
const fs = require("fs-extra");

// Import routes
const authRoutes = require("./routes/authRoutes");
const protectedRoutes = require("./routes/protectedRoutes");
const userRoutes = require("./routes/userRoutes");
const postRoutes = require("./routes/postRoutes");
const reelsRoutes = require("./routes/videoRoutes");
const followRoutes = require("./routes/followRoutes");

const app = express();

// =====================
// Create upload directories if they don't exist
// =====================
const UPLOAD_DIR_VIDEOS = path.join(__dirname, "uploads/videos");
const UPLOAD_DIR_IMAGES = path.join(__dirname, "uploads/images"); // optional if you have images

fs.ensureDirSync(UPLOAD_DIR_VIDEOS);
fs.ensureDirSync(UPLOAD_DIR_IMAGES);

// =====================
// Middleware
// =====================
app.use(
  cors({
    origin: ["http://localhost:3000", "http://127.0.0.1:3000"], // React frontend origins
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// =====================
// Serve static files
// =====================
app.use("/images", express.static(path.join(__dirname, "images")));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// =====================
// API Routes
// =====================
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/follow", followRoutes);
app.use("/api/protected", protectedRoutes);
app.use("/api/videos", reelsRoutes);

// =====================
// Start server
// =====================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
