const mongoose = require("mongoose");
require("dotenv").config({ path: __dirname + "/../.env" });

const connectDB = async () => {
  const mongoURI = process.env.MONGODB_URL;

  if (!mongoURI) {
    console.error("❌ MONGODB_URL is undefined. Please check your .env file.");
    process.exit(1);
  }

  try {
    await mongoose.connect(mongoURI);
    console.log("✅ MongoDB Connected Successfully");
  } catch (error) {
    console.error("❌ MongoDB Connection Error:", error);
    process.exit(1);
  }
};

module.exports = connectDB;
