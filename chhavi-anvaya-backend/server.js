require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const authRoutes = require("./routes/authRoutes");
const protectedRoutes = require("./routes/protectedRoutes");
const userRoutes = require("./routes/userRoutes")
const postRoutes = require("./routes/postRoutes");
const followRoutes = require("./routes/followRoutes")
const path = require('path')
const app = express();


app.use(
  cors({
    origin: ["http://localhost:3000", "http://127.0.0.1:3000"], // allow both
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// // Middleware
// app.use(
//   cors({
//     origin: process.env.CLIENT_URL || "http://localhost:3000", // React app origin (make sure this is correct)
//     credentials: true,  // Allow cookies to be sent
//     methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"], // Allow these methods
//     allowedHeaders: ["Content-Type", "Authorization"],  // Allow these headers
//   })
// );

app.use(express.json());
app.use(cookieParser()); 

app.use("/images", express.static(path.join(__dirname, "images")));
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes)
app.use("/api/posts", postRoutes);
app.use("/api/follow", followRoutes);
app.use("/api/protected", protectedRoutes);

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
