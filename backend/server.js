// Load environment variables first
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

console.log("Loaded MONGODB_URL:", process.env.MONGODB_URL); // ✅ Debug - remove after it works

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/MongoDB");
const connectCloudinary = require("./config/Cloudinary");

// ✅ Check environment variables
if (!process.env.MONGODB_URL) {
  console.error("❌ MONGODB_URL is undefined. Please check your .env file.");
  process.exit(1);
}

const app = express();
const PORT = process.env.PORT || 8080;

// ✅ Middleware
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(express.json());

// ✅ Connect to MongoDB and Cloudinary
connectDB();
connectCloudinary();

// ✅ Serve frontend and admin panel static files
const frontendPath = path.join(__dirname, "frontend", "dist");
const adminPath = path.join(__dirname, "admin-panel", "dist");

app.use(
  express.static(frontendPath, {
    setHeaders: (res, filePath) => {
      if (filePath.endsWith(".css")) res.setHeader("Content-Type", "text/css");
      if (filePath.endsWith(".js")) res.setHeader("Content-Type", "application/javascript; charset=UTF-8");
      if (filePath.endsWith(".mjs")) res.setHeader("Content-Type", "application/javascript");
    },
  })
);

app.use(
  "/admin",
  express.static(adminPath, {
    setHeaders: (res, filePath) => {
      if (filePath.endsWith(".css")) res.setHeader("Content-Type", "text/css");
      if (filePath.endsWith(".js")) res.setHeader("Content-Type", "application/javascript; charset=UTF-8");
      if (filePath.endsWith(".mjs")) res.setHeader("Content-Type", "application/javascript");
    },
  })
);

// ✅ API routes
app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/doctor", require("./routes/doctorRoutes"));
app.use("/api/user", require("./routes/userRoutes"));

// ✅ Catch-all routes
app.get("*", (req, res) => {
  if (req.originalUrl.startsWith("/admin")) {
    res.sendFile(path.join(adminPath, "index.html"));
  } else {
    res.sendFile(path.join(frontendPath, "index.html"));
  }
});

// ✅ Start server
app.listen(PORT, () => {
  console.log(`🚀 Server started on port ${PORT}`);
});
